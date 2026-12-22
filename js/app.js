{
const EV={ // evidence line and prehab per area; ids into EX
shoulder:{ev:'Best-studied area, but results conflict. Older pro studies tied lost total rotation and flexion to elbow injury. A 2025 study of 305 pros found no difference in motion between those who needed elbow ligament surgery and those who did not.',pre:['ball','six'],post:['cross','lat'],str:['slow','wall']},
forearm:{ev:'Forearm muscles tire with pitch count and elbow stress. No screen of forearm motion has been shown to predict injury. A new loss of elbow straightening deserves an athletic trainer visit.',pre:['wristL'],post:['wristL'],str:['curl','squeeze','wrist']},
neck:{ev:'Three studies link stiffer necks to arm injury in college and pro pitchers. Few injuries in each, so the size of the risk is unclear.',pre:['neck'],post:['neck','open'],str:['neck']},
tspine:{ev:'Less rotation toward the throwing side went with more trunk lean and elbow stress in 21 high schoolers. One study found pitchers with shoulder pain had more rotation, not less.',pre:['open','thread'],post:['bench','roll'],str:['rlunge']},
hips:{ev:'Hip rotation is tied to shoulder load and mechanics. It did not predict injury in 148 minor leaguers. Internal rotation drops as innings build.',pre:['flow','cossack'],post:['partner','pigeon'],str:['cossack','rlunge']},
ankle:{ev:'Less back-ankle motion went with arm injury in 7 to 12 year olds. No proof in college or pro pitchers.',pre:['kwmob'],post:['calf'],str:['goblet','calfr']},
control:{ev:'One of the better screens. Poor pelvis control on one leg went with more injuries and more missed days in two pro studies.',pre:['reach'],post:[],str:['sldl','stepd']},
strength:{ev:'Weak external rotation in preseason went with later throwing injuries that needed surgery in one pro organization. A lower external to internal ratio went with shoulder injury there too. We found no agreed cutoff, so watch the trend.',pre:['bander'],post:[],str:['slow','sider','prone']},
legs:{ev:'Hip strength did not predict injury in 148 minor leaguers. Back-hip extension strength fell about 23% over a season in 5 Japanese pros. No study gives a good or bad hip to knee ratio, so compare each pitcher with their own past.',pre:['reach'],post:[],str:['sldl','split','side']}};
const EX={ball:['Ball on the back of the shoulder','Pin a ball between the back of the shoulder and a wall. 60 seconds, medium pressure.','https://mikereinold.com/why-and-how-to-stretch-before-you-throw/'],
six:['Easy arm circles and band warm-up','Light band out and in, 10 to 12 each way. Stay out of any pinch.','https://www.ortho.ufl.edu/throwers-ten'],
cross:['Cross-body stretch','Pin the shoulder blade, pull the arm across. 3 × 30 seconds. Skip it for loose-jointed pitchers.','https://videos.files.wordpress.com/8r58TjFg/stand-post-should-stretch_hd.mp4'],
lat:['Foam roll, lat','Side-lying, slow passes under the armpit. 60 seconds.','https://us.humankinetics.com/blogs/excerpt/using-a-foam-roller-on-the-latissimus-dorsi'],
slow:['Slow-return external rotation','Pull out with both hands, return with the throwing arm for 5 seconds. 3 × 8.','https://www.ortho.ufl.edu/throwers-ten'],
wall:['Back-to-wall arm raise','Low back flat on the wall, raise the arms without arching. 2 × 8.','https://ericcressey.com/3-tips-for-improving-your-back-to-wall-shoulder-flexion/'],
wristL:['Easy wrist and forearm turns','No weight. 10 slow turns palm up and palm down, 10 wrist bends.',''],
curl:['Finger curls and hammer turns','Roll a light weight to the fingertips and curl it back, 2 × 12. Turn a hammer palm up to palm down, 2 × 10.','https://www.youtube.com/shorts/M486I1leUIA'],
squeeze:['Ball squeeze with palm up','Middle and ring fingers, 5 × 5 seconds palm down, then palm up.','https://health.clevelandclinic.org/tennis-elbow-exercises'],
wrist:['Band wrist set, both directions','Move only the wrist and forearm. 1 or 2 × 12 each way.',''],
neck:['Neck reset','Tuck the chin straight back, hold 3 seconds. Then tuck and look up. 10 of each.','https://ijspt.scholasticahq.com/article/163525-the-effect-of-in-game-cervical-exercises-on-shoulder-internal-rotation-range-of-motion-and-external-rotator-strength-in-baseball-pitchers'],
open:['Open book','On your side, knees bent, open the top arm. 6 to 8 each side.','https://fitbod.me/exercises/open-book-stretch'],
thread:['Thread the needle','Hands and knees, reach under, then rotate up. 6 to 8 each side.','https://www.acefitness.org/resources/pros/expert-articles/7960/thoracic-mobility-exercises-to-address-shoulder-pain/?authorScope=174'],
bench:['Bench upper-back stretch','Elbows on a bench, sit the hips back, let the chest sink. 5 slow breaths, twice.','https://www.acefitness.org/resources/pros/expert-articles/7960/thoracic-mobility-exercises-to-address-shoulder-pain/?authorScope=174'],
roll:['Foam roll, upper back','Hips down, slow passes. 60 seconds.','https://us.humankinetics.com/blogs/excerpt/foam-rolling-exercise-for-the-upper-back'],
rlunge:['Reverse lunge, row and turn','Step back, row, turn toward the rowing arm. 3 × 8 each side.','https://www.acefitness.org/resources/everyone/exercise-library/345/lunge-to-single-arm-row/'],
flow:['90/90 hips and flow','Switch sides with control. 6 to 8 each way.','https://rehabhero.ca/exercise/9090-hip-switch'],
cossack:['Cossack squat','Sit into one hip, other leg straight. 2 or 3 × 6 each side.','https://www.strengthlog.com/cossack-squat/'],
partner:['Partner hip internal rotation','On the back, knee bent, a partner turns the foot outward. 3 × 20 seconds. Stop before a pinch.',''],
pigeon:['Pigeon','Chest up 15 seconds, chest down 15 seconds. Twice each side.',''],
kwmob:['Knee-to-wall rocks','Heel down, drive the knee to the wall over the little toe. 2 × 12 each side.',''],
calf:['Calf stretch, straight and bent knee','30 seconds each, twice.',''],
goblet:['Goblet squat, pause at the bottom','Heels down, 3-second pause. 3 × 6.','https://www.strengthlog.com/goblet-squat/'],
calfr:['Slow calf raise off a step','3 seconds down, full range. 3 × 10.',''],
reach:['Diagonal reaches','Stand on one leg and reach the other foot behind and across. 2 × 5 each side.',''],
sldl:['Single-leg hinge','Hips level, back leg long. 3 × 6 each side.',''],
stepd:['Slow step-down','Pelvis level, 3 seconds down. 3 × 6 each side.',''],
split:['Rear-foot-elevated split squat','Lean slightly forward to load the hip. 3 × 6 each side.',''],
side:['Side plank with top-leg lift','3 × 20 seconds each side.',''],
bander:['Rotation holds','Elbow at the side, push out without moving. 3 × 10 seconds, easy.',''],
sider:['Side-lying external rotation','Towel under the arm, lower for 3 seconds. 3 × 10.','https://www.strengthlog.com/lying-dumbbell-external-shoulder-rotation/'],
prone:['Prone Y raise','Thumbs up, no shrug. 2 × 10.','https://youtu.be/7NaNt-txiqc']};
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const today=()=>{const d=new Date;return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const nice=d=>d?new Date(d+'T12:00').toLocaleDateString(undefined,{month:'short',day:'numeric',year:d.slice(0,4)===today().slice(0,4)?undefined:'numeric'}):'';
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const mem={get(k){try{return JSON.parse(localStorage.getItem('pmt:'+k))}catch{return null}},set(k,v){try{localStorage.setItem('pmt:'+k,JSON.stringify(v))}catch{}}};
let demo=false,ready=false,conn='',P={},C={},SET={},file=null,made=null,sw=null,persisted=null,view='team',pid=null,edit=null,form=null,metric='tot_t',saving=false,open={},tmr;
const kit=()=>Math.max(2,SET.kit||4),ios=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const pitchers=()=>Object.values(P).filter(p=>!p.del).sort((a,b)=>a.code.localeCompare(b.code,undefined,{numeric:true}));
const active=()=>pitchers().filter(p=>!p.off);
const checks=id=>Object.values(C).filter(c=>c.p===id&&!c.del);
const toast=t=>{$('toast').textContent=t;clearTimeout(tmr);tmr=setTimeout(()=>$('toast').textContent='',3800)};
const fail=e=>toast(e?.name==='QuotaExceededError'?'Not saved. This device is out of storage space. Your entries are still here.':'Not saved. Try again. Your entries are still here.');
/* ---------- saving ---------- */
async function write(rows){if(!demo)await Store.put(rows);for(const[s,v]of rows)if(s==='pitchers')P[v.id]=v;else if(s==='checks')C[v.id]=v}
async function savePitcher(p){await write([['pitchers',{...p,mod:Date.now()}]]);after()}
async function saveCheck(c){const{old,...d}=c;await write([['checks',{...d,mod:Date.now()}]]);after()}
async function setting(o){const n={...SET,...o,id:'settings'};if(!demo)await Store.put([['meta',n]]);SET=n}
function after(){if(!demo){setting({changed:Date.now()}).catch(()=>{});if(!persisted)navigator.storage?.persist?.().then(x=>persisted=x).catch(()=>{})}}
/* ---------- views ---------- */
const NAV=[['team','Team'],['check','New check'],['tests','How to test'],['data','Backup and settings']];
function nav(){$('nav').innerHTML=NAV.map(([k,l])=>`<button data-go="${k}" ${view===k||(k==='team'&&(view==='p'||view==='edit'))?'aria-current="page"':''}>${l}</button>`).join('')}
function render(){nav();const m=$('main');
 const top=demo?`<div class="note warn row"><span style="flex:1 1 260px">Sample team. These pitchers and numbers are made up, and nothing you change here is saved.</span><button data-a="demo-off">Leave the sample</button></div>`:conn?`<div class="note warn">${E(conn)}</div>`:'';
 m.innerHTML=top+banner()+({team:vTeam,check:vCheck,tests:vTests,data:vData,p:vPitcher,edit:vEdit}[view]||vTeam)();
 if(view==='p')chart();if(view==='check')live()}
function go(v,id){view=v;if(id!==undefined)pid=id;const h=v==='p'?'p-'+pid:v;if(location.hash.slice(1)!==h)history.replaceState(null,'','#'+h);render();scrollTo(0,0)}
function banner(){if(sw)return'<div class="note row"><span style="flex:1 1 220px">A new version is ready.</span><button data-a="update">Update now</button></div>';if(demo||view!=='team')return'';
 if(ios&&!installed())return`<div class="note warn"><b>Add this to your Home Screen before you enter anyone.</b><ol><li>Open this page in Safari.</li><li>Tap Share, then Add to Home Screen.</li><li>Open it from the new icon and enter pitchers there.</li></ol><p>Safari can erase saved data after 7 days without a visit. The Home Screen app is not under that rule. The two keep separate records.</p></div>`;
 if(Object.keys(C).length&&(SET.changed||0)>(SET.backup||0)&&Date.now()-(SET.backup||SET.start||0)>7*864e5)return`<div class="note warn row"><span style="flex:1 1 240px"><b>${SET.backup?'Last backup was '+Math.floor((Date.now()-SET.backup)/864e5)+' days ago.':'No backup yet.'}</b> These records exist only on this device.</span><button data-go="data">Back up</button></div>`;return''}
function kitPick(){return`<div class="pick" role="group" aria-label="Equipment">${Object.entries(KIT).map(([k,x])=>`<button data-kit="${k}" class="${SET.kit&&kit()===+k?'on':''}" aria-pressed="${!!SET.kit&&kit()===+k}"><b>${x[0]}</b>${x[1]} <small>${x[2]}</small></button>`).join('')}</div>`}
function levelPick(){return`<div class="row" role="group" aria-label="Level">${[['hs','High school'],['col','College or pro']].map(([k,l])=>`<button data-level="${k}" class="${SET.level===k?'on':''}" aria-pressed="${SET.level===k}">${l}</button>`).join('')}</div>`}
function vTeam(){const L=active();
 if(!ready&&!demo)return'<p style="margin-top:24px">Loading your team…</p>';
 if(!demo&&!(SET.kit&&SET.level))return`<h2>What do you have to test with?</h2><p>Pick the best equipment you can count on every week. You can change this later, and nothing you saved is lost.</p>${kitPick()}<h2>Who do you work with?</h2>${levelPick()}<div class="row" style="margin-top:20px"><button data-a="demo">Look around with a sample team</button></div><p class="mute" style="margin-top:18px">Moving from another device? Set this up first, then use Backup and settings to bring in your file.</p>`;
 if(!L.length)return`<h2>Add your first pitcher</h2><p>Then run a full screen to set the baseline. Every later check is compared with it. Everything stays on this device.</p><div class="row" style="margin-top:14px"><button class="pri" data-a="add">Add a pitcher</button><button data-a="bulk">Add several at once</button><button data-a="demo">Look around with a sample team</button></div>`;
 const rows=L.map(p=>({p,A:analyse(checks(p.id))}));const w=r=>Math.max(...Object.values(r.A.areas).map(a=>RANK[a.st]));
 rows.sort((a,b)=>{const x=w(a),y=w(b);return(y>=3?y:0)-(x>=3?x:0)||0});
 const need=rows.filter(r=>w(r)>=3).length,due=rows.filter(r=>!r.A.last||days(r.A.last.date,today())>7).length;
 return`<div class="bar"><div><h2 style="margin:0">${need?`${need} of ${L.length} pitchers need a look`:`No new changes across ${L.length} pitcher${L.length>1?'s':''}`}</h2><p class="mute">${due?`${due} not checked in the last 7 days.`:'Everyone was checked in the last 7 days.'} Tap a row for details.</p></div><div class="row"><button data-a="add">Add pitcher</button><button class="pri" data-go="check">New check</button></div></div>
 <div class="board"><table><thead><tr><th>Pitcher</th>${Object.values(AREAS).map(a=>`<th>${a}</th>`).join('')}</tr></thead><tbody>${rows.map(({p,A})=>`<tr><td class="who"><button data-p="${E(p.id)}"><b>${E(p.code)}</b><small>${p.name?E(p.name)+'<br>':''}${p.hand==='L'?'Left':'Right'}, ${A.last?'last check '+nice(A.last.date):'no checks yet'}</small></button></td>${Object.keys(AREAS).map(a=>{const s=A.areas[a].st;return`<td><span class="c ${s}">${a==='sore'&&s==='retest'?'Sore':WORD[s]}</span></td>`}).join('')}</tr>`).join('')}</tbody></table></div>
 <p class="mute"><b>Changed</b> means two checks in a row moved past test error. <b>Retest</b> means one did. <b>Side gap</b> means a difference that studies or screens use as a marker, with no change from baseline. None of these predicts an injury for one pitcher.</p>
 ${pitchers().some(p=>p.off)?`<details><summary>Inactive pitchers</summary>${pitchers().filter(p=>p.off).map(p=>`<button class="link" data-p="${E(p.id)}">${E(p.code)}</button>`).join(' ')}</details>`:''}`}
function exList(ids,loose){return ids.filter(i=>!(loose&&i==='cross')).map(i=>{const x=EX[i];return`<li><b>${x[0]}.</b> ${x[1]}${x[2]?` <a href="${x[2]}">See it</a>`:''}</li>`}).join('')}
function planHtml(p,A){if(A.areas.sore.st==='stop')return'<div class="note bad"><b>Hold the prehab plan.</b> The last soreness score was 5 or more. The athletic trainer sees this pitcher first and decides what is safe.</div>';const U=[...new Set([...(p.keep||[]),...A.focus])].filter(a=>EV[a]);
 if(!U.length)return'<p>No area stands out. Keep the normal pre-throw and post-throw work.</p>';
 const pick=k=>[...new Set(U.flatMap(a=>EV[a][k]))];
 return`<p>Focus on <b>${U.map(a=>AREAS[a].toLowerCase()).join(' and ')}</b>. Two areas at a time keeps it doable.${A.later.length?` Next in line: ${A.later.map(a=>AREAS[a].toLowerCase()).join(', ')}.`:''}</p>
 ${[['Before throwing','pre'],['After throwing','post'],['Strength day, 3 days from a game outing','str']].map(([t,k])=>pick(k).length?`<h3>${t}</h3><ul>${exList(pick(k),p.loose)}</ul>`:'').join('')}
 ${U.map(a=>`<details><summary>What the research says: ${AREAS[a].toLowerCase()}</summary><p>${EV[a].ev}</p></details>`).join('')}
 ${SET.level==='hs'?'<p class="note">These doses were written for college and pro ages. For high school pitchers, start with about half the sets, use body weight or light bands, and let the athletic trainer set the rest.</p>':''}<p class="mute">Doses are starting points. The athletic trainer has the final say. Recheck in 2 weeks for motion and 4 to 6 weeks for strength.</p>`}
function vPitcher(){const p=P[pid];if(!p)return'<p style="margin-top:24px">That pitcher is not here. <button class="link" data-go="team">Back to team</button></p>';
 const A=analyse(checks(pid)),B={pro:'Pronator',sup:'Supinator',neu:'Neutral'},LG={hip:'Hip-led',knee:'Knee-led',bal:'Balanced'};
 const inj=Object.entries(p.inj||{}).filter(([,i])=>!i.del).sort((a,b)=>a[1].date<b[1].date?1:-1);
 const opt=[];for(const m of M)if(!m.pf&&m.a!=='info')for(const s of m.s){if(A.list.some(c=>val(c,m,s)!==null))opt.push([m.k+'_'+s,full(m,s)])}
 if(opt.length&&!opt.some(o=>o[0]===metric))metric=opt[0][0];
 const recentLeg=inj.find(([,i])=>i.area==='Leg'||i.area==='Trunk or back');
 const prepost=postThrow(A.list);
 return`<div class="bar"><div><button class="link" data-go="team">Team</button><h2 style="margin:0;font-size:40px">${E(p.code)}</h2><p class="mute">${[p.name,p.hand==='L'?'Left-handed':'Right-handed',p.role,B[p.bias]&&B[p.bias]+' bias',LG[p.leg]&&LG[p.leg]+' back leg',p.loose&&'Loose-jointed'].filter(Boolean).map(E).join(', ')}</p></div><div class="row"><button data-a="edit">Edit profile</button><button class="pri" data-a="check-p">New check</button></div></div>
 ${!A.list.length?'<p>No checks yet. Start with a full screen to set the baseline.</p>':!A.list.some(c=>c.base)?'<div class="note warn">No baseline yet. Run a full screen, or open a check below and mark it as the baseline.</div>':''}
 <div class="two"><section><h2>What we see</h2>${A.F.length?A.F.map(f=>`<div class="f"><span class="tag ${f.st}">${f.area==='sore'&&f.st==='retest'?'Sore':WORD[f.st]}</span> <b>${AREAS[f.area]}</b><p>${E(f.text)}</p><small>${nice(f.date)}</small></div>`).join(''):A.list.length?'<p>Everything is within test error of the baseline.</p>':''}
 ${A.shift?`<div class="note">${E(A.shift)}</div>`:''}
 ${A.chain?`<div class="note warn"><b>Order of change.</b> ${AREAS[A.chain.l.area]} moved first (${nice(A.chain.l.first)}), then ${AREAS[A.chain.a.area].toLowerCase()} ${A.chain.d} days later. That order fits overcompensation. It does not prove it, so treat both.</div>`:''}
 ${recentLeg?`<div class="note"><b>Past ${E(recentLeg[1].area.toLowerCase())} injury.</b> Pros with a leg or trunk injury had about 2.6 times the hazard of a later arm injury. Ease the throwing build-up.</div>`:''}
 ${prepost?`<h3>Last throwing day, ${nice(prepost.date)}</h3><p>${E(prepost.t)}</p>`:''}</section>
 <section><h2>Prehab focus</h2>${planHtml(p,A)}</section></div>
 ${opt.length?`<h2>Trend</h2><label for="metric">Measure</label><select id="metric" style="max-width:460px">${opt.map(([k,l])=>`<option value="${k}" ${k===metric?'selected':''}>${l}</option>`).join('')}</select><svg id="chart" role="img" aria-label="Trend for the chosen measure"></svg><p class="mute" id="cap"></p>`:''}
 <h2>Checks</h2>${A.list.length?`<table class="t"><thead><tr><th>Date</th><th>Check</th><th>Phase</th><th></th></tr></thead><tbody>${[...A.list].reverse().slice(0,open.all?999:12).map(c=>`<tr><td>${nice(c.date)}</td><td>${TYPES[c.type]?.[0]||''}${c.base?' <span class="tag">Baseline</span>':''}${c.note?`<br><small>${E(c.note)}</small>`:''}</td><td>${E(c.phase||'')}</td><td><button data-open="${E(c.id)}">Open</button></td></tr>`).join('')}</tbody></table>${A.list.length>12&&!open.all?'<button data-a="all" style="margin-top:10px">Show all checks</button>':''}`:'<p class="mute">Nothing yet.</p>'}
 <h2>Injury log</h2><p class="mute">Log every time-loss injury. After a season or two, this is what lets you test which changes came first on your own staff.</p>
 ${inj.map(([i,x])=>`<div class="f row"><span style="flex:1 1 200px"><b>${E(x.area)}</b>, ${nice(x.date)}, ${E(x.days||0)} days missed${x.note?'. '+E(x.note):''}</span><button data-injdel="${E(i)}">Remove</button></div>`).join('')}
 <details><summary>Add an injury</summary><div class="grid"><label>Date<input type="date" id="i-date" value="${today()}"></label><label>Area<select id="i-area">${INJ.map(x=>`<option>${x}</option>`).join('')}</select></label><label>Days missed<input id="i-days" inputmode="numeric"></label><label>Note<input id="i-note"></label></div><button class="pri" data-a="inj" style="margin:12px 0">Save injury</button></details>`}
function postThrow(list){const g=[...list].reverse().find(c=>c.type==='g');if(!g)return null;const i=list.indexOf(g),out=[];
 const pre=[...list].slice(0,i).reverse().find(c=>c.type!=='g'&&days(c.date,g.date)<=7);const n=list.slice(i+1).find(c=>c.type!=='g');
 for(const [k,s] of [['ir','t'],['tot','t'],['fl','t'],['ee','t']]){const m=BY[k],a=pre&&val(pre,m,s),b=val(g,m,s);if(!num(a)||!num(b))continue;const l=loss(m,a,b);let x=`${m.l} ${l>0?'lost':l<0?'gained':'held'}${l?' '+r1(Math.abs(l))+'°':''}`;const z=n&&val(n,m,s);if(l>0&&num(z))x+=loss(m,a,z)<need(m,a)?' and was back to its pre-throw level by '+nice(n.date):' and was still down on '+nice(n.date);out.push(x)}
 const pc=val(g,BY.pc,'');return{date:g.date,t:(num(pc)?pc+' pitches. ':'')+(out.length?out.join('. ')+'.':'No motion was measured before and after.')+' A drop right after throwing is normal. What matters is whether it comes back.'}}
function chart(){const v=$('chart');if(!v)return;const i=metric.lastIndexOf('_'),m=BY[metric.slice(0,i)],s=metric.slice(i+1),R=readings(order(checks(pid)),m,s).filter(r=>num(r.x));const W=v.clientWidth||600,H=270,L=44,Rr=16,T=16,Bm=30;
 const bl=[...R].reverse().find(r=>r.b!==null)?.b??R.find(r=>r.base)?.x??null,nd=bl!==null&&m.a!=='sore'?need(m,bl):0;
 let lo=Math.min(...R.map(r=>r.x),bl!==null&&nd?bl-nd:1/0),hi=Math.max(...R.map(r=>r.x),bl!==null&&nd?bl+nd:-1/0);if(hi-lo<4){hi+=2;lo-=2}const pad=(hi-lo)*.1;lo-=pad;hi+=pad;if(m.a==='sore'){lo=0;hi=10}
 const t0=Date.parse(R[0].date),t1=Math.max(Date.parse(R.at(-1).date),t0+864e5),X=d=>L+(Date.parse(d)-t0)/(t1-t0)*(W-L-Rr),Y=y=>T+(hi-y)/(hi-lo)*(H-T-Bm);
 let h='';for(let q=0;q<4;q++){const y=lo+(hi-lo)*q/3;h+=`<line x1="${L}" x2="${W-Rr}" y1="${Y(y)}" y2="${Y(y)}" stroke="var(--line)"/><text x="${L-6}" y="${Y(y)+4}" text-anchor="end">${Math.round(y)}</text>`}
 if(bl!==null&&nd)h+=`<rect x="${L}" width="${W-L-Rr}" y="${Y(bl+nd)}" height="${Y(bl-nd)-Y(bl+nd)}" fill="var(--soft)"/><line x1="${L}" x2="${W-Rr}" y1="${Y(bl)}" y2="${Y(bl)}" stroke="var(--mute)" stroke-dasharray="5 5"/>`;
 const F=R.filter(r=>r.type!=='g');h+=`<path fill="none" stroke="var(--go)" stroke-width="3" stroke-linejoin="round" d="${F.map((r,j)=>(j?'L':'M')+X(r.date)+' '+Y(r.x)).join('')}"/>`;
 h+=R.map(r=>r.type==='g'?`<circle cx="${X(r.date)}" cy="${Y(r.x)}" r="5" fill="var(--bg)" stroke="var(--mute)" stroke-width="2"/>`:`<circle cx="${X(r.date)}" cy="${Y(r.x)}" r="${r.bad?7:5}" fill="${r.bad?'var(--act)':'var(--go)'}"/>`).join('');
 const e=R.at(-1);h+=`<text x="${L}" y="${H-8}">${nice(R[0].date)}</text>`+(R.length>1?`<text x="${W-Rr}" y="${H-8}" text-anchor="end">${nice(e.date)}</text>`:'');v.innerHTML=h;
 $('cap').textContent=`Latest ${r1(e.x)}${m.u}.`+(nd?` Dashed line is the baseline (${r1(bl)}${m.u}). The shaded band is normal test error, ${r1(nd)}${m.u} each way. Large red dots are past it. Open dots were taken after throwing.`:'')}
const ro=new ResizeObserver(()=>{if(view==='p'&&$('chart'))chart()});ro.observe($('main'));
/* ---------- check form ---------- */
function newForm(type,p){return{id:uid(),p:p||active()[0]?.id||'',type:type||mem.get('type')||'f',date:today(),phase:mem.get('phase')||'',by:mem.get('by')||'',note:'',base:null,v:{}}}
const mlist=t=>{const L=tests(t,kit());return form?.old?M.filter(m=>L.includes(m)||m.tiers.includes(t)&&m.s.some(s=>form.v[s?m.k+'_'+s:m.k]!=null)):L};
const isBase=()=>form.base!==null?form.base:form.type==='f'&&!checks(form.p).some(c=>c.base&&c.id!==form.id);
function vCheck(){if(!active().length)return'<h2>Add a pitcher first</h2><button class="pri" data-a="add">Add a pitcher</button>';
 form??=newForm();if(!P[form.p]||P[form.p].del)form.p=active()[0].id;let area='';
 const body=mlist(form.type).map(m=>{const nm=m.a==='info'||m.a==='sore'?'Soreness':AREAS[m.a],hd=nm!==area?`${area?'</fieldset>':''}<fieldset><legend>${area=nm}</legend>`:'';
  const cell=s=>{const k=s?m.k+'_'+s:m.k,x=form.v[k];return m.pf?`<div><label>${lab(m,s)}</label><div class="row" style="flex-wrap:nowrap;gap:6px">${[['p','Pass'],['f','Fail']].map(([q,l])=>`<button style="flex:1;padding:0 6px" class="${x===q?'on':''}" aria-pressed="${x===q}" data-pf="${k}:${q}">${l}</button>`).join('')}</div></div>`
   :`<div><label for="v-${k}">${lab(m,s)||'Score'}${m.u?' ('+m.u.trim()+')':''}</label><input id="v-${k}" data-v="${k}" inputmode="decimal" autocomplete="off" value="${x??''}"><div class="now" id="n-${k}"></div></div>`};
  return hd+`<div class="m"><div class="n"><b>${m.l}</b><button class="link" data-how="${m.k}" aria-expanded="${!!open[m.k]}">How to</button></div>${m.s.map(cell).join('')}${open[m.k]?`<div class="how">${m.how}</div>`:''}</div>`}).join('')+'</fieldset>';
 const ex=checks(form.p).some(c=>c.id===form.id);
 return`<div class="bar"><h2 style="margin:0">${ex?'Edit check':'New check'}</h2>${ex?'<button data-a="delcheck">Delete this check</button>':''}</div>
 <div class="row" role="group" aria-label="Kind of check">${Object.entries(TYPES).map(([k,[l]])=>`<button class="${form.type===k?'on':''}" aria-pressed="${form.type===k}" data-type="${k}">${l}</button>`).join('')}</div><p class="mute">${TYPES[form.type][1]} Leave blank anything you did not test.</p>
 <div class="grid"><label>Pitcher<select id="f-p" ${ex?'disabled':''}>${[...active(),...(P[form.p]?.off?[P[form.p]]:[])].map(p=>`<option value="${E(p.id)}" ${p.id===form.p?'selected':''}>${E(p.code)}</option>`).join('')}</select></label><label>Date<input type="date" id="f-date" max="${today()}" value="${form.date}" ${ex?'disabled':''}></label><label>Time of year<select id="f-phase"><option value="">Choose</option>${PHASES.map(x=>`<option ${x===form.phase?'selected':''}>${x}</option>`).join('')}</select></label><label>Tested by (initials)<input id="f-by" maxlength="12" value="${E(form.by)}"></label></div>
 <p class="mute">Use the same tester, position and time of day whenever you can. The throwing side is the ${P[form.p]?.hand==='L'?'left arm, and the back leg is the left leg':'right arm, and the back leg is the right leg'}.</p>
 ${body}<label style="margin-top:18px">Note<textarea id="f-note">${E(form.note)}</textarea></label>
 ${form.type==='g'||form.type==='r'?'':`<label class="ck"><input type="checkbox" id="f-base" ${isBase()?'checked':''}>Use this as the baseline from now on</label><p class="mute">Test baselines fresh, at least 3 days after a hard outing. Resetting it too often hides slow losses. Fall start and back from summer are good times.</p>`}
 <div class="save row"><button class="pri" data-a="save">Save</button>${ex?'':'<button data-a="savenext">Save and go to next pitcher</button>'}<span class="mute" id="count"></span></div>`}
function live(){if(!form)return;const list=order([...checks(form.p).filter(c=>c.id!==form.id),{...form,ts:form.ts||Date.now(),base:false}]),i=list.findIndex(c=>c.id===form.id);
 for(const m of mlist(form.type)){if(m.pf)continue;for(const s of m.s){const k=s?m.k+'_'+s:m.k,el=$('n-'+k);if(!el)continue;const x=form.v[k];let t='',w=false;
  if(num(x)){if(x<0||x>m.max){t=`Check this. Expected 0 to ${m.max}.`;w=true}else if(m.a==='sore'){w=x>=5;t=w?'No throwing. See the trainer.':x>=3?'Warm up, ask again':''}else if(m.mdc||m.pct){const bs=baseFor(list,i,m,s);if(bs){const b=val(bs,m,s),l=loss(m,b,x);w=l>=need(m,b);t=w?(form.type==='g'?`${r1(l)}${m.u} worse than baseline`:`Baseline ${r1(b)}. Measure again.`):`Baseline ${r1(b)}`}}}
  el.textContent=t;el.className='now'+(w?' w':'')}}
 const n=Object.values(form.v).filter(x=>x!==null&&x!==undefined).length;if($('count'))$('count').textContent=n?n+' entered':''}
function parse(s){s=s.trim().replace(',','.');if(!s)return null;const x=Number(s);return isFinite(x)?x:NaN}
async function save(next){if(saving||!form)return;const allowed=new Set(mlist(form.type).flatMap(m=>m.s.map(s=>s?m.k+'_'+s:m.k))),v={};
 for(const k in form.v){const x=form.v[k];if(!allowed.has(k))continue;if(Number.isNaN(x))return bad(k,'That is not a number.');const m=BY[k.split('_')[0]];if(num(x)&&(x<0||x>m.max))return bad(k,`${m.l} should be 0 to ${m.max}.`);if(x!==null)v[k]=x}
 if(!Object.values(v).some(x=>x!==null))return toast('Enter at least one result first.');if(!form.date||form.date>today())return toast('Pick a date that is today or earlier.');
 saving=true;const c={id:form.id,p:form.p,type:form.type,date:form.date,phase:form.phase,by:form.by.trim(),note:form.note.trim(),base:!['g','r'].includes(form.type)&&isBase(),v,ts:form.ts||Date.now()};
 const t=form.type,cur=form.p;try{await saveCheck(c);mem.set('type',t);mem.set('phase',form.phase);mem.set('by',form.by);mem.set('draft',null);
  toast(`Saved for ${P[cur].code}.`);const L=active(),j=L.findIndex(p=>p.id===cur),n=next&&L[j+1];if(n){form=newForm(t,n.id);form.phase=c.phase;form.by=c.by;form.date=c.date;saving=false;go('check')}else{if(next)toast('Saved. That was the last pitcher.');form=null;saving=false;go('p',cur)}}
 catch(e){saving=false;fail(e)}}
function bad(k,t){toast(t);$('v-'+k)?.focus()}
/* ---------- profile, tests, data ---------- */
function vEdit(){const p=edit,sel=(id,o,v)=>`<select id="${id}">${o.map(([k,l])=>`<option value="${k}" ${k===(v||'')?'selected':''}>${l}</option>`).join('')}</select>`;
 if(p.bulk)return`<h2>Add several pitchers</h2><p>One per line. Put a comma and L after left-handers. For example: P07, L</p><label for="b-list">Codes</label><textarea id="b-list" style="min-height:220px"></textarea><div class="row" style="margin-top:14px"><button class="pri" data-a="savebulk">Add them</button><button data-go="team">Cancel</button></div>`;
 return`<h2>${P[p.id]?'Edit profile':'Add a pitcher'}</h2><div class="grid"><label>Code or initials<input id="e-code" maxlength="20" value="${E(p.code)}"></label><label>Full name (optional)<input id="e-name" maxlength="60" autocomplete="off" value="${E(p.name)}"></label><label>Throws${sel('e-hand',[['R','Right'],['L','Left']],p.hand)}</label><label>Role${sel('e-role',[['','Not set'],['Starter','Starter'],['Reliever','Reliever'],['Two-way','Two-way']],p.role)}</label><label>Forearm bias${sel('e-bias',[['','Not set'],['pro','Pronator'],['neu','Neutral'],['sup','Supinator']],p.bias)}</label><label>Back-leg style${sel('e-leg',[['','Not set'],['hip','Hip-led (sits back)'],['bal','Balanced'],['knee','Knee-led (knee drives forward)']],p.leg)}</label></div>
 <p class="mute">The code is used everywhere. A full name stays on this device, is left out of spreadsheets, and goes in a backup only if you allow it. See How to test for how to judge forearm bias and back-leg style.</p>
 <label class="ck"><input type="checkbox" id="e-loose" ${p.loose?'checked':''}>Loose-jointed (Beighton 5 or more). Leaves out the cross-body stretch.</label>
 <fieldset><legend style="font-size:20px">Always keep in the prehab plan</legend><div class="grid">${Object.keys(EV).map(a=>`<label class="ck"><input type="checkbox" data-keep="${a}" ${(p.keep||[]).includes(a)?'checked':''}>${AREAS[a]}</label>`).join('')}</div></fieldset>
 ${P[p.id]?`<label class="ck"><input type="checkbox" id="e-off" ${p.off?'checked':''}>Inactive. Keeps the record but hides the pitcher from the team board.</label>`:''}
 <div class="row" style="margin-top:14px"><button class="pri" data-a="saveprof">Save</button><button data-a="cancel">Cancel</button>${P[p.id]?`<button data-a="delp">${open.del?'Tap again to remove this pitcher':'Remove pitcher'}</button>`:''}</div>`}
function vTests(){let a='';return`<h2>Equipment levels</h2><p>You are set to <b>${KIT[kit()][0].toLowerCase()}</b>. Each level includes the ones above it.</p><table class="t"><thead><tr><th>Level</th><th>Need</th><th>Tests in a full screen</th></tr></thead><tbody>${Object.entries(KIT).map(([k,x])=>`<tr><td><b>${x[0]}</b></td><td>${x[1]}</td><td>${tests('f',+k).filter(m=>+k===2||m.q===+k).filter(m=>m.a!=='sore').map(m=>m.l).join(', ')}</td></tr>`).join('')}</tbody></table><p class="mute">The coach screen is the Arm Care Screen, three pass or fail tests for days with no athletic trainer. In its studies, coaches agreed closely with each other and caught 85 to 89% of players who had a deficit. That is finding deficits, not predicting injuries.</p><h2>How to test</h2><p>Position matters more than the tool. A phone level works for every angle if you use it the same way each time.</p><p class="note"><b>Check your phone level first.</b> On an iPhone, open Measure and tap Level. Lay the long edge along a door frame, then turn it slowly past 45° and past 90°. If the number starts over, use a free goniometer app for the big angles, such as shoulder rotation.</p>
 ${M.filter(m=>m.how&&m.a!=='info'&&(inKit(m,kit())||m.tiers.includes('c'))).sort((x,y)=>Object.keys(AREAS).indexOf(x.a)-Object.keys(AREAS).indexOf(y.a)).map(m=>{const h=m.a!==a?`<h3>${AREAS[a=m.a]}</h3>${EV[a]?`<p class="mute">${EV[a].ev}</p>`:''}`:'';return h+`<details><summary>${m.l}</summary><p>${m.how}</p><p class="mute">${m.mdc?`Counts as a real change at ${m.mdc}${m.u||''} or more.`:m.pct?`Counts as a real change at ${m.pct}% or more.`:''} Used in: ${[...m.tiers].filter(t=>!m.lo||t==='c').map(t=>TYPES[t][0].toLowerCase()).join(', ')}.</p></details>`}).join('')}
 <h3>Forearm bias: pronator or supinator</h3><p>There is no agreed test. Use three signs and call it only when two agree.</p><ul><li><b>Ball flight.</b> High fastball spin efficiency and an easy changeup point to a pronator. Natural cut or gyro and an easy slider or sweeper point to a supinator.</li><li><b>Strength.</b> Compare palm-down and palm-up finger force. A clear drop with the palm up points to a pronator.</li><li><b>Feel.</b> Ask which pitch came first and which one never did.</li></ul>
 <h3>Back-leg style: glute or quad</h3><p>No test is validated for pitchers, and we found no study that ties either style to injury. Use two things together: the hip to knee strength ratio from the full screen, and video. Film a slow single-leg squat and the delivery from the open side. Hip-led: hips move back first, trunk leans, shin stays close to vertical. Knee-led: the knee travels past the toes first and the trunk stays tall. Use it to pick exercises, not to grade risk.</p>
 <h3>Posture</h3><p>Resting posture did not separate injured from healthy pros. Write anything striking in the note, and track the motion tests instead.</p>`}
function vData(){const n=pitchers().length,c=Object.values(C).filter(x=>!x.del).length,inp=(id,l,x='')=>`<label for="${id}">${l}</label><input id="${id}" ${x}>`;
 return`<h2>Back up this device</h2><p>${n} pitcher${n===1?'':'s'} and ${c} check${c===1?'':'s'} are stored on this device and nowhere else. If the app is deleted, the browser data is cleared or the device is lost, they are gone unless you have a backup.</p><p class="mute">${SET.backup?'Last backup made '+new Date(SET.backup).toLocaleString()+'.':'No backup made yet.'} ${persisted?'This device has agreed not to clear the app to free up space.':'This device could clear the app if it runs very low on space.'}</p>
 <div class="grid" style="max-width:640px"><div>${inp('bk-1','Passphrase (12 characters or more)','type="password" autocomplete="new-password"')}</div><div>${inp('bk-2','Same passphrase again','type="password" autocomplete="new-password"')}</div></div>
 <label class="ck"><input type="checkbox" id="bk-names">Include full names</label><p class="mute">The file is locked with the passphrase. Nobody can open it without that, including us, so keep it somewhere safe.</p>
 <div class="row"><button class="pri" data-a="seal">Make a locked backup</button><span id="made">${made?`<button data-a="savefile">Save ${E(made.name)}</button>`:''}</span></div>
 <h2>Bring in a file</h2><p>Use this to move to a new device, or to combine two trainers' records. Nothing is replaced until you see what will change and confirm.</p><input type="file" id="in-file" aria-label="Backup file" accept=".json,application/json" style="max-width:460px"><div id="in-box">${inBox()}</div>
 <details><summary>How two devices stay in step</summary><p>They don't do it on their own. Each device keeps its own records. Pick one device as the main one. Once a week, make a locked backup on each other device, send it to the main one (AirDrop works without the internet) and bring it in there. The newest edit of each record wins, and bringing in the same file twice is safe. To get the full set back on the other devices, do the same in reverse.</p></details>
 <h2>Spreadsheet</h2><p>One row per result, with codes only. Notes are left out because they can name people. It is not locked, and dates and injuries can still point to a player, so treat it as a health record.</p><button data-a="csv">Make a spreadsheet file</button>
 <h2>Equipment</h2>${kitPick()}<h3>Level</h3>${levelPick()}
 <h2>When to test</h2><table class="t"><thead><tr><th>When</th><th>Check</th></tr></thead><tbody>${[['Fall start, before preseason, midseason, leaving for summer, back from summer','Full screen'],['Once a week, same day, before throwing','Weekly check'],['Game or bullpen day, before warm-up','Before throwing'],['Within 30 minutes of the last pitch','After throwing'],['No trainer available','Coach screen']].map(r=>`<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join('')}</tbody></table>
 <h2>What this can and can't do</h2><p>It can show when a pitcher has moved away from their own normal, and what moved first. It cannot say who will get hurt, so there is no risk score. The change limits come from published test error where we found it, and from our judgment for flexion, horizontal adduction, elbow, neck, upper back, hips, pelvis tilt and strength.</p>
 <h2>Privacy</h2><ul><li>The app sends nothing you enter anywhere. It has no accounts, no server and no tracking.</li><li>Anyone who can unlock this device can read the records. Use a device passcode and don't share it with players.</li><li>Keeping data offline does not by itself make a program HIPAA or FERPA compliant. Ask your school who may hold these records and for how long.</li><li>For players under 18, ask your school about parent permission.</li></ul>
 <h2>Sample team</h2><button data-a="${demo?'demo-off':'demo'}">${demo?'Leave the sample':'Look around with a sample team'}</button>
 ${demo?'':`<h2>Erase this device</h2><p>Removes every pitcher and check from this device. Make a backup first. Type ERASE to confirm.</p><div class="row"><input id="wipe" aria-label="Type ERASE to confirm" autocomplete="off" style="max-width:180px"><button class="danger" data-a="wipe">Erase everything</button></div>`}`}
function inBox(){if(!file)return'';if(file.err)return`<div class="note bad">${E(file.err)}</div>`;
 if(!file.data)return`<div class="note"><label for="in-pass">Passphrase for this file</label><div class="row"><input id="in-pass" type="password" autocomplete="off" style="max-width:300px"><button class="pri" data-a="unlock">Unlock</button></div></div>`;
 const m=mergePlan(P,C,file.data,file.byCode);return`<div class="note"><b>Ready to bring in</b><ul><li>${m.added.length} new pitcher${m.added.length===1?'':'s'}${m.added.length?': '+m.added.map(E).join(', '):''}</li><li>${m.fresh} new check${m.fresh===1?'':'s'}, ${m.newer} updated</li>${m.matched.length?`<li>Same code and throwing hand as a pitcher here: ${m.matched.map(E).join(', ')}</li>`:''}${m.renamed.map(([x,y])=>`<li>${E(x)} is already in use here, so it comes in as ${E(y)}</li>`).join('')}</ul>${m.matched.length||!file.byCode?`<label class="ck"><input type="checkbox" id="in-code" ${file.byCode?'checked':''}>Treat matching codes as the same pitcher</label>`:''}<div class="row"><button class="pri" data-a="merge">Bring it in</button><button data-a="nofile">Cancel</button></div></div>`}
async function saveFile(){if(!made)return;const f=new File([made.data],made.name,{type:made.type}),done=()=>{if(made?.backup)setting({backup:made.at}).catch(()=>{});made=null;if(view==='data')render()};
 if(navigator.maxTouchPoints>0&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});done();toast('File saved or sent.')}catch(e){if(e.name!=='AbortError')link(f,done)}}else link(f,done)}
function link(f,done){const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);done();toast('Check your downloads for '+f.name+'.')}
function csv(){const q=x=>{x=String(x??'');if(/^[=+\-@\t\r]/.test(x))x="'"+x;return'"'+x.replace(/"/g,'""')+'"'};const rows=[['Pitcher','Throws','Date','Check','Time of year','Baseline','Tested by','Area','Measure','Side','Result','Unit']];
 for(const p of pitchers())for(const c of order(checks(p.id)))for(const m of M)for(const s of m.s){const x=val(c,m,s);if(x!==null)rows.push([p.code,p.hand,c.date,TYPES[c.type]?.[0],c.phase,c.base?'Yes':'',c.by,AREAS[m.a]||'Workload',m.l,lab(m,s),x==='p'?'Pass':x==='f'?'Fail':r1(x),(m.u||'').trim()])}
 return'\ufeff'+rows.map(r=>r.map(q).join(',')).join('\r\n')}
/* ---------- made-up sample ---------- */
function sample(){const p={},l={},D=n=>{const d=new Date;d.setDate(d.getDate()-n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
 const B={er_t:118,er_n:107,ir_t:44,ir_n:56,fl_t:174,fl_n:176,had_t:18,had_n:24,ee_t:3,ee_n:0,pro_t:84,pro_n:86,sup_t:92,sup_n:94,nr_t:76,nr_n:78,ts_t:54,ts_n:52,hi_b:34,hi_f:36,he_b:38,he_f:36,hx_b:'p',hx_f:'p',kw_b:11,kw_f:11.5,dr_b:'p',dr_f:'p',se_t:38,se_n:37,si_t:46,si_n:44,sc_t:30,sc_n:30,ha_b:52,ha_f:50,hs_b:88,hs_f:85,ks_b:110,ks_f:114,ff_p:33,ff_s:31,grip_t:118,grip_n:110,sosh:0,soel:0};
 const W=['er_t','er_n','ir_t','ir_n','fl_t','fl_n','nr_t','nr_n','ts_t','ts_n','hi_b','hi_f','kw_b','kw_f','se_t','se_n','sosh','soel'];
 const mk=(id,code,hand,extra,off,drift)=>{p[id]={id,code,hand,...extra};const s={};const bv={...B,...off};s[id+0]={p:id,type:'f',date:D(84),phase:'Fall start',base:true,by:'AT',note:'',v:bv,ts:1};
  [63,49,35,28,21,14,7,1].forEach((d,i)=>{const v={};for(const k of W){const jit=/^(so|kw)/.test(k)?0:((i*7+k.length*3+k.charCodeAt(0)+id.charCodeAt(1))%5)-2;v[k]=bv[k]+jit+(drift[k]?.[i]||0)}s[id+(i+1)]={p:id,type:'w',date:D(d),phase:'Winter lifting',by:'AT',note:'',v,ts:i+2}});l[id]={id,p:id,s}};
 mk('s1','P01','R',{role:'Starter',bias:'pro',leg:'hip'},{}, {hi_b:[0,0,-6,-10,-12,-12,-13,-12],ir_t:[0,0,0,0,-3,-9,-10,-11],sosh:[0,0,0,0,1,2,2,3]});
 mk('s2','P02','L',{role:'Reliever',bias:'sup',leg:'knee'},{kw_b:8,kw_f:11.5},{});
 mk('s3','P03','R',{role:'Starter'},{fl_t:164},{fl_t:[0,0,0,0,0,0,0,-11]});
 mk('s4','P04','R',{role:'Reliever',bias:'neu'},{},{});
 mk('s5','P05','L',{role:'Starter',loose:true},{er_t:128,er_n:117},{se_t:[0,0,0,0,-2,-5,-8,-9]});
 mk('s6','P06','R',{role:'Two-way'},{},{soel:[0,0,0,0,0,1,2,5]});
 l.s1.s.g={p:'s1',type:'g',date:D(4),phase:'Winter lifting',by:'AT',note:'Bullpen',v:{pc:35,ir_t:28,er_t:117,fl_t:170,ee_t:6,sosh:3,soel:1},ts:20};const c={};for(const L of Object.values(l))for(const[i,x]of Object.entries(L.s))c[L.p+'-'+i]={...x,id:L.p+'-'+i,mod:x.ts};for(const x of Object.values(p))x.mod=1;return[p,c]}
/* ---------- events ---------- */
const real={};
const keepForm=()=>{if(form&&!demo)mem.set('draft',Object.keys(form.v).length?form:null)};
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.go){if(d.go==='check'&&form?.old)form=null;return go(d.go)}if(d.p)return go('p',d.p);
 if(d.kit||d.level){try{await setting(d.kit?{kit:+d.kit,start:SET.start||Date.now()}:{level:d.level,start:SET.start||Date.now()});const y=scrollY;render();scrollTo(0,y)}catch(x){fail(x)}return}
 if(d.type){form.type=d.type;return render()}
 if(d.how){open[d.how]=!open[d.how];const y=scrollY;render();scrollTo(0,y);return}
 if(d.pf){const[k,q]=d.pf.split(':');form.v[k]=form.v[k]===q?null:q;keepForm();for(const x of b.parentNode.children){const on=x.dataset.pf===k+':'+form.v[k];x.className=on?'on':'';x.setAttribute('aria-pressed',on)}return live()}
 if(d.open){const c=checks(pid).find(c=>c.id===d.open);if(c){form={phase:'',by:'',note:'',...structuredClone(c),base:!!c.base,old:true};go('check')}return}
 if(d.injdel){const p=structuredClone(P[pid]);p.inj[d.injdel]={del:true,mod:Date.now()};try{await savePitcher(p);render()}catch(x){fail(x)}return}
 const a=d.a;if(!a)return;
 if(a==='demo'){Object.assign(real,{P,C});[P,C]=sample();made=file=null;demo=true;form=null;return go('team')}
 if(a==='demo-off'){demo=false;P=real.P;C=real.C;made=file=null;form=null;pid=null;return go('team')}
 if(a==='add'){edit={id:uid(),code:'',hand:'R'};return go('edit')}if(a==='bulk'){edit={bulk:1};return go('edit')}
 if(a==='edit'){edit=structuredClone(P[pid]);open.del=false;return go('edit')}if(a==='cancel')return P[edit.id]?go('p',edit.id):go('team');
 if(a==='check-p'){form=newForm(null,pid);form.type=checks(pid).length?(mem.get('type')||'w'):'f';return go('check')}
 if(a==='all'){open.all=true;return render()}if(a==='save')return save(false);if(a==='savenext')return save(true);if(a==='update'){sw.postMessage('go');return}if(a==='savefile')return saveFile();if(a==='nofile'){file=null;return render()}
 if(a==='csv'){made={name:'pitcher-mobility-'+today()+'.csv',type:'text/csv',data:csv()};return saveFile()}
 b.disabled=true;try{
 if(a==='seal'){const p=$('bk-1').value;if(p.length<12){b.disabled=false;return toast('Use at least 12 characters.')}if(p!==$('bk-2').value){b.disabled=false;return toast('The two passphrases don\'t match.')}
  const names=$('bk-names').checked,at=Date.now(),Q=Object.fromEntries(Object.entries(P).map(([i,x])=>[i,names?x:{...x,name:''}]));b.textContent='Locking…';made={name:'pitcher-mobility-backup-'+today()+'.json',type:'application/json',backup:!demo,at,data:await Lock.seal({pitchers:Q,checks:C},p)};render();toast('Locked. Now tap Save.');return $('made').querySelector('button')?.focus()}
 if(a==='unlock'){try{const d=Clean.file(await Lock.open(file.raw,$('in-pass').value));if(!d)throw 0;file={data:d,byCode:true};render()}catch{b.disabled=false;toast('That passphrase does not open this file.')}return}
 if(a==='merge'){const m=mergePlan(P,C,file.data,file.byCode);await write(m.rows);after();file=null;toast('Brought in '+m.fresh+' new checks.');return go('team')}
 if(a==='wipe'){if($('wipe').value.trim()!=='ERASE'){b.disabled=false;return toast('Type ERASE first.')}await Store.wipe();try{for(const k of Object.keys(localStorage))if(k.startsWith('pmt:'))localStorage.removeItem(k)}catch{}P={};C={};SET={};form=null;made=file=null;toast('Everything on this device was erased.');return go('team')}
 if(a==='saveprof'){const code=$('e-code').value.trim();if(!code){b.disabled=false;return toast('Enter a code or initials.')}if(pitchers().some(p=>p.id!==edit.id&&p.code.toLowerCase()===code.toLowerCase())){b.disabled=false;return toast('Another pitcher already uses that code.')}
  const p={...edit,code,name:$('e-name').value.trim(),hand:$('e-hand').value,role:$('e-role').value,bias:$('e-bias').value,leg:$('e-leg').value,loose:$('e-loose').checked,off:$('e-off')?.checked||false,keep:[...document.querySelectorAll('[data-keep]:checked')].map(x=>x.dataset.keep)};await savePitcher(p);toast('Saved.');return go('p',p.id)}
 if(a==='savebulk'){const seen=new Set(pitchers().map(p=>p.code.toLowerCase()));let n=0;for(const ln of $('b-list').value.split('\n')){const[c,h]=ln.split(',').map(x=>x.trim());if(!c||seen.has(c.toLowerCase()))continue;seen.add(c.toLowerCase());await savePitcher({id:uid(),code:c.slice(0,20),hand:/^l/i.test(h||'')?'L':'R'});n++}toast(n+' added.');return go('team')}
 if(a==='delp'){if(!open.del){open.del=true;b.disabled=false;b.textContent='Tap again to remove this pitcher';return}await savePitcher({...P[edit.id],del:true});toast('Removed.');return go('team')}
 if(a==='inj'){const n=parse($('i-days').value);const p=structuredClone(P[pid]);(p.inj??={})[uid()]={date:$('i-date').value||today(),area:$('i-area').value,days:num(n)?n:0,note:$('i-note').value.trim(),mod:Date.now()};await savePitcher(p);toast('Injury saved.');return render()}
 if(a==='delcheck'){if(!open.dc){open.dc=true;b.disabled=false;b.textContent='Tap again to delete';return}open.dc=false;const c=checks(form.p).find(c=>c.id===form.id),q=form.p;await saveCheck({...c,del:true});form=null;toast('Deleted.');return go('p',q)}
 }catch(x){b.disabled=false;fail(x)}});
document.addEventListener('input',e=>{const t=e.target;if(!form||view!=='check')return;if(t.dataset.v){form.v[t.dataset.v]=parse(t.value);live()}else if(t.id==='f-note')form.note=t.value;else if(t.id==='f-by')form.by=t.value;else return;keepForm()});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='in-code'){file.byCode=t.checked;$('in-box').innerHTML=inBox();return}if(t.id==='in-file'){const f=t.files[0];if(!f)return;(async()=>{try{if(f.size>5e7)throw 0;const x=JSON.parse(await f.text());if(x.locked)file={raw:x};else{const d=Clean.file(x);if(!d)throw 0;file={data:d,byCode:true}}}catch{file={err:'This is not a backup file from this app.'}}$('in-box').innerHTML=inBox()})();return}if(t.id==='metric'){metric=t.value;return chart()}if(!form||view!=='check')return;if(t.id==='f-p'){form.p=t.value;form.base=null;render()}else if(t.id==='f-date'){form.date=t.value;live()}else if(t.id==='f-phase')form.phase=t.value;else if(t.id==='f-base')form.base=t.checked;else return;keepForm()});
const route=()=>{const h=location.hash.slice(1);if(h.startsWith('p-')){view='p';pid=h.slice(2)}else if(NAV.some(n=>n[0]===h))view=h;render()};
addEventListener('hashchange',route);
/* ---------- start ---------- */
async function load(){const[p,c,m]=await Promise.all([Store.all('pitchers'),Store.all('checks'),Store.all('meta')]);SET=m.settings||{};if(demo){real.P=p;real.C=c}else{P=p;C=c}}
Store.onOther(()=>load().then(()=>{if(!demo&&!['check','edit','data'].includes(view))render()}).catch(()=>{}));
(async()=>{try{await load()}catch{conn='This browser will not let the app store data, so nothing can be saved. Private browsing is a common cause. Open it in a normal window.'}
 ready=true;const d=mem.get('draft');if(d&&d.v&&d.id){for(const k in d.v)if(typeof d.v[k]!=='number'&&!['p','f'].includes(d.v[k]))delete d.v[k];form=d}
 try{persisted=await navigator.storage?.persisted?.()}catch{}route();
 if('serviceWorker'in navigator&&location.protocol!=='file:'){try{const r=await navigator.serviceWorker.register('sw.js');const seen=w=>{if(w&&navigator.serviceWorker.controller){sw=w;if(view!=='check'&&view!=='edit')render()}};
  if(r.waiting)seen(r.waiting);r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>w.state==='installed'&&seen(w))});let once=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(sw&&!once){once=true;location.reload()}})}catch{}}})();
}
