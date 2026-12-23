/* The arm care routines. A step is {n: name, d: dose, c: choices, all: everyone does the whole list}.
   A choice is [library id or '', label, dose for this choice if it differs]. loose:1 = skipped for loose-jointed pitchers. */
const UB=[['thread-the-needle','Thread the needle'],['bench-upper-back-stretch','Bench upper-back stretch','2 × 15 sec'],['open-book','Open book'],['kneeling-upper-back-rotation','Kneeling upper-back rotation']];
const HP=[['worlds-greatest-stretch',"World's greatest stretch"],['9090-hips-and-flow','90/90 flow'],['cossack-squat','Cossack squat'],['pike-to-cobra-with-hip-rotation','Pike to cobra with hip rotation']];
const HIPMENU=['side-leg-rock-back','pigeon','9090-press-and-lift','figure-four','frog-sit-back','lunge-hip-flexor','partner-hip-internal-rotation'];
const WARM={n:'Get warm',d:'5 min',c:[['','Easy jog with skips and lunges'],['','Jump rope, then dynamic stretch'],['','Easy bike, then dynamic stretch']]};
const LOOSEN={n:'Loosen what is tight',d:'10 sec per pass or spot',note:'Skip it if nothing is tight. One or two is plenty.',c:[['foam-roll-lat','Foam roll'],['ball-back-of-the-shoulder','Ball on the back of the shoulder'],['dowel-swims','Dowel swims','× 10']]};
const WAKE=q=>({n:'Wake up the shoulder',d:q?'1 × 10 of each, light':'1 × 10 of each, light',c:[['j-bands','J-Bands'],['six-move-tubing-and-six-stretch-series','Six-move tubing'],['six-move-tubing-and-six-stretch-series','Six-stretch series','30 sec each','loose']],note:'Keep bands light before you throw.'});
const LINK={n:'Connect legs, trunk and arm',d:'5 each side',c:[['reverse-lunge-row-and-turn','Reverse lunge with a light band row and turn']]};
const CROSS=(d,note)=>({n:'Get your motion back',d,loose:1,note,c:[['cross-body-stretch','Standing cross-body stretch'],['cross-body-stretch','Side-lying cross-body stretch']]});
const WRIST='band-wrist-set-and-reverse-wrist-set',SQ='ball-squeeze-and-band-turn-down';
const R={
short:{n:'Short Prep',t:'About 8 min',i:'Be warm, loose and switched on, not tired. Finish close to your first throw.',s:[WARM,{n:'Upper back',d:'6 each side',c:UB},{n:'Hips',d:'6 each side',c:HP},WAKE(1)]},
full:{n:'Full Prep',t:'12 to 15 min',i:'Be warm, loose and switched on, not tired. Finish close to your first throw.',s:[WARM,LOOSEN,{n:'Upper back',d:'6 to 8 each side',c:UB},{n:'Hips',d:'6 to 8 each side',c:HP},WAKE(),LINK]},
quick:{n:'Quick Prep',t:'About 4 min',i:'For when you have to get ready fast.',s:[
 {n:'Get warm',d:'60 sec',c:[['','Jog in place'],['','Jumping jacks'],['','Jump rope']]},{d:'3 each side',c:[HP[0]]},{d:'10',c:[['','Trunk rotation, arms out']]},{d:'10 each',c:[['band-external-and-internal-rotation','Band external rotation, then internal rotation']]},{d:'10',c:[['pull-apart-down-and-out','Pull-apart, down and out']]},{d:'10 each way',c:[['','Arm circles, small to big']]}]},
light:{n:'Light Reset',t:'10 to 15 min',i:'Effort is 3 to 4 out of 10. Steps 1 to 3 once, steps 4 to 7 as a circuit, then step 8 once.',stop:1,s:[
 {n:'Keep moving',d:'3 to 5 min',c:[['','Walk'],['','Easy bike'],['','Easy jog']]},
 {n:'Soften the back of the shoulder',d:'60 sec',c:[['ball-back-of-the-shoulder','Ball on the back of the shoulder'],['foam-roll-lat','Foam roll the lat'],['','Hands-on work from a trainer']]},
 CROSS('2 × 30 sec'),
 {n:'Light cuff',circ:1,d:'12 each',c:[['band-external-and-internal-rotation','Band external, then internal rotation'],['two-arm-band-external-rotation','Two-arm band external rotation, light','12'],['rotation-holds','Rotation holds, easy','1 × 20 sec each']]},
 {n:'Shoulder blades',circ:1,d:'10 to 15',c:[['pull-apart-down-and-out','Pull-apart, down and out'],['wall-slides','Wall slides'],['scapula-clocks','Scapula clocks']]},
 {n:'Reach',circ:1,d:'10',c:[['wall-push-up-plus','Wall push-up plus'],['serratus-rock-backs','Serratus rock backs'],['raise-to-shoulder-height-thumb-up','Band raise to shoulder height, thumb up']]},
 {n:'Easy forearm',circ:1,d:'10',note:'Skip it if the forearm is tired.',c:[[SQ,'Band turn-down, palm up to palm down'],[SQ,'Ball squeeze, middle and ring fingers','5 × 5 sec'],[WRIST,'Band wrist set, light']]},
 {n:'Upper back and hips',d:'6 each side of each',two:1,c:[...UB,...HP],note:'Pick one for the upper back and one for the hips.'}]},
circuit:{n:'Movement Circuit',t:'20 min',i:'Keep moving for 20 minutes at a pace where you can still talk.',stop:1,s:[
 ['','Jump rope','50'],['back-to-wall-arm-raise','Back-to-wall arm raise','5'],['plank-shoulder-taps','High plank shoulder taps','5 each side'],['kneeling-upper-back-rotation','Kneeling upper-back rotation','5 each side'],['ball-back-of-the-shoulder','Ball or foam roll, back of the shoulder','30 sec'],['goblet-squat','Goblet squat, light','10'],['bretzel-20','Bretzel 2.0','3 each side'],['rotational-lunge','Rotational lunge','5 each side'],['foam-roll-upper-back','Foam roll, upper back','30 sec']].map(c=>({d:c[2],c:[c]}))},
noeq:{n:'No-Equipment Reset',t:'About 6 min',i:'For the road. Moves 1 to 7 take about a minute and also work between innings.',s:[
 ['','Internal rotation stretch, upper arm in front at shoulder height','2 × 3 sec'],['','Elbow extension stretch, palm up','2 × 3 sec'],['','Big arm circles','5 each way'],['','Small arm circles','5 each way'],['','Forearm touch from goalpost arms','5'],['','90/90 rotations','5'],['','Trunk rotation, arms out','5'],['wall-push-up-plus','Wall push-up plus','2 × 10'],['cross-body-stretch','Cross-body stretch','2 × 30 sec']].map(c=>({d:c[2],c:[c],...(c[0]==='cross-body-stretch'?{loose:1}:{})}))},
medium:{n:'Medium Reset',t:'About 15 min',i:'Effort is 5 out of 10.',stop:1,s:[
 {n:'Shoulder series',d:'1 × 10 of each move, slow',c:[['yoony-bands','Yoony Bands'],['2-ball-series','2-Ball series'],['band-external-and-internal-rotation','Band external and internal rotation, plus pull-aparts']]},
 {n:'Shoulder blades',d:'1 to 2 × 10',c:[['wall-slides','Wall slides, facing and back to wall'],['band-wall-walks','Band wall walks'],['drivers','Drivers'],['prone-rotation-switch','Prone rotation switch'],['i-t-w-y','I, T, W, Y with no weight']]},
 {n:'Holds',d:'1 × 20 sec each',c:[['rotation-holds','Rotation holds'],['waiter-walks','Waiter walks','2 × 20 yards each arm']]},
 {n:'Forearm',d:'1 × 15 each',c:[[WRIST,'Band wrist set'],[SQ,'Ball squeeze and band turn-downs','5 × 5 sec, then 15']]},
 {n:'Mobility',d:'30 to 60 sec each',two:1,note:'Pick two.',c:[HP[0],['pike-to-cobra-with-hip-rotation','Pike to cobra'],HP[2],HP[1],['open-book','Open book']]},
 CROSS('2 × 30 sec','Only if you feel tight.')]},
recovery:{n:'Recovery Day',t:'20 to 30 min',i:'For the day after a High or Very high load, or any day you feel stiff.',stop:1,s:[
 {n:'Easy movement',d:'15 to 20 min, able to talk',c:[['','Bike'],['','Walk'],['','Movement Circuit']]},
 {n:'Upper back and hips',d:'6 to 8 each side. Hip menu moves: 15 sec or 6 to 8 slow reps',two:1,note:'Pick any three.',c:[...UB,...HP,...HIPMENU.map(i=>[i,''])]},
 {n:'Easy shoulder blades',d:'10 to 15',c:[['wall-slides','Wall slides'],['scapula-clocks','Scapula clocks'],['pull-apart-down-and-out','Pull-apart, down and out']],swap:{note:'From day 2 on, you can do this menu instead. Pick three and do 2 slow sets of 10 to 12.',c:[['scapula-ball-toss','Scapula ball toss','2 × 30 sec'],['down-dog-push-up-plus','Down dog push-up plus'],['prone-rotation-switch','Prone rotation switch'],['prone-scapular-retractions','Prone scapular retractions'],['scapula-clocks','Scapula clocks'],['band-wall-walks','Band wall walks'],['drivers','Drivers'],['shoulder-hurdles','Shoulder Hurdles','2 × 5'],['wall-slides','Wall slides']]}},
 CROSS('2 × 30 sec','Only if you feel tight.')]},
finish:{n:'Quick Finish',t:'5 min',i:'For Light loads and the day before you pitch. No bands.',s:[{d:'2 × 30 sec',loose:1,c:[['cross-body-stretch','Cross-body stretch']]},{d:'6 to 8 each side',c:[['open-book','Open book']]},{d:'6 to 8 each side',c:[['9090-hips-and-flow','90/90 hips']]}]},
strength:{n:'Strength Block',t:'Its own work, not recovery',i:'Do the No-Equipment Reset first. Stop each set with 2 to 3 good reps left. New to it: 1 set of each for the first week. Keep the same picks for 3 to 4 weeks so you can add load, then rotate.',stop:1,note:'If your team already has a shoulder program or lift, have your athletic trainer and strength coach fit this in. Don\'t stack both.',s:[
 {n:'Braking cuff',d:'3 × 8, lower for 5 sec',c:[['slow-return-external-rotation','Slow-return external rotation, cable or strong band'],['side-lying-external-rotation','Side-lying external rotation, dumbbell','3 × 10, lower for 3 sec'],['band-d2-pattern','Band D2 pattern','3 × 8, lower for 3 sec']],note:'The slow return is the key one.'},
 {n:'Lower trap and upper back',d:'3 × 8, pause at the top',c:[['prone-y-raise','Prone Y raise'],['i-t-w-y','I, T, Y with 2 lb','2 × 8 each, pause at the top'],['shoulder-hurdles','Shoulder Hurdles','3 × 6'],['prone-scapular-retractions','Prone scapular retractions'],['prone-row-into-external-rotation','Prone row into external rotation']]},
 {n:'Serratus and reach',d:'2 × 10, controlled',c:[['push-up-plus','Push-up plus'],['down-dog-push-up-plus','Down dog push-up plus'],['reverse-scapula-walks','Reverse scapula walks','3 × 10 yards'],['raise-to-shoulder-height-thumb-up','Raise to shoulder height, thumb up, light dumbbells']]},
 {n:'Legs to arm',d:'3 × 6 each side. Legs, trunk, then arm',c:[['reverse-lunge-row-and-turn','Reverse lunge, one-arm row and turn'],['band-landmine-press','Band landmine press']]},
 {n:'Forearm',d:'2 to 3 × 10 to 12, slow both ways',c:[[WRIST,'Band wrist set, heavier band'],['finger-curls-and-hammer-pronation','Finger curls and hammer pronation','2 × 10 each'],[SQ,'Ball squeeze and band turn-downs','5 × 5 sec, then 2 × 12']]},
 {n:'Reverse wrist set',d:'1 to 2 × 10 to 12. Up 1 sec, down 3 sec',c:[[WRIST,'Reverse wrist set']],note:'Back off if the outside of the elbow hurts.'}]}};

/* What to do after throwing (or on a day off), from today's load, the last outings and the next one.
   D: days by date. prof: {next: date | 'none' | '', last0, season}. Returns {stop, list:[{r, rounds, why, opt}], notes:[]}. */
function advise(D,prof,date){
 const d=D[date]||{},g=gradeOf(d),L=loadOf(d),out={stop:false,list:[],notes:[]},add=(r,why,x)=>out.list.push({r,why,...x}),note=t=>out.notes.push(t);
 if(g==='hold'||g==='stop'||g==='emer'){out.stop=true;return out}if(L===null)return out;
 const past=Object.values(D).filter(x=>!x.del&&x.date<date),ago=f=>{const p=past.filter(f).map(x=>days(x.date,date));return p.length?Math.min(...p):Infinity};
 const today=isOuting(d),lastOut=Math.min(ago(isOuting),prof.last0&&prof.last0<date?days(prof.last0,date):Infinity);
 const next=prof.next==='none'?Infinity:prof.next&&prof.next>date?days(date,prof.next):null,near=next!==null&&next<=2;
 const done=x=>x.done?.strength,off=prof.season==='off',spaced=off?ago(done)>=3&&past.filter(x=>done(x)&&days(x.date,date)<7).length<2:ago(done)>=7;
 const fits=!today&&lastOut>=3&&next!==null&&next>=3&&spaced&&g==='go';
 const vh=ago(x=>loadOf(x)===4),yes=past.find(x=>days(x.date,date)===1),y=yes?loadOf(yes):null;
 const strength=(why,x)=>{add('noeq','Do this first today.',x);add('strength',why,x)};
 const why=()=>g!=='go'?(d.chk?'your arm check is not at Go':'you have not done an arm check today'):lastOut<3?`your last game outing was ${lastOut} day${lastOut===1?'':'s'} ago, and it needs 3`:next===null?'your next outing is not set':next<3?`your next outing is ${next} day${next===1?'':'s'} away, and it needs 3`:off?'you did one too recently':'you already did one this week';
 if(L===4){add('light','Two rounds of steps 4 to 7.',{rounds:2});add('circuit','Do this in place of the Light Reset if you don\'t like band work after a hard outing.',{alt:1})}
 else if(L===3){const pen=!today&&!(d.thr||[]).some(t=>t.k==='hot');if(pen&&fits)strength('There is room for it: 3 or more days on both sides of a game outing.');else{add('light','One round of steps 4 to 7.',{rounds:1});if(pen)note(`No Strength Block today, because ${why()}.`)}}
 else if(vh===1){if(L===2)note('That was a lot of throwing for the day after a Very high load. Tell your athletic trainer.');add('recovery','Day 1 is usually your sorest day. No heavy or fast arm work.')}
 else if(near&&(L===2||vh<=4)){add('finish',`You pitch again in ${next} day${next===1?'':'s'}, so keep it easy.`);add('recovery','If you feel stiff.',{alt:1})}
 else if(L===2)add('medium','Matches a Medium load.');
 else if(vh===2){add('recovery','Day 2 is better, and often still short of full strength.');if(g==='go')add('medium','Your arm check is at Go, so this works too.',{alt:1})}
 else if(vh===3){if(fits)strength('Day 3, your arm is at Go, and there is room before your next outing.');else{add('medium','Day 3 after a Very high load.');note(`No Strength Block today, because ${why()}.`)}}
 else if(y===3)add('recovery','The day after a High load.');
 else{if(L===1)add('finish','Matches a Light load.');
  if(!L&&next===1)add('finish','You pitch tomorrow, so keep it easy.');
  if(fits&&ago(done)>vh)strength('You have not done one since your last long outing, and there is room today.');
  else if(fits)strength('There is room for one if you want it.',{opt:1});
  else if(!L&&y===2)add('recovery','Only if you feel stiff.',{opt:1})}
 if(vh<=6&&vh>=3&&(g==='check'||g==='ease'))note('Your arm should be back to normal by day 3. See your athletic trainer.');
 if(L>=3&&(today||L===4)){if(near||L===4)note(near?'You may pitch again within 2 days, so ask your trainer about cooling.':'If you are very sore, ask your trainer about cooling.');}
 if(L>=3)note('Food, fluids and sleep do the most: 20 to 40 g of protein soon, carbs and fluids now, and 8 hours or more tonight.');
 return out}
if(typeof module!=='undefined')module.exports={advise,R};
