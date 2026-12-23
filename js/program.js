/* Shared by both apps: the programming library, what a plan looks like, ready-made templates, and the message that carries a plan to a phone. */
const CATS={thr:['Throwing','thr'],drill:['Throwing drills','thr'],pen:['Mound and hitters','thr'],rout:['Full routines','post'],warm:['Warm-up','pre'],mob:['Mobility','pre'],cuff:['Bands and cuff','post'],scap:['Shoulder blades','post'],fore:['Forearm','post'],str:['Strength','str'],cond:['Conditioning','str'],oth:['Other','post']};
const SECS={pre:'Before throwing',thr:'Throwing',str:'Strength and conditioning',post:'After throwing'};
const isThrow=x=>['thr','drill','pen'].includes(x?.cat);
/* The library. Arm care moves come from library.js and routines.js. The rest is listed here.
   Item: {id, cat, name, how, links, dose, sec, k: kind of throwing, n: count, e: effort}. */
const ITEMS=(()=>{const o={},add=(id,cat,name,how,dose,x={})=>o[id]={id,cat,name,how,links:[],dose,...x};
 /* arm care moves: category, then id|dose|section if it is not the usual one */
 const L={mob:['foam-roll-lat|10 slow passes','foam-roll-upper-back|60 sec','ball-back-of-the-shoulder|60 sec','dowel-swims|10','cross-body-stretch|2 × 30 sec|post','open-book|6 to 8 each side','thread-the-needle|6 to 8 each side','bench-upper-back-stretch|2 × 15 sec','kneeling-upper-back-rotation|6 to 8 each side','bretzel-20|3 each side','worlds-greatest-stretch|6 each side','pike-to-cobra-with-hip-rotation|6 each side','cossack-squat|6 each side','9090-hips-and-flow|6 to 8 each side','rotational-lunge|5 each side','neck-reset|10 of each, hold 3 sec','side-leg-rock-back|15 sec each way','pigeon|30 sec each side','9090-press-and-lift|6 each side','figure-four|2 × 15 sec each side','frog-sit-back|8 slow reps','lunge-hip-flexor|2 × 15 sec each side','partner-hip-internal-rotation|3 × 20 sec'],
 cuff:['j-bands|1 × 10 of each, light|pre','six-move-tubing-and-six-stretch-series|1 × 10 of each, light|pre','band-external-and-internal-rotation|12 each','two-arm-band-external-rotation|12','rotation-holds|1 × 20 sec each','pull-apart-down-and-out|10 to 15','yoony-bands|1 × 10 of each, slow','2-ball-series|1 × 10 of each, slow','slow-return-external-rotation|3 × 8, lower for 5 sec|str','side-lying-external-rotation|3 × 10, lower for 3 sec|str','band-d2-pattern|3 × 8, lower for 3 sec|str'],
 scap:['wall-slides|10 to 15','back-to-wall-arm-raise|2 × 8','scapula-clocks|10 to 15','scapula-ball-toss|2 × 30 sec','prone-rotation-switch|2 × 10','band-wall-walks|2 × 10','down-dog-push-up-plus|2 × 10','reverse-scapula-walks|3 × 10 yards|str','push-up-plus|2 × 10|str','wall-push-up-plus|10','serratus-rock-backs|10','raise-to-shoulder-height-thumb-up|2 × 10','plank-shoulder-taps|5 each side','waiter-walks|2 × 20 yards each arm','drivers|2 × 10','prone-y-raise|3 × 8, pause at the top|str','i-t-w-y|2 × 8 each|str','prone-row-into-external-rotation|3 × 8|str','prone-scapular-retractions|3 × 8|str','shoulder-hurdles|3 × 6|str'],
 fore:['band-wrist-set-and-reverse-wrist-set|1 × 15 each','finger-curls-and-hammer-pronation|2 × 10 each|str','ball-squeeze-and-band-turn-down|5 × 5 sec, then 15'],
 str:['goblet-squat|3 × 6','reverse-lunge-row-and-turn|3 × 6 each side','band-landmine-press|3 × 6 each side']};
 for(const c in L)for(const r of L[c]){const[id,d,s]=r.split('|'),x=LIB[id];add(id,c,x[0],x[1],d,{links:x[2],steps:STEPS[id],...(s?{sec:s}:{})})}
 for(const k in R)add('r_'+k,'rout',R[k].n,R[k].i,R[k].t,{r:k,sec:['short','full','quick'].includes(k)?'pre':k==='strength'?'str':'post'});
 const T=(id,cat,name,how,k,n,e,dose='')=>add('t_'+id,cat,name,how,dose,{k,n,...(e?{e}:{})});
 T('easy','thr','Easy catch','Loose and relaxed, well below full effort. Stay at a distance where the ball gets there without trying.','catch',40,1,'Up to about 90 ft');
 T('build','thr','Build-up catch','Start close and move back as the arm loosens. Stop where you can still throw on a line without reaching for more.','catch',50,2,'45 to 120 ft');
 T('ltout','thr','Long toss, moving back','Easy effort with a high arc. Let distance come on its own. Move back a few steps every few throws.','catch',45,2,'90 ft and out');
 T('ltin','thr','Long toss, coming in','Hard throws on a line while you walk back in. Only on a planned hard day.','catch',15,3,'From your longest distance in to 60 ft');
 T('spots','thr','Flat-ground spots','Partner sets up at the knees. Pick a side of the plate before every throw and count your hits.','catch',20,2,'60 ft');
 T('offsp','thr','Flat-ground off-speed','Fastball arm speed, easy effort. Work on the grip and the spin, not the break.','catch',20,2,'45 to 60 ft');
 T('quick','thr','Quick catch','Catch, footwork, throw. Short distance and quick feet.','catch',20,2,'45 to 60 ft');
 T('pfp','thr','Fielding and pickoff throws','Comebackers, covering first, and throws to each base. These throws count, so log them.','catch',20,2);
 T('kneel','drill','Half-kneeling throws','Back knee down, front foot at the target. Turn the trunk and throw through the partner.','plyo',10,1,'30 to 45 ft');
 T('reverse','drill','Reverse throws','Face away from the wall on one knee or standing. Throw a light ball backward from a goalpost arm and feel the shoulder blade work.','plyo',10,1,'Light ball, into a wall');
 T('pivot','drill','Pivot throws','Feet planted sideways. Turn the upper body back, then rotate and throw into the wall.','plyo',10,2,'Light ball, into a wall');
 T('rock','drill','Rocker throws','Split stance. Rock back, then forward, and throw as the front side takes your weight.','plyo',10,2,'45 to 60 ft');
 T('walk','drill','Walking throws','Walk into the delivery and keep moving down the target line.','plyo',10,2,'45 to 60 ft');
 T('step','drill','Step-behind throws','Back foot crosses behind the front, then go. Feel the hips lead the arm.','plyo',10,2,'60 to 90 ft');
 T('balance','drill','Pause at the top','Lift, hold two seconds, then throw. Stay over the middle of the back foot.','plyo',10,1,'45 to 60 ft');
 T('feel','pen','Touch and feel bullpen','Below full effort. A few of each pitch, finish on a good one.','pen',20,2);
 T('fbpen','pen','Fastball command bullpen','Work one lane, then the other. Call the spot out loud first and keep score.','pen',25,2);
 T('mixpen','pen','Full mix bullpen','Game pace and full effort. Every pitch, windup and stretch.','pen',30,3);
 T('updown','pen','Up-down bullpen','Two short innings with a real sit-down between them.','pen',30,3,'15 pitches, sit 8 to 10 min, 15 pitches');
 T('count','pen','Count bullpen','Coach gives a hitter and a count. Finish each at-bat.','pen',25,3);
 T('short','pen','Short-distance bullpen','Catcher in front of the plate. Same intent with less strain on the arm.','pen',20,1,'45 to 50 ft');
 T('live','pen','Live hitters','Full effort to hitters. Set the pitch limit first and stick to it.','live',25,0);
 T('sim','pen','Simulated innings','Live hitters in innings with rest between, to build toward a start.','live',45,0,'15 pitches an inning');
 T('start','pen','Game, start','The number is the planned limit. Log what you really throw.','game',80,0);
 T('relief','pen','Game, relief','The number is the planned limit. Log what you really throw.','game',20,0);
 const W=(id,cat,name,how,dose,x)=>add('w_'+id,cat,name,how,dose,x);
 W('wrist','fore','Easy wrist and forearm turns','No weight. Slow turns palm up and palm down, then wrist bends.','10 turns, 10 bends');
 W('kwmob','mob','Knee-to-wall rocks','Heel down, drive the knee to the wall over the little toe.','2 × 12 each side');
 W('calfst','mob','Calf stretch, straight and bent knee','Back heel down. Once with the knee straight, once with it bent.','30 sec each, twice',{sec:'post'});
 W('reach','mob','Diagonal reaches','Stand on one leg and reach the other foot behind and across. Keep the hips level.','2 × 5 each side');
 W('stepd','str','Slow step-down','Stand on a low box. Pelvis level, 3 seconds down.','3 × 6 each side');
 W('sidelift','str','Side plank with top-leg lift','Straight line, then lift the top leg and hold.','3 × 20 sec each side');
 W('jog','warm','Jog, skips and lunges','Easy jog, then skips, shuffles and walking lunges. You should be sweating a little.','5 min');
 W('rope','warm','Jump rope','Light and quick on the feet.','3 to 5 min');
 W('circles','warm','Arm circles','Small to big, both ways.','10 each way');
 W('mbwarm','warm','Light medicine ball turns','Easy rotational tosses into a wall, both sides.','8 each side, light ball');
 W('mbrot','str','Rotational medicine ball throw','Side-on to a wall. Load the back hip and throw through the wall. Full rest between sets.','3 × 5 each side');
 W('mbslam','str','Overhead medicine ball slam','Reach tall, then slam with the trunk, not only the arms.','3 × 5');
 W('hinge','str','Trap bar or hinge lift','Hips back, flat back, push the floor away.','3 × 5');
 W('split','str','Rear-foot-elevated split squat','Back foot on a bench. Lean slightly forward and load the front hip.','3 × 6 each side');
 W('sldl','str','Single-leg hinge','Stand on one leg, hips level, back leg long.','3 × 6 each side');
 W('row','str','One-arm row','Pull the elbow to the back pocket. Let the shoulder blade move.','3 × 8 each side');
 W('push','str','Push-up','Body in one line, push the floor away at the top.','3 × 8 to 12');
 W('carry','str','Suitcase carry','Weight in one hand. Walk tall and don\'t lean.','3 × 30 yards each side');
 W('press','str','Anti-rotation press','Band or cable at your side. Press it out and don\'t let it turn you.','3 × 10 each side');
 W('splank','str','Side plank','Straight line from ankle to shoulder.','3 × 20 to 30 sec each side');
 W('calf','str','Slow calf raise off a step','3 seconds down, full range.','3 × 10');
 W('jump','str','Broad jump or box jump','Few reps, full rest, stick the landing.','4 × 3');
 W('lift','str','Team lift','Do the team lift as written by your strength coach.','');
 W('sprint','cond','Short sprints','Fast, with full recovery between them.','6 to 8 × 30 yards, walk back');
 W('build','cond','Build-up runs','Speed up through the run to about 80%.','6 × 60 yards');
 W('shuttle','cond','Shuttle runs','Change direction low and under control.','4 to 6 × 100 yards total, rest 60 sec');
 W('bike','cond','Easy bike or walk','Easy enough to talk the whole time.','15 to 20 min',{sec:'post'});
 W('cool','oth','Cooling','Only if your trainer set it up. Cool packs, or ice with a towel between.','15 min');
 W('soft','oth','Hands-on work from a trainer','See the athletic trainer.','');
 W('food','oth','Food and fluids','Protein soon after, carbs and fluids now.','20 to 40 g of protein');
 W('sleep','oth','Sleep','The biggest thing you can do tonight.','8 hours or more');
 W('video','oth','Watch video','Look for one thing only, and write it down.','10 min');
 return o})();

/* Pitch Smart, mlb.com/pitch-smart, checked December 2026: the most game pitches allowed for 0, 1, 2 and 3 days of rest. */
const PSMART={13:['13 to 14',[20,35,50,65]],15:['15 to 16',[30,45,60,75]],17:['17 to 18',[30,45,60,80]],19:['19 to 22',[30,45,60,80]]};
const Prog=(()=>{const id=x=>typeof x==='string'&&/^[\w-]{1,60}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x),str=(x,n)=>typeof x==='string'?x.trim().slice(0,n):'',day=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&!isNaN(Date.parse(x)),t=x=>num(x)&&x>0?Math.min(x,Date.now()):1,int=(x,m)=>num(x)&&x>=0&&x<=m?Math.round(x):null,own=Object.hasOwn;
 /* Web addresses only. Anything else is dropped, so a link can never run code. */
 const url=s=>{s=str(s,400);if(!s)return'';if(!/^[a-z][a-z\d+.-]*:/i.test(s))s='https://'+s;try{const u=new URL(s);return u.protocol==='https:'||u.protocol==='http:'?u.href:''}catch{return''}};
 const load=x=>[0,1,2,3,4].includes(x)?x:null;
 const entry=x=>{if(!x||!id(x.i)||!own(SECS,x.s))return null;const o={u:id(x.u)?x.u:uid(),i:x.i,s:x.s},d=str(x.d,120),n=str(x.x,400),c=int(x.n,999);if(d)o.d=d;if(n)o.x=n;if(x.k&&own(KINDS,x.k)){o.k=x.k;if(c!==null)o.n=c;if([1,2,3].includes(x.e))o.e=x.e}if(x.f)o.f=1;return o};
 const uid=()=>Math.random().toString(36).slice(2,8);
 const body=d=>{const o={items:(Array.isArray(d?.items)?d.items.slice(0,60):[]).map(entry).filter(Boolean)},n=str(d?.note,600);if(n)o.note=n;if(load(d?.load)!==null)o.load=d.load;if(d?.unk)o.unk=true;return o};
 const item=x=>{if(!x||!id(x.id)||!str(x.name,80)||!own(CATS,x.cat))return null;const k=x.k&&own(KINDS,x.k)&&isThrow(x)?x.k:isThrow(x)?'catch':null,n=int(x.n,999);return{id:x.id,cat:x.cat,name:str(x.name,80),how:str(x.how,2000),link:url(x.link),dose:str(x.dose,120),...(own(SECS,x.sec)?{sec:x.sec}:{}),...(k?{k,...(n===null?{}:{n}),...([1,2,3].includes(x.e)?{e:x.e}:{})}:{})}};
 const map=m=>{const o={};for(const k of Object.keys(m||{}).slice(0,200))if(id(k)&&(m[k]===''||id(m[k])))o[k]=m[k];return o};
 /* A row in the coach's store: an item, a template, a planned day, a pitcher's swaps, a star, a hidden item, or the prehab picked from a pitcher's screens. */
 const row=r=>{if(!r||!id(r.id))return null;const b={id:r.id,kind:r.kind,mod:t(r.mod),...(r.del===true?{del:true}:{})};
  if(r.kind==='item'){const x=item(r);return x?{...x,...b}:null}
  if(r.kind==='star'||r.kind==='hide')return b;
  if(r.kind==='tpl'){const n=str(r.name,60);return n?{...b,name:n,days:(Array.isArray(r.days)?r.days.slice(0,14):[]).map(body)}:null}
  if(!id(r.p))return null;
  if(r.kind==='pre')return{...b,id:'pr_'+r.p,p:r.p,key:str(r.key,80),items:(Array.isArray(r.items)?r.items.slice(0,20):[]).filter(x=>id(x?.i)&&own(SECS,x.s)).map(x=>({i:x.i,s:x.s})),...(r.no?{no:true}:{})};
  if(r.kind==='swap')return{...b,id:'sw_'+r.p,p:r.p,map:map(r.map)};
  if(r.kind==='day')return day(r.date)?{...b,id:r.p+'_'+r.date,p:r.p,date:r.date,...body(r),...(num(r.sent)?{sent:r.sent}:{})}:null;return null};
 /* What the coach sees for one id: the built-in item, their changes to it, or their own item. */
 const get=(own,i)=>{const c=own?.[i];const b=ITEMS[i];if(c&&!c.del&&c.kind!=='tpl')return{...b,k:undefined,n:undefined,e:undefined,sec:undefined,...c,links:!c.link?[]:b?.links[0]?.[1]===c.link?b.links:[['See it',c.link]],mine:true,base:!!b};return ITEMS[i]};
 const from=(x,s)=>({u:uid(),i:x.id,s:isThrow(x)?'thr':s&&s!=='thr'?s:x.sec||CATS[x.cat][1],...(x.dose?{d:x.dose}:{}),...(x.k?{k:x.k,...(num(x.n)?{n:x.n}:{}),...(x.e?{e:x.e}:{})}:{})});
 const thrOf=d=>(d?.items||[]).filter(e=>e.k).map(e=>({k:e.k,n:e.n,e:e.e}));
 /* Planned load, worked out the same way as a logged day. */
 const loadOfPlan=d=>{if(!d||d.del)return null;if(num(d.load))return d.load;const T=thrOf(d);return T.length?loadGuess({thr:T}):d.unk?null:d.items?.length?0:null};
 const swaps=(p,sw)=>({...(p?.loose?{'cross-body-stretch':''}:{}),...(sw&&!sw.del?sw.map:{})});
 /* Puts a pitcher's standing swaps into a list of entries. */
 const fit=(list,m,get)=>list.flatMap(e=>{if(!own(m,e.i))return[{...e,u:uid()}];const x=m[e.i]&&get(m[e.i]);return x?[{...from(x,e.s),...(e.x?{x:e.x}:{})}]:[]});
 /* ---------- the message ---------- */
 const te=new TextEncoder;
 const pipe=async(u,s,max)=>{const r=new Blob([u]).stream().pipeThrough(s).getReader(),a=[];let n=0;for(;;){const{done,value}=await r.read();if(done)break;n+=value.length;if(n>max){r.cancel().catch(()=>{});throw Error('too big')}a.push(value)}return new Uint8Array(await new Blob(a).arrayBuffer())};
 /* Letters and digits only, so texting apps don't change it. */
 const enc=u=>Lock.b64(u).replace(/=+$/,'').replace(/[Z+/]/g,c=>({Z:'Z0','+':'Z1','/':'Z2'})[c]),dec=s=>Lock.un(s.replace(/Z[012]/g,c=>({Z0:'Z',Z1:'+',Z2:'/'})[c]));
 /* A player's log as email text: squeezed, then locked with the team code. */
 const mailText=async(obj,team)=>{const f=JSON.parse(await Team.seal(null,team,await pipe(te.encode(JSON.stringify(obj)),new CompressionStream('deflate-raw'),5e6))),s=`LOG1:${f.to}:${f.epk}:${enc(Lock.un(f.iv))}:${enc(Lock.un(f.data))}`;return s+':'+await Team.mark(s)};
 /* Finds every log in pasted emails or saved email files. bad counts the ones that were cut off. */
 const mailFind=async text=>{const decoded=[...text.matchAll(/base64[^\n]*\r?\n(?:[\w-]+:[^\n]*\r?\n)*\r?\n([A-Za-z0-9+/=\r\n]{40,})/g)].map(m=>{try{return atob(m[1].replace(/\s/g,''))}catch{return''}}).join('\n'),s=(text+'\n'+decoded).replace(/=\r?\n/g,'').replace(/[\s>\u00a0\u200b]+/g,''),out=new Map;for(const m of s.matchAll(/LOG1:([0-9a-f]{8}):([0-9a-f]{130}):([0-9A-Za-z]+):([0-9A-Za-z]+):([0-9a-f]{8})/g)){const k=`LOG1:${m[1]}:${m[2]}:${m[3]}:${m[4]}`;if(await Team.mark(k)===m[5])out.set(k,{app:'pitcher-arm-care',v:2,to:m[1],epk:m[2],iv:Lock.b64(dec(m[3])),data:Lock.b64(dec(m[4]))})}return{text:text+'\n'+decoded,logs:[...out.values()],bad:new Set(s.match(/LOG1:[0-9a-f]{8}:[0-9a-f]{16}/g)||[]).size-new Set([...out.keys()].map(k=>k.slice(0,30))).size}};
 const mailOpen=async(f,keys)=>JSON.parse(new TextDecoder().decode(await pipe(new Uint8Array(await Team.open(f,keys,true)),new DecompressionStream('deflate-raw'),2e7)));
 const pack=async o=>{const s='PLAN1:'+enc(await pipe(te.encode(JSON.stringify(o)),new CompressionStream('deflate-raw'),5e6));return s+':'+await Team.mark(s)};
 const lean=e=>[e.i,e.s,e.d||'',e.x||'',e.k||0,e.n??-1,e.e||0,e.u];
 /* plans: [{code, ids, days: {date: day or null}, map}]. Only the items these plans use, and only the coach's own, travel along. */
 const make=(src,name,plans,own,fromDate,toDate)=>{const items={},need=i=>{const c=own[i];if(c&&!c.del)items[i]=[c.cat,c.name,c.how,c.link,c.dose]};
  const out=plans.map(p=>{const d={};for(const k in p.days){const x=p.days[k];if(!x||x.del)continue;x.items.forEach(e=>need(e.i));d[k]=[loadOfPlan(x)??-1,x.note||'',x.items.map(lean)]}for(const k in p.map)if(p.map[k])need(p.map[k]);return{c:p.code,i:p.ids,d,m:p.map}});
  return{v:1,s:src,n:name,at:Date.now(),f:fromDate,t:toDate,x:items,p:out}};
 /* Finds a plan in pasted text. Null when there is none; throws when it was cut off or changed. */
 const read=async text=>{const s=text.replace(/\s+/g,''),m=s.match(/PLAN1:([0-9A-Za-z]+):([0-9a-f]{8})/);if(!m){if(/PLAN1:/.test(s))throw Error('cut');return null}if(await Team.mark('PLAN1:'+m[1])!==m[2])throw Error('cut');
  return clean(JSON.parse(new TextDecoder().decode(await pipe(dec(m[1]),new DecompressionStream('deflate-raw'),3e6))))};
 const clean=o=>{if(o?.v!==1||!id(o.s)||!day(o.f)||!day(o.t)||o.f>o.t||!Array.isArray(o.p))return null;const items={};for(const k of Object.keys(o.x||{}).slice(0,400)){const a=o.x[k];if(!Array.isArray(a))continue;const x=item({id:k,cat:a[0],name:a[1],how:a[2],link:a[3],dose:a[4]});if(x)items[k]=x}
  const plans=o.p.slice(0,80).map(p=>{const days={};for(const k of Object.keys(p?.d||{}).slice(0,200)){const a=p.d[k];if(!day(k)||k<o.f||k>o.t||!Array.isArray(a))continue;days[k]=body({load:a[0],unk:a[0]===-1,note:a[1],items:(Array.isArray(a[2])?a[2]:[]).filter(Array.isArray).map(e=>({i:e[0],s:e[1],d:e[2],x:e[3],k:e[4],n:e[5],e:e[6],u:e[7]}))})}return{code:str(p?.c,20),ids:(Array.isArray(p?.i)?p.i:[]).filter(id).slice(0,20),days,map:map(p?.m)}});
  return plans.length?{src:o.s,name:str(o.n,30)||'Your coach',at:t(o.at),from:o.f,to:o.t,items,plans}:null};
 /* What a phone keeps: one plan per coach or trainer, so one never wipes the other's. */
 const kept=a=>{const o={};for(const k of Object.keys(a||{}).slice(0,6)){const s=a[k];if(!id(k)||!s)continue;const days={},items={};for(const d in s.days||{})if(day(d))days[d]=body(s.days[d]);for(const i in s.items||{}){const x=item(s.items[i]);if(x)items[x.id]=x}o[k]={name:str(s.name,30)||'Your coach',at:t(s.at),days,items,map:map(s.map)}}return o};
 const accept=(all,pk,plan,today)=>{const old=all[pk.src],days={},cut=addDays(today,-60);for(const d in old?.days||{})if((d<pk.from||d>pk.to)&&d>=cut)days[d]=old.days[d];Object.assign(days,plan.days);const used=new Set([...Object.values(days).flatMap(d=>d.items.map(e=>e.i)),...Object.values(plan.map)]),items={};for(const[k,x]of Object.entries({...old?.items,...pk.items}))if(used.has(k))items[k]=x;return{...all,[pk.src]:{name:pk.name,at:pk.at,days,items,map:plan.map}}};
 return{mailText,mailFind,mailOpen,id,row,item,body,entry,get,from,uid,url,loadOfPlan,thrOf,swaps,fit,pack,make,read,kept,accept,isOuting:d=>!!d&&!d.del&&(d.items||[]).some(e=>e.k==='game'||e.k==='live')}})();

/* ---------- ready-made templates ----------
   Starting points built from the arm care routines. An entry is an item id, or [id, changes]. Counts are examples to edit. */
const TPLS=(()=>{const d=(note,...a)=>({note,items:a.map(x=>{const[i,o]=Array.isArray(x)?x:[x];return{...Prog.from(ITEMS[i]),...o}})}),o={},T=(id,name,...days)=>o['b_'+id]={id:'b_'+id,name,days,built:true};
 const n=(i,c,x)=>[i,{n:c,...x}],off={note:'No throwing.',load:0,items:[]};
 const game=d('','r_full','t_start','r_light'),rec=d('No throwing. Usually your sorest day.','r_recovery'),easy=d('','r_short','t_easy','r_finish');
 const strong=d('Strength Block needs 3 days on both sides of a game outing.','r_short','t_easy','r_noeq',['r_strength',{s:'str'}]);
 T('game','Game day, starter',game);T('pen','Bullpen day',d('','r_full',n('t_build',30),'t_fbpen','r_medium'));T('hardpen','Hard bullpen day',d('','r_full',n('t_build',30),'t_mixpen','r_light'));
 T('toss','Long toss day',d('','r_full','t_ltout','r_medium'));T('easy','Light catch day',easy);T('drill','Drill day',d('','r_short',n('t_easy',25),'t_kneel','t_rock','t_walk','r_finish'));T('rec','Recovery day',rec);T('str','Strength Block day',strong);T('off','Day off',off);
 T('wk7','Starter week, 7 days between starts',game,rec,d('','r_short',n('t_easy',35),'r_recovery'),strong,d('','r_full',n('t_build',30),'t_fbpen','r_medium'),d('','r_short','t_easy','w_sprint','r_finish'),d('You pitch tomorrow. Keep it easy.','r_short',n('t_easy',30),'r_finish'));
 T('wk5','Starter, 5-day rotation',game,rec,d('','r_full',n('t_easy',25),n('t_feel',20),'r_recovery'),d('','r_short',n('t_build',40),'r_finish'),d('You pitch tomorrow. Keep it easy.','r_short',n('t_easy',30),'r_finish'));
 const ready=d('Ready to pitch. After you log what you really threw, the app picks your after-throwing routine.','r_short',n('t_easy',25));
 T('rel','Reliever week, ready days 5 to 7',d('','r_short',n('t_build',35),n('t_feel',12),'r_medium'),d('','r_short',n('t_easy',30),'w_sprint','r_finish'),d('','r_short',n('t_build',35),n('t_feel',12),'r_medium'),d('','r_short',n('t_easy',25),'r_finish'),ready,ready,ready);
 T('build','Off-season build week',d('','r_full',n('t_build',55),'r_medium'),strong,off,d('','r_full','t_ltout','r_medium'),strong,d('','r_short',n('t_easy',25),'t_kneel','t_rock','t_step','r_finish'),off);
 return o})();
if(typeof module!=='undefined')module.exports={Prog,ITEMS,TPLS};
