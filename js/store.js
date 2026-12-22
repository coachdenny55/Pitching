/* On-device storage. Nothing in this app sends data over the network. */
const Store=(()=>{
 const NAME='pitcher-mobility-tracker';let dbp,ch=null,cb=null;
 const open=()=>dbp??=new Promise((ok,no)=>{const r=indexedDB.open(NAME,1);r.onupgradeneeded=()=>{for(const s of['pitchers','checks','meta'])if(!r.result.objectStoreNames.contains(s))r.result.createObjectStore(s,{keyPath:'id'})};r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();ok(r.result)};r.onerror=()=>{dbp=null;no(r.error)}});
 /* Resolves only when the write is on disk. */
 const put=async rows=>{const d=await open();await new Promise((ok,no)=>{const t=d.transaction([...new Set(rows.map(r=>r[0]))],'readwrite',{durability:'strict'});for(const[s,v]of rows)t.objectStore(s).put(v);t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)});ch?.postMessage(1)};
 const all=async s=>{const d=await open();return new Promise((ok,no)=>{const r=d.transaction(s).objectStore(s).getAll();r.onsuccess=()=>ok(Object.fromEntries(r.result.map(x=>[x.id,x])));r.onerror=()=>no(r.error)})};
 const wipe=async()=>{const d=await open();await new Promise((ok,no)=>{const t=d.transaction(['pitchers','checks','meta'],'readwrite');for(const s of['pitchers','checks','meta'])t.objectStore(s).clear();t.oncomplete=ok;t.onerror=()=>no(t.error)});ch?.postMessage(1)};
 try{ch=new BroadcastChannel(NAME);ch.onmessage=()=>cb?.()}catch{}
 return{put,all,wipe,onOther:f=>cb=f}})();

/* Locked backups: AES-256-GCM, key from the passphrase with PBKDF2. */
const Lock=(()=>{const ITER=600000,b64=u=>{let s='';for(const b of new Uint8Array(u))s+=String.fromCharCode(b);return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const key=async(p,salt,it)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:it},await crypto.subtle.importKey('raw',new TextEncoder().encode(p.normalize('NFKC')),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
 return{async seal(obj,pass){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const d=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(pass,salt,ITER),new TextEncoder().encode(JSON.stringify(obj)));return JSON.stringify({app:'pitcher-mobility-tracker',locked:1,iter:ITER,salt:b64(salt),iv:b64(iv),data:b64(d)})},
 async open(f,pass){if(!(f.iter>=1000&&f.iter<=5000000))throw Error('bad file');return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(f.iv)},await key(pass,un(f.salt),f.iter),un(f.data))))}}})();

/* Checks everything that comes out of a file before it touches real records. */
const Clean=(()=>{const id=x=>typeof x==='string'&&/^[\w-]{1,60}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x),str=(x,n)=>typeof x==='string'?x.slice(0,n):'',day=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&!isNaN(Date.parse(x)),t=x=>num(x)&&x>0?Math.min(x,Date.now()):1,one=(x,o)=>o.includes(x)?x:'';
 const keys={};for(const m of M)if(!m.calc)for(const s of m.s)keys[s?m.k+'_'+s:m.k]=m;
 const check=c=>{if(!c||!id(c.id)||!id(c.p)||!day(c.date)||!TYPES[c.type])return null;const v={};for(const k in c.v||{}){const m=keys[k],x=c.v[k];if(!m)continue;if(m.pf?x==='p'||x==='f':num(x)&&x>=0&&x<=m.max)v[k]=x}
  return{id:c.id,p:c.p,type:c.type,date:c.date,phase:one(c.phase,PHASES),by:str(c.by,12),note:str(c.note,2000),base:c.base===true,v,ts:t(c.ts),mod:t(c.mod||c.ts),...(c.del?{del:true}:{})}};
 const pitcher=p=>{if(!p||!id(p.id)||!str(p.code,20).trim())return null;const inj={};for(const i in p.inj||{}){const x=p.inj[i];if(!id(i)||!x)continue;inj[i]=x.del?{del:true,mod:t(x.mod)}:{date:day(x.date)?x.date:'2000-01-01',area:one(x.area,INJ)||'Other',days:num(x.days)?x.days:0,note:str(x.note,500),mod:t(x.mod)}}
  return{id:p.id,code:str(p.code,20).trim(),name:str(p.name,60),hand:p.hand==='L'?'L':'R',role:one(p.role,['Starter','Reliever','Two-way']),bias:one(p.bias,['pro','neu','sup']),leg:one(p.leg,['hip','bal','knee']),loose:!!p.loose,off:!!p.off,keep:Array.isArray(p.keep)?p.keep.filter(a=>AREAS[a]):[],alias:Array.isArray(p.alias)?p.alias.filter(id):[],inj,mod:t(p.mod),...(p.del?{del:true}:{})}};
 const file=f=>{if(!f||typeof f!=='object')return null;let P=f.pitchers,C=f.checks;if(!P)return null;if(!C&&f.logs)C=Object.values(f.logs).flatMap(l=>Object.entries(l?.s||{}).map(([i,c])=>({...c,id:i,p:l.p})));
  const o={pitchers:Object.values(P).map(pitcher).filter(Boolean),checks:Object.values(C||{}).map(check).filter(Boolean)};const ok=new Set(o.pitchers.map(p=>p.id));o.checks=o.checks.filter(c=>ok.has(c.p));return o};
 return{file}})();

/* Combine a file with what is on this device. Newest edit of each record wins. Returns rows to write; writes nothing. */
function mergePlan(P,C,inc,byCode){const now=Object.values(P),out={},map={},matched=[],added=[],renamed=[];
 const same=x=>now.find(p=>p.id===x.id||(p.alias||[]).includes(x.id)||(x.alias||[]).includes(p.id));
 const taken=new Set(now.filter(p=>!p.del).map(p=>p.code.toLowerCase()));
 for(const x of inc.pitchers){let h=same(x);if(!h&&byCode&&!x.del){h=now.find(p=>!p.del&&p.hand===x.hand&&p.code.toLowerCase()===x.code.toLowerCase());if(h)matched.push(x.code)}
  if(h){const cur=out[h.id]||h;map[x.id]=h.id;const win=x.mod>cur.mod?x:cur,inj={...cur.inj};for(const i in x.inj)if(!inj[i]||(x.inj[i].mod||0)>(inj[i].mod||0))inj[i]=x.inj[i];
   const n={...win,id:h.id,name:win.name||cur.name||x.name||'',inj,alias:[...new Set([...(cur.alias||[]),...x.alias,...(x.id!==h.id?[x.id]:[])])].filter(a=>a!==h.id)};
   if(n.code.toLowerCase()!==h.code.toLowerCase()&&taken.has(n.code.toLowerCase()))n.code=h.code;taken.add(n.code.toLowerCase());out[h.id]=n}
  else{const n={...x};if(!n.del){let c=n.code,i=2;while(taken.has(c.toLowerCase()))c=x.code.slice(0,15)+' ('+i+++')';if(c!==x.code)renamed.push([x.code,c]);n.code=c;taken.add(c.toLowerCase());added.push(c)}map[x.id]=x.id;out[x.id]=n}}
 const rows=Object.values(out).map(p=>['pitchers',p]);let fresh=0,newer=0;
 for(const c of inc.checks){const h=C[c.id],n={...c,p:map[c.p]};if(!h){if(!n.del)fresh++;rows.push(['checks',n])}else if(c.mod>h.mod){newer++;rows.push(['checks',n])}}
 return{rows,matched,added,renamed,fresh,newer}}
if(typeof module!=='undefined')module.exports={mergePlan};
