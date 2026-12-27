/* Catch play and mound throws stay apart: logged, planned, sent and added up. Also the back-leg style choices. Both apps, in Chrome. */
let pw;try{pw=require('playwright')}catch{pw=require('/opt/node22/lib/node_modules/playwright')}
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),assert=require('assert'),root=path.join(__dirname,'..'),SH=process.env.SHOTS;
const TYPE={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]).replace(/^\/app\//,'');if(!u||u.endsWith('/'))u+='index.html';const f=path.join(root,u);if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':TYPE[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))});
const day=n=>{const d=new Date;d.setDate(d.getDate()+n);return d.toLocaleDateString('en-CA')},ok=t=>console.log('ok  '+t);
(async()=>{await new Promise(k=>srv.listen(0,k));const url=`http://localhost:${srv.address().port}/app/`;
const b=await pw.chromium.launch({executablePath:process.env.CHROME||(fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined),args:['--no-sandbox']});
const errs=[],open=async(at,width=390)=>{const c=await b.newContext({viewport:{width,height:844},acceptDownloads:true,deviceScaleFactor:SH?2:1}),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errs.push(e.stack));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));await p.goto(url+at);return p};
const T=p=>p.waitForTimeout(120),has=async(p,t)=>(await p.innerText('main')).toLowerCase().includes(t.toLowerCase());
const shot=async(p,n,sel)=>{assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),p.viewportSize().width,n+' is wider than the screen');if(!SH)return;await p.waitForTimeout(3900);await(sel?p.locator(sel).first():p).screenshot({path:`${SH}/${n}.png`,...(sel?{}:{fullPage:true})})};
const threw=async(p,k,n)=>{await p.click(`[data-set="k:${k}"]`);await p.fill('#n',String(n));await p.click('[data-a=add]');await T(p)};

const A=await open('player/');await A.waitForSelector('#s-code');await A.fill('#s-code','P01');await A.click('[data-a=setup]');await A.waitForSelector('.scale');
await A.evaluate(async d=>Store.put([['days',{id:d,date:d,mod:5,thr:[{k:'hot',n:22},{k:'catch',n:30,e:1}]}]]),day(-1));await A.reload();await A.waitForSelector('.scale');
await threw(A,'catch',45);await threw(A,'plyo',18);await threw(A,'pen',25);assert(await has(A,'45 catch play, 18 in drills, 25 off a mound')&&!await has(A,'88'));
await A.click('[data-set="k:hot"]');await A.fill('#n','15');await A.click('[data-a=add]');await T(A);assert(await has(A,'25 off a mound'));await A.click('[data-set="m:1"]');await A.click('[data-a=add]');await T(A);assert(await has(A,'40 off a mound'));
await shot(A,'player-log','section:has([data-set="k:catch"])');ok('a day keeps catch play, drills and mound throws apart, and warm-up throws need a place');
await A.click('[data-go=work]');assert(await has(A,'Not marked'));let row=await A.evaluate(()=>[...document.querySelector('table.num').rows].map(r=>[...r.cells].slice(0,2).map(c=>c.innerText).join(':')));
for(const x of['Off a mound:40','Catch play:75','Drills:18','Not marked:22'])assert(row.includes(x),x+' in '+row);await shot(A,'player-workload');ok('an old warm-up entry stays out of both totals and says so');
await A.click(`[data-day="${day(-1)}"]`);await T(A);assert(await has(A,'22 not marked'));await A.click('[data-ground="0|0"]');await T(A);assert(await has(A,'52 catch play'));await A.click('[data-ground="0|1"]');await T(A);assert(await has(A,'30 catch play, 22 off a mound'));ok('the player can mark an old entry later');

const S=await open('',1100);await S.click('[data-kit="2"]');await S.click('[data-level=col]');
const r=await S.evaluate(([d,e])=>{const j=(a,b)=>Player.join(a,b),x=(dv,mod,m)=>Player.oneDay({date:d,dv,mod,thr:[{k:'hot',n:22,...(m===undefined?{}:{m})}]});
 return{one:j(x('phone',2,1),x('ipad',3)).thr,two:j(x('phone',2),x('ipad',3,0)).thr,bad:Player.oneDay({date:d,mod:1,thr:[{k:'hot',n:5,m:'x'},{k:'pen',n:5,m:0}]}).thr,load:loadGuess({thr:[{k:'hot',n:5,m:0}]}),
 sum:totals([{date:d,thr:[{k:'game',n:60},{k:'live',n:20},{k:'catch',n:40},{k:'hot',n:9}]}],e,7)}},[day(-1),day(0)]);
assert.deepEqual(r.one,[{k:'hot',n:22,m:1}]);assert.deepEqual(r.two,[{k:'hot',n:22,m:0}]);assert.deepEqual(r.bad,[{k:'hot',n:5},{k:'pen',n:5}]);assert.equal(r.load,3);assert.deepEqual([r.sum.mound,r.sum.catch,r.sum.unsure,r.sum.throws],[80,40,9,undefined]);ok('a marked copy from one device beats an unmarked one, and nothing counts twice');

// the trip to the staff app
await S.click('[data-go=work]');await S.fill('#tc-name','State');await S.click('[data-a=tcode]');await S.waitForFunction(()=>document.getElementById('tc-out')?.value.includes('join State'));
await A.click('[data-go=send]');await A.fill('#tc',await S.inputValue('#tc-out'));await A.click('[data-a=team]');await T(A);await A.click('[data-go=send]');await A.click('[data-file]');await A.waitForFunction(()=>/^Send /.test(document.querySelector('[data-file]').textContent));
const[dl]=await Promise.all([A.waitForEvent('download'),A.click('[data-file]')]),f=path.join(os.tmpdir(),Date.now()+'-split.txt');await dl.saveAs(f);
const got=await S.evaluate(async t=>Team.open(JSON.parse(t),(await Store.all('meta')).settings.keys),fs.readFileSync(f,'utf8'));assert.deepEqual(got.days.flatMap(d=>d.thr.filter(x=>x.k==='hot').map(x=>x.m)),[1,1]);ok('the mark travels with the log');

// the sample team and the back-leg choices
const C=await open('',1180);await C.click('[data-kit="2"]');await C.click('[data-level=col]');await C.click('[data-a=demo]');await C.click('[data-go=work]');await C.waitForSelector('table.wk');
assert(await has(C,'Mound, 7 days')&&await has(C,'Catch play, 7 days')&&!await has(C,'All throws'));const cells=await C.evaluate(()=>[...document.querySelectorAll('table.wk tbody tr, table.wk tfoot tr')].map(r=>r.cells.length));assert(cells.slice(0,-1).every(n=>n===11)&&cells.at(-1)===8);await shot(C,'staff-workload');
await C.click('table.wk [data-p=s1]');assert(await has(C,'Internal rotator back leg')&&await has(C,'Off a mound'));await shot(C,'staff-pitcher');
await C.click('[data-a=edit]');assert.deepEqual(await C.$$eval('#e-leg option',o=>o.map(x=>x.textContent)),['Not set','Neutral','Internal rotator','External rotator']);await shot(C,'staff-back-leg','main .grid');ok('staff totals are split, and back-leg style has the three new choices');
await S.evaluate(async()=>Store.put([['pitchers',{id:'old1',code:'P09',hand:'R',leg:'bal',keep:[],mod:1}]]));await S.goto(url);await S.reload();await S.click('[data-go=team]');await S.waitForSelector('[data-p=old1]');await S.click('[data-p=old1]');assert(await has(S,'Balanced back leg (old choice)'));
await S.click('[data-a=edit]');assert.equal(await S.inputValue('#e-leg'),'bal');await S.click('[data-a=saveprof]');await T(S);assert(await has(S,'Balanced back leg (old choice)'));await S.click('[data-a=edit]');await S.selectOption('#e-leg','er');await S.click('[data-a=saveprof]');await T(S);assert(await has(S,'External rotator back leg')&&!await has(S,'old choice'));
await S.click('[data-a=edit]');assert.equal(await S.$$eval('#e-leg option',o=>o.length),4);ok('an old back-leg choice is kept, never converted, until someone picks a new one');

// planning
await C.click('[data-go=plan]');await C.click('[data-x^="day|"]:has-text("Pen") >> nth=0');await T(C);
assert(await C.$('.xcard .tag.pl.mound')&&await C.$('.xcard .tag.pl.catch'));assert(/catch play.*off a mound/.test(await C.innerText('#pl-load')),await C.innerText('#pl-load'));await shot(C,'staff-plan');ok('a planned day shows both counts and labels each throwing card');
await C.setViewportSize({width:390,height:844});await shot(C,'staff-plan-phone');await C.click('[data-go=work]');await shot(C,'staff-workload-phone');
assert.deepEqual(errs,[]);console.log('all ok');await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
