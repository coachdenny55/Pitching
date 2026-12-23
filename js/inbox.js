/* A script for the team's own Gmail account. It gathers every locked log into one file in that account's Drive
   and hands the file's locked logs to the Fetch button. It only ever copies locked text, so nothing is readable
   on the way. The trainer app shows it with a Copy button. */
const INBOX=String.raw`// Arm care: gathers the players' locked logs into one Drive file.
// Use it only in the shared team account, never in a personal one.
// For the Fetch button: Deploy, New deployment, Web app, Execute as Me, Who has access Anyone.
// Treat the link you get like a password. It only gives out locked logs.
const FILE = 'Arm care logs.txt';
const KEEP_DAYS = 90;

// Answers the Fetch button. Sends locked logs and nothing else.
function doPost(e) {
  let ask = {}, fresh = false;
  try { ask = JSON.parse(e.postData.contents) || {}; } catch (x) {}
  if (ask.app !== 'arm-care-fetch') return ContentService.createTextOutput('');
  try { if (!ScriptApp.getProjectTriggers().length) hourly(); } catch (x) {}
  try { fresh = gather(25000); } catch (x) {}
  const since = Number(ask.since) || 0, send = [];
  lines(saved()).forEach(l => { if (Number(l[0]) >= since) logs(l[1]).forEach(x => send.push(x)); });
  return ContentService.createTextOutput(JSON.stringify({ app: 'arm-care-fetch', v: 1, fresh: fresh, logs: send }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Only needed if you use the Drive file without the Fetch button. Run it once.
function start() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  PropertiesService.getScriptProperties().deleteProperty('last');
  hourly();
  collect();
}

function hourly() { ScriptApp.newTrigger('collect').timeBased().everyHours(1).create(); }

function collect() { gather(1000); }

function gather(wait) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(wait)) return false;
  try {
    const props = PropertiesService.getScriptProperties();
    const now = Date.now(), oldest = now - KEEP_DAYS * 864e5;
    // Look back one extra day, in case an email arrived late.
    const from = Math.max(oldest, Number(props.getProperty('last') || 0) - 864e5);
    // Spam is included, because locked text can look like junk mail.
    const query = 'in:anywhere after:' + Math.floor(from / 1000) + ' {subject:"arm care log" filename:txt}';
    const found = [];
    for (let i = 0; ; i += 100) {
      const threads = GmailApp.search(query, i, 100);
      GmailApp.getMessagesForThreads(threads).forEach(list => list.forEach(m => {
        const at = m.getDate().getTime();
        if (at < from) return;
        logs(m.getPlainBody()).forEach(x => found.push([at, x]));
        m.getAttachments().forEach(a => {
          if (/\.txt$/i.test(a.getName()) && a.getSize() < 2e6) logs(a.getDataAsString()).forEach(x => found.push([at, x]));
        });
      }));
      if (threads.length < 100) break;
    }
    const file = saved(), old = lines(file);
    const seen = new Set(), keep = [];
    old.concat(found).forEach(l => {
      if (Number(l[0]) >= oldest && !seen.has(l[1])) { seen.add(l[1]); keep.push(l[0] + '\t' + l[1]); }
    });
    const text = keep.join('\n') + '\n';
    if (file) file.setContent(text);
    else props.setProperty('file', DriveApp.createFile(FILE, text, 'text/plain').getId());
    props.setProperty('last', String(now));
    return true;
  } finally { lock.releaseLock(); }
}

function saved() {
  const id = PropertiesService.getScriptProperties().getProperty('file');
  try { const f = id ? DriveApp.getFileById(id) : null; return f && !f.isTrashed() ? f : null; } catch (e) { return null; }
}

function lines(file) {
  return file ? file.getBlob().getDataAsString().split('\n').map(l => l.split('\t')).filter(l => l.length === 2) : [];
}

function logs(text) {
  const s = (text || '').replace(/[\s>\u00a0\u200b]+/g, '');
  return (s.match(/LOG1:[0-9a-f]{8}:[0-9a-f]{130}:[0-9A-Za-z]+:[0-9A-Za-z]+:[0-9a-f]{8}/g) || [])
    .concat(s.match(/\{"app":"pitcher-arm-care","v":1,[^{}]*\}/g) || []);
}
`;
