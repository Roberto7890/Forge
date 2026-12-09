/* Forge app logic. Course content lives in content.js (COURSE). */
{
const VAPID_PUBLIC='BK--8yx45Tir5JD_tSySWBWZo4rumPMjMBcpzNZIZn31CCXjZC3-LmfSpg87WUfPavW-38YN24bw3y8pw2IpBzQ';
const I={
flame:'<svg viewBox="0 0 24 24"><path fill="#f2661b" d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3-1-3 0-6 1-9z"/><path fill="#ffc21a" d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-1 1-2 1-3 1 1 2 0 2-2z"/></svg>',
ice:'<svg viewBox="0 0 24 24"><path fill="#6aa8ec" d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3-1-3 0-6 1-9z"/><path fill="#dff0ff" d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-1 1-2 1-3 1 1 2 0 2-2z"/></svg>',
gem:'<svg viewBox="0 0 24 24"><path fill="#2f74c0" d="M7 3h10l5 6-10 12L2 9z"/><path fill="#6aa8ec" d="M7 3h10l-5 6zM2 9h20l-10 12z" opacity=".55"/></svg>',
heart:'<svg viewBox="0 0 24 24"><path fill="#e0383e" d="M12 21s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12z"/></svg>',
beam:'<svg viewBox="0 0 24 24"><path fill="#2f74c0" d="M3 3h18v4h-7v10h7v4H3v-4h7V7H3z"/></svg>',
star:'<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z"/></svg>',
lock:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 10V8a6 6 0 0 1 12 0v2h1v12H5V10zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>',
check:'<svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M4 12l5 5L20 6"/></svg>',
trophy:'<svg viewBox="0 0 24 24"><path fill="#fff" d="M6 3h12v3h3v3a4 4 0 0 1-4 4 6 6 0 0 1-4 3v3h4v2H7v-2h4v-3a6 6 0 0 1-4-3 4 4 0 0 1-4-4V6h3zm-1 5v1a2 2 0 0 0 1.5 2L6 8zm14 0h-1v3a2 2 0 0 0 1-2z"/></svg>',
home:'<svg viewBox="0 0 24 24"><path fill="#f2661b" d="M12 3l10 9h-3v9h-5v-6h-4v6H5v-9H2z"/></svg>',
gym:'<svg viewBox="0 0 24 24"><path fill="#2f74c0" d="M2 9h3V6h3v12H5v-3H2zm20 0h-3V6h-3v12h3v-3h3zM8 11h8v2H8z"/></svg>',
chart:'<svg viewBox="0 0 24 24"><path fill="#3aa53a" d="M3 20h18v2H3zM5 11h3v8H5zm5-5h3v13h-3zm5 8h3v5h-3z"/></svg>',
me:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.5" fill="#8a9096"/><path fill="#8a9096" d="M3 21a9 7 0 0 1 18 0z"/></svg>',
flag:'<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#d99a00" d="M5 2h2v20H5zM8 3h11l-3 4 3 4H8z"/></svg>',
bell:'<svg viewBox="0 0 24 24"><path fill="#f2661b" d="M12 2a6 6 0 0 1 6 6v5l2 3v1H4v-1l2-3V8a6 6 0 0 1 6-6zm-2 17h4a2 2 0 0 1-4 0z"/></svg>',
cam:'<svg viewBox="0 0 24 24"><path fill="#2f74c0" d="M4 7h3l2-3h6l2 3h3v13H4zm8 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>',
x:'<svg viewBox="0 0 24 24" width="26" height="26"><path stroke="#8a9096" stroke-width="3" stroke-linecap="round" d="M5 5l14 14M19 5L5 19"/></svg>'};
const RIVET='<svg viewBox="0 0 100 110" width="100%"><ellipse cx="50" cy="104" rx="30" ry="5" fill="#0002"/><path d="M14 58a36 36 0 0 1 72 0v14a14 14 0 0 1-14 14H28a14 14 0 0 1-14-14z" fill="#2f74c0"/><path d="M14 58a36 36 0 0 1 72 0" fill="none" stroke="#6aa8ec" stroke-width="4"/><path d="M10 44a40 26 0 0 1 80 0z" fill="#ffc21a"/><rect x="6" y="40" width="88" height="8" rx="4" fill="#d99a00"/><rect x="46" y="20" width="8" height="22" rx="3" fill="#d99a00"/><circle cx="37" cy="64" r="9" fill="#fff"/><circle cx="63" cy="64" r="9" fill="#fff"/><circle cx="39" cy="65" r="4.5" fill="#1b2230"/><circle cx="65" cy="65" r="4.5" fill="#1b2230"/><path d="M40 78q10 7 20 0" stroke="#1b2230" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M28 92v10M72 92v10" stroke="#1f5590" stroke-width="7" stroke-linecap="round"/></svg>';

/* ---------- state ---------- */
const KEY='forge-v2',HEART_MS=3600e3,FREEZE_COST=200,REFILL_COST=100,MAX_FREEZE=2;
const INT=[0,1,3,7,30,90]; // review interval in days for SRS box 1..5
const DEF=()=>({xp:0,gems:300,hearts:5,hTime:0,streak:0,best:0,last:'',days:[],fz:[],freezes:0,done:{},srs:{},cp:{},flags:{},custom:[],xpLog:{},sub:''});
let S=DEF();
try{const v=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('forge-proto-v1'));if(v)S={...S,...v}}catch(e){}
/* Course v3 (expanded units, tracked by unit name): older lesson progress no longer matches, so it is reset once.
   XP, streak, gems, freezes and your own cards are kept. */
let courseReset=false;
if(S.cv!==3){courseReset=Object.keys(S.done||{}).length>0;S.done={};S.cp={};S.flags={};S.srs=Object.fromEntries(Object.entries(S.srs||{}).filter(([k])=>k.startsWith('c.')));S.cv=3;}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const dstr=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>dstr(new Date());
const addD=(s,n)=>{const [y,m,d]=s.split('-').map(Number);return dstr(new Date(y,m-1,d+n))};
const diffD=(a,b)=>{const p=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};return Math.round((p(b)-p(a))/864e5)};
const fmtD=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString(undefined,{month:'short',day:'numeric'})};
const $=id=>document.getElementById(id);
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('<div><b>Storage is full</b>Delete some of your own photo cards.</div>')}
  idbPut({last:S.last,streak:S.streak});
}
/* tiny IndexedDB mirror so the service worker can word the reminder */
function idbPut(v){try{const r=indexedDB.open('forge',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{const tx=r.result.transaction('kv','readwrite');tx.objectStore('kv').put(v,'state')}}catch(e){}}

/* ---------- questions ---------- */
const lessonQs=(u,l)=>COURSE[u].L[l].Q.map((q,i)=>({...q,id:`${COURSE[u].id}.${l}.${i}`}));
const quiz=qs=>qs.filter(q=>q.k!=='learn'); // teaching cards are never tested
const unitQs=u=>quiz(COURSE[u].L.flatMap((_,l)=>lessonQs(u,l)));
const picHTML=(name,hl,lbl)=>{if(typeof PICS==='undefined'||!PICS[name])return '';let s=PICS[name];for(const p of String(hl||'').split(',').filter(Boolean))s=s.split(`data-p="${p}"`).join(`data-p="${p}" class="hl"`);return `<div class="pic${lbl?'':' nolbl'}">${s}</div>`};
function getQ(id){
  if(id.startsWith('c.')){const c=S.custom.find(c=>'c.'+c.id===id);return c?customQ(c):null}
  const [uid,l,i]=id.split('.');const q=COURSE.find(U=>U.id===uid)?.L[+l]?.Q[+i];return q?{...q,id}:null;
}
function customQ(c){
  const w=(c.w||[]).filter(Boolean);
  if(!w.length)return {k:'card',id:'c.'+c.id,q:c.q,ans:c.a,e:c.e,img:c.img,mine:1};
  return {k:'mc',id:'c.'+c.id,q:c.q,o:[c.a,...w],a:0,e:c.e,img:c.img,mine:1};
}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function prep(q){ // shuffle answer order so position can't be memorised
  if(q.k!=='mc')return {...q};
  const ord=shuffle(q.o.map((_,i)=>i));return {...q,o:ord.map(i=>q.o[i]),a:ord.indexOf(q.a)};
}
const allIds=()=>[...COURSE.flatMap((_,u)=>unitQs(u).map(q=>q.id)),...S.custom.map(c=>'c.'+c.id)];
function srsAns(id,ok){
  const r=S.srs[id]||{b:0,n:0};
  r.b=ok?(r.b?Math.min(5,r.b+1):2):1;r.n++;r.d=addD(today(),INT[r.b]);S.srs[id]=r;
}
const dueIds=()=>{const t=today();return [
  ...S.custom.filter(c=>!S.srs['c.'+c.id]).map(c=>'c.'+c.id),
  ...Object.entries(S.srs).filter(([id,r])=>r.d<=t&&getQ(id)).sort((a,b)=>a[1].d<b[1].d?-1:1).map(([id])=>id)]};
/* Practice set: questions due for review first, then questions from finished lessons, then the current lesson. */
const practiceIds=()=>{const ids=dueIds().slice(0,8),seen=new Set(ids);if(ids.length>=5)return ids;
  const fromLesson=lid=>{const [uid,l]=lid.split('.'),u=COURSE.findIndex(U=>U.id===uid);return u<0||!COURSE[u].L[+l]?[]:quiz(lessonQs(u,+l)).map(q=>q.id)};
  let pool=shuffle(Object.keys(S.done).flatMap(fromLesson));
  if(!pool.length){const cur=lessonList.find(id=>!S.done[id]&&unlocked(id));if(cur)pool=shuffle(fromLesson(cur))}
  for(const id of pool){if(ids.length>=5)break;if(!seen.has(id)){ids.push(id);seen.add(id)}}return ids};
const heartInfo=()=>S.hearts>=5?'Hearts are full.':`Next free heart in ${Math.max(1,Math.ceil((HEART_MS-(Date.now()-S.hTime))/60000))} min, and all 5 come back each morning.`;
const mastered=()=>Object.values(S.srs).filter(r=>r.b>=4).length;

/* ---------- streak, hearts ---------- */
function checkDay(){
  const t=today(),y=addD(t,-1);
  if(S.last&&S.last<y){
    const miss=diffD(S.last,y);
    if(miss<=S.freezes){for(let i=1;i<=miss;i++)S.fz.push(addD(S.last,i));S.freezes-=miss;S.last=y;
      setTimeout(()=>toast(`<div style="width:40px">${I.ice}</div><div><b>Streak freeze used</b>Your ${S.streak}-day streak is safe. ${S.freezes} freeze${S.freezes==1?'':'s'} left.</div>`,5000),600)}
    else if(S.streak){S.streak=0;setTimeout(()=>toast(`<div style="width:40px">${RIVET}</div><div><b>Streak reset</b>Start a new one today — one lesson does it.</div>`,5000),600)}
  }
  if(S.hDay!==t){if(S.hearts<5){S.hearts=5;S.hTime=0}S.hDay=t} // all hearts back each new day
  if(S.hearts<5&&!S.hTime)S.hTime=Date.now();
  if(S.hearts<5&&S.hTime){const n=Math.floor((Date.now()-S.hTime)/HEART_MS);if(n>0){S.hearts=Math.min(5,S.hearts+n);S.hTime=S.hearts>=5?0:S.hTime+n*HEART_MS}}
  save();
}
function loseHeart(){if(S.hearts>=5)S.hTime=Date.now();S.hearts=Math.max(0,S.hearts-1)}
function practised(xp,gems){
  const t=today();S.xp+=xp;S.gems+=gems||0;S.xpLog[t]=(S.xpLog[t]||0)+xp;
  let up=false;
  if(S.last!==t){S.streak=S.last===addD(t,-1)?S.streak+1:1;S.last=t;S.days.push(t);S.best=Math.max(S.best,S.streak);up=true}
  save();return up;
}

/* ---------- path ---------- */
const lid=(u,l)=>COURSE[u].id+'.'+l;
const lessonList=COURSE.flatMap((U,u)=>U.L.map((_,l)=>lid(u,l)));
const unlocked=id=>{const i=lessonList.indexOf(id);return i===0||!!S.done[lessonList[i-1]]};
const unitDone=u=>COURSE[u].L.every((_,l)=>S.done[lid(u,l)]);
const cpDue=u=>{const c=S.cp[COURSE[u].id];return !c||diffD(c.last,today())>=30};

let swFail=false,tab='learn',X=null,scrolled=false,flagOpen=false,addOpen=false,draftImg='';

function hud(){
  const inS=!!X;$('hud').style.display=inS?'none':'flex';$('nav').style.display=inS?'none':'flex';if(inS)return;
  $('hud').innerHTML=`<span>${I.beam}</span><span style="color:var(--or)" title="Day streak">${I.flame}${S.streak}</span><span style="color:#6aa8ec" title="Streak freezes">${I.ice}${S.freezes}</span><span style="color:var(--bl)" title="Gems">${I.gem}${S.gems}</span><span style="color:var(--bad)" title="Hearts">${I.heart}${S.hearts}</span>`;
  const due=dueIds().length;
  $('nav').innerHTML=[['learn','home','Learn'],['practice','gym','Practice'],['progress','chart','Progress'],['me','me','Profile']].map(([k,ic,n])=>`<button class="${tab==k?'on':''}" data-tab="${k}" aria-label="${n}">${I[ic]}${k=='practice'&&due?`<span class="badge">${due}</span>`:''}</button>`).join('');
}
function toast(html,ms){const t=$('toast');t.innerHTML=html;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),ms||3400)}

function learn(){
  const offs=[0,48,66,48,0,-48,-66,-48];let cur=lessonList.find(id=>!S.done[id]&&unlocked(id)),h='',k=0;
  COURSE.forEach((U,u)=>{
    const sec=U.sec||(U.biz?'Running the business':'Technical'),prev=u&&(COURSE[u-1].sec||(COURSE[u-1].biz?'Running the business':'Technical'));
    if(sec!==prev)h+=`<div class="sect">${esc(sec)}</div>`;
    h+=`<div class="unit" style="background:${U.c};box-shadow:0 4px 0 ${U.s}"><div><small>Unit ${u+1}</small><b>${esc(U.t)}</b><small>${esc(U.d)}</small></div></div><div class="path">`;
    U.L.forEach((Ls,l)=>{
      const id=lid(u,l),done=S.done[id],open=unlocked(id),isCur=id===cur,x=offs[k++%8];
      const col=done?'var(--ye)':open?U.c:'var(--line)',sh=done?'var(--ye2)':open?U.s:'var(--sh)';
      h+=`<button class="node ${isCur?'cur':''}" style="--x:${x}px;transform:translateX(${x}px);background:${col};box-shadow:0 7px 0 ${sh};color:var(--mut)" data-les="${id}" aria-label="${esc(Ls.t)}">${isCur?'<span class="tip">START · 3 min</span>':''}${done?I.check:open?I.star:I.lock}<span class="ntag">${esc(Ls.t)}</span></button>`;
    });
    const ud=unitDone(u),c=S.cp[U.id],x=offs[k++%8],due=ud&&cpDue(u);
    const col=!ud?'var(--line)':c&&c.best>=80&&!due?'var(--ye)':'var(--or)',sh=!ud?'var(--sh)':c&&c.best>=80&&!due?'var(--ye2)':'var(--or2)';
    h+=`<button class="node ${ud&&due&&!cur?'cur':''}" style="--x:${x}px;transform:translateX(${x}px);background:${col};box-shadow:0 7px 0 ${sh};color:var(--mut)" data-cp="${u}" aria-label="Checkpoint">${ud?I.trophy:I.lock}<span class="ntag">${!ud?'Checkpoint':c?(due?'Monthly retest due':`Best ${c.best}% · retest ${fmtD(addD(c.last,30))}`):'Checkpoint test'}</span></button>`;
    h+=`<div class="mascot" style="${u%2?'left':'right'}:18px;top:70px">${RIVET}</div></div>`;
  });
  return h+'<p class="mut" style="text-align:center;padding:0 20px 24px">More units can be added in content.js.</p>';
}
function practice(){
  const due=dueIds();
  const mine=S.custom.map(c=>`<div class="row">${c.img?`<img class="thumb" src="${c.img}" alt="">`:`<span class="thumb" style="display:grid;place-items:center">${I.cam}</span>`}<span style="flex:1">${esc(c.q)}<br><span class="mut">${esc(c.a)}</span></span><button class="mut" data-del="${esc(c.id)}" aria-label="Delete">Delete</button></div>`).join('');
  return `<div class="card"><h3>${I.gym}Review</h3><p class="mut">Questions come back after 1, 3, 7 and 30 days — sooner if you miss them. Practising earns 2 hearts and counts for your streak.</p>
  <p><b>${due.length}</b> due today · <b>${mastered()}</b> mastered</p>
  <button class="btn" data-act="review">${due.length?`Start review (${Math.min(due.length,8)})`:'Practise (5 questions)'}</button><p class="mut" style="margin:10px 0 0">${I.heart.replace('<svg','<svg width="16" style="vertical-align:-3px"')} ${S.hearts}/5 · ${heartInfo()}</p></div>
  <div class="card"><h3>${I.cam}From my shop</h3><p class="mut">Make your own cards from real drawings, parts and jobs: snap a photo, ask a question, give the answer. They join your reviews.</p>
  ${addOpen?`<form id="addf" class="stack2">
   <label>Photo (optional)<input type="file" id="fimg" accept="image/*"></label>${draftImg?`<img class="qimg" src="${draftImg}" alt="">`:''}
   <label>Question<input id="fq" required placeholder="What profile is this beam?"></label>
   <label>Correct answer<input id="fa" required placeholder="W310×39"></label>
   <label>Wrong answers — optional, comma separated (leave empty for a flashcard)<input id="fw" placeholder="W250×33, HSS 203×203×9.5"></label>
   <label>Explanation (optional)<input id="fe" placeholder="Seen on the Viau job, gridline C"></label>
   <div class="two"><button type="button" class="btn ghost" data-act="addcancel">Cancel</button><button class="btn">Save card</button></div></form>`
   :`<button class="btn blue" data-act="addopen">Add a card</button>`}
  ${mine?`<div style="margin-top:12px">${mine}</div>`:''}</div>`;
}
function progress(){
  const t=today(),wk=[...Array(7)].map((_,i)=>addD(t,i-6)),mx=Math.max(20,...wk.map(d=>S.xpLog[d]||0));
  const doneN=lessonList.filter(id=>S.done[id]).length,tot=lessonList.length;
  const part=b=>{const ls=COURSE.flatMap((U,u)=>U.biz==b?U.L.map((_,l)=>lid(u,l)):[]);return [ls.filter(id=>S.done[id]).length,ls.length]};
  const [td,tt]=part(undefined),[bd,bt]=part(1);
  const cps=COURSE.map((U,u)=>{const c=S.cp[U.id];return `<div class="row"><span style="flex:1">${esc(U.t)}</span>${c?`<b style="color:${c.best>=80?'var(--ok)':'var(--bad)'}">${c.scores.at(-1).s}%</b><span class="mut">${fmtD(c.last)}${cpDue(u)?' · retest due':''}</span>`:'<span class="mut">Not taken</span>'}</div>`}).join('');
  return `<div class="card"><h3>${I.chart}This week</h3><div class="bars">${wk.map(d=>`<div><span>${S.xpLog[d]||''}</span><i style="height:${(S.xpLog[d]||0)/mx*90}%"></i>${'SMTWTFS'[new Date(...d.split('-').map((v,i)=>i==1?v-1:+v)).getDay()]}</div>`).join('')}</div><p class="mut">XP per day</p></div>
  <div class="card kpis"><div><span class="mut">Streak</span><b>${S.streak} d</b></div><div><span class="mut">Best streak</span><b>${S.best} d</b></div><div><span class="mut">Total XP</span><b>${S.xp}</b></div><div><span class="mut">Mastered</span><b>${mastered()}</b></div></div>
  <div class="card"><h3>Course</h3><p class="mut">${doneN} of ${tot} lessons</p>
   <span class="mut">Technical — ${td}/${tt}</span><div class="meter"><i style="width:${td/tt*100}%;background:var(--bl)"></i></div>
   <span class="mut">Running the business — ${bd}/${bt}</span><div class="meter"><i style="width:${bd/bt*100}%;background:var(--or)"></i></div></div>
  <div class="card"><h3>${I.trophy.replace('#fff','#d99a00')}Checkpoints</h3><p class="mut">A 12-question test per unit, retaken every 30 days. 80% to pass.</p>${cps}</div>`;
}
function me(){
  const t=today(),mon=addD(t,-((new Date().getDay()+6)%7));
  const wk=['M','T','W','T','F','S','S'].map((d,i)=>{const x=addD(mon,i),on=S.days.includes(x),fz=S.fz.includes(x);return `<div>${d}<i class="${on?'on':fz?'fz':''}">${on?'✓':fz?'❄':''}</i></div>`}).join('');
  const flagged=Object.keys(S.flags).length;
  return `<div class="card" style="display:flex;gap:14px;align-items:center"><div style="width:64px;flex:none">${RIVET}</div><div><h3>Future president</h3><p class="mut">${S.xp} XP · ${Object.keys(S.done).length} lessons · ${S.custom.length} own cards</p></div></div>
  <div class="card"><h3>${I.flame}${S.streak} day streak</h3><div class="wk">${wk}</div></div>
  <div class="card"><h3>${I.gem}Shop</h3>
   <div class="row"><span style="width:32px">${I.ice}</span><span style="flex:1">Streak freeze<br><span class="mut">Covers one missed day automatically. You have ${S.freezes}/${MAX_FREEZE}.</span></span><button class="btn blue" style="width:auto;padding:0 14px" data-act="buyfz" ${S.freezes>=MAX_FREEZE?'disabled':''}>${FREEZE_COST}</button></div>
   <div class="row"><span style="width:32px">${I.heart}</span><span style="flex:1">Refill hearts<br><span class="mut">Or practise to earn 2, wait 1 hour per heart, or get all 5 back each morning.</span></span><button class="btn blue" style="width:auto;padding:0 14px" data-act="buyhearts" ${S.hearts>=5?'disabled':''}>${REFILL_COST}</button></div></div>
  <div class="card"><h3>${I.bell}Daily reminder</h3>${reminderCard()}</div>
  <div class="card"><h3>${I.flag}Expert review</h3><p class="mut">Flag any question that looks wrong or doesn’t match how your shop works, then send the list to a senior estimator or your welding supervisor.</p>
   <p><b>${flagged}</b> flagged</p><div class="two"><button class="btn ghost" data-act="copyflags" ${flagged?'':'disabled'}>Copy flags</button><button class="btn ghost" data-act="copycourse">Copy course</button></div></div>
  <div class="card"><h3>Backup</h3><p class="mut">Your progress lives on this phone. Copy a backup code now and then, and paste it to restore on a new phone.</p>
   <div class="two"><button class="btn ghost" data-act="backup">Copy backup</button><button class="btn ghost" data-act="restore">Restore</button></div>
   <div id="restorebox"></div>
   <button class="btn ghost" style="margin-top:12px;color:var(--bad)" data-act="reset">Reset everything</button></div>`;
}
const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const pushOK='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
function reminderCard(){
  if(isIOS&&!standalone)return '<p>To get reminders on iPhone, first install Forge: tap <b>Share</b> → <b>Add to Home Screen</b>, then open Forge from your home screen and come back here.</p>';
  if(swFail)return '<p class="mut">This is the preview. Reminders work in the installed app, opened from your own GitHub link (README steps 4–6).</p>';
  if(!pushOK)return '<p class="mut">This browser can’t receive reminders. Open Forge from your phone’s home screen.</p>';
  const on=Notification.permission==='granted'&&S.sub;
  return `<p class="mut">Rivet sends one reminder a day at about 7 pm. If you’ve already practised, it just confirms your streak.</p>
  ${on?`<p><b style="color:var(--ok)">Reminders are on for this phone.</b> If you haven’t yet, copy the code below into GitHub (see the README, step 6).</p>
   <textarea readonly id="subcode" style="font-size:12px">${esc(S.sub)}</textarea><div class="two"><button class="btn ghost" data-act="copysub">Copy code</button><button class="btn ghost" data-act="testnotif">Test</button></div>`
  :`<button class="btn" data-act="enablepush">Turn on reminders</button>`}`;
}

function render(){
  hud();
  const s=$('scr');s.innerHTML=X?session():{learn,practice,progress,me}[tab]();
  if(!X&&tab=='learn'&&!scrolled){scrolled=true;const c=s.querySelector('.cur');if(c)c.scrollIntoView({block:'center'})}
}

/* ---------- sessions: lesson | review | checkpoint ---------- */
function begin(mode,qs,meta){X={mode,qs:qs.map(prep),i:0,sel:null,st:null,ok:0,tries:0,t0:Date.now(),seen:{},mm:null,end:null,rev:false,...meta};flagOpen=false;$('scr').scrollTop=0;render()}
function session(){
  if(X.end)return X.end;
  const q=X.qs[X.i],pct=X.i/X.qs.length*100;
  const kind={mc:'Select the correct answer',tf:'True or false?',match:'Tap the matching pairs',bank:'Complete the sentence',card:'From my shop',learn:'New idea'}[q.k];
  let body='';
  if(q.k=='learn')body=`${picHTML(q.pic,q.hl,1)}<h2>${esc(q.t)}</h2><p class="teach">${esc(q.b)}</p>`;
  if(q.k=='mc'||q.k=='tf'){const o=q.k=='tf'?['True','False']:q.o;
    body=o.map((t,j)=>{let c=X.sel===j?'sel':'';if(X.st&&j===q.a)c='ok';else if(X.st=='bad'&&X.sel===j)c='no';return `<button class="opt ${c}" data-opt="${j}" ${X.st?'disabled':''}>${esc(t)}</button>`}).join('')}
  if(q.k=='match'){
    if(!X.mm)X.mm={r:shuffle(q.p.map((_,j)=>j)),done:[],a:null,b:null,flash:null,wrong:0};
    const M=X.mm;body='<div class="mgrid">'+q.p.map((p,j)=>{const rj=M.r[j];
      return `<button class="opt ${M.done.includes(j)?'ok':M.a===j?'sel':M.flash&&M.flash[0]===j?'no':''}" data-ml="${j}" ${M.done.includes(j)||X.st?'disabled':''}>${esc(p[0])}</button><button class="opt ${M.done.includes(rj)?'ok':M.b===rj?'sel':M.flash&&M.flash[1]===rj?'no':''}" data-mr="${rj}" ${M.done.includes(rj)||X.st?'disabled':''}>${esc(q.p[rj][1])}</button>`}).join('')+'</div>'}
  if(q.k=='bank')body=`<div class="sent">${esc(q.s[0])} <span class="blank">${X.sel!=null?esc(q.w[X.sel]):'&nbsp;'}</span> ${esc(q.s[1])}</div><div class="bank">${q.w.map((w,j)=>`<button class="opt ${X.sel===j?'sel':''}" data-opt="${j}" ${X.st?'disabled':''}>${esc(w)}</button>`).join('')}</div>`;
  if(q.k=='card')body=X.rev?`<div class="reveal">${esc(q.ans)}</div>`:'';
  const ans=q.k=='tf'?['True','False'][q.a]:q.k=='mc'?q.o[q.a]:q.k=='bank'?q.w[q.a]:q.k=='card'?q.ans:'';
  const praise=['Nice weld!','Spot on!','Solid!','Great work!','Square and true!'][X.i%5];
  let foot;
  if(X.st)foot=`<div class="foot ${X.st}"><h4>${X.st=='good'?praise:'Not quite'}</h4>${X.st=='bad'&&ans?`<p><b>Answer: ${esc(ans)}</b></p>`:''}${q.e?`<p>${esc(q.e)}</p>`:''}<button class="btn" data-act="next">Continue</button></div>`;
  else if(q.k=='learn')foot='<div class="foot"><button class="btn blue" data-act="gotit">Got it</button></div>';
  else if(q.k=='match')foot='<div class="foot"><p class="mut" style="text-align:center">Match all four pairs</p></div>';
  else if(q.k=='card')foot=`<div class="foot">${X.rev?'<div class="two"><button class="btn ghost" style="color:var(--bad)" data-act="knewno">Didn’t know</button><button class="btn" data-act="knewyes">Knew it</button></div>':'<button class="btn blue" data-act="reveal">Show answer</button>'}</div>`;
  else foot=`<div class="foot"><button class="btn" data-act="check" ${X.sel==null?'disabled':''}>Check</button></div>`;
  const flag=q.mine?'':`<button data-act="flag" aria-label="Flag this question">${I.flag}</button>`;
  const fb=flagOpen?`<div class="flagbox"><label for="fnote">What looks wrong? (sent to your reviewer)</label><textarea id="fnote">${esc(S.flags[q.id]?.note||'')}</textarea><div class="two"><button class="btn ghost" data-act="flagx">Cancel</button><button class="btn" data-act="flagsave" style="background:var(--ye2);box-shadow:0 4px 0 #8a6200">Save flag</button></div></div>`:'';
  const hearts=X.mode=='lesson'?`<span style="display:flex;gap:4px;color:var(--bad);font-weight:900">${I.heart.replace('<svg','<svg width="24"')}${S.hearts}</span>`:`<span class="mut">${X.mode=='cp'?'Test':'Review'}</span>`;
  return `<div class="les"><div class="lbar"><button data-act="quit" aria-label="Quit">${I.x}</button><div class="prog"><i style="width:${pct}%"></i></div>${flag}${hearts}</div>${fb}
  <div class="lbody"><div class="kind">${kind}${S.flags[q.id]?' · flagged':''}</div>${q.k=='learn'?'':`${q.img?`<img class="qimg" src="${q.img}" alt="">`:''}${q.pic?picHTML(q.pic,q.hl,q.lbl):''}<h2>${esc(q.q)}</h2>`}${body}</div>${foot}</div>`;
}
function grade(ok){
  const q=X.qs[X.i];X.st=ok?'good':'bad';
  if(!X.seen[q.id]){X.seen[q.id]=1;X.tries++;if(ok)X.ok++;srsAns(q.id,ok)}
  if(!ok){if(X.mode=='lesson')loseHeart();if(X.mode!='cp')X.qs.push(prep(getQ(q.id)))}
  save();render();
}
function next(){
  X.i++;X.sel=null;X.st=null;X.mm=null;X.rev=false;flagOpen=false;$('scr').scrollTop=0;
  if(X.mode=='lesson'&&S.hearts<=0){X.end=`<div class="done"><div style="width:110px">${RIVET}</div><h2 style="color:var(--bad)">Out of hearts</h2><p class="mut">Practise 5 quick questions to earn 2 hearts, use gems (you have ${S.gems}), or wait: ${heartInfo()}</p><button class="btn" data-act="review" style="margin:16px 0 12px">Practise to earn hearts</button><button class="btn blue" data-act="gemfill" style="margin-bottom:12px" ${S.gems<REFILL_COST?'disabled':''}>Refill all · ${REFILL_COST} gems</button><button class="btn ghost" data-act="quit">Back to path</button></div>`;return render()}
  if(X.i>=X.qs.length)return finish();
  render();
}
function finish(){
  const acc=Math.round(X.ok/Math.max(1,X.tries)*100),sec=Math.round((Date.now()-X.t0)/1000);
  let xp=10,gems=5,title='Lesson complete!',extra='';
  if(X.mode=='lesson'){S.done[X.lid]=1;if(acc==100){xp+=5;gems+=5}}
  if(X.mode=='review'){const before=S.hearts;S.hearts=Math.min(5,S.hearts+2);if(S.hearts>=5)S.hTime=0;title='Practice complete!';extra=`<p class="mut">${S.hearts>before?`+${S.hearts-before} heart${S.hearts-before>1?'s':''}`:'Hearts already full'}</p>`}
  if(X.mode=='cp'){const u=COURSE[X.unit].id,c=S.cp[u]||{best:0,scores:[]};c.scores.push({d:today(),s:acc});c.best=Math.max(c.best,acc);c.last=today();S.cp[u]=c;xp=30;gems=acc>=80?30:10;
    title=acc>=80?'Checkpoint passed!':'Checkpoint done';extra=`<p class="mut">${acc>=80?'Next retest in 30 days.':'Below 80% — review the unit and retake it any time.'}</p>`}
  const up=practised(xp,gems);
  X.end=`<div class="done"><div style="width:130px" class="pop">${RIVET}</div><h2>${title}</h2>${extra}<div class="stats"><div><small>XP</small><b>${xp}</b></div><div><small>${X.mode=='cp'?'Score':'Accuracy'}</small><b>${acc}%</b></div><div><small>Time</small><b>${Math.floor(sec/60)}:${pad(sec%60)}</b></div></div><p class="mut">+${gems} gems</p><button class="btn" data-act="${up?'streak':'quit'}">Continue</button></div>`;
  render();
}
function streakScreen(){
  X.end=`<div class="done"><div style="width:120px" class="pop">${I.flame}</div><div class="big">${S.streak}</div><h2 style="color:var(--or)">day streak!</h2><p class="mut">${S.streak==S.best&&S.streak>1?'Your best ever. ':''}Come back tomorrow to keep it going.${S.freezes?'':' Tip: buy a streak freeze in Profile for busy days.'}</p><div style="height:20px"></div><button class="btn" data-act="quit">Continue</button></div>`;render();
}

/* ---------- reminders ---------- */
const b64=s=>{const p='='.repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...r].map(c=>c.charCodeAt(0)))};
async function enablePush(){
  try{
    const p=await Notification.requestPermission();if(p!=='granted')return toast('<div><b>Notifications are blocked</b>Allow them for Forge in your phone’s Settings.</div>',5000);
    const reg=await navigator.serviceWorker.ready;
    const sub=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(VAPID_PUBLIC)});
    S.sub=JSON.stringify(sub);save();render();toast('<div><b>Reminders turned on</b>Now copy the code into GitHub (README step 6).</div>',5000);
  }catch(e){toast(`<div><b>Couldn’t turn on reminders</b>${esc(e.message||e)}</div>`,6000)}
}
async function copy(txt,what){
  try{await navigator.clipboard.writeText(txt);toast(`<div><b>${what} copied</b></div>`)}catch(e){
    const box=$('restorebox')||$('scr');const ta=document.createElement('textarea');ta.value=txt;ta.readOnly=true;box.prepend(ta);ta.select();toast('<div><b>Copy didn’t work here</b>Select the text box and copy it by hand.</div>')}
}
function courseText(){
  return COURSE.map((U,u)=>`UNIT ${u+1} — ${U.t}\n`+U.L.map((Ls,l)=>`  Lesson: ${Ls.t}\n`+lessonQs(u,l).map(q=>q.k=='learn'?`   [${q.id}] TEACH: ${q.t}\n      ${q.b}`:`   [${q.id}] ${q.q}\n      Answer: ${q.k=='mc'?q.o[q.a]:q.k=='tf'?['True','False'][q.a]:q.k=='bank'?q.w[q.a]:q.p.map(p=>p.join(' = ')).join('; ')}${q.e?`\n      Why: ${q.e}`:''}`).join('\n')).join('\n')).join('\n\n');
}
function flagsText(){return Object.entries(S.flags).map(([id,f])=>{const q=getQ(id);return q?`[${id}] ${q.q||q.t}\n   Note (${f.d}): ${f.note||'—'}`:''}).filter(Boolean).join('\n\n')}
function resizeImg(file){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const m=720,k=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.72))};img.onerror=rej;img.src=u})}

/* ---------- events ---------- */
const ph=$('ph');
ph.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.tab){tab=b.dataset.tab;addOpen=false;$('scr').scrollTop=0;return render()}
  if(b.dataset.les){const id=b.dataset.les;if(!unlocked(id))return toast(`<div style="width:40px">${RIVET}</div><div><b>Locked</b>Finish the lesson before this one to unlock it.</div>`);
    if(S.hearts<=0)return toast(`<div><b>No hearts left</b>Practise in the Practice tab to earn 2. ${heartInfo()}</div>`,5000);
    const [uid,l]=id.split('.'),u=COURSE.findIndex(U=>U.id===uid);return begin('lesson',lessonQs(u,+l),{lid:id})}
  if(b.dataset.cp){const u=+b.dataset.cp;if(!unitDone(u))return toast('<div><b>Checkpoint locked</b>Finish the unit’s lessons first.</div>');return begin('cp',shuffle(unitQs(u)).slice(0,12),{unit:u})}
  if(b.dataset.del){if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Sure?';return}S.custom=S.custom.filter(c=>c.id!==b.dataset.del);delete S.srs['c.'+b.dataset.del];save();return render()}
  if(X&&b.dataset.opt!=null&&!X.st){X.sel=+b.dataset.opt;return render()}
  if(X&&X.mm&&(b.dataset.ml!=null||b.dataset.mr!=null)){const M=X.mm;M.flash=null;
    if(b.dataset.ml!=null)M.a=+b.dataset.ml;else M.b=+b.dataset.mr;
    if(M.a!=null&&M.b!=null){if(M.a===M.b)M.done.push(M.a);else{M.flash=[M.a,M.b];M.wrong=1}M.a=M.b=null}
    if(M.done.length==X.qs[X.i].p.length)return grade(!M.wrong);
    return render()}
  const a=b.dataset.act;if(!a)return;
  ({
   check(){const q=X.qs[X.i];grade(X.sel===q.a)},
   reveal(){X.rev=true;render()},gotit(){next()},knewyes(){grade(true)},knewno(){grade(false)},
   next,streak:streakScreen,
   quit(){X=null;tab='learn';scrolled=false;render()},
   flag(){flagOpen=!flagOpen;render()},flagx(){flagOpen=false;render()},
   flagsave(){const q=X.qs[X.i];S.flags[q.id]={note:$('fnote').value.trim(),d:today()};flagOpen=false;save();render();toast('<div><b>Flagged for review</b>Find it in Profile → Expert review.</div>')},
   gemfill(){if(S.gems<REFILL_COST)return toast('<div><b>Not enough gems</b></div>');S.gems-=REFILL_COST;S.hearts=5;S.hTime=0;save();X.end=null;X.i--;next()},
   review(){const ids=practiceIds();if(!ids.length)return toast('<div><b>Nothing to practise yet</b></div>');begin('review',ids.map(getQ).filter(Boolean))},
   addopen(){addOpen=true;draftImg='';render()},addcancel(){addOpen=false;draftImg='';render()},
   buyfz(){if(S.gems<FREEZE_COST)return toast('<div><b>Not enough gems</b>Earn them with lessons and checkpoints.</div>');S.gems-=FREEZE_COST;S.freezes++;save();render();toast(`<div style="width:40px">${I.ice}</div><div><b>Streak freeze ready</b>It’s used automatically if you miss a day.</div>`)},
   buyhearts(){if(S.gems<REFILL_COST)return toast('<div><b>Not enough gems</b></div>');S.gems-=REFILL_COST;S.hearts=5;S.hTime=0;save();render()},
   enablepush:enablePush,
   copysub(){copy(S.sub,'Reminder code')},
   async testnotif(){try{const r=await navigator.serviceWorker.ready;await r.showNotification('Forge',{body:`Test reminder — your streak is ${S.streak} day${S.streak==1?'':'s'}.`,icon:'icons/icon-192.png',badge:'icons/icon-192.png'})}catch(e){toast('<div><b>Test failed</b>'+esc(e.message||e)+'</div>')}},
   copyflags(){copy('Forge — flagged questions for review\n\n'+flagsText(),'Flags')},
   copycourse(){copy('Forge course — please check every answer and explanation\n\n'+courseText(),'Course')},
   backup(){copy(btoa(unescape(encodeURIComponent(JSON.stringify(S)))),'Backup code')},
   restore(){$('restorebox').innerHTML='<label for="rcode" style="display:block;margin-top:12px">Paste backup code</label><textarea id="rcode"></textarea><button class="btn" data-act="dorestore">Restore now</button>'},
   dorestore(){try{const v=JSON.parse(decodeURIComponent(escape(atob($('rcode').value.trim()))));if(typeof v.xp!=='number')throw 0;S={...DEF(),...v};save();render();toast('<div><b>Progress restored</b></div>')}catch(e){toast('<div><b>That code didn’t work</b>Copy the whole backup code and try again.</div>')}},
   reset(){if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='Tap again to erase all progress';return}S=DEF();save();scrolled=false;render()}
  })[a]?.();
});
ph.addEventListener('change',async e=>{if(e.target.id=='fimg'&&e.target.files[0]){try{draftImg=await resizeImg(e.target.files[0]);const keep=['fq','fa','fw','fe'].map(i=>$(i).value);render();['fq','fa','fw','fe'].forEach((i,k)=>$(i).value=keep[k])}catch(_){toast('<div><b>Couldn’t read that photo</b></div>')}}});
ph.addEventListener('submit',e=>{if(e.target.id!=='addf')return;e.preventDefault();
  const c={id:Date.now().toString(36),q:$('fq').value.trim(),a:$('fa').value.trim(),w:$('fw').value.split(',').map(s=>s.trim()).filter(Boolean).slice(0,3),e:$('fe').value.trim(),img:draftImg};
  if(!c.q||!c.a)return;S.custom.push(c);addOpen=false;draftImg='';save();render();toast('<div><b>Card added</b>It shows up in your next review.</div>')});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!X){checkDay();render()}});

checkDay();render();
if(courseReset)setTimeout(()=>toast(`<div style="width:40px">${RIVET}</div><div><b>New, bigger course!</b>Every unit now has 5 levels. Your XP, streak and gems are kept.</div>`,6000),900);
try{if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{swFail=true;if(tab=='me'&&!X)render()});else swFail=true}catch(e){swFail=true}
try{navigator.storage?.persist?.()}catch(e){}
}
