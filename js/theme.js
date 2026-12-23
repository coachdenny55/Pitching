/* Dark or light look. Runs before the page draws. Dark unless someone picked light. */
const Theme=(()=>{const K='cipher_theme',get=()=>{try{return localStorage.getItem(K)==='light'?'light':'dark'}catch{return'dark'}},show=t=>{document.documentElement.dataset.theme=t;document.querySelector('meta[name=theme-color]')?.setAttribute('content',t==='light'?'#ffffff':'#000000')};
 let now=get();show(now);const set=t=>{now=t;try{localStorage.setItem(K,t)}catch{}show(t)};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-look]');if(!b)return;set(b.dataset.look);for(const x of document.querySelectorAll('[data-look]')){x.className=x===b?'on':'';x.setAttribute('aria-pressed',x===b)}});
 return{picker:()=>`<div class="row" role="group" aria-label="Look">${[['dark','Dark'],['light','Light']].map(([k,l])=>`<button data-look="${k}" class="${now===k?'on':''}" aria-pressed="${now===k}">${l}</button>`).join('')}</div>`}})();
