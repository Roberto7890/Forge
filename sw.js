/* Forge service worker: works offline and shows the daily reminder. */
const CACHE='forge-v4.0.0'; // change this when you update files so phones fetch the new version
const SHELL=['./','index.html','app.js','pics.js','content.js','units/00-pieces.js','units/01-metals.js','units/02-profiles.js','units/03-drawings.js','units/04-cutting.js','units/05-welding.js','units/06-finishing.js','units/07-quality.js','units/08-estimating.js','units/09-contracts.js','units/10-projects.js','units/11-finance.js','units/12-leading.js','units/13-safety.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];

self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});

// Network first for the app's own files (so updates arrive), cache as fallback offline. Fonts: cache first.
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res})));
  }
});

function readState(){
  return new Promise(res=>{try{const o=indexedDB.open('forge',1);o.onupgradeneeded=()=>o.result.createObjectStore('kv');
    o.onsuccess=()=>{try{const g=o.result.transaction('kv').objectStore('kv').get('state');g.onsuccess=()=>res(g.result||{});g.onerror=()=>res({})}catch(e){res({})}};o.onerror=()=>res({})}catch(e){res({})}});
}
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};

self.addEventListener('push',e=>{
  e.waitUntil(readState().then(s=>{
    const done=s.last===today(),n=s.streak||0;
    const tips=['steel shapes','welding symbols','estimating','cash flow','galvanizing','shop safety','contracts'];
    const tip=tips[new Date().getDay()%tips.length];
    const title=done?`Streak safe: ${n} day${n==1?'':'s'}`:n?`Your ${n}-day streak ends at midnight`:'Time for today’s lesson';
    const body=done?'Nice work today. Want a quick bonus review?':`3 minutes on ${tip} keeps it alive.`;
    return self.registration.showNotification(title,{body,icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:'forge-daily'});
  }));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws)if('focus' in w)return w.focus();return clients.openWindow('./')}));
});
