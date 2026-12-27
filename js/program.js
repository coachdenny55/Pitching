/* Shared by both apps: the programming library, what a plan looks like, ready-made templates, and the message that carries a plan to a phone. */
/* folder: [name, usual part of the day, shelf] */
const CATS={thr:['Catch and long toss','thr','Throwing'],drill:['Drills and plyos','thr','Throwing'],pen:['Mound and hitters','thr','Throwing'],rout:['Full routines','post','Arm care'],warm:['Warm-up','warm','Arm care'],mob:['Mobility','pre','Arm care'],cuff:['Bands and cuff','post','Arm care'],scap:['Shoulder blades','post','Arm care'],fore:['Forearm','post','Arm care'],oth:['Recovery extras','post','Arm care'],fast:['Fast arm and med ball','str','Strength and conditioning'],str:['Lifts','str','Strength and conditioning'],core:['Core','str','Strength and conditioning'],spd:['Sprints','str','Strength and conditioning'],cond:['Conditioning','str','Strength and conditioning']};
/* The parts of a day, in the order a player does them. */
const SECS={warm:'Warm-up',pre:'Pre-throw',thr:'Throwing',post:'Post-throw',str:'Strength and conditioning'};
/* The balls a drill can use: [name, ounces, dot color]. Driveline PlyoCare colors and weights, from their store page in December 2026,
   where they are listed in grams: 100, 125, 150, 225, 275, 350, 450, 700, 1000 and 1500. Coaches can change, remove or add any of them. */
const BALLS=Object.fromEntries([['gray','Gray',3.5,'#9aa0a6'],['dkgreen','Dark green',4.4,'#1f5c3a'],['yellow','Yellow',5.3,'#f5c518'],['red','Red',8,'#d62828'],['purple','Purple',9.7,'#7b3fb5'],['orange','Orange',12,'#f0801a'],['blue','Blue',16,'#1f5fd6'],['maroon','Maroon',25,'#7a1f2e'],['green','Green',35,'#2fa84f'],['pink','Pink',53,'#f06aa8']].map(([k,name,oz,hex])=>['bl_'+k,{id:'bl_'+k,name,oz,hex}]));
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
 for(const k in R)add('r_'+k,'rout',R[k].n,R[k].i,R[k].t,{r:k,sec:['short','full','quick'].includes(k)?'warm':k==='strength'?'str':'post'});
 const T=(id,cat,name,how,k,n,e,dose='')=>add('t_'+id,cat,name,how,dose,{k,n,...(e?{e}:{})});
 T('easy','thr','Easy catch','Loose and relaxed, well below full effort. Stay at a distance where the ball gets there without trying.','catch',40,1,'Up to about 90 ft');
 T('build','thr','Build-up catch','Start close and move back as the arm loosens. Stop where you can still throw on a line without reaching for more.','catch',50,2,'45 to 120 ft');
 T('ltout','thr','Long toss, no effort','Take your time going out. Loose arm, and the lower half does the work. No effort on the longest throws, no pulldowns.','catch',45,2,'90 ft and out');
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
 /* Used by the player's body check, and in the library like any other. Light on purpose: movement first, no hard stretching. */
 W('fsmash','fore','Forearm roll-out','Rest your forearm on a ball or roller on a table. Slow, light passes over the muscle. Stay off the bone on the inside of the elbow.','60 sec',{sec:'pre'});
 W('wriststr','fore','Palm-down forearm stretch','Arm in front, elbow slightly bent, palm down. Ease the fingers toward you with the other hand. Light pull on top of the forearm only.','2 × 20 sec',{sec:'pre'});
 W('fist','fore','Open and close','Arms relaxed. Make a loose fist, then spread the fingers wide.','2 × 20',{sec:'pre'});
 W('shrug','scap','Light band shrugs','Stand on a light band. Shrug straight up, pause, and lower slowly. It should feel easy.','2 × 10, light',{sec:'pre'});
 W('catcow','mob','Cat-cow','Hands and knees. Round your whole back slowly, then let it sink. Stay in the easy range.','8 to 10 slow reps');
 W('sidereach','mob','Sit-back side reach','Hands and knees, sit back on your heels. Walk both hands to one side until you feel a light pull along your ribs.','2 × 20 sec each side');
 W('ptilt','core','Pelvic tilts','On your back, knees bent. Gently press your low back into the floor, then let it go.','10 to 12 slow reps',{sec:'pre'});
 W('kneesq','mob','Easy knee squeeze','On your back, knees bent, ball or fist between them. Squeeze gently, about half effort. Ease off if the groin hurts.','5 × 10 sec');
 W('bridge','core','Glute bridge','On your back, knees bent. Squeeze your glutes and lift your hips without arching.','2 × 10, hold 2 sec',{sec:'pre'});
 W('legsw','mob','Leg swings','Hold a wall. Swing one leg front to back, then side to side. Start small and let it grow.','10 each way, each leg');
 W('kstraight','mob','Lying knee straightener','On your back, hold behind one thigh. Straighten the knee until you feel a light pull, then bend it. Keep it moving.','10 slow reps each side');
 W('march','warm','Marching walk','Walk tall and lift each knee to hip height. Easy pace.','2 × 20 yards');
 W('quadst','mob','Half-kneeling quad stretch','Back knee on a pad. Hold the back foot, tuck your hips under, and stay tall. Skip it if kneeling bothers the knee.','2 × 20 sec each side');
 W('wallsit','str','Easy wall sit','Back on a wall, slide down only part way. Hold where the knees feel fine.','3 × 20 sec',{sec:'pre'});
 W('heelup','str','Two-leg heel raises','Both feet. Up for 2 seconds, down for 2.','2 × 12',{sec:'pre'});
 W('kwmob','mob','Knee-to-wall rocks','Heel down, drive the knee to the wall over the little toe.','2 × 12 each side');
 W('calfst','mob','Calf stretch, straight and bent knee','Back heel down. Once with the knee straight, once with it bent.','30 sec each, twice',{sec:'post'});
 W('reach','mob','Diagonal reaches','Stand on one leg and reach the other foot behind and across. Keep the hips level.','2 × 5 each side');
 W('stepd','str','Slow step-down','Stand on a low box. Pelvis level, 3 seconds down.','3 × 6 each side');
 W('sidelift','core','Side plank with top-leg lift','Straight line, then lift the top leg and hold.','3 × 20 sec each side');
 W('jog','warm','Jog, skips and lunges','Easy jog, then skips, shuffles and walking lunges. You should be sweating a little.','5 min');
 W('screen','warm','Weekly screen','Your athletic trainer, coach or the same partner every week checks how your shoulders, hips and ankles move. Do it before you warm up or throw. They write the numbers down.','Before you warm up');
 W('rope','warm','Jump rope','Light and quick on the feet.','3 to 5 min');
 W('circles','warm','Arm circles','Small to big, both ways.','10 each way');
 W('mbwarm','warm','Light medicine ball turns','Easy rotational tosses into a wall, both sides.','8 each side, light ball');
 W('mbrot','fast','Rotational medicine ball throw','Side-on to a wall. Load the back hip and throw through the wall. Full rest between sets.','3 × 5 each side');
 W('mbslam','fast','Overhead medicine ball slam','Reach tall, then slam with the trunk, not only the arms.','3 × 5');
 W('hinge','str','Trap bar or hinge lift','Hips back, flat back, push the floor away.','3 × 5');
 W('split','str','Rear-foot-elevated split squat','Back foot on a bench. Lean slightly forward and load the front hip.','3 × 6 to 8 each side',{links:[['Animation','https://www.strengthlog.com/bulgarian-split-squat/']]});
 W('sldl','str','Single-leg hinge','Stand on one leg, hips level, back leg long.','3 × 6 to 8 each side',{links:[['Animation','https://www.strengthlog.com/single-leg-romanian-deadlift/']]});
 W('row','str','One-arm row','Pull the elbow to the back pocket. Let the shoulder blade move.','3 × 8 each side',{links:[['Animation','https://www.strengthlog.com/dumbbell-row/']]});
 W('push','str','Push-up','Body in one line, push the floor away at the top.','3 × 8 to 12');
 W('carry','str','Suitcase carry','Weight in one hand. Walk tall and don\'t lean.','3 × 30 yards each side');
 W('press','core','Pallof press','Band or cable at your side. Press it out and don\'t let it turn you.','2 to 3 × 10 each side',{links:[['Animation','https://www.strengthlog.com/pallof-press/']]});
 W('splank','core','Side plank','Straight line from ankle to shoulder.','2 to 3 × 30 sec each side',{links:[['Animation','https://www.strengthlog.com/side-plank/']]});
 W('calf','str','Slow calf raise off a step','3 seconds down, full range.','3 × 10');
 W('jump','str','Broad jump or box jump','Few reps, full rest, stick the landing.','4 × 3');
 W('lift','str','Team lift','Do the team lift as written by your strength coach.','');
 W('sprint','spd','30-yard sprints','Fast, with full recovery.','6 to 10 × 30 yards, walk back backward');
 W('build','cond','Striders','Build to fast but never all out.','4 to 6 × 50 to 60 yards, walk back');
 W('shuttle','cond','Shuttle runs','Change direction low and under control.','4 to 6 runs of 100 yards, rest 60 sec');
 W('bike','cond','Easy bike or walk','Easy enough to talk the whole time.','15 to 20 min',{sec:'post'});
 W('cool','oth','Cooling','Only if your trainer set it up. Cool packs, or ice with a towel between.','15 min');
 W('soft','oth','Hands-on work from a trainer','See the athletic trainer.','');
 W('food','oth','Food and fluids','Protein soon after, carbs and fluids now.','20 to 40 g of protein');
 W('sleep','oth','Sleep','The biggest thing you can do tonight.','8 hours or more');
 W('video','oth','Watch video','Look for one thing only, and write it down.','10 min');
 for(const[i,c,name,how,dose,x]of TRAIN)add(i,c,name,how,dose,x);
 return o})();

/* Pitch Smart, mlb.com/pitch-smart, checked December 2026: the most game pitches allowed for 0, 1, 2 and 3 days of rest. */
const PSMART={13:['13 to 14',[20,35,50,65],95],15:['15 to 16',[30,45,60,75],95],17:['17 to 18',[30,45,60,80],105],19:['19 to 22',[30,45,60,80],120]};
const Prog=(()=>{const id=x=>typeof x==='string'&&/^[\w-]{1,60}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x),str=(x,n)=>typeof x==='string'?x.trim().slice(0,n):'',day=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&!isNaN(Date.parse(x)),t=x=>num(x)&&x>0?Math.min(x,Date.now()):1,int=(x,m)=>num(x)&&x>=0&&x<=m?Math.round(x):null,own=Object.hasOwn;
 /* Web addresses only. Anything else is dropped, so a link can never run code. */
 const url=s=>{s=str(s,400);if(!s)return'';if(!/^[a-z][a-z\d+.-]*:/i.test(s))s='https://'+s;try{const u=new URL(s);return u.protocol==='https:'||u.protocol==='http:'?u.href:''}catch{return''}};
 const load=x=>[0,1,2,3,4].includes(x)?x:null;
 /* The drills on one card: [[drill name, [[ball id, sets, reps], ...], note, 1 if the note is for one pitcher], ...]. In a message each row also carries the ball's name, ounces and color, so a phone needs no list. */
 const oz=x=>num(x)&&x>0&&x<=400?Math.round(x*10)/10:null,hex=x=>/^#[0-9a-f]{6}$/i.test(x)?x:'#8a8f98',cnt=(x,m)=>num(x)&&x>=1?Math.min(m,Math.round(x)):1;
 const drills=a=>(Array.isArray(a)?a.slice(0,15):[]).filter(Array.isArray).map(([n,L,w,me])=>[str(n,80),(Array.isArray(L)?L.slice(0,15):[]).filter(Array.isArray).map(r=>[id(r[0])?r[0]:'',cnt(r[1],20),cnt(r[2],99),...(id(r[0])&&str(r[3],30)?[str(r[3],30),oz(r[4])??0,hex(r[5])]:[])]),...(str(w,400)?[str(w,400),...(me?[1]:[])]:[])]).filter(([n,L])=>n||L.length);
 /* Notes on exercises: {item id: text}. */
 const notes=m=>{const o={};for(const k of Object.keys(m||{}).slice(0,150))if(id(k)&&str(m[k],400))o[k]=str(m[k],400);return o};
 const total=dr=>(dr||[]).reduce((a,[,L])=>a+L.reduce((b,r)=>b+r[1]*r[2],0),0);
 /* Puts drills on an entry, a choice or an item. The throw count always follows from them. */
 const setDr=(e,dr)=>{const{dr:_,n,...r}=e,t=total(dr);return{...r,...(t?{n:Math.min(t,999)}:{}),dr}};
 const withDr=(e,x)=>{const dr=Array.isArray(x.dr)&&e.k?drills(x.dr):null;return!dr?e:total(dr)?setDr(e,dr):{...e,dr}};
 const ball=(own,i)=>{const c=own?.[i];return c&&!c.del&&c.kind==='ball'?c:BALLS[i]},balls=own=>[...new Set([...Object.keys(BALLS),...Object.values(own||{}).filter(r=>r.kind==='ball'&&!r.del).map(r=>r.id)])].map(i=>ball(own,i)).filter(b=>!b.off);
 const ballOf=(r,own)=>!r[0]?null:r[3]?{id:r[0],name:r[3],oz:r[4],hex:r[5]}:ball(own,r[0])||{id:r[0],name:'Removed ball',hex:'#8a8f98'};
 const ballTxt=b=>b.name+(b.oz?` (${b.oz} oz)`:''),repTxt=r=>`${r[1]>1?r[1]+' sets × ':r[0]?'× ':''}${r[2]} rep${r[2]===1?'':'s'}`;
 /* The drills as a reader sees them. Used by both apps. */
 const drView=(dr,own,E)=>{if(!dr.length)return'';const one=dr.length===1&&!dr[0][0];if(one&&dr[0][1].length===1&&!dr[0][1][0][0]&&dr[0][1][0][1]===1&&!dr[0][2])return'';return`<div class="drs">${dr.map(([n,L,w])=>`<div>${n?`<b>${E(n)}</b>`:''}${L.map(r=>{const b=ballOf(r,own);return`<span class="br">${b?`<i class="dot" style="background:${hex(b.hex)}"></i>${E(ballTxt(b))} `:''}${repTxt(r)}</span>`}).join('')}${w?`<p class="cue">${E(w)}</p>`:''}</div>`).join('')}</div>`};
 const entry=x=>{if(!x||!id(x.i)||!own(SECS,x.s))return null;const o={u:id(x.u)?x.u:uid(),i:x.i,s:x.s},d=str(x.d,120),n=str(x.x,400),c=int(x.n,999);if(d)o.d=d;if(n){o.x=n;if(x.xp)o.xp=1}if(x.k&&own(KINDS,x.k)){o.k=x.k;if(c!==null)o.n=c;if([1,2,3].includes(x.e))o.e=x.e}Object.assign(o,withDr(o,x));if(x.f)o.f=1;
  if(Array.isArray(x.o)){const L=x.o.slice(0,12).filter(q=>id(q?.i)).map(q=>{const c=int(q.n,999),d=str(q.d,120);return withDr({i:q.i,...(d?{d}:{}),...(q.k&&own(KINDS,q.k)?{k:q.k,...(c===null?{}:{n:c}),...([1,2,3].includes(q.e)?{e:q.e}:{})}:{})},q)});if(L.length>1){o.o=L;o.t=str(x.t,80)||'Pick one';if(BY.includes(x.by))o.by=x.by;if(o.by==='c'){const w=str(x.w,200);if(w)o.w=w;if(x.lk==='m'||x.lk==='s'){o.lk=x.lk;if(x.pb==='r')o.pb='r'}}return use(o,L.some(q=>q.i===o.i)?o.i:L[0].i)}}return o};
 /* A pick-one entry holds every choice in o, and a copy of the chosen (or first) one at the top, so the rest of the app reads it like any other entry.
    by: missing = the player picks, c = the coach picked, r = the app rotates it when the day is filled in.
    w: a short note on a coach's pick. lk: the pick comes from a standing lock (m = set by hand, s = from the screen), and pb remembers a rotating slot under it. */
 const opt=(x,d)=>({i:x.id,...(d||x.dose?{d:d||x.dose}:{}),...(x.k?{k:x.k,...(num(x.n)?{n:x.n}:{}),...(x.e?{e:x.e}:{}),...(x.dr?{dr:x.dr}:{})}:{})});
 const asOpt=e=>({i:e.i,...(e.d?{d:e.d}:{}),...(e.k?{k:e.k,...(num(e.n)?{n:e.n}:{}),...(e.e?{e:e.e}:{}),...(e.dr?{dr:e.dr}:{})}:{})});
 /* Changes an entry, or every choice in a pick-one entry. */
 const each=(e,f)=>{if(!e.o){const q=asOpt(e),r=f(q);if(r===q)return e;const{d,k,n,e:ef,dr,...x}=e;return{...x,...r}}const o=e.o.map(f);return o.every((q,i)=>q===e.o[i])?e:use({...e,o},e.i)};
 const use=(e,i)=>{const q=e.o?.find(q=>q.i===i);if(!q)return e;const{d,k,n,e:ef,dr,...r}=e;return{...r,...q}};
 const uid=()=>Math.random().toString(36).slice(2,8);
 const body=d=>{const o={items:(Array.isArray(d?.items)?d.items.slice(0,60):[]).map(entry).filter(Boolean)},n=str(d?.note,600);if(n)o.note=n;if(load(d?.load)!==null)o.load=d.load;if(d?.unk)o.unk=true;return o};
 /* A pick-one group in the library: menu is a list of [item id, dose]. */
 const MENU=x=>Array.isArray(x?.menu)&&x.menu.length>0,menu=a=>a.slice(0,12).map(q=>typeof q==='string'?[q,'']:[q?.[0],str(q?.[1],120)]).filter(q=>id(q[0]));
 const BY=['c','r'];
 /* The steps of a routine a coach made or changed, in the same shape as routines.js. */
 const picks=a=>(Array.isArray(a)?a.slice(0,30):[]).filter(Array.isArray).map(c=>[id(c[0])?c[0]:'',str(c[1],120),str(c[2],120),...(c[3]==='loose'?['loose']:[])]).filter(c=>c[0]||c[1]);
 const rsteps=a=>a.slice(0,30).map(s=>{const n=str(s?.n,80),d=str(s?.d,160),note=str(s?.note,400),c=picks(s?.c),w=picks(s?.swap?.c);return{...(n?{n}:{}),...(d?{d}:{}),...(note?{note}:{}),...(s?.loose?{loose:1}:{}),...(s?.two?{two:1}:{}),...(s?.circ?{circ:1}:{}),c:c.length?c:n?[['',n,'']]:[],...(w.length?{swap:{note:str(s.swap.note,400),c:w}}:{})}}).filter(s=>s.c.length);
 const item=x=>{if(!x||!id(x.id)||!str(x.name,80)||!own(CATS,x.cat))return null;const k=MENU(x)?null:x.k&&own(KINDS,x.k)&&isThrow(x)?x.k:x.cat==='drill'?'plyo':isThrow(x)?'catch':null,n=int(x.n,999);return withDr({id:x.id,cat:x.cat,name:str(x.name,80),how:str(x.how,2000),link:url(x.link),dose:str(x.dose,120),...(own(SECS,x.sec)?{sec:x.sec}:{}),...(id(x.of)?{of:x.of}:{}),...(x.cat==='rout'&&Array.isArray(x.rs)?{rs:rsteps(x.rs),...(own(R,x.rt)?{rt:x.rt}:{})}:{}),...(MENU(x)?{menu:menu(x.menu),...(BY.includes(x.by)?{by:x.by}:{})}:{}),...(k?{k,...(n===null?{}:{n}),...([1,2,3].includes(x.e)?{e:x.e}:{})}:{})},x.cat==='drill'&&k&&total(drills(x.dr))?{dr:x.dr}:{})};
 const map=m=>{const o={};for(const k of Object.keys(m||{}).slice(0,200))if(id(k)&&(m[k]===''||id(m[k])))o[k]=m[k];return o};
 /* Standing locks for one pitcher: {item id: [last day or '', note]}. */
 const locks=m=>{const o={};for(const k of Object.keys(m||{}).slice(0,40))if(id(k)&&Array.isArray(m[k]))o[k]=[day(m[k][0])?m[k][0]:'',str(m[k][1],200)];return o};
 /* A row in the coach's store: an item, a template, a planned day, a pitcher's swaps, a star, a hidden item, the prehab picked from a pitcher's screens, a ball, a pitcher's own version of some drills, or notes that always go with an exercise (cue for everyone, cues for one pitcher). */
 const row=r=>{if(!r||!id(r.id))return null;const b={id:r.id,kind:r.kind,mod:t(r.mod),...(r.del===true?{del:true}:{})};
  if(r.kind==='item'){const x=item(r);return x?{...x,...b}:null}
  if(r.kind==='star'||r.kind==='hide')return b;
  if(r.kind==='cue'){const w=str(r.text,400);return id(r.i)&&(w||r.del)?{...b,id:'cu_'+r.i,i:r.i,text:w}:null}
  if(r.kind==='ball'){const n=str(r.name,30),w=oz(r.oz);return n?{...b,name:n,...(w?{oz:w}:{}),hex:hex(r.hex),...(r.off?{off:true}:{})}:null}
  if(r.kind==='tpl'){const n=str(r.name,60);return n?{...b,name:n,...(id(r.of)?{of:r.of}:{}),days:(Array.isArray(r.days)?r.days.slice(0,14):[]).map(body)}:null}
  if(!id(r.p))return null;
  if(r.kind==='pre')return{...b,id:'pr_'+r.p,p:r.p,key:str(r.key,80),items:(Array.isArray(r.items)?r.items.slice(0,20):[]).filter(x=>id(x?.i)&&own(SECS,x.s)).map(x=>({i:x.i,s:x.s})),...(r.no?{no:true}:{}),...(r.lock==='n'||day(r.lock)?{lock:r.lock}:{})};
  if(r.kind==='cues')return{...b,id:'cp_'+r.p,p:r.p,map:notes(r.map)};
  if(r.kind==='own'){const m={};for(const k of Object.keys(r.map||{}).slice(0,60))if(id(k)&&Array.isArray(r.map[k]))m[k]=drills(r.map[k]);return{...b,id:'ow_'+r.p,p:r.p,map:m}}
  if(r.kind==='lock')return{...b,id:'lk_'+r.p,p:r.p,map:locks(r.map)};
  if(r.kind==='swap')return{...b,id:'sw_'+r.p,p:r.p,map:map(r.map)};
  if(r.kind==='day')return day(r.date)?{...b,id:r.p+'_'+r.date,p:r.p,date:r.date,...body(r),...(num(r.sent)?{sent:r.sent}:{})}:null;return null};
 /* What the coach sees for one id: the built-in item, their changes to it, or their own item. */
 const get=(own,i)=>{const c=own?.[i];const b=ITEMS[i];if(c&&!c.del&&c.kind!=='tpl')return{...b,steps:undefined,k:undefined,n:undefined,e:undefined,dr:undefined,sec:undefined,...c,links:!c.link?[]:b?.links[0]?.[1]===c.link?b.links:[['See it',c.link]],mine:true,base:!!b,...(c.rs?{r:b?.r||c.id}:{})};return ITEMS[i]};
 /* A routine the way routines.js writes it, with a coach's changes if there are any. base: the built-in routine it is, or was copied from. */
 const routine=x=>x?.rs?{...R[x.rt||x.r],n:x.name,t:x.dose,i:x.how,s:x.rs}:own(R,x?.r||'')?R[x.r]:null,base=x=>x?.rt||(own(R,x?.r||'')?x.r:'');
 const from=(x,s,get=i=>ITEMS[i])=>{if(!MENU(x))return one(x,s);const o=menu(x.menu).map(([i,d])=>{const y=get(i);return y&&!MENU(y)?opt(y,d):null}).filter(Boolean);if(!o.length)return one({...x,menu:undefined},s);const e={u:uid(),i:o[0].i,s:isThrow(x)?'thr':s&&s!=='thr'?s:x.sec||CATS[x.cat][1]};return o.length<2?{...e,...o[0]}:{...e,...o[0],o,t:x.name,...(x.by?{by:x.by}:{})}};
 const one=(x,s)=>({u:uid(),s:isThrow(x)?'thr':s&&s!=='thr'?s:x.sec||CATS[x.cat][1],...opt(x)});
 const thrOf=d=>(d?.items||[]).filter(e=>e.k).map(e=>({k:e.k,n:e.n,e:e.e}));
 /* Planned load, worked out the same way as a logged day. */
 const loadOfPlan=d=>{if(!d||d.del)return null;if(num(d.load))return d.load;const T=thrOf(d);return T.length?loadGuess({thr:T}):d.unk?null:d.items?.length?0:null};
 const swaps=(p,sw)=>({...(p?.loose?{'cross-body-stretch':''}:{}),...(sw&&!sw.del?sw.map:{})});
 /* Puts a pitcher's standing swaps into a list of entries. */
 const fit1=(e,m,get)=>{if(e.o){if(!e.o.some(q=>own(m,q.i)))return e;const seen=new Set,o=e.o.flatMap(q=>{if(!own(m,q.i))return[q];const y=m[q.i]&&get(m[q.i]);return y&&!MENU(y)?[opt(y)]:[]}).filter(q=>!seen.has(q.i)&&seen.add(q.i));if(!o.length)return null;const w=own(m,e.i)?m[e.i]:e.i,r=use({...e,o,i:''},o.some(q=>q.i===w)?w:o[0].i);if(o.length<2||!w||!o.some(q=>q.i===w)){delete r.by;delete r.lk;delete r.w;delete r.pb}if(o.length<2){delete r.o;delete r.t}return r}
  if(!own(m,e.i))return e;const x=m[e.i]&&get(m[e.i]);return x?{...from(x,e.s,get),...(e.x?{x:e.x,...(e.xp?{xp:1}:{})}:{}),u:e.u}:null};
 const fit=(list,m,get)=>list.flatMap(e=>{const r=fit1(e,m,get);return r?[{...r,u:uid()}]:[]});
 /* App rotates: a different choice each week, and on different days of the week. */
 const turn=(e,date)=>{if(e.by!=='r'||!e.o)return e;const n=days('2026-01-05',date);return use(e,e.o[(((Math.floor(n/7)+(n%7+7)%7)%e.o.length)+e.o.length)%e.o.length].i)};
 /* Puts standing locks into pick-one slots. L: [{i, w, k}], strongest first. A pick made for just that day stays. Without a matching lock, an old one is taken off. */
 const pin=(items,L,date)=>items.map(e=>{if(!e.o)return e;let r=e;if(e.lk){const{lk,w,by,pb,...x}=e;r=pb?{...x,by:pb}:x}if(r.by==='c')return r;const l=L.find(l=>r.o.some(q=>q.i===l.i));if(!l)return e.lk&&date?turn(r,date):r;return{...use(r,l.i),by:'c',lk:l.k,...(l.w?{w:l.w}:{}),...(r.by==='r'?{pb:'r'}:{})}});
 const touches=(e,m)=>own(m,e.i)||!!e.o?.some(q=>own(m,q.i));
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
 /* Drills just as the app ships them travel as a 1, to keep a message short. If the phone's copy adds up differently, it shows only the count. */
 const thin=q=>JSON.stringify(q.dr)===JSON.stringify(ITEMS[q.i]?.dr)?1:q.dr,thick=(dr,i,n)=>dr!==1?dr:own(ITEMS,i)&&total(ITEMS[i].dr)===n?ITEMS[i].dr:undefined;
 const lean=e=>[e.i,e.s,e.d||'',e.x||'',e.k||0,e.n??-1,e.e||0,e.u,...(e.o&&e.by!=='r'?[[e.t,e.o.map(q=>[q.i,q.d||'',q.k||0,q.n??-1,q.e||0,...(q.dr?[thin(q)]:[])]),...(e.by?[1,e.w||'']:[])]]:e.dr?[0]:[]),...(e.dr&&!(e.o&&e.by!=='r')?[thin(e)]:[])];
 /* A ball the coach changed or added goes along by name. The app already knows the rest. */
 const tellBalls=(e,own)=>each(e,q=>q.dr?.some(([,L])=>L.some(r=>own[r[0]]))?{...q,dr:q.dr.map(([n,L,...w])=>[n,L.map(r=>{const b=own[r[0]]&&ball(own,r[0]);return b&&b!==BALLS[r[0]]?[...r.slice(0,3),b.name,b.oz||0,b.hex]:r.slice(0,3)}),...w])}:q);
 /* plans: [{code, ids, days: {date: day or null}, map, locks}]. Only the items these plans use, and only the coach's own, travel along. */
 const own1=Object.hasOwn,stepIds=x=>(x.rs||[]).flatMap(s=>[...s.c,...(s.swap?.c||[])]).map(c=>c[0]).filter(Boolean);
 const make=(src,name,plans,own,fromDate,toDate,role,first)=>{const items={},need=i=>{const c=own[i];if(c&&!c.del&&!own1(items,i)){items[i]=[c.cat,c.name,c.how,c.link,c.dose,...(c.rs?[c.sec||'',c.rt||'',c.rs]:[])];stepIds(c).forEach(need)}};
  const out=plans.map(p=>{const d={};for(const k in p.days){const x=p.days[k];if(!x||x.del)continue;x.items.forEach(e=>{need(e.i);if(e.by!=='r')e.o?.forEach(q=>need(q.i))});d[k]=[loadOfPlan(x)??-1,x.note||'',x.items.map(e=>lean(tellBalls(e,own)))]}for(const k in p.map)if(p.map[k])need(p.map[k]);for(const k in p.locks)need(k);return{c:p.code,i:p.ids,d,m:p.map,...(Object.keys(p.locks||{}).length?{l:p.locks}:{}),...(Object.keys(p.notes||{}).length?{nt:p.notes}:{})}}),nt=notes(Object.fromEntries(Object.values(own).filter(r=>r.kind==='cue'&&!r.del).map(r=>[r.i,r.text])));
  return{v:1,s:src,n:name,...(role==='t'?{r:'t'}:{}),...(first?{g:1}:{}),at:Date.now(),f:fromDate,t:toDate,...(Object.keys(nt).length?{nt}:{}),x:items,p:out}};
 /* The same plans, each locked with one player's private code. Anything only one player has (days, notes, swaps, an exercise nobody else got) stays in that player's part.
    What at least two players share word for word is stored once, so a team message stays short enough to text. */
 const packTo=async(o,pins)=>{const zip=x=>pipe(te.encode(JSON.stringify(x)),new CompressionStream('deflate-raw'),5e6),who=new Map,bare=e=>JSON.stringify([...e.slice(0,3),'',...e.slice(4,7),'',...e.slice(8)]);
  o.p.forEach((p,n)=>{for(const k in p.d)for(const e of p.d[k][2]){const s=bare(e);if(!who.has(s))who.set(s,new Set);who.get(s).add(n)}});const T=[...who].filter(([,w])=>w.size>1).map(([s])=>s),at=new Map(T.map((s,i)=>[s,i]));
  const uses=o.p.map(p=>{const u=new Set,need=i=>{if(!own1(o.x,i)||u.has(i))return;u.add(i);(o.x[i][7]||[]).flatMap(s=>[...s.c,...(s.swap?.c||[])]).forEach(c=>c[0]&&need(c[0]))};for(const k in p.d)for(const e of p.d[k][2]){need(e[0]);e[8]?.[1]?.forEach(q=>need(q[0]))}for(const k in p.m)if(p.m[k])need(p.m[k]);for(const k in p.l||{})need(k);return u});
  const many=i=>uses.filter(u=>u.has(i)).length>1,pick=f=>Object.fromEntries(Object.entries(o.x).filter(([i])=>f(i))),{p,x,...head}=o;
  /* Whole days that several players share go in once too. A day's note joins them only if every player has it, so a note to one or two stays theirs. */
  const all=n=>n&&p.every(q=>Object.values(q.d).some(d=>d[1]===n)),day=([l,note,L])=>L.some(e=>e[3]||!at.has(bare(e)))?'':JSON.stringify([l,all(note)?note:'',L.map(e=>at.get(bare(e)))]),cnt=new Map;for(const q of p)for(const s of new Set(Object.values(q.d).map(day)))if(s)cnt.set(s,(cnt.get(s)||0)+1);
  const Y=[...cnt].filter(([,n])=>n>1).map(([s])=>s),yat=new Map(Y.map((s,i)=>[s,i]));
  const mine=await Promise.all(p.map((q,n)=>zip({...q,x:pick(i=>uses[n].has(i)&&!many(i)),d:Object.fromEntries(Object.entries(q.d).map(([k,[l,note,L]])=>[k,yat.has(day(q.d[k]))?[-2,yat.get(day(q.d[k])),L.map(e=>e[7]).join(' '),...(note&&!all(note)?[note]:[])]:[l,note,L.map(e=>{const i=at.get(bare(e));return i===undefined?e:e[3]?[i,e[7],e[3]]:[i,e[7]]})]]))})));
  const s='PLAN2:'+enc(await Team.sealMany(pins,await zip({...head,x:pick(many),e:T.map(s=>JSON.parse(s)),y:Y.map(s=>JSON.parse(s))}),mine));return s+':'+await Team.mark(s)};
 const readTo=async(s,pin)=>{const m=s.match(/PLAN2:([0-9A-Za-z]+):([0-9a-f]{8})/);if(!m||await Team.mark('PLAN2:'+m[1])!==m[2])throw Error('cut');const r=await Team.openMany(dec(m[1]),pin);if(!r)throw Error('locked');
  const[a,q]=await Promise.all(r.map(async u=>JSON.parse(new TextDecoder().decode(await pipe(u,new DecompressionStream('deflate-raw'),3e6))))),d={};for(const k in q.d||{}){let[l,note,L,own]=q.d[k];if(l===-2){const y=a.y?.[note];if(!Array.isArray(y)||!Array.isArray(y[2]))continue;const u=String(L).split(' ');L=y[2].map((n,i)=>[n,u[i]]);l=y[0];note=own||y[1]}d[k]=[l,note,(Array.isArray(L)?L:[]).map(e=>{if(typeof e?.[0]!=='number')return e;const b=a.e?.[e[0]];if(!Array.isArray(b))return null;const c=[...b];c[7]=e[1];c[3]=e[2]||'';return c}).filter(Boolean)]}
  return clean({...a,x:{...a.x,...q.x},p:[{...q,d}]})};
 /* A player's own logs, going back to them after a lost phone. Locked with their private code. */
 const packLogs=async(o,pin)=>{const zip=x=>pipe(te.encode(JSON.stringify(x)),new CompressionStream('deflate-raw'),5e6),s='LOGS1:'+enc(await Team.sealMany([pin],await zip({}),[await zip(o)]));return s+':'+await Team.mark(s)};
 const readLogs=async(text,pin)=>{const m=text.replace(/\s+/g,'').match(/LOGS1:([0-9A-Za-z]+):([0-9a-f]{8})/);if(!m||await Team.mark('LOGS1:'+m[1])!==m[2])throw Error('cut');const r=await Team.openMany(dec(m[1]),pin);if(!r)throw Error('locked');
  const o=JSON.parse(new TextDecoder().decode(await pipe(r[1],new DecompressionStream('deflate-raw'),5e6))),L=x=>Array.isArray(x)?x:[];return{at:+o.at||0,days:L(o.days).map(Player.oneDay).filter(Boolean),meas:L(o.meas).map(Player.oneMeas).filter(Boolean)}};
 /* Finds a plan in pasted text. Null when there is none; throws when it was cut off or changed. */
 const read=async(text,pin)=>{const s=text.replace(/\s+/g,'');if(/PLAN2:/.test(s))return readTo(s,pin);const m=s.match(/PLAN1:([0-9A-Za-z]+):([0-9a-f]{8})/);if(!m){if(/PLAN1:/.test(s))throw Error('cut');return null}if(await Team.mark('PLAN1:'+m[1])!==m[2])throw Error('cut');
  return clean(JSON.parse(new TextDecoder().decode(await pipe(dec(m[1]),new DecompressionStream('deflate-raw'),3e6))))};
 const clean=o=>{if(o?.v!==1||!id(o.s)||!day(o.f)||!day(o.t)||o.f>o.t||!Array.isArray(o.p))return null;const items={};for(const k of Object.keys(o.x||{}).slice(0,400)){const a=o.x[k];if(!Array.isArray(a))continue;const x=item({id:k,cat:a[0],name:a[1],how:a[2],link:a[3],dose:a[4],sec:a[5],rt:a[6],rs:a[7]});if(x)items[k]=x}
  const plans=o.p.slice(0,80).map(p=>{const days={};for(const k of Object.keys(p?.d||{}).slice(0,200)){const a=p.d[k];if(!day(k)||k<o.f||k>o.t||!Array.isArray(a))continue;days[k]=body({load:a[0],unk:a[0]===-1,note:a[1],items:(Array.isArray(a[2])?a[2]:[]).filter(Array.isArray).map(e=>({i:e[0],s:e[1],d:e[2],x:e[3],k:e[4],n:e[5],e:e[6],u:e[7],dr:thick(e[9],e[0],e[5]),...(Array.isArray(e[8])&&Array.isArray(e[8][1])?{t:e[8][0],o:e[8][1].filter(Array.isArray).map(q=>({i:q[0],d:q[1],k:q[2],n:q[3],e:q[4],dr:thick(q[5],q[0],q[3])})),...(e[8][2]===1?{by:'c',w:e[8][3]}:{})}:{})}))})}return{code:str(p?.c,20),ids:(Array.isArray(p?.i)?p.i:[]).filter(id).slice(0,20),days,map:map(p?.m),locks:locks(p?.l),notes:notes(p?.nt)}});
  return plans.length?{src:o.s,name:str(o.n,30)||'Your coach',role:o.r==='t'?'t':'',first:o.g===1,at:t(o.at),from:o.f,to:o.t,items,nt:notes(o.nt),plans}:null};
 /* What a phone keeps: one plan per coach or trainer, so one never wipes the other's. */
 const kept=a=>{const o={};for(const k of Object.keys(a||{}).slice(0,6)){const s=a[k];if(!id(k)||!s)continue;const days={},items={};for(const d in s.days||{})if(day(d))days[d]=body(s.days[d]);for(const i in s.items||{}){const x=item(s.items[i]);if(x)items[x.id]=x}o[k]={name:str(s.name,30)||'Your coach',role:s.role==='t'?'t':'',first:s.first===true,at:t(s.at),days,items,map:map(s.map),locks:locks(s.locks),nt:notes(s.nt),my:notes(s.my)}}return o};
 const accept=(all,pk,plan,today)=>{const old=all[pk.src],days={},cut=addDays(today,-60);for(const d in old?.days||{})if((d<pk.from||d>pk.to)&&d>=cut)days[d]=old.days[d];Object.assign(days,plan.days);const used=new Set([...Object.values(days).flatMap(d=>d.items.flatMap(e=>[e.i,...(e.o||[]).map(q=>q.i)])),...Object.values(plan.map),...Object.keys(plan.locks||{})]),items={},all1={...old?.items,...pk.items};for(const k of[...used])if(own(all1,k))stepIds(all1[k]).forEach(i=>used.add(i));for(const[k,x]of Object.entries(all1))if(used.has(k))items[k]=x;return{...all,[pk.src]:{name:pk.name,role:pk.role,first:pk.first,at:pk.at,days,items,map:plan.map,locks:plan.locks,nt:pk.nt,my:plan.notes}}};
 return{drills,total,setDr,ball,balls,ballOf,ballTxt,repTxt,drView,each,asOpt,routine,base,MENU,use,opt,fit1,turn,pin,touches,mailText,mailFind,mailOpen,id,row,item,body,entry,get,from,uid,url,loadOfPlan,thrOf,swaps,fit,pack,packTo,packLogs,readLogs,make,read,kept,accept,isOuting:d=>!!d&&!d.del&&(d.items||[]).some(e=>e.k==='game'||e.k==='live')}})();

/* ---------- ready-made templates ----------
   Starting points built from the arm care routines. An entry is an item id, or [id, changes]. Counts are examples to edit. */
/* Ready-made days and weeks. mon: the week is written Monday to Sunday. */
const TPLS=(()=>{const d=(note,...a)=>({note,items:a.map(x=>{const[i,o]=Array.isArray(x)?x:[x];return{...Prog.from(ITEMS[i]),...o}})}),o={},T=(id,name,...days)=>o['b_'+id]={id:'b_'+id,name,days,built:true},W=(id,name,...days)=>{T(id,name,...days).mon=true};
 const n=(i,c,x)=>[i,{n:c,...x}],off={note:'No throwing. Roll or stretch what is tight.',load:0,items:[]},half='m_half',strider='w_build',up=['r_full','t_plyoshort'],full=['r_full','t_plyofull'];
 const block=['r_noeq',['r_strength',{s:'str'}]],lt=n('t_ltout',30),SB='Strength Block needs 3 days on both sides of a game outing.';
 const game=d('',...up,'t_start','m_live'),short=d('Up to about 30 pitches.',...up,n('t_live',30),'m_live'),rec=d('No throwing, or very light catch. Usually your sorest day.','r_recovery'),lift=d('No throwing, or very light catch. If your legs are heavy, lift tomorrow.','r_recovery','w_leglift');
 const noeff=d('Take your time going out. Loose arm, the lower half does the work. No pulldowns.',...up,'t_ltout','r_medium','m_sprint'),ltp=d('Air under it going out, then pulldowns coming in.',...full,'t_ltmax','t_pull','r_medium',half);
 const blendB=d('Long toss, then command of each pitch.',...up,lt,'m_blendb','r_medium','m_sprint'),blendSB=d(SB,...up,lt,'m_blenda',...block,'m_sprint'),boxSB=d(SB,...up,'t_ltmax','t_pull','t_box',...block,half);
 const recov=d('Light day. Fewer throws as well as softer ones.','r_short','t_football','r_recovery'),scap=d('Light catch, then shoulder blades.','r_short','t_football','w_scapmenu','m_upper','m_hip','m_easy'),pre=d('Feel ready, not worked.','r_short','t_plyoshort',n('t_easy',30),'r_finish',strider),easySB=d(SB,'r_short','t_easy',...block);
 T('wk7','Starter, 7-day turn',game,lift,noeff,ltp,blendSB,scap,pre);
 T('wk6','Starter, 6-day turn',game,lift,noeff,d(SB+' Two sets of each today.',...up,lt,'m_blenda','r_noeq',['r_strength',{s:'str',x:'2 sets of each'}],'m_sprint'),recov,pre);
 T('wk5','Starter, 5-day turn',game,lift,blendB,noeff,pre);
 const ready=d('Ready to pitch. After you log what you really threw, the app picks your after-throwing routine.','r_short',n('t_easy',25));
 T('rel','Reliever week, ready days 5 to 7',d('','r_short',n('t_build',35),n('t_feel',12),'r_medium'),d('','r_short',n('t_easy',30),'w_sprint','r_finish'),d('','r_short',n('t_build',35),n('t_feel',12),'r_medium'),d('','r_short',n('t_easy',25),'r_finish'),ready,ready,ready);
 W('fsat','Fall week, Live on Saturday',off,ltp,blendSB,recov,pre,game,rec);W('fsun','Fall week, Live on Sunday',rec,noeff,ltp,blendSB,recov,pre,game);
 W('wthu','Winter week, Live on Thursday',boxSB,recov,pre,short,rec,{note:'Off, or leg lift.',load:0,items:[]},off);W('wfri','Winter week, Live on Friday',noeff,boxSB,recov,pre,short,rec,off);
 T('build','Off-season build week',d('',...up,n('t_build',55),'r_medium'),easySB,off,noeff,easySB,d('','r_short',n('t_easy',25),'t_kneel','t_rock','t_step','r_finish'),off);
 T('game','Live - Long, start',game);T('liveshort','Live - Short, up to 30 pitches',short);T('hardpen','Heavy Bullpen',d('Strength Block in place of the Light Reset if you have 3 days on both sides of a game outing.',...up,lt,'m_heavy','r_light','m_sprint'));
 T('ltp','Long Toss Plus',ltp);T('ltpbox','Long Toss Plus + Short Box',d('',...up,'t_ltmax','t_pull','t_box','r_medium',half));T('hlt','Heavy Long Toss - Pull Downs',d('',...full,'t_ltmax','t_pull10','r_medium',half));T('velo','PlyoCare Velo, off-season',d('Only when your coach has approved it.',...full,'t_velo','r_medium',half));
 T('blenda','Mound Blend A',d('Long toss, then 15 pitches at 80 to 90%.',...up,lt,'m_blenda','r_medium','m_sprint'));T('str','Mound Blend A + Strength Block',blendSB);T('pen','Mound Blend B - Command',blendB);T('toss','Long Toss to No Effort',noeff);
 T('fast','Fast Arm Day',d('Fresh arm, at least 2 days before you pitch. Every rep fast and clean.',...up,'t_ltout','m_power','m_cuffq','m_brake',...['cross-body-stretch','m_upper','m_hip'].map(i=>[i,{s:'str'}])));
 T('lift','Leg lift day',{...d('Stop each set with 2 to 3 good reps left.','m_hinge','m_squat','m_side','m_pull','m_press','m_brace'),load:0});T('rec','Day after Live',rec);T('easy','Recovery',recov);T('scap','Recovery - Scap Day',scap);T('pre','Day Before Game',pre);T('nothrow','No Throw Recovery',{...d('No throwing. Work on mechanics, video or the mental game.','w_scapmenu','w_video','m_easy'),load:0});T('drill','Drill day',d('','r_short',n('t_easy',25),'t_kneel','t_rock','t_walk','r_finish'));T('off','Off Day',off);
 return o})();
if(typeof module!=='undefined')module.exports={Prog,ITEMS,TPLS};
