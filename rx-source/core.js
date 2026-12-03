/* ---------- State & helpers ---------- */
const KEY='rx-patient-proto';
function S0lang(){try{return localStorage.getItem(KEY+'-lang')||'ar'}catch(e){return 'ar'}}
let S;
try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
if(!S||S.v!==3)S=seed();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));localStorage.setItem(KEY+'-lang',S.lang)}catch(e){}}
const T=(a,e)=>S.lang==='en'?e:a;
const L=o=>o==null?'':typeof o==='string'?o:(S.lang==='en'?o.en:o.ar);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LOC=()=>S.lang==='en'?'en-GB':'ar-EG-u-nu-latn';
const money=n=>{const v=Number(n).toLocaleString('en-US');return S.lang==='en'?`EGP ${v}`:`${v} ج.م`};
const D_=x=>x instanceof Date?x:new Date(x);
const fdate=(x,o={weekday:'long',day:'numeric',month:'long'})=>new Intl.DateTimeFormat(LOC(),o).format(D_(x));
const fshort=x=>new Intl.DateTimeFormat(LOC(),{day:'numeric',month:'short'}).format(D_(x));
const ftime=x=>{const d=D_(x);let h=d.getHours(),m=String(d.getMinutes()).padStart(2,'0');const pm=h>=12;h=h%12||12;return `${h}:${m} ${S.lang==='en'?(pm?'PM':'AM'):(pm?'م':'ص')}`};
const fhm=s=>{const [h,m]=s.split(':').map(Number);const d=new Date();d.setHours(h,m);return ftime(d)};
const rel=x=>{const d=D_(x),n=new Date();const a=new Date(d.getFullYear(),d.getMonth(),d.getDate()),b=new Date(n.getFullYear(),n.getMonth(),n.getDate());const k=Math.round((a-b)/864e5);
  if(k===0)return T('النهارده','Today');if(k===1)return T('بكرة','Tomorrow');if(k===-1)return T('امبارح','Yesterday');return fdate(d,{weekday:'long',day:'numeric',month:'short'})};
const doc=id=>DOCTORS.find(d=>d.id===id);
const spec=id=>SPECS.find(s=>s.id===id);
const test=id=>TESTS.find(t=>t.id===id);
const center=id=>CENTERS.find(c=>c.id===id);
const pharm=id=>PHARMS.find(p=>p.id===id);
const area=id=>AREAS.find(a=>a.id===id);
const person=id=>{const f=S.family.find(x=>x.id===id);if(!f)return '';return f.self?T('أنا','Me')+' — '+L(S.user.name):L(f.name)};
const pname=id=>{const f=S.family.find(x=>x.id===id);return !f?'':f.self?L(S.user.name):L(f.name)};
const uid=p=>p+'-'+Math.floor(10000+Math.random()*89999);
const firstName=()=>L(S.user.name).split(' ')[0];
function ribbon(cls='rib'){return `<img class="${cls} wm" src="${LOGO_O}" alt="" aria-hidden="true">`}
function av(d,cls=''){return `<div class="av ph ${cls}"><img src="${PH[d.id]}" alt="${esc(L(d.name))}" loading="lazy"></div>`}
function cav(c,cls=''){return `<div class="av ${cls}" style="background:linear-gradient(140deg,${c.c},#0B7F8C)">${ic(c.kinds.includes('rad')&&!c.kinds.includes('lab')?'scan':'lab')}</div>`}
const stars=r=>`<span class="stars">${ic('star')}${r}</span>`;
function qr(seed){let s=0;for(const ch of seed)s=(s*31+ch.charCodeAt(0))>>>0;const r=()=>(s=(s*1103515245+12345)>>>0)/4294967296;let o='';const N=21;
  const fin=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" fill="#06304F"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#06304F"/>`;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){if((x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12))continue;if(r()>.52)o+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#06304F"/>`}
  return `<svg class="qrc" viewBox="0 0 21 21" shape-rendering="crispEdges">${fin(0,0)}${fin(14,0)}${fin(0,14)}${o}</svg>`}
function mapSvg(withRoute){return `<svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice"><rect width="360" height="170" fill="#E6EFEE"/>
 <path d="M-10 120 L380 60" stroke="#fff" stroke-width="16"/><path d="M90 -10 L150 190" stroke="#fff" stroke-width="12"/><path d="M250 -10 L230 190" stroke="#fff" stroke-width="10"/><path d="M-10 30 L380 150" stroke="#fff" stroke-width="7"/>
 <rect x="20" y="20" width="50" height="34" rx="6" fill="#D6E6E4"/><rect x="280" y="96" width="60" height="44" rx="6" fill="#D6E6E4"/><rect x="170" y="10" width="44" height="30" rx="6" fill="#CFE4DA"/>
 ${withRoute?'<path d="M60 140 C 120 120, 160 100, 200 90 S 280 60, 300 40" fill="none" stroke="url(#rxg)" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 10"/><circle cx="60" cy="140" r="9" fill="#06304F"/><circle cx="60" cy="140" r="4" fill="#fff"/>':''}
 <g transform="translate(${withRoute?286:180} ${withRoute?6:46})"><path d="M14 40S0 26 0 14a14 14 0 0 1 28 0c0 12-14 26-14 26z" fill="#06304F"/><circle cx="14" cy="14" r="5.5" fill="url(#rxg)"/></g></svg>`}

/* ---------- Router ---------- */
let stack=[];const TABS=['home','appts','health','account'];
const DARK_TOP=['home','welcome','splash','vwait','vsession'];
const $=s=>document.querySelector(s);
function go(name,p={}){stack.push({name,p});render('push')}
function back(){closeSheet();if(stack.length>1){stack.pop();render('pop')}else reset('home')}
function reset(name,p={}){closeSheet();stack=[{name,p}];render('fade')}
function replace(name,p={}){stack[stack.length-1]={name,p};render('fade')}
function rerender(){const b=$('.view .bd');const st=b?b.scrollTop:0;render('');const b2=$('.view .bd');if(b2)b2.scrollTop=st}
function cur(){return stack[stack.length-1]}
function render(anim){
  const top=cur();const fn=SCR[top.name];
  document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='en'?'ltr':'rtl';
  $('.view').innerHTML=`<div class="scr ${anim}" data-s="${top.name}">${fn(top.p)}</div>`;
  const tabOn=TABS.includes(top.name);
  $('.tabbar').style.display=tabOn&&S.authed?'grid':'none';
  if(tabOn)$('.tabbar').innerHTML=[['home','home',T('الرئيسية','Home')],['appts','calendar',T('مواعيدي','Appointments')],['health','health',T('صحتي','My health')],['account','user',T('حسابي','Account')]].map(([k,i,l])=>`<button class="tab ${top.name===k?'on':''}" data-a="tab" data-id="${k}" aria-label="${l}">${ic(i)}<span>${l}</span></button>`).join('');
  $('.sb').className='sb '+(DARK_TOP.includes(top.name)?'light':'dark');
  $('#offline').innerHTML=S.demo.offline?`<div class="offline">${ic('wifioff')}<span>${T('مفيش اتصال بالإنترنت. اللي كتبته محفوظ، وهنكمل أول ما الاتصال يرجع.','You are offline. What you entered is saved; we will continue once you are back online.')}</span></div>`:'';
  if(AFTER[top.name])AFTER[top.name](top.p);
  save();sideSync();
}
const AFTER={};

/* ---------- Header helpers ---------- */
function hd(title,{sub='',right='',noBack=false}={}){return `<div class="hd">${noBack?'':`<button class="ib" data-a="back" aria-label="${T('رجوع','Back')}">${ic('back','flip')}</button>`}<h2>${title}${sub?`<span class="sub">${sub}</span>`:''}</h2>${right}</div>`}

/* ---------- Sheet & toast ---------- */
function sheet(title,body,foot=''){closeSheet();const w=document.createElement('div');w.id='sh';w.innerHTML=`<div class="scrim" data-a="closeSheet"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="grab"></div><div class="sh-hd"><h3>${title}</h3><button class="ib" data-a="closeSheet" aria-label="${T('إغلاق','Close')}">${ic('close')}</button></div><div class="sh-bd">${body}</div>${foot?`<div class="sh-ft">${foot}</div>`:''}</div>`;$('.app').appendChild(w);setTimeout(()=>{const f=w.querySelector('.sheet button,.sheet input');},50)}
function closeSheet(){const w=document.getElementById('sh');if(w)w.remove()}
let toastT;function toast(m,i='check'){const o=document.getElementById('toast');o.innerHTML=`<div class="toast" role="status">${ic(i)}<span>${m}</span></div>`;clearTimeout(toastT);toastT=setTimeout(()=>o.innerHTML='',2800)}
function offlineGuard(){if(S.demo.offline){toast(T('مفيش اتصال — جرّب تاني لما النت يرجع','No connection — try again once you are back online'),'wifioff');return true}return false}
function busy(btn,ms,fn){if(!btn){fn();return}btn.classList.add('loading');setTimeout(()=>{btn.classList.remove('loading');fn()},ms)}

/* ---------- Slots ---------- */
function hash(s){let h=0;for(const c of s)h=(h*33+c.charCodeAt(0))>>>0;return h}
function days(d,n=10){const out=[];const t=new Date();t.setHours(0,0,0,0);for(let i=0;i<n;i++){const x=new Date(t);x.setDate(t.getDate()+i);out.push({date:x,on:d.work.includes(x.getDay())})}return out}
function slotsFor(d,date,type){const out=[];const now=new Date();const [a,b]=d.hours;for(let h=a;h<b;h++)for(const m of[0,30]){const x=new Date(date);x.setHours(h,m,0,0);if(x<=new Date(now.getTime()+30*60000))continue;
  const iso=x.toISOString();const taken=hash(d.id+iso)%4===0||S.appts.some(p=>p.doc===d.id&&p.start===iso&&p.status!=='cancelled');out.push({iso,taken})}return out}
function nextSlot(d){for(const dy of days(d,14)){if(!dy.on)continue;const s=slotsFor(d,dy.date).find(x=>!x.taken);if(s)return s.iso}return null}
