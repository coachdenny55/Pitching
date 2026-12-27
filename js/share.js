/* Shared by the trainer app and the player app: throwing loads, the arm check, file locking and team codes. */
const LOADS=['No throwing','Light','Medium','High','Very high'];
const LOADHOW=['No throwing today','Easy catch, well below full effort','Longer throwing or a short mound session, still below full effort','A full-effort bullpen, max-effort throwing, or up to about 30 pitches in a game or to hitters','More than about 30 pitches in a game or to hitters'];
const KINDS={catch:['Catch or long toss','throws'],plyo:['Drills or plyo balls','throws'],pen:['Bullpen','pitches',1],live:['Live hitters','pitches',1],game:['Game','pitches',1],hot:['Warmed up, never got in','throws']};
const EFF={1:'Easy',2:'Below full',3:'Full effort'};
const isOuting=d=>(d.thr||[]).some(t=>t.k==='game'||t.k==='live');
/* The load the entries point to. A day between two levels counts as the higher one. */
function loadGuess(d){const T=d.thr||[];if(!T.length)return d.rest?0:null;const g=T.filter(t=>t.k==='game'||t.k==='live');
 return Math.max(g.length?(g.reduce((a,t)=>a+(t.n||0),0)>30?4:3):0,...T.map(t=>t.k==='hot'?3:t.k==='pen'?(t.e===3?3:2):KINDS[t.k]?.[2]?0:t.e||1))}
const loadOf=d=>typeof d.load==='number'?d.load:loadGuess(d);
const sum=(d,f)=>(d.thr||[]).filter(f).reduce((a,t)=>a+(t.n||0),0);
/* Catch play and throws off a mound are never added together. Every entry belongs to one place: catch play, drills, or a mound.
   Warm-up throws that never led to a game can be either, so the player marks them: m is 1 off a mound, 0 on flat ground.
   Ones logged before that was asked have no mark. They count as unsure, and nothing guesses for them. */
const PLACES={catch:'Catch play',drill:'Drills',mound:'Mound',unsure:'Not marked'},KGROUPS={'Catch play and drills':['catch','plyo'],'Off a mound':['pen','live','game','hot']};
const placeOf=t=>t.k==='catch'?'catch':t.k==='plyo'?'drill':KINDS[t.k]?.[2]||t.m===1?'mound':t.m===0?'catch':'unsure';
const splitOf=d=>{const o={catch:0,drill:0,mound:0,unsure:0};for(const t of d?.thr||[])o[placeOf(t)]+=t.n||0;return o};
/* Counts in words. x can be a day's split or a total. */
const splitTxt=x=>[x.catch&&x.catch+' catch play',x.drill&&x.drill+' in drills',x.mound&&x.mound+' off a mound',x.unsure&&x.unsure+' not marked'].filter(Boolean).join(', ');
const placeTag=t=>{const p=placeOf(t);return`<span class="tag pl ${p}">${PLACES[p]}</span>`};
/* The catch play cell of a table. Drills sit under it as their own number. */
const catchCell=x=>[x.catch||'',x.drill?`<small>${x.drill} in drills</small>`:'',x.unsure?`<small>${x.unsure} not marked</small>`:''].filter(Boolean).join('<br>');
/* The highest shoulder or elbow score, on the 0 to 5 scale: 2 noticeable, 3 see the trainer, 4 no throwing until cleared, 5 stop.
   Days logged before the change have no v5 mark. They were 0 to 10, where 3 and 4 asked for a longer warm-up and 5 was already a stop. */
const armTop=d=>{const c=d.chk||{},s=Math.max(c.sh||0,c.el||0);return c.v5?s:s>=5?5:s>=3?2:0},armTxt=d=>{const c=d.chk||{};return c.sh===undefined&&c.el===undefined?'':`${c.sh??'-'} / ${c.el??'-'}${c.v5?'':' of 10'}`};
/* Arm check: go, check, ease, hold, stop, emer. null = not done. */
function gradeOf(d){const c=d.chk;if(c?.emer)return'emer';if(d.hurt)return'stop';if(!c)return null;const s=armTop(d);if(s===5||c.sharp||c.elb||c.numb)return'stop';if(s===4&&!d.clr)return'hold';
 const n=(s===2)+!!c.heavy+!!c.weak;return s>2||n>1?'ease':n?'check':'go'}
const GRADE={go:['Go','ok'],check:['Check','retest'],ease:['Ease off','retest'],hold:['No throwing','stop'],stop:['Stop','stop'],emer:['Emergency','stop']};
const SIGNS={heavy:'Heavy or tight arm',weak:'Shoulder strength down 10% or more',sharp:'Sharp pain',elb:'Elbow pain',numb:'Numbness or tingling',emer:'Swollen, blue or blotchy arm, or short of breath'};
/* The rest of the body, scored by feel, 0 to 5. The head coach set 0, 1, 3 and 5. What 2 and 4 do is our suggestion. Never mixed with a trainer's screen.
   area: [name, moves when it is tight, moves when it is sore]. Tight gets motion. Sore gets light movement or light work, because a Cochrane review found stretching does next to nothing for soreness and a small trial found light band work eases it for a while. The matches are our judgment.
   A day's body is {area: [side, score, score after stretching, t or s, which move]}. An empty one means all good. clr: the player says the trainer cleared them after a 4. */
const SPOTS={fore:['Forearm',['band-wrist-set-and-reverse-wrist-set','w_fsmash','w_wriststr'],['w_wrist','w_fist','ball-squeeze-and-band-turn-down']],up:['Neck or upper back',['thread-the-needle','foam-roll-upper-back','kneeling-upper-back-rotation'],['neck-reset','w_shrug','scapula-clocks']],low:['Low back or side',['open-book','w_catcow','w_sidereach'],['w_ptilt','w_birddog','w_deadbug']],hip:['Hips or groin',['9090-hips-and-flow','lunge-hip-flexor','frog-sit-back'],['side-leg-rock-back','w_kneesq','w_bridge']],leg:['Glutes or hamstrings',['worlds-greatest-stretch','w_legsw','figure-four'],['w_bridge','w_kstraight','w_march']],knee:['Knees or ankles',['w_calfst','w_kwmob','w_quadst'],['w_heelup','w_wallsit','w_legsw']]},LRB={L:'left',R:'right',B:'both sides'},FEEL=['perfect','good','noticeable','see your athletic trainer','no throwing','stop'];
/* Where to start in the list: one past the move this area got last time, if that was in the last 3 weeks. */
const moveFor=(list,date,k,t)=>{const d=list.filter(d=>!d.del&&d.date<date&&d.date>=addDays(date,-21)&&d.body?.[k]?.[3]===t).sort((a,b)=>a.date<b.date?1:-1)[0];return d?((d.body[k][4]||0)+1)%SPOTS[k][t==='t'?1:2].length:0};
const spotName=(k,s)=>SPOTS[k][0].toLowerCase()+(s?` (${LRB[s]})`:''),bodyTxt=d=>d.body?Object.entries(d.body).map(([k,[s,f,a,t]])=>spotName(k,s)+' '+f+(a===undefined?'':`, ${a} after stretching`)+(t?t==='t'?', tight':', sore':'')).join('; ')+(Object.keys(d.body).length?d.clr?'. Says the trainer cleared them':'':'all good'):'';
/* The highest score that stands today, and what it stops: 5 the whole day, 4 throwing until a trainer clears it. */
const bodyTop=d=>Math.max(0,...Object.values(d.body||{}).map(x=>x[2]??x[1])),dayHold=d=>{const t=bodyTop(d);return t===5?'stop':gradeOf(d)==='hold'||t===4&&!d.clr?'throw':''};
/* Areas scored 2 or more on 3 of a player's last 7 body checks (none older than 3 weeks), and any 3 or higher from the last 7 days, highest first. */
const bodyRepeat=(list,end)=>{const n={},L=list.filter(d=>!d.del&&d.body&&d.date<=end&&d.date>addDays(end,-21)).sort((a,b)=>a.date<b.date?-1:1).slice(-7);for(const d of L)for(const k in d.body){const[s,f,a]=d.body[k],v=Math.max(f,a??0);if(v<2)continue;const x=n[k]??={k,days:0,of:L.length,top:0,on:'',sides:new Set};x.days++;if(s)x.sides.add(s);if(v>=3&&v>=x.top&&d.date>addDays(end,-7)){x.top=v;x.on=d.date}}return Object.values(n).filter(x=>x.days>=3||x.top).map(x=>({...x,side:x.sides.size===1?[...x.sides][0]:x.sides.size?'B':''})).sort((a,b)=>b.top-a.top||b.days-a.days)};
const signs=d=>[...Object.keys(SIGNS).filter(k=>d.chk?.[k]).map(k=>SIGNS[k]),...(d.hurt?['Hurt while throwing']:[])];
const addDays=(date,n)=>{const d=new Date(date+'T12:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
/* Totals over the n days that end on a date. */
function totals(list,end,n){const from=addDays(end,1-n),o={catch:0,drill:0,mound:0,unsure:0,days:0,logged:0,hard:0};for(const d of list){if(d.del||d.date>end||n!==Infinity&&d.date<from)continue;const l=loadOf(d);if(l===null)continue;o.logged++;const x=splitOf(d);for(const k in x)o[k]+=x[k];if(l>0)o.days++;if(l>=3)o.hard++}return o}
/* Two rows of daily bars on one scale, colored by load: throws off a mound, then catch play with drills in a fainter shade on top. */
function loadChart(list,end,n=28,W=640){const by=Object.fromEntries(list.filter(d=>!d.del).map(d=>[d.date,d])),L=34,T=26,P=96,GAP=20,B=26,H=T+P+GAP+T+P+B,A=[];for(let i=n-1;i>=0;i--){const date=addDays(end,-i),d=by[date];A.push([date,d,splitOf(d)])}
 const top=Math.max(20,...A.map(([,,x])=>Math.max(x.mound,x.catch+x.drill))),step=top>150?50:top>60?25:10,max=Math.ceil(top/step)*step,w=(W-L)/n,bw=Math.min(20,w-2),f=d=>new Date(d+'T12:00').toLocaleDateString(undefined,{month:'short',day:'numeric'});let h='';
 [['Off a mound',T,x=>[x.mound]],['Catch play and drills',T+P+GAP+T,x=>[x.catch,x.drill]]].forEach(([name,y0,parts],row)=>{const Y=v=>y0+(1-v/max)*P;
  h+=`<text class="ct" x="0" y="${y0-12}">${name}</text>`;for(let v=0;v<=max;v+=step*Math.max(1,Math.round(max/step/2)))h+=`<line x1="${L}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end">${v}</text>`;
  A.forEach(([date,d,x],i)=>{const l=d?loadOf(d):null,X=L+i*w+(w-bw)/2,t=`${f(date)}: ${l===null?'nothing logged':[LOADS[l],splitTxt(x)].filter(Boolean).join(', ')}`;let at=0,b='';
   if(l)parts(x).forEach((v,j)=>{if(!v)return;const y=Math.min(Y(at+v),Y(at)-3),r=Math.min(4,bw/2,Y(at)-y);b+=`<path d="M${X} ${Y(at)}V${y+r}q0 ${-r} ${r} ${-r}h${bw-2*r}q${r} 0 ${r} ${r}V${Y(at)}z" fill="var(--l${l})"${j?' fill-opacity=".45"':''}/>`;at+=v});
   h+=`<g><title>${t}</title><rect x="${L+i*w}" y="${y0}" width="${w}" height="${P}" fill="transparent"/>${b}</g>`;
   if(row&&(i===0||i===n-1||i===Math.floor(n/2)))h+=`<text x="${L+i*w+w/2}" y="${H-7}" text-anchor="${i===0?'start':i===n-1?'end':'middle'}">${f(date)}</text>`})});
 const none=A.filter(([,d,x])=>d&&loadOf(d)&&!x.mound&&!x.catch&&!x.drill).length,drills=A.some(([,,x])=>x.drill);
 return`<svg class="loads" viewBox="0 0 ${W} ${H}" role="img" aria-label="Throws per day, last ${n} days, with mound throws and catch play in separate rows">${h}</svg><p class="key">${[1,2,3,4].map(l=>`<span><i style="background:var(--l${l})"></i>${LOADS[l]}</span>`).join('')}${drills?'<span><i style="background:var(--l2);opacity:.45"></i>Fainter: drills</span>':''}</p>${none?`<p class="mute">${none} day${none===1?' has':'s have'} throwing with no count, or not marked catch play or mound, so ${none===1?'it has':'they have'} no bar.</p>`:''}`}

/* ---------- file checks ---------- */
const Player=(()=>{const id=x=>typeof x==='string'&&/^[\w-]{1,60}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x),str=(x,n)=>typeof x==='string'?x.slice(0,n):'',day=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&!isNaN(Date.parse(x)),t=x=>num(x)&&x>0?Math.min(x,Date.now()):1,int=(x,m)=>num(x)&&x>=0&&x<=m?Math.round(x):null;
 const DONE=['short','full','quick','light','circuit','noeq','medium','recovery','finish','strength'];
 const oneDay=d=>{if(!d||!day(d.date))return null;const o={date:d.date,mod:t(d.mod),thr:[],...(id(d.dv)?{dv:d.dv}:{})};if(d.dev&&typeof d.dev==='object'){const v={};for(const k of Object.keys(d.dev).slice(0,6))if(id(k)){const x=oneDay({...d.dev[k],date:d.date,dev:null});if(x)v[k]=x}if(Object.keys(v).length>1)o.dev=v}if(d.del)return{...o,del:true};
  for(const x of Array.isArray(d.thr)?d.thr.slice(0,20):[]){if(!x||!Object.hasOwn(KINDS,x.k))continue;const n=int(x.n,999);o.thr.push({k:x.k,...(n===null?{}:{n}),...([1,2,3].includes(x.e)?{e:x.e}:{}),...(x.k==='hot'&&(x.m===0||x.m===1)?{m:x.m}:{})})}
  if(d.rest===true)o.rest=true;if([0,1,2,3,4].includes(d.load))o.load=d.load;const pt={};for(const k of Object.keys(d.pt||{}).slice(0,6)){const x=d.pt[k];if(id(k)&&x&&Array.isArray(x.ok)){pt[k]={n:int(x.n,60)||0,ok:x.ok.filter(id).slice(0,60)};const p={};for(const u of Object.keys(x.p||{}).slice(0,60))if(id(u)&&id(x.p[u]))p[u]=x.p[u];if(Object.keys(p).length)pt[k].p=p}}if(Object.keys(pt).length)o.pt=pt;if(d.lite===true)return{...o,lite:true};
  if(d.chk&&typeof d.chk==='object'){const c={};for(const k of['sh','el']){const n=int(d.chk[k],d.chk.v5===true?5:10);if(n!==null)c[k]=n}if(d.chk.v5===true&&(c.sh!==undefined||c.el!==undefined))c.v5=true;for(const k in SIGNS)if(d.chk[k]===true)c[k]=true;if(Object.keys(c).length)o.chk=c}
  if(d.body&&typeof d.body==='object'){o.body={};for(const k in SPOTS){const x=Object.hasOwn(d.body,k)&&d.body[k];if(Array.isArray(x)&&[1,2,3,4,5].includes(x[1]))o.body[k]=[Object.hasOwn(LRB,x[0])?x[0]:'',x[1],...(x[1]===2&&[0,1,2,3,4,5].includes(x[2])?[x[2],...(x[2]===2&&(x[3]==='t'||x[3]==='s')?[x[3],int(x[4],SPOTS[k][x[3]==='t'?1:2].length-1)||0]:[])]:[])]}}
  if(d.clr===true&&(bodyTop(o)===4||o.chk?.v5&&armTop(o)===4))o.clr=true;
  if(d.hurt===true)o.hurt=true;if([0,1,2,3,4].includes(d.plan))o.plan=d.plan;const f={};for(const k of DONE)if(d.done?.[k])f[k]=1;if(Object.keys(f).length)o.done=f;const n=str(d.note,1000);if(n)o.note=n;return o};
 const oneMeas=m=>{if(!m||!id(m.id)||!day(m.date))return null;const v={};for(const k in m.v||{}){const[a,s]=k.split('_'),b=BY[a];if(b&&!b.calc&&!b.pf&&b.s.includes(s)&&num(m.v[k])&&m.v[k]>=0&&m.v[k]<=b.max)v[k]=m.v[k]}return{id:m.id,date:m.date,by:str(m.by,20),v,mod:t(m.mod),...(m.del?{del:true}:{})}};
 const who=p=>p&&id(p.id)&&str(p.code,20).trim()?{id:p.id,code:str(p.code,20).trim(),name:str(p.name,60).trim(),hand:p.hand==='L'?'L':'R',loose:p.loose===true,...(Team.isPin(p.pin?.k)?{pin:{k:p.pin.k,at:t(p.pin.at),...(p.pin.t?{t:1}:{})}}:{})}:null;
 /* Newest edit wins. A throwing-only copy never wipes the arm checks a trainer already has. */
 const merge=(a,b)=>{if(!a)return b;if(a.lite&&!b.lite)return b.mod>=a.mod?b:{...b,...a,lite:undefined};if(b.mod<=a.mod)return a;if(b.lite&&!a.lite){const{lite,...x}=b;for(const k of['chk','body','clr','hurt','plan','done','note'])if(a[k]!==undefined)x[k]=a[k];return x}return b};
 /* One day logged on two devices, such as a phone and an iPad. dv is the device a day came from, and dev keeps each device's own copy, so a later edit on one never wipes the other.
    Throws from both count, the same entry only once. For anything else the newest answer wins. */
 const join=(a,b)=>{if(!a||!a.dv||!b.dv||a.dv===b.dv&&!a.dev&&!b.dev)return merge(a,b);const bare=({dev,p,kind,id,...x})=>x,parts=x=>x.dev||{[x.dv]:bare(x)},A=parts(a),B=parts(b),v={...A};for(const k in B)v[k]=bare(merge(v[k],B[k]));
  const sig=o=>Object.keys(o).sort().map(k=>[k,o[k].mod,!!o[k].lite,!!o[k].del]).join('|');if(sig(v)===sig(A))return a;const all=Object.values(v).sort((x,y)=>x.mod-y.mod),on=all.filter(x=>!x.del),top=all.at(-1);if(!on.length)return{...top,dev:v};
  const r=Object.assign({},...on),seen=new Map;for(const x of on){const n={};for(const y of x.thr){const s=JSON.stringify([y.k,y.n,y.e]),i=n[s]=(n[s]||0)+1,h=seen.get(s+i);seen.set(s+i,h&&y.m===undefined?h:y)}}r.thr=[...seen.values()];
  if(r.thr.length)delete r.rest;if(on.filter(x=>x.thr.length).length>1)delete r.load;if(!on.every(x=>x.lite))delete r.lite;return{...r,mod:top.mod,dv:on.at(-1).dv,dev:v}};
 const file=f=>{const p=who(f?.player);if(!p)return null;return{at:t(f.at),scope:f.scope==='C'?'C':'T',player:p,days:(Array.isArray(f.days)?f.days:[]).map(oneDay).filter(Boolean),meas:(Array.isArray(f.meas)?f.meas:[]).map(oneMeas).filter(Boolean)}};
 /* A row in the trainer's store: a day or a measurement that belongs to pitcher p. */
 const row=r=>{if(!r||!id(r.p))return null;const x=r.kind==='day'?oneDay(r):r.kind==='meas'?oneMeas({...r,id:r.mid}):null;if(!x)return null;return r.kind==='day'?dayRow(r.p,x):measRow(r.p,x)};
 const dayRow=(p,d)=>({...d,p,kind:'day',id:p+'_'+d.date}),measRow=(p,m)=>({...m,p,kind:'meas',mid:m.id,id:p+'_m_'+m.id});
 return{oneDay,oneMeas,who,merge,join,file,row,dayRow,measRow}})();

/* ---------- locking ---------- */
/* With a passphrase: AES-256-GCM, key from PBKDF2. For backups. */
const Lock=(()=>{const ITER=600000,b64=u=>{let s='';for(const b of new Uint8Array(u))s+=String.fromCharCode(b);return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const key=async(p,salt,it)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:it},await crypto.subtle.importKey('raw',new TextEncoder().encode(p.normalize('NFKC')),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 return{b64,un,async seal(obj,pass,app='pitcher-mobility-tracker'){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const d=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(pass,salt,ITER),new TextEncoder().encode(JSON.stringify(obj)));return JSON.stringify({app,locked:1,iter:ITER,salt:b64(salt),iv:b64(iv),data:b64(d)})},
 async open(f,pass){if(!(f.iter>=1000&&f.iter<=5000000))throw Error('bad file');return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(f.iv)},await key(pass,un(f.salt),f.iter),un(f.data))))}}})();
/* With a team code: the code holds only a public key, so a player can lock a file but only the trainer's device can open it.
   ECDH P-256 with a fresh key per file, HKDF-SHA256, AES-256-GCM. The code is plain hex so texting apps don't mangle it. */
const Team=(()=>{const PIN='0123456789ABCDEFGHJKMNPQRSTVWXYZ',pinSum=a=>a.reduce((n,x,i)=>n+x*(2*i+1),0)&31,kept=new Map;
 /* Slow to work out on purpose, so guessing codes takes far too long. Kept in memory while the app is open. */
 const pinKey=pin=>{if(!kept.has(pin))kept.set(pin,(async()=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode('pitcher-arm-care plan v1'),iterations:200000},await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']))());return kept.get(pin)};
 const C={name:'ECDH',namedCurve:'P-256'},te=new TextEncoder,hex=u=>[...new Uint8Array(u)].map(b=>b.toString(16).padStart(2,'0')).join(''),un=h=>Uint8Array.from(h.match(/../g)||[],x=>parseInt(x,16));
 const mark=async s=>hex(await crypto.subtle.digest('SHA-256',te.encode(s))).slice(0,8),kid=async pub=>(await mark('key:'+pub));
 const aes=async(priv,pub,salt,use)=>{const bits=await crypto.subtle.deriveBits({name:'ECDH',public:pub},priv,256),k=await crypto.subtle.importKey('raw',bits,'HKDF',false,['deriveKey']);return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt,info:te.encode('pitcher-arm-care v1')},k,{name:'AES-GCM',length:256},false,[use])};
 const pubKey=h=>crypto.subtle.importKey('raw',un('04'+h),C,false,[]);
 return{mark,
 async make(){const k=await crypto.subtle.generateKey(C,true,['deriveBits']),pub=hex(await crypto.subtle.exportKey('raw',k.publicKey)).slice(2);return{id:await kid(pub),pub,priv:await crypto.subtle.exportKey('jwk',k.privateKey),made:Date.now()}},
 async code(k,name,scope){const s=`ARM1:${scope==='C'?'C':'T'}:${hex(te.encode(name.slice(0,30)))}:${k.pub}`;return s+':'+await mark(s)},
 /* Finds a code anywhere in pasted text. Returns null when there is none or a character is wrong. */
 async read(text){const m=text.replace(/\s+/g,'').match(/ARM1:([TC]):([0-9a-f]*):([0-9a-f]{128}):([0-9a-f]{8})/i);if(!m)return null;const s=`ARM1:${m[1].toUpperCase()}:${m[2].toLowerCase()}:${m[3].toLowerCase()}`;if(await mark(s)!==m[4].toLowerCase())return null;const pub=m[3].toLowerCase();try{await pubKey(pub)}catch{return null}
  return{id:await kid(pub),pub,scope:m[1].toUpperCase(),name:new TextDecoder().decode(un(m[2].toLowerCase())).slice(0,30)||'My team'}},
 async seal(obj,team,bytes){const e=await crypto.subtle.generateKey(C,true,['deriveBits']),iv=crypto.getRandomValues(new Uint8Array(12)),epk=await crypto.subtle.exportKey('raw',e.publicKey);
  const d=await crypto.subtle.encrypt({name:'AES-GCM',iv},await aes(e.privateKey,await pubKey(team.pub),epk,'encrypt'),bytes||te.encode(JSON.stringify(obj)));return JSON.stringify({app:'pitcher-arm-care',v:1,to:team.id,epk:hex(epk),iv:Lock.b64(iv),data:Lock.b64(d)})},
 async open(f,keys,raw){const k=keys.find(k=>k.id===f.to);if(!k)throw Error('other key');const epk=un(f.epk),priv=await crypto.subtle.importKey('jwk',k.priv,C,false,['deriveBits']);const u=await crypto.subtle.decrypt({name:'AES-GCM',iv:Lock.un(f.iv)},await aes(priv,await crypto.subtle.importKey('raw',epk,C,false,[]),epk,'decrypt'),Lock.un(f.data));return raw?u:JSON.parse(new TextDecoder().decode(u))},
 /* A player's private plan code: 9 random letters and digits and one that catches typing slips. It belongs to the player, so it works on every device they type it into.
    Long on purpose. Anyone in a group chat holds the locked message and could try every short PIN. */
 newPin(){const r=[...crypto.getRandomValues(new Uint8Array(9))].map(x=>x&31);return[...r,pinSum(r)].map(x=>PIN[x]).join('')},
 isPin:x=>typeof x==='string'&&x.length===10&&[...x].every(c=>PIN.includes(c))&&pinSum([...x.slice(0,9)].map(c=>PIN.indexOf(c)))===PIN.indexOf(x[9]),
 /* Forgives spaces, dashes, small letters and O for 0. Also finds the code inside a pasted message. */
 readPin(t){const s=String(t||''),one=x=>{const c=x.toUpperCase().replace(/[^0-9A-Z]/g,'').replace(/O/g,'0').replace(/[IL]/g,'1');return Team.isPin(c)?c:''};for(const x of[s,...s.match(/\b[0-9A-Za-z]{5}-[0-9A-Za-z]{5}\b/g)||[]]){const c=one(x);if(c)return c}return''},
 showPin:p=>p.slice(0,5)+'-'+p.slice(5),
 /* One message for many players. mine[i] opens only with pins[i]. all opens for anyone who gets one. */
 async sealMany(pins,all,mine){const k=crypto.getRandomValues(new Uint8Array(32)),iv=crypto.getRandomValues(new Uint8Array(10)),at=i=>new Uint8Array([...iv,i>>8,i&255]),part=[iv];
  const put=u=>part.push(new Uint8Array([u.length>>>16,u.length>>8&255,u.length&255]),u);put(new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:at(0)},await crypto.subtle.importKey('raw',k,'AES-GCM',false,['encrypt']),all)));
  const K=await Promise.all(pins.map(pinKey));for(let i=0;i<pins.length;i++){const b=new Uint8Array(32+mine[i].length);b.set(k);b.set(mine[i],32);put(new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:at(i+1)},K[i],b)))}
  return new Uint8Array(await new Blob(part).arrayBuffer())},
 /* Returns [all, mine], or null when nothing in it opens with this code. */
 async openMany(u,pin){const iv=u.slice(0,10),part=[];let p=10;while(p+3<=u.length&&part.length<200){const n=u[p]<<16|u[p+1]<<8|u[p+2];part.push(u.slice(p+3,p+3+n));p+=3+n}if(part.length<2||!Team.isPin(pin))return null;
  const at=i=>new Uint8Array([...iv,i>>8,i&255]),k=await pinKey(pin);
  for(let i=1;i<part.length;i++){let b;try{b=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:at(i)},k,part[i]))}catch{continue}return[new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:at(0)},await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['decrypt']),part[0])),b.slice(32)]}return null},
 /* Keys from a backup. */
 clean(a){return(Array.isArray(a)?a:[]).filter(k=>k&&/^[0-9a-f]{8}$/.test(k.id)&&/^[0-9a-f]{128}$/.test(k.pub)&&k.priv?.kty==='EC'&&k.priv.crv==='P-256'&&typeof k.priv.d==='string').map(k=>({id:k.id,pub:k.pub,priv:{kty:'EC',crv:'P-256',x:k.priv.x,y:k.priv.y,d:k.priv.d},made:num(k.made)?k.made:1}))}}})();
/* How often a team wants files. D = every training day, W0 to W6 = once a week, from Sunday. It rides in the message beside the team code. */
const WDAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],FREQ=['W0','W1','W2','W3','W4','W5','W6','D'],freqText=f=>f==='D'?'Every training day':'Once a week, '+WDAY[+f[1]];
const readFreq=t=>t.replace(/\s+/g,'').match(/SEND:(D|W[0-6])ARM1:/)?.[1]||null;
/* The team's email address, if the staff put one in the message. */
const mailOk=x=>typeof x==='string'&&x.length<=80&&/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/.test(x),readMail=t=>{const m=t.replace(/\s+/g,'').match(/MAIL:([^;:]{3,80});SEND:/)?.[1];return mailOk(m)?m:''};
/* Is a file due to this team? Teams that don't get health info are never told about an arm check. */
function sendDue(t,today,changed,worry){const f=FREQ.includes(t.freq)?t.freq:'W0',sent=t.sent||0,local=x=>{const d=new Date(x);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
 if(worry&&t.scope!=='C'&&worry>sent)return'worry';if(f==='D')return changed>sent?'due':'';if(!sent)return'due';const wd=new Date(today+'T12:00').getDay(),last=addDays(today,-((wd-+f[1]+7)%7));return local(sent)<last?'due':''}
/* Hands a file to the phone's share sheet, or downloads it. Resolves false if the person backed out. */
async function giveFile(data,name,type){const f=new File([data],name,{type});
 if(navigator.maxTouchPoints>0&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return'shared'}catch(e){if(e.name==='AbortError')return false}}
 const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);return'saved'}
