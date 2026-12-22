/* On-phone storage. Nothing in this app sends data over the network. */
const Store=(()=>{const NAME='pitcher-arm-care',S=['days','meas','meta'];let dbp,ch=null,cb=null;
 const open=()=>dbp??=new Promise((ok,no)=>{const r=indexedDB.open(NAME,1);r.onupgradeneeded=()=>{for(const s of S)if(!r.result.objectStoreNames.contains(s))r.result.createObjectStore(s,{keyPath:'id'})};r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();ok(r.result)};r.onerror=()=>{dbp=null;no(r.error)}});
 const run=async(names,f)=>{const d=await open();await new Promise((ok,no)=>{const t=d.transaction(names,'readwrite',{durability:'strict'});f(t);t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)});ch?.postMessage(1)};
 try{ch=new BroadcastChannel(NAME);ch.onmessage=()=>cb?.()}catch{}
 return{put:async rows=>rows.length?run([...new Set(rows.map(r=>r[0]))],t=>{for(const[s,v]of rows)t.objectStore(s).put(v)}):undefined,wipe:()=>run(S,t=>{for(const s of S)t.objectStore(s).clear()}),
 async all(s){const d=await open();return new Promise((ok,no)=>{const r=d.transaction(s).objectStore(s).getAll();r.onsuccess=()=>ok(Object.fromEntries(r.result.map(x=>[x.id,x])));r.onerror=()=>no(r.error)})},onOther:f=>cb=f}})();
