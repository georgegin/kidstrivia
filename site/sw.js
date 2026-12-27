// Ține jocul în telefon, ca să meargă și fără internet. Fișierele vocii se păstrează pe măsură ce sunt ascultate.
const C='kidstrivia-1';
addEventListener('install',e=>e.waitUntil(skipWaiting()));addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.status===200)c.put(e.request,r.clone());return r}catch(x){const r=await c.match(e.request,{ignoreSearch:true});if(r)return r;throw x}})())});
