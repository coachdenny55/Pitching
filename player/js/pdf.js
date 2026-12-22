/* A small PDF writer, so reports work offline. Letter size, built-in Helvetica, text and boxes only. */
const Pdf=(()=>{const W=612,H=792,M=44;
 const A='278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584'.split(' ').map(Number);
 const B='278 333 474 556 556 889 722 238 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 333 333 584 584 584 611 975 722 722 722 722 667 611 778 722 278 556 722 611 833 722 778 667 778 722 667 611 722 667 944 667 667 611 333 278 333 584 556 333 556 611 556 611 556 333 611 611 278 278 556 278 889 611 611 611 611 389 556 333 611 556 778 556 556 500 389 280 389 584'.split(' ').map(Number);
 const X={'’':"'",'‘':"'",'“':'"','”':'"','–':'-','—':'-','…':'...','\u00a0':' ','\u202f':' '};
 const lat=s=>[...String(s??'')].map(c=>X[c]??c).join('').replace(/[^\x20-\x7e\xa1-\xff]/g,'?');
 const wide=(s,z,b)=>{let w=0;for(const c of lat(s))w+=(b?B:A)[c.charCodeAt(0)-32]??556;return w*z/1000};
 const esc=s=>lat(s).replace(/[\\()]/g,'\\$&').replace(/[\x7f-\xff]/g,c=>'\\'+c.charCodeAt(0).toString(8));
 const wrap=(s,z,w,b)=>{const out=[];let l='';for(let q of lat(s).split(/\s+/)){while(wide(q,z,b)>w){let i=q.length-1;while(i>1&&wide(q.slice(0,i),z,b)>w)i--;if(l){out.push(l);l=''}out.push(q.slice(0,i));q=q.slice(i)}const t=l?l+' '+q:q;if(wide(t,z,b)>w){out.push(l);l=q}else l=t}out.push(l);return out};
 return{INK:[.07,.13,.11],MUTE:[.32,.38,.36],LINE:[.83,.87,.85],LOAD:[,[.66,.83,.77],[.38,.67,.58],[.15,.48,.39],[.04,.25,.2]],
 make(title,foot){const pages=[];let c,y;const n=v=>v.toFixed(2),o={W:W-2*M,page(){c=[];pages.push(c);y=H-M},room(h){if(y-h<M+16){o.page();return true}return false},get y(){return y},skip(h){y-=h},
  text(s,x,z=10,b=false,col=this.INKC){c.push(`BT /F${b?2:1} ${z} Tf ${(col||Pdf.INK).map(n).join(' ')} rg 1 0 0 1 ${n(M+x)} ${n(y)} Tm (${esc(s)}) Tj ET`)},
  rect(x,dy,w,h,col){c.push(`${col.map(n).join(' ')} rg ${n(M+x)} ${n(y+dy)} ${n(w)} ${n(h)} re f`)},
  head(s){o.room(60);y-=26;o.text(s,0,14,true);y-=8},
  para(s,z=10,col){for(const l of wrap(s,z,W-2*M)){o.room(z+4);y-=z+4;o.text(l,0,z,false,col)}},
  /* cols: [heading, width]. Rows never split across pages; the heading repeats. */
  table(cols,rows){const top=()=>{y-=14;let x=0;for(const[h,w]of cols){o.text(h,x,8.5,true,Pdf.MUTE);x+=w}y-=5;o.rect(0,0,W-2*M,.8,Pdf.MUTE)};o.room(50);top();
   for(const r of rows){const L=r.map((v,i)=>wrap(v,9,cols[i][1]-8)),h=Math.max(...L.map(l=>l.length))*11+6;if(o.room(h))top();y-=11;let x=0;const y0=y;L.forEach((l,i)=>{y=y0;for(const q of l){o.text(q,x,9);y-=11}x+=cols[i][1]});y=y0-h+11;o.rect(0,0,W-2*M,.4,Pdf.LINE)}},
  bytes(){const N=pages.length,ob=['<</Type/Catalog/Pages 2 0 R>>',`<</Type/Pages/Count ${N}/Kids[${pages.map((_,i)=>5+2*i+' 0 R').join(' ')}]>>`,'<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>','<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>'];
   pages.forEach((p,i)=>{const s=[...p,`BT /F1 8 Tf ${Pdf.MUTE.map(n).join(' ')} rg 1 0 0 1 ${M} 26 Tm (${esc(foot)}) Tj ET`,`BT /F1 8 Tf 1 0 0 1 ${W-M-50} 26 Tm (Page ${i+1} of ${N}) Tj ET`].join('\n');ob.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${6+2*i} 0 R>>`,`<</Length ${s.length}>>stream\n${s}\nendstream`)});
   ob.push(`<</Title(${esc(title)})>>`);let f='%PDF-1.4\n';const at=[];ob.forEach((b,i)=>{at.push(f.length);f+=`${i+1} 0 obj\n${b}\nendobj\n`});const x=f.length;f+=`xref\n0 ${ob.length+1}\n0000000000 65535 f \n${at.map(a=>String(a).padStart(10,'0')+' 00000 n \n').join('')}trailer<</Size ${ob.length+1}/Root 1 0 R/Info ${ob.length} 0 R>>\nstartxref\n${x}\n%%EOF`;return Uint8Array.from(f,q=>q.charCodeAt(0))}};o.page();return o},wide}})();
