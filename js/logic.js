/* ---------- What is measured. mdc = change needed before we call it real. ---------- */
const AREAS={shoulder:'Shoulder',forearm:'Forearm',neck:'Neck',tspine:'Upper back',hips:'Hips',ankle:'Ankle',control:'Balance',strength:'Cuff',legs:'Leg strength',sore:'Soreness'};
const ARM=['shoulder','forearm','strength','sore'],CHAIN=['neck','tspine','hips','ankle','control','legs'];
const TN=['t','n'],BF=['b','f'];
const SIDE={t:'Throwing',n:'Other',b:'Back leg',f:'Front leg'};
const M=[
{k:'sh5',was:'sosh',q:1,a:'sore',l:'Shoulder soreness',u:' of 5',s:[''],tiers:'wrgf',max:5,how:'Ask for 0 to 5. 0 perfect, 1 good, 2 noticeable, 3 see the athletic trainer, 4 no throwing until the trainer clears it, 5 stop. Sharp pain, numbness or tingling is a stop at any number.'},
{k:'el5',was:'soel',q:1,a:'sore',l:'Elbow soreness',u:' of 5',s:[''],tiers:'wrgf',max:5,how:'Same 0 to 5 scale. Ask about the inside of the elbow by name.'},
// What the trainer sees and feels, saved as 0, 1 or 2. Not a player score.
{k:'sw',q:1,a:'sore',l:'Swelling, trainer check',s:['sh','el','fh'],sl:{sh:'Shoulder',el:'Elbow',fh:'Forearm or hand'},opts:['None','Mild','Obvious'],tiers:'wrgf',max:2,how:'Look and feel, next to the other arm. Mild is puffiness you have to look for. Obvious is swelling anyone would notice. Record None once it is gone, because a mark stays until the next time you check that spot. A whole arm or hand that swells, turns blue or red, or feels heavy can be a blood clot. Send them to a doctor the same day.'},
// Soreness used to be 0 to 10. Kept so old checks still read right. New checks don't ask for these.
{k:'sosh',old:1,q:1,a:'sore',l:'Shoulder soreness, old scale',u:' of 10',s:[''],tiers:'',max:10},
{k:'soel',old:1,q:1,a:'sore',l:'Elbow soreness, old scale',u:' of 10',s:[''],tiers:'',max:10},
{k:'pc',q:1,a:'info',l:'Pitches thrown today',u:'',s:[''],tiers:'g',max:250,how:'Game or bullpen pitches. This is saved with the check, not graded.'},
{k:'er',q:2,a:'shoulder',l:'Shoulder external rotation',u:'°',s:TN,tiers:'wrgf',mdc:8,max:180,how:'On the back, arm out at 90°, elbow bent 90°, shoulder blade held. Let the forearm fall back without the ribs lifting. No goniometer: lay a phone level on the forearm.'},
{k:'ir',q:2,a:'shoulder',l:'Shoulder internal rotation',u:'°',s:TN,tiers:'wrgf',mdc:6,max:120,how:'Same position. Hold the front of the shoulder down and turn the forearm forward. Stop when the shoulder blade starts to lift.'},
{k:'tot',q:2,a:'shoulder',l:'Total rotation',u:'°',s:TN,calc:v=>s=>num(v['er_'+s])&&num(v['ir_'+s])?v['er_'+s]+v['ir_'+s]:null,mdc:10,tiers:''},
{k:'fl',q:2,a:'shoulder',l:'Shoulder flexion',u:'°',s:TN,tiers:'wrgf',mdc:8,max:200,how:'On the back, knees bent, low back flat. Hold the outside edge of the shoulder blade and raise the arm overhead.'},
{k:'ab',q:2,a:'shoulder',l:'Shoulder abduction',u:'°',s:TN,tiers:'f',mdc:10,max:200,how:'On the back, palm up. The pitcher raises the arm out to the side and up toward the ear on their own, without leaning the trunk or shrugging. A plastic goniometer is steadier than a digital one here. In one study of healthy adults, repeat readings by the same tester could differ by about 10° with a goniometer and 14 to 21° with a digital one.'},
{k:'had',q:2,a:'shoulder',l:'Horizontal adduction',u:'°',s:TN,tiers:'f',mdc:8,max:90,how:'On the back, shoulder blade pinned, bring the arm across the chest. Record degrees past straight up.'},
{k:'ee',q:2,a:'forearm',l:'Elbow, degrees short of straight',u:'°',s:TN,tiers:'gf',mdc:5,low:1,max:60,how:'On the back, palm up. Enter 0 if the elbow is straight or goes past straight. A throwing elbow that sits a little short is common. A new loss is what matters.'},
{k:'ef',q:2,a:'forearm',l:'Elbow flexion',u:'°',s:TN,tiers:'f',mdc:7,max:170,how:'On the back, palm up. The pitcher bends the elbow as far as it goes on their own. Measure from straight, along the outside of the arm. Major league pitchers averaged about 140°. In one study of healthy adults, repeat readings by the same tester could differ by up to 7° with a goniometer.'},
{k:'pro',q:2,a:'forearm',l:'Pronation',u:'°',s:TN,tiers:'f',mdc:6,max:120,how:'Elbow bent 90° at the side, thumb up, holding a pencil. Turn the palm down. Measure the pencil against vertical.'},
{k:'sup',q:2,a:'forearm',l:'Supination',u:'°',s:TN,tiers:'f',mdc:6,max:120,how:'Same position. Turn the palm up.'},
{k:'ff',q:4,a:'forearm',l:'Finger flexor force, throwing arm',u:' lb',s:['p','s'],sl:{p:'Palm down',s:'Palm up'},tiers:'f',pct:15,max:200,how:'Middle and ring fingers curl into the dynamometer, elbow bent. Two tries each with the palm down (fastball) and palm up (breaking ball). Record the average.'},
{k:'grip',q:3,a:'forearm',l:'Grip strength',u:' lb',s:TN,tiers:'wf',pct:15,max:300,how:'Grip dynamometer, elbow at 90°, two tries, record the average.'},
{k:'nr',q:2,a:'neck',l:'Neck rotation',u:'°',s:TN,sl:{t:'Toward throwing side',n:'Toward other side'},tiers:'wf',mdc:8,max:120,how:'Sitting tall, shoulders still, turn the head as far as it goes. Phone option: lie on the back with the phone level on the forehead.'},
{k:'cf',q:2,a:'neck',l:'Neck flexion-rotation test',u:'°',s:TN,sl:{t:'Toward throwing side',n:'Toward other side'},tiers:'f',mdc:7,max:100,how:'Athletic trainer only. On the back, bend the neck all the way forward, then turn the head. Stop for dizziness, tingling or arm symptoms.'},
{k:'ts',q:2,a:'tspine',l:'Upper-back rotation',u:'°',s:TN,sl:{t:'Toward throwing side',n:'Toward other side'},tiers:'wf',mdc:8,max:120,how:'Hands and knees, hips sat back on the heels, forearm on the floor, other hand behind the head. Turn the chest up. Put the inclinometer or phone between the shoulder blades. Use this same position every time.'},
{k:'hi',q:2,a:'hips',l:'Hip internal rotation',u:'°',s:BF,tiers:'wf',mdc:8,max:90,how:'Face down, knee bent 90°, pelvis held flat. Let the foot fall outward. Measure the shin against vertical.'},
{k:'he',q:2,a:'hips',l:'Hip external rotation',u:'°',s:BF,tiers:'f',mdc:8,max:90,how:'Same position. Let the foot fall inward.'},
{k:'hx',q:1,a:'hips',l:'Hip extension (Thomas test)',s:BF,tiers:'f',pf:1,how:'On the back at the table edge, one knee hugged in. Pass if the other thigh lies flat with the knee hanging.'},
{k:'kw',q:1,a:'ankle',l:'Knee to wall',u:' cm',s:BF,tiers:'wf',mdc:2,max:30,how:'Barefoot, big toe back from a wall. Touch the knee to the wall with the heel down. Record the farthest toe distance with a tape measure.'},
{k:'pt',q:2,a:'control',l:'Pelvis tilt on one leg',u:'°',s:BF,sl:{b:'Standing on back leg',f:'Standing on front leg'},tiers:'f',mdc:3,low:1,max:40,how:'Optional. Phone level or tilt sensor on the belt. Lift the other foot 10 cm and hold 2 seconds. Record the largest forward or back tilt.'},
{k:'dr',q:1,a:'control',l:'Diagonal reach, 5 touches',s:BF,sl:{b:'Standing on back leg',f:'Standing on front leg'},tiers:'cf',pf:1,how:'Stand on one leg, two shoe lengths from a wall. Reach the other foot behind and across to touch low on the wall five times without stepping down.'},
{k:'se',q:4,a:'strength',l:'External rotation strength',u:' lb',s:TN,tiers:'wrf',pct:15,max:150,how:'Handheld dynamometer, same position every time. Two or three tries, record the average. No dynamometer that day: leave it blank. A hand test is too rough to track.'},
{k:'si',q:4,a:'strength',l:'Internal rotation strength',u:' lb',s:TN,tiers:'wf',pct:15,max:200,how:'Same position and setup as external rotation.'},
{k:'rat',q:4,a:'strength',l:'External to internal rotation ratio',u:'%',s:TN,trend:1,calc:v=>s=>num(v['se_'+s])&&num(v['si_'+s])&&v['si_'+s]>0?100*v['se_'+s]/v['si_'+s]:null,tiers:''},
{k:'sc',q:4,a:'strength',l:'Scaption strength',u:' lb',s:TN,tiers:'f',pct:15,max:150,how:'Arm raised to shoulder height, slightly in front of the body, thumb up. Push down just above the wrist. Two or three tries, record the average.'},
{k:'ha',q:4,a:'legs',l:'Hip abduction strength',u:' lb',s:BF,tiers:'f',pct:15,max:250,how:'Side-lying, top leg in line with the body. Dynamometer just above the ankle, held by a belt if you have one. Record the average of two or three tries.'},
{k:'hs',q:4,a:'legs',l:'Hip extension strength',u:' lb',s:BF,tiers:'f',pct:15,max:400,how:'Face down, knee bent 90°, dynamometer on the back of the thigh just above the knee. Use a belt. Strong pitchers will overpower a tester’s arm.'},
{k:'ks',q:4,a:'legs',l:'Knee extension strength',u:' lb',s:BF,tiers:'f',pct:15,max:400,how:'Seated, knee bent 90°, dynamometer on the front of the shin just above the ankle, belt around the table leg.'},
{k:'hk',q:4,a:'legs',l:'Hip to knee strength ratio',u:'%',s:BF,trend:1,calc:v=>s=>num(v['hs_'+s])&&num(v['ks_'+s])&&v['ks_'+s]>0?100*v['hs_'+s]/v['ks_'+s]:null,tiers:''},
{k:'rc',q:1,lo:1,a:'shoulder',l:'Hands meet behind the back',s:TN,sl:{t:'Throwing arm on top',n:'Other arm on top'},tiers:'cwrf',pf:1,how:'One hand over the shoulder, one up the back, in one smooth move. Pass if the fingertips touch.'},
{k:'rt',q:1,lo:1,a:'tspine',l:'90/90 full-body turn',s:TN,sl:{t:'Toward throwing side',n:'Toward other side'},tiers:'cwf',pf:1,how:'Feet together, arms up in goalposts. Turn the whole body without moving the feet. Pass if you, standing behind, can see the front shoulder come around.'},
{k:'bw',q:1,lo:1,a:'shoulder',l:'Back-to-wall arm raise',s:TN,tiers:'wf',pf:1,how:'A common clinic test. Heels a few inches from a wall, low back flat against it. Raise the arm with the elbow straight. Pass if the thumb touches the wall and the low back stays flat.'},
{k:'gp',q:1,lo:1,a:'shoulder',l:'Goalpost rotation',s:TN,tiers:'f',pf:1,how:'Stand tall, arm out at 90°, elbow bent 90°. Turn the forearm back without arching. Pass if the forearm gets at least in line with the spine.'},
{k:'fp',q:1,lo:1,a:'forearm',l:'Forearm turn',s:['p','s'],sl:{p:'Throwing arm, palm down',s:'Throwing arm, palm up'},tiers:'f',pf:1,how:'Elbow at 90° against the side, thumb up, holding a pencil. Turn each way. Pass if the pencil gets close to flat, about 80°.'},
{k:'ct',q:1,lo:1,a:'neck',l:'Chin toward shoulder',s:TN,sl:{t:'Toward throwing side',n:'Toward other side'},tiers:'wf',pf:1,how:'Sitting tall, shoulders still, turn the head. Pass if the chin gets past the middle of the collarbone. The line is our judgment.'},
{k:'st',q:1,lo:1,a:'tspine',l:'Seated trunk turn',s:TN,sl:{t:'Toward throwing side',n:'Toward other side'},tiers:'wf',pf:1,how:'Sit with knees together and still, a bat across the shoulders, over an X taped on the floor. Turn as far as possible. Pass if the bat gets past the 45° line.'},
{k:'tt',q:1,lo:1,a:'hips',l:'Toe-in turn',s:BF,tiers:'wf',pf:1,how:'Stand tall on the other leg. Heel down, turn the whole leg in without moving the pelvis. Pass if the foot turns in about 40°, a bit less than halfway to sideways.'}
];
// Level 1 (no tools) was dropped in 1.1.0. The keys stay 2 to 4 so saved settings keep their meaning.
const KIT={2:['Phone level or goniometer','The level built into an iPhone, any free level app, or a plastic goniometer. Also a tape measure and a wall.','Real numbers for every joint, plus balance and soreness.'],
3:['Add a grip tester','A hand grip dynamometer.','Adds grip strength each week. Grip can miss forearm fatigue that finger strength picks up.'],
4:['Add a handheld strength tester','A handheld dynamometer, and a belt for the legs.','Adds cuff, finger and leg strength. Weak cuff strength in preseason went with serious throwing injuries in one pro organization.']};
const INJ=['Shoulder','Elbow','Forearm','Trunk or back','Leg','Other'];
// lo: pass or fail tests from the old no-tools level. Kept so old results still show; the coach screen still uses two of them.
const inKit=(m,kit)=>!m.lo&&m.q<=kit;
const tests=(type,kit)=>M.filter(m=>m.tiers.includes(type)&&(type==='c'||inKit(m,kit)));
const BY=Object.fromEntries(M.map(m=>[m.k,m]));
const TYPES={f:['Full screen','About 25 to 30 minutes. Baseline dates.'],w:['Weekly check','About 5 minutes. Same day each week, before throwing.'],r:['Before throwing','About 2 minutes.'],g:['After throwing','About 2 minutes. Never used as a baseline.'],c:['Coach screen','Three pass or fail tests, no tools.']};
const PHASES=['Fall start','Fall ball','Winter lifting','Preseason','In season','Postseason','Leaving for summer','Back from summer'];
const num=x=>typeof x==='number'&&isFinite(x);
const val=(sc,m,s)=>{const v=sc.v||{};if(m.calc)return m.calc(v)(s);const x=v[s?m.k+'_'+s:m.k];return x===undefined?null:x};
const lab=(m,s)=>s?(m.sl?.[s]||SIDE[s]):'';
const full=(m,s)=>m.l+(s?' ('+lab(m,s).toLowerCase()+(!m.sl&&TN.includes(s)?' side':'')+')':'');
const need=(m,b)=>m.trend?0:m.pct?Math.abs(b)*m.pct/100:m.mdc;
const days=(a,b)=>Math.round((Date.parse(b+'T12:00')-Date.parse(a+'T12:00'))/864e5);
const order=a=>a.slice().sort((x,y)=>x.date<y.date?-1:x.date>y.date?1:(x.ts||0)-(y.ts||0));
const r1=x=>Math.round(x*10)/10;
/* Latest baseline that holds this measure, before this check. */
function baseFor(list,i,m,s){for(let j=i-1;j>=0;j--)if(list[j].base&&val(list[j],m,s)!==null)return list[j];return null}
/* Loss against baseline: positive = worse. */
function loss(m,b,x){return m.low?x-b:b-x}
function readings(list,m,s){const o=[];list.forEach((c,i)=>{const x=val(c,m,s);if(x===null)return;const bs=baseFor(list,i,m,s),b=bs?val(bs,m,s):null;
 let bad=false,l=null;if(b!==null&&c.type!=='g'&&!m.trend){if(m.pf)bad=b==='p'&&x==='f';else if(num(b)&&num(x)){l=loss(m,b,x);bad=l>=need(m,b)}}
 o.push({x,b,l,bad,date:c.date,type:c.type,id:c.id,base:!!c.base,bdate:bs?.date})});return o}
/* Differences that studies or screens use as markers for groups. Not a diagnosis. */
function markers(sc,m){const g=s=>val(sc,m,s),t=g('t'),n=g('n'),b=g('b'),f=g('f'),o=[],two=num(t)&&num(n),legs=num(b)&&num(f);
 if(m.k==='tot'&&two&&n-t>5)o.push([`Total rotation is ${r1(n-t)}° lower on the throwing side. Over 5° was tied to injury in pros.`,n-t>=10]);
 if(m.k==='fl'&&two&&n-t>5)o.push([`Flexion is ${r1(n-t)}° lower on the throwing side. Over 5° was tied to elbow injury in pros.`,n-t>=8]);
 if(m.k==='er'&&two&&t-n<5)o.push([`External rotation gain is ${r1(t-n)}°. Under 5° was tied to shoulder injury in pros.`,t-n<0]);
 if(m.k==='had'&&two&&n-t>15)o.push([`Horizontal adduction is ${r1(n-t)}° lower on the throwing side. Over 15° was tied to injury in teenagers.`,true]);
 if((m.k==='pro'||m.k==='sup')&&num(t)&&t<80)o.push([`${m.l} is ${t}°. The OnBaseU screen looks for 80°. No injury link shown.`,t<74]);
 if(m.k==='ff'){const p=g('p'),s=g('s');if(num(p)&&num(s)&&p>0&&s<p*.85)o.push([`Finger force drops ${Math.round((1-s/p)*100)}% with the palm up. Go slower adding breaking balls. This is a theory, not a proven risk.`,true])}
 if(m.k==='nr'&&two&&n-t>=8)o.push([`Neck turns ${r1(n-t)}° less toward the throwing side. A side difference was tied to arm injury in one pro study.`,true]);
 if(m.k==='cf'&&num(t)&&t<39)o.push([`Flexion-rotation is ${t}° toward the throwing side. Under 39° was tied to time loss in one small college study. A later pro study found no link.`,true]);
 if(m.k==='ts'&&two){if(Math.abs(t-n)>=10)o.push([`Upper-back rotation differs by ${r1(Math.abs(t-n))}° side to side.`,true]);else if(Math.min(t,n)<45)o.push([`Upper-back rotation is ${Math.min(t,n)}°. OnBaseU looks for 45° in its seated test.`,false])}
 if(m.k==='hi'&&legs&&Math.abs(b-f)>=10)o.push([`Hip internal rotation differs by ${r1(Math.abs(b-f))}° between legs. The 10° line is our judgment.`,true]);
 if(m.k==='kw'&&legs&&Math.abs(b-f)>2)o.push([`Knee to wall differs by ${r1(Math.abs(b-f))} cm between legs.`,true]);
 if(m.k==='pt'&&Math.max(num(b)?b:0,num(f)?f:0)>=8)o.push([`Pelvis tilt reached ${Math.max(b||0,f||0)}°. Pros at 8° or more had about 4 times the odds of missing 30 or more days.`,true]);
 if(m.pf)for(const s of m.s)if(g(s)==='f')o.push([`${m.l}: did not pass (${lab(m,s).toLowerCase()}).`,true]);
 return o}
const RANK={none:0,ok:1,mark:2,retest:3,act:4,stop:5};
const WORD={none:'No data',ok:'Steady',mark:'Side gap',retest:'Retest',act:'Changed',stop:'No throwing'};
function analyse(raw){const list=order(raw.filter(c=>!c.del)),F=[],areas={};
 for(const a in AREAS)areas[a]={st:'none',date:null};
 const last=t=>{for(let i=list.length-1;i>=0;i--)if(list[i].type!=='g'&&t(list[i]))return i;return -1},has=(c,m)=>m.s.some(s=>val(c,m,s)!==null);
 const stale=m=>last(c=>has(c,m))<last(c=>M.some(x=>x.a===m.a&&!x.lo&&!x.pf&&!x.trend&&has(c,x)));
 const up=(a,st,d)=>{const q=areas[a];if(RANK[st]>RANK[q.st])q.st=st;if(!q.date||d>q.date)q.date=d};
 for(const m of M){if(m.a==='info'||m.trend)continue;if(m.lo&&stale(m))continue;
  if(m.opts){for(const s of m.s){const c=[...list].reverse().find(c=>num(val(c,m,s)));if(!c)continue;const x=val(c,m,s),st=x>=2?'stop':x>=1?'retest':'ok';up('sore',st,c.date);
   if(st!=='ok')F.push({m,s,st,date:c.date,first:c.date,area:'sore',text:`${st==='stop'?'Obvious':'Mild'} swelling, ${lab(m,s).toLowerCase()}${c.type==='g'?', after throwing':''}. `+(st==='stop'?'No throwing until the athletic trainer clears it.':'The athletic trainer looks again before they throw.')})}continue}
  if(m.a==='sore'){if(m.old)continue;const w=BY[m.was],c=[...list].reverse().find(c=>num(val(c,m,''))||num(val(c,w,'')));if(c){const now=num(val(c,m,'')),x=val(c,now?m:w,''),st=now?x>=4?'stop':x>=2?'retest':'ok':x>=5?'stop':x>=3?'retest':'ok';up('sore',st,c.date);
   if(st!=='ok')F.push({m:now?m:w,s:'',st,date:c.date,first:c.date,area:'sore',text:`${m.l} was ${x} out of ${now?5:10}${c.type==='g'?' after throwing':''}. `+(st==='stop'?now&&x===5?'Stop for the day. The athletic trainer sees them now.':'No throwing until the athletic trainer clears it.':now&&x===3?'The athletic trainer sees them before they throw.':'Warm up longer and ask again. If it is still there, see the athletic trainer before throwing.')})}continue}
  let moved=false;
  for(const s of m.s){const R=readings(list,m,s).filter(r=>r.type!=='g');if(!R.length)continue;const L=R.at(-1),P=R.at(-2);up(m.a,'ok',L.date);
   if(L.bad){const again=P&&P.bad&&P.bdate===L.bdate,st=again?'act':'retest';let k=R.length-1;while(k>0&&R[k-1].bad&&R[k-1].bdate===L.bdate)k--;moved=true;up(m.a,st,L.date);
    F.push({m,s,st,date:L.date,first:R[k].date,area:m.a,text:m.pf?`${full(m,s)} went from pass to fail.`:`${full(m,s)} ${m.low?'is up':'is down'} ${r1(L.l)}${m.u||''} from baseline (${r1(L.b)} to ${r1(L.x)}). `+(again?'Two checks in a row agree.':'One reading can be test error. Measure again after 5 to 10 minutes or on the next fresh day.')})}}
  if(!moved){const c=[...list].reverse().find(c=>c.type!=='g'&&m.s.some(s=>val(c,m,s)!==null));if(c)for(const [t,big] of markers(c,m)){up(m.a,'mark',c.date);F.push({m,s:'',st:'mark',big,date:c.date,first:c.date,area:m.a,text:t})}}
 }
 /* internal rotation shift with a normal total arc = expected in throwers */
 const c=[...list].reverse().find(c=>c.type!=='g'&&num(val(c,BY.tot,'t'))&&num(val(c,BY.tot,'n')));let shift=null;
 if(c){const v=c.v,ird=v.ir_n-v.ir_t,td=val(c,BY.tot,'n')-val(c,BY.tot,'t');if(ird>=10&&td<=5&&RANK[areas.shoulder.st]<3)shift=`Internal rotation is ${r1(ird)}° lower on the throwing side, but total rotation is even. That is the normal thrower's shift, mostly bone. Don't stretch to chase it.`}
 /* order of change: legs or trunk first, arm second */
 const mv=F.filter(f=>RANK[f.st]>=3),lower=mv.filter(f=>CHAIN.includes(f.area)),arm=mv.filter(f=>ARM.includes(f.area));let chain=null;
 for(const l of lower)for(const a of arm){const d=days(l.first,a.first);if(d>0&&d<=60&&(!chain||l.first<chain.l.first||l.first===chain.l.first&&d<chain.d))chain={l,a,d}}
 F.sort((x,y)=>RANK[y.st]-RANK[x.st]||(y.big?1:0)-(x.big?1:0));
 const seen=[],focus=[];for(const f of F)if(f.area!=='sore'&&!seen.includes(f.area)&&(f.st!=='mark'||f.big)){seen.push(f.area);focus.push(f.area)}
 return{list,F,areas,shift,chain,focus:focus.slice(0,2),later:focus.slice(2),last:list.at(-1)}}
