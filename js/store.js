/* On-device storage. Records never go over the network. */
const Store=(()=>{
 const NAME='pitcher-mobility-tracker',STORES=['pitchers','checks','meta','player','prog'];let dbp,ch=null,cb=null;
 const open=()=>dbp??=new Promise((ok,no)=>{const r=indexedDB.open(NAME,3);r.onupgradeneeded=()=>{for(const s of STORES)if(!r.result.objectStoreNames.contains(s))r.result.createObjectStore(s,{keyPath:'id'})};r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();ok(r.result)};r.onerror=()=>{dbp=null;no(r.error)}});
 /* Resolves only when the write is on disk. */
 const put=async rows=>{if(!rows.length)return;const d=await open();await new Promise((ok,no)=>{const t=d.transaction([...new Set(rows.map(r=>r[0]))],'readwrite',{durability:'strict'});for(const[s,v]of rows)t.objectStore(s).put(v);t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)});ch?.postMessage(1)};
 const all=async s=>{const d=await open();return new Promise((ok,no)=>{const r=d.transaction(s).objectStore(s).getAll();r.onsuccess=()=>ok(Object.fromEntries(r.result.map(x=>[x.id,x])));r.onerror=()=>no(r.error)})};
 const wipe=async()=>{const d=await open();await new Promise((ok,no)=>{const t=d.transaction(STORES,'readwrite');for(const s of STORES)t.objectStore(s).clear();t.oncomplete=ok;t.onerror=()=>no(t.error)});ch?.postMessage(1)};
 try{ch=new BroadcastChannel(NAME);ch.onmessage=()=>cb?.()}catch{}
 return{put,all,wipe,onOther:f=>cb=f}})();

/* Back-leg styles from before the choices changed. Kept as they were saved until someone picks a new one. */
const LEGWAS={hip:'Hip-led',bal:'Balanced',knee:'Knee-led'};
/* Checks everything that comes out of a file before it touches real records. */
const Clean=(()=>{const id=x=>typeof x==='string'&&/^[\w-]{1,60}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x),str=(x,n)=>typeof x==='string'?x.slice(0,n):'',day=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&!isNaN(Date.parse(x)),t=x=>num(x)&&x>0?Math.min(x,Date.now()):1,one=(x,o)=>o.includes(x)?x:'';
 const keys={};for(const m of M)if(!m.calc)for(const s of m.s)keys[s?m.k+'_'+s:m.k]=m;
 const check=c=>{if(!c||!id(c.id)||!id(c.p)||!day(c.date)||!TYPES[c.type])return null;const v={};for(const k in c.v||{}){const m=keys[k],x=c.v[k];if(!m)continue;if(m.pf?x==='p'||x==='f':num(x)&&x>=0&&x<=m.max)v[k]=x}
  return{id:c.id,p:c.p,type:c.type,date:c.date,phase:one(c.phase,PHASES),by:str(c.by,12),note:str(c.note,2000),base:c.base===true,v,ts:t(c.ts),mod:t(c.mod||c.ts),...(c.del?{del:true}:{})}};
 const pitcher=p=>{if(!p||!id(p.id)||!str(p.code,20).trim())return null;
  return{id:p.id,code:str(p.code,20).trim(),name:str(p.name,60),hand:p.hand==='L'?'L':'R',role:one(p.role,['Starter','Reliever','Two-way']),bias:one(p.bias,['pro','neu','sup']),leg:one(p.leg,['neu','ir','er',...Object.keys(LEGWAS)]),loose:!!p.loose,off:!!p.off,keep:Array.isArray(p.keep)?p.keep.filter(a=>AREAS[a]):[],alias:Array.isArray(p.alias)?p.alias.filter(id):[],mod:t(p.mod),...(Team.isPin(p.pk?.k)?{pk:{k:p.pk.k,at:t(p.pk.at)}}:{}),...(p.del?{del:true}:{})}};
 /* The sender and settings from a backup, so a replaced device keeps sending the same plan. */
 const device=f=>{const o={},s=f.src,m=f.team;if(s&&id(s.id))o.src={id:s.id,name:str(s.name,30),...(s.role==='t'?{role:'t'}:{}),...(s.first?{first:true}:{})};if(m&&str(m.name,30).trim())o.team={name:str(m.name,30),scope:m.scope==='C'?'C':'T',freq:FREQ.includes(m.freq)?m.freq:'W0',mail:mailOk(m.mail)?m.mail:''};
  if(KIT[f.kit])o.kit=+f.kit;if(['hs','col'].includes(f.level))o.level=f.level;if(Object.hasOwn(PSMART,f.ps))o.ps=String(f.ps);return o};
 const file=f=>{if(!f||typeof f!=='object')return null;let P=f.pitchers,C=f.checks;if(!P)return null;if(!C&&f.logs)C=Object.values(f.logs).flatMap(l=>Object.entries(l?.s||{}).map(([i,c])=>({...c,id:i,p:l.p})));
  const o={pitchers:Object.values(P).map(pitcher).filter(Boolean),checks:Object.values(C||{}).map(check).filter(Boolean)};const ok=new Set(o.pitchers.map(p=>p.id));o.checks=o.checks.filter(c=>ok.has(c.p));o.player=Object.values(f.player||{}).map(Player.row).filter(r=>r&&ok.has(r.p));o.prog=Object.values(f.prog||{}).map(Prog.row).filter(r=>r&&(!r.p||ok.has(r.p)));o.keys=Team.clean(f.keys);o.left=Object.values(P).reduce((n,p)=>n+Object.values(p?.inj||{}).filter(x=>x&&!x.del).length,0);o.fetch=typeof f.fetch==='string'&&!linkProblem(f.fetch)?f.fetch:'';Object.assign(o,device(f));return o};
 return{file}})();

/* Old injury entries already here stay until someone erases them. A file never brings any in.
   Combine a file with what is on this device. Newest edit of each record wins. Returns rows to write; writes nothing. */
function mergePlan(P,C,inc,byCode,Y={},G={}){const now=Object.values(P),out={},map={},matched=[],added=[],renamed=[];
 const same=x=>now.find(p=>p.id===x.id||(p.alias||[]).includes(x.id)||(x.alias||[]).includes(p.id));
 const taken=new Set(now.filter(p=>!p.del).map(p=>p.code.toLowerCase()));
 for(const x of inc.pitchers){let h=same(x);if(!h&&byCode&&!x.del){h=now.find(p=>!p.del&&p.hand===x.hand&&p.code.toLowerCase()===x.code.toLowerCase());if(h)matched.push(x.code)}
  if(h){const cur=out[h.id]||h;map[x.id]=h.id;const win=x.mod>cur.mod?x:cur,pk=(x.pk?.at||0)>(cur.pk?.at||0)?x.pk:cur.pk;
   const n={...win,id:h.id,name:win.name||cur.name||x.name||'',...(h.inj?{inj:h.inj}:{}),...(pk?{pk}:{}),alias:[...new Set([...(cur.alias||[]),...x.alias,...(x.id!==h.id?[x.id]:[])])].filter(a=>a!==h.id)};
   if(n.code.toLowerCase()!==h.code.toLowerCase()&&taken.has(n.code.toLowerCase()))n.code=h.code;taken.add(n.code.toLowerCase());out[h.id]=n}
  else{const n={...x};if(!n.del){let c=n.code,i=2;while(taken.has(c.toLowerCase()))c=x.code.slice(0,15)+' ('+i+++')';if(c!==x.code)renamed.push([x.code,c]);n.code=c;taken.add(c.toLowerCase());added.push(c)}map[x.id]=x.id;out[x.id]=n}}
 const rows=Object.values(out).map(p=>['pitchers',p]);let fresh=0,newer=0;
 for(const c of inc.checks){const h=C[c.id],n={...c,p:map[c.p]};if(!h){if(!n.del)fresh++;rows.push(['checks',n])}else if(c.mod>h.mod){newer++;rows.push(['checks',n])}}
 const plays=playerRows(Y,(inc.player||[]).map(r=>[map[r.p],r]));
 const prog=progRows(G,(inc.prog||[]).map(r=>r.p?{...r,p:map[r.p],id:(r.kind==='swap'?'sw_'+map[r.p]:r.kind==='pre'?'pr_'+map[r.p]:r.kind==='lock'?'lk_'+map[r.p]:r.kind==='own'?'ow_'+map[r.p]:r.kind==='cues'?'cp_'+map[r.p]:map[r.p]+'_'+r.date)}:r));
 return{rows:[...rows,...plays,...prog],progs:prog.filter(([,r])=>r.kind==='day').length,lib:prog.filter(([,r])=>['item','tpl','ball','cue'].includes(r.kind)).length,matched,added,renamed,fresh,newer,plays:plays.length}}
/* Player days and measurements, moved to pitcher p and combined with what is here. Returns only rows that change. */
function playerRows(Y,list){const out={};for(const[p,r]of list){const n=r.kind==='meas'?Player.measRow(p,{...r,id:r.mid}):Player.dayRow(p,r),h=out[n.id]||Y[n.id],w=r.kind==='meas'?(h&&h.mod>=n.mod?h:n):Player.join(h,n);if(w!==h)out[n.id]={...w,id:n.id,p,kind:n.kind}}return Object.values(out).map(r=>['player',r])}
/* Library items, templates and planned days. Newest edit wins. Returns only rows that change. */
function progRows(G,list){const o={};for(const r of list){const h=o[r.id]||G[r.id];if(!h||r.mod>h.mod)o[r.id]=r}return Object.values(o).map(r=>['prog',r])}
if(typeof module!=='undefined')module.exports={mergePlan,playerRows};
