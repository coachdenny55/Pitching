/* A script for the team's own Gmail account. It gathers every locked log into one file in that account's Drive.
   It only copies locked text, so nothing is readable on the way. The trainer app shows it with a Copy button. */
const INBOX=String.raw`// Arm care: gathers the players' locked logs into one Drive file.
// Use it only in the shared team account, never in a personal one.
// Pick "start" in the menu above and press Run, once.
const FILE = 'Arm care logs.txt';
const KEEP_DAYS = 90;

function start() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  PropertiesService.getScriptProperties().deleteProperty('last');
  ScriptApp.newTrigger('collect').timeBased().everyHours(1).create();
  collect();
}

function collect() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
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
    const id = props.getProperty('file');
    let file = null;
    if (id) { try { file = DriveApp.getFileById(id); if (file.isTrashed()) file = null; } catch (e) {} }
    const old = file ? file.getBlob().getDataAsString().split('\n').map(l => l.split('\t')).filter(l => l.length === 2) : [];
    const seen = new Set(), keep = [];
    old.concat(found).forEach(l => {
      if (Number(l[0]) >= oldest && !seen.has(l[1])) { seen.add(l[1]); keep.push(l[0] + '\t' + l[1]); }
    });
    const text = keep.join('\n') + '\n';
    if (file) file.setContent(text);
    else props.setProperty('file', DriveApp.createFile(FILE, text, 'text/plain').getId());
    props.setProperty('last', String(now));
  } finally { lock.releaseLock(); }
}

function logs(text) {
  const s = (text || '').replace(/[\s>\u00a0\u200b]+/g, '');
  return (s.match(/LOG1:[0-9a-f]{8}:[0-9a-f]{130}:[0-9A-Za-z]+:[0-9A-Za-z]+:[0-9a-f]{8}/g) || [])
    .concat(s.match(/\{"app":"pitcher-arm-care","v":1,[^{}]*\}/g) || []);
}
`;
