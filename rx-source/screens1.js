const SCR={};
let B={};      // booking draft
let AUTH={phone:'',name:'',area:'',terms:false,privacy:false,mkt:false,gps:false};

/* ---------- Splash ---------- */
SCR.splash=()=>`<div class="splash" data-a="skipSplash">
 <img class="wm sp-wm" src="${LOGO_O}" alt="" aria-hidden="true">
 <div class="sp-glow"></div>
 <div class="sp-logo" role="img" aria-label="Rx"><img class="sp-l" src="${LOGO_D}" alt=""><span class="sp-shine" style="-webkit-mask-image:url(${LOGO_W});mask-image:url(${LOGO_W})"></span></div>
 <p class="sp-tag">${T('صحتك.. متصلة','Your health. Connected.')}</p>
 <div class="sp-bar"><i></i></div></div>`;
let splT;AFTER.splash=()=>{clearTimeout(splT);splT=setTimeout(()=>{if(cur().name==='splash')replace(S.authed?'home':'welcome')},3000)};

/* ---------- PT-01 Welcome ---------- */
SCR.welcome=()=>`<div class="welcome">
 <img class="wm wl-wm" src="${LOGO_O}" alt="" aria-hidden="true">
 <div class="wl-top"><img class="wl-logo" src="${LOGO_D}" alt="Rx"><button class="glass-pill" data-a="lang">${ic('globe')}${T('English','العربية')}</button></div>
 <div class="wl-art">
  <div class="wl-halo"></div>
  <img class="wl-doc" src="${PH.hero}" alt="">
  <div class="float f1">${ic('calendar')}<span><b>${T('موعد مؤكد','Booking confirmed')}</b><small>${T('بكرة — 6:00 م','Tomorrow — 6:00 PM')}</small></span></div>
  <div class="float f2">${ic('rx')}<span><b>${T('روشتة رقمية','Digital prescription')}</b><small>${T('4 أدوية — جاهزة للطلب','4 medicines — ready')}</small></span></div>
  <div class="float f3">${ic('verified')}<span><b>${T('دكاترة موثقين','Verified doctors')}</b></span></div>
 </div>
 <div class="wl-copy">
  <h1>${T('رحلة علاجك كلها في مكان واحد','Your whole care journey, in one place')}</h1>
  <p>${T('احجز دكتورك، استلم روشتتك، قارن الصيدليات، وتابع نتايجك.','Book your doctor, get your prescription, compare pharmacies and follow your results.')}</p>
  <button class="btn white" data-a="authStart">${ic('phone')}${T('ابدأ برقم موبايلك','Continue with your phone')}</button>
  <button class="btn glass" data-a="browse">${T('تصفّح من غير حساب','Browse without an account')}</button>
 </div></div>`;

/* ---------- PT-02 Phone ---------- */
SCR.phone=()=>`${hd('')}<div class="bd">
 <h1 class="h1">${T('رقم موبايلك','Your mobile number')}</h1>
 <p class="mut" style="margin:0 0 24px">${T('هنبعتلك كود تأكيد في رسالة. مش هنطلب رقم قومي أو تاريخ ميلاد دلوقتي.','We will text you a code. No national ID or birth date needed now.')}</p>
 <div class="phone-in"><div class="cc">EG +20</div><input id="ph" class="inp num" inputmode="numeric" maxlength="11" placeholder="010 0000 0000" value="${esc(AUTH.phone)}" aria-label="${T('رقم الموبايل','Mobile number')}"></div>
 <div id="pherr" class="err-t" style="margin-top:8px"></div>
</div><div class="ft"><button class="btn" data-a="sendOtp">${T('ابعت الكود','Send code')}</button></div>`;
AFTER.phone=()=>{const i=$('#ph');i.focus();i.addEventListener('input',()=>{i.value=i.value.replace(/\D/g,'');AUTH.phone=i.value;$('#pherr').textContent='';i.classList.remove('err')})};

/* ---------- PT-03 OTP ---------- */
let otpTimer=60,otpInt;
SCR.otp=()=>`${hd('')}<div class="bd">
 <h1 class="h1">${T('اكتب كود التأكيد','Enter the code')}</h1>
 <p class="mut" style="margin:0">${T('بعتنا كود من 4 أرقام على','We sent a 4-digit code to')} <b class="num" dir="ltr">+20 ${esc(AUTH.phone)}</b></p>
 <div class="otp" id="otp"><span></span><span></span><span></span><span></span></div>
 <p class="mut small" style="text-align:center">${T('الكود صالح لمدة 5 دقايق','The code is valid for 5 minutes')}</p>
 <p style="text-align:center" id="resend"></p>
 <div class="note" style="margin-top:18px">${ic('info')}<span>${T('في النسخة التجريبية الكود بيتكتب لوحده.','In this prototype the code fills in by itself.')}</span></div>
</div>`;
AFTER.otp=()=>{otpTimer=60;clearInterval(otpInt);const r=()=>{$('#resend')&&($('#resend').innerHTML=otpTimer>0?`<span class="mut small">${T('إعادة الإرسال بعد','Resend in')} <span class="num">0:${String(otpTimer).padStart(2,'0')}</span></span>`:`<button class="link" data-a="resend">${T('ابعت الكود تاني','Resend code')}</button>`)};r();
 otpInt=setInterval(()=>{otpTimer--;if(!$('#resend')){clearInterval(otpInt);return}r();if(otpTimer<=0)clearInterval(otpInt)},1000);
 const code='4827';[...code].forEach((c,i)=>setTimeout(()=>{const s=document.querySelectorAll('#otp span')[i];if(s){s.textContent=c;s.classList.add('f')}},900+i*260));
 setTimeout(()=>{if(cur().name==='otp'){clearInterval(otpInt);go('profileSetup')}},900+4*260+500)};

/* ---------- PT-04 Name, location, consents ---------- */
SCR.profileSetup=()=>{const ok=AUTH.name.trim().length>1&&AUTH.area&&AUTH.terms&&AUTH.privacy;
 return `${hd('',{noBack:true})}<div class="bd">
 <h1 class="h1">${T('أهلًا بيك في Rx','Welcome to Rx')}</h1>
 <p class="mut" style="margin:0 0 22px">${T('محتاجين اسمك ومنطقتك علشان نوريك أقرب الدكاترة والصيدليات.','We need your name and area to show nearby doctors and pharmacies.')}</p>
 <div class="field"><label for="nm">${T('اسمك','Your name')}</label><input id="nm" class="inp" value="${esc(AUTH.name)}" placeholder="${T('الاسم بالكامل','Full name')}" autocomplete="name"></div>
 <div class="field"><label>${T('منطقتك','Your area')}</label>
  <button class="btn sec2" data-a="gps" style="justify-content:flex-start">${ic('pin')}${AUTH.gps?T('اتحدد موقعك: ','Located: ')+L(area('nasr')):T('استخدم موقعي الحالي','Use my current location')}</button>
  <div class="chips" style="margin-top:6px">${AREAS.map(a=>`<button class="chip ${AUTH.area===a.id?'on':''}" data-a="pickArea" data-id="${a.id}">${L(a)}</button>`).join('')}</div>
  <span class="tiny mut">${T('ممكن تختار المنطقة يدويًا لو مش عايز تشارك موقعك.','You can pick your area manually instead of sharing location.')}</span></div>
 <div class="divider"></div>
 ${[['terms',T('أوافق على شروط الاستخدام','I agree to the terms of use'),1],['privacy',T('أوافق على سياسة الخصوصية ومعالجة بياناتي الصحية لتقديم الخدمة','I agree to the privacy policy and processing of my health data to provide the service'),1],['mkt',T('ابعتولي عروض ونصايح صحية (اختياري)','Send me offers and health tips (optional)'),0]]
   .map(([k,t])=>`<button class="check ${AUTH[k]?'on':''}" data-a="authCheck" data-id="${k}"><span class="box">${ic('check')}</span><span>${t}</span></button>`).join('')}
</div><div class="ft"><button class="btn" data-a="finishAuth" ${ok?'':'disabled'}>${T('يلا نبدأ','Get started')}</button></div>`};
AFTER.profileSetup=()=>{const n=$('#nm');n.addEventListener('input',()=>{AUTH.name=n.value;const b=$('.ft .btn');b.disabled=!(AUTH.name.trim().length>1&&AUTH.area&&AUTH.terms&&AUTH.privacy)})};

/* ---------- PT-05 Home ---------- */
function careThread(){
 const v=S.visits.v1,rx=S.rxs.find(r=>r.id===v.rx),ord=S.orders.find(o=>o.rx===rx?.id);
 const ref2=S.refs.find(r=>r.test==='hba1c');const res=S.results.find(r=>r.id==='R-5521');
 const nextAppt=S.appts.find(a=>a.id==='BK-24816');
 const ordState=!ord?'now':ord.status==='delivered'?'done':'now';
 const nodes=[
  {s:'done',t:T('زيارة د. منى','Visit with Dr. Mona'),d:fshort(v.date)+' — '+L(v.reason),a:'openVisit',id:'v1',go:T('ملخص الزيارة','Visit summary')},
  {s:'done',t:T('الروشتة الرقمية','Digital prescription'),d:T('4 أدوية — معتمدة','4 medicines — issued'),a:'openRx',id:rx.id,go:T('افتح الروشتة','Open')},
  {s:ordState,t:T('الأدوية','Medicines'),d:!ord?T('قارن عروض الصيدليات','Compare pharmacy offers'):ord.status==='delivered'?T('اتسلمت','Delivered'):T('الطلب في الطريق','Order in progress'),a:ord?'openOrder':'orderFromRx',id:ord?ord.id:rx.id,go:!ord?T('اطلب الآن','Order now'):T('تتبّع','Track')},
  {s:ref2.status==='open'?'now':'done',t:T('التحاليل','Tests'),d:(res?T('صورة الدم جاهزة','CBC ready')+' — ':'')+(ref2.status==='open'?T('التراكمي محتاج حجز','HbA1c to book'):T('التراكمي محجوز','HbA1c booked')),a:ref2.status==='open'?'bookRef':'openResult',id:ref2.status==='open'?'hba1c':'R-5521',go:ref2.status==='open'?T('احجز','Book'):T('النتيجة','Result')},
  {s:nextAppt&&nextAppt.status==='confirmed'?'next':'done',t:T('المتابعة','Follow-up'),d:nextAppt?rel(nextAppt.start)+' '+ftime(nextAppt.start):'',a:'openAppt',id:'BK-24816',go:T('التفاصيل','Details')}];
 return `<div class="cj"><div class="cj-hd"><div><h3>${T('رحلة علاجك','Your care journey')}</h3><small>${T('كل خطوة من آخر زيارة متصلة ببعض','Every step from your last visit, connected')}</small></div><span class="pill">${nodes.filter(n=>n.s==='done').length}/${nodes.length}</span></div>
 <div class="thread" role="list">${nodes.map(n=>`<button class="tn ${n.s}" role="listitem" data-a="${n.a}" data-id="${n.id}"><span class="knot">${n.s==='done'?ic('check'):''}</span><b>${n.t}</b><small>${n.d}</small><span class="go">${n.go}</span></button>`).join('')}</div></div>`}
SCR.home=()=>{
 const up=S.appts.filter(a=>a.status==='confirmed'&&new Date(a.start)>new Date()).sort((a,b)=>new Date(a.start)-new Date(b.start))[0];
 const unread=S.notifs.some(n=>n.unread);const res=S.results.find(r=>r.status==='ready'&&!r.seen);
 const hasData=S.visits.v1&&S.rxs.length;const hr=new Date().getHours();
 const rem=Object.entries(S.reminders).find(([k,r])=>r.on);
 let nextDose=null;if(rem){const now=new Date();const ts=rem[1].times.map(t=>{const [h,m]=t.split(':');const d=new Date();d.setHours(h,m,0,0);if(d<now)d.setDate(d.getDate()+1);return d}).sort((a,b)=>a-b);nextDose={m:rem[0],at:ts[0]}}
 const svc=[['openSearch','doctor',T('دكاترة','Doctors')],['openPharmacy','pill',T('صيدليات','Pharmacy')],['openDx','lab',T('تحاليل وأشعة','Labs')],['openVideoDocs','video',T('فيديو','Video')]];
 const top=DOCTORS.filter(d=>!d.ad).sort((a,b)=>b.rating-a.rating).slice(0,5);
 const ud=up&&doc(up.doc);
 return `<div class="bd home pad-tab">
 <section class="hx">
  <img class="wm hx-wm" src="${LOGO_O}" alt="" aria-hidden="true">
  <div class="hx-top"><img class="hx-logo" src="${LOGO_D}" alt="Rx"><div class="row" style="gap:8px"><button class="glass-pill" data-a="pickLoc">${ic('pin')}${L(area(S.user.area))}</button><button class="glass-ib" data-a="notifs" aria-label="${T('الإشعارات','Notifications')}">${ic('bell')}${unread?'<span class="badge"></span>':''}</button></div></div>
  <p class="hx-hi">${hr<12?T('صباح الخير','Good morning'):T('مساء الخير','Good evening')}${S.authed?T('، ',', ')+esc(firstName()):''}</p>
  <h1 class="hx-h">${T('محتاج إيه النهارده؟','What do you need today?')}</h1>
  <div class="hx-search"><button class="search" data-a="openSearch">${ic('search')}<span>${T('دكتور، تخصص أو خدمة','Doctor, specialty or service')}</span></button><button class="glass-ib sq" data-a="openFilters" aria-label="${T('فلاتر','Filters')}">${ic('filter')}</button></div>
  ${up?`<button class="glass-card" data-a="openAppt" data-id="${up.id}">
    <div class="row">${av(ud,'md')}<div class="grow"><span class="gc-k">${T('موعدك الجاي','Next appointment')}</span><b>${L(ud.name)}</b><small>${L(VTYPES[up.type])} — ${L(spec(ud.spec))}</small></div><span class="gc-go">${ic('chevron','chev-f')}</span></div>
    <div class="gc-row"><span>${ic('calendar')}${rel(up.start)}</span><span>${ic('clock')}<span class="num">${ftime(up.start)}</span></span><span>${ic(up.type==='video'?'video':'pin')}${up.type==='video'?T('أونلاين','Online'):L(area(ud.area))}</span></div></button>`:''}
 </section>
 <section class="hb">
  <div class="svc4">${svc.map(([a,i,t])=>`<button class="svc" data-a="${a}"><span class="svc-i">${ic(i)}</span><b>${t}</b></button>`).join('')}</div>
  <div class="sec"><h3>${T('التخصصات','Specialties')}</h3><button class="link" data-a="go" data-id="specs">${T('الكل','See all')}</button></div>
  <div class="spec8">${SPECS.slice(0,7).map(sp=>`<button data-a="specResults" data-id="${sp.id}"><span class="sp-i">${ic(sp.ic)}</span><small>${L(sp)}</small></button>`).join('')}<button data-a="go" data-id="specs"><span class="sp-i more">${ic('grid')}</span><small>${T('المزيد','More')}</small></button></div>
  ${S.authed&&hasData?careThread():''}
  <button class="promo" data-a="openSearch"><img class="wm promo-wm" src="${LOGO_O}" alt="" aria-hidden="true"><span class="promo-t"><b>${T('احجز كشفك في دقايق','Book a visit in minutes')}</b><small>${T('مواعيد حقيقية مع دكاترة موثقين قريب منك','Real slots with verified doctors near you')}</small><span class="promo-b">${T('احجز الآن','Book now')}</span></span><img class="promo-doc" src="${PH.hero}" alt=""></button>
  ${res?`<button class="card row res-card" data-a="openResult" data-id="${res.id}"><span class="tile">${ic('file')}</span><span class="grow"><b>${T('نتيجتك جاهزة','Your result is ready')}</b><small class="mut">${L(test(res.test).name)} — ${L(center(res.center).name)}</small></span><span class="pill">${T('جديد','New')}</span></button>`:''}
  ${nextDose?`<div class="card row med-card"><span class="tile deep">${ic('alarm')}</span><div class="grow"><b dir="ltr" style="display:block;text-align:start">${MEDS[nextDose.m].name}</b><small class="mut">${T('الجرعة الجاية','Next dose')} <span class="num">${ftime(nextDose.at)}</span></small></div><button class="btn sm" data-a="dose" data-id="${nextDose.m}">${T('أخدته','Taken')}</button></div>`:''}
  <div class="sec"><h3>${T('دكاترة بتقييم عالي','Top rated doctors')}</h3><button class="link" data-a="allDocs">${T('الكل','See all')}</button></div>
  <div class="docs-row">${top.map(d=>`<button class="dmini" data-a="openDoc" data-id="${d.id}"><span class="dm-ph"><img src="${PH[d.id]}" alt="">${d.prices.video?`<i>${ic('video')}</i>`:''}</span><b>${L(d.name)}</b><small>${L(spec(d.spec))}</small><span class="stars">${ic('star')}${d.rating}</span></button>`).join('')}</div>
  ${!S.authed?`<div class="card tint" style="margin-top:20px"><b>${T('سجّل علشان تحفظ ملفك الطبي','Sign in to keep your medical file')}</b><p class="small mut" style="margin:6px 0 12px">${T('التصفح متاح، لكن الحجز والروشتات والنتايج محتاجين حساب.','Browsing is open; booking, prescriptions and results need an account.')}</p><button class="btn sm" data-a="authStart">${T('سجّل دخول','Sign in')}</button></div>`:''}
 </section></div>`};

/* ---------- All specialties ---------- */
SCR.specs=()=>`${hd(T('كل التخصصات','All specialties'),{sub:SPECS.length+' '+T('تخصص','specialties')})}<div class="bd">
 <label class="search" style="margin-bottom:16px">${ic('search')}<input id="spq" placeholder="${T('ابحث عن تخصص','Search specialties')}" aria-label="${T('بحث','Search')}"></label>
 <div class="specgrid" id="spg">${specGrid('')}</div></div>`;
function specGrid(q){return SPECS.filter(s=>(s.ar+s.en).toLowerCase().includes(q.toLowerCase())).map(sp=>{const n=DOCTORS.filter(d=>d.spec===sp.id).length;return `<button data-a="specResults" data-id="${sp.id}"><span class="sp-i">${ic(sp.ic)}</span><b>${L(sp)}</b><small>${n?n+' '+T('دكتور','doctors'):T('قريبًا','Coming soon')}</small></button>`}).join('')||`<p class="mut small" style="grid-column:1/-1">${T('مفيش تخصص بالاسم ده.','No specialty with that name.')}</p>`}
AFTER.specs=()=>{const i=$('#spq');i.addEventListener('input',()=>$('#spg').innerHTML=specGrid(i.value))};

/* ---------- PT-06 Search ---------- */
let SQ={q:'',spec:'',sort:'near',f:{type:'',ins:false,today:false,max:0,gender:'',lang:''}};
SCR.search=()=>`${hd(T('ابحث','Search'))}<div class="bd">
 <label class="search">${ic('search')}<input id="sq" placeholder="${T('اسم دكتور أو تخصص','Doctor name or specialty')}" value="${esc(SQ.q)}" aria-label="${T('بحث','Search')}"></label>
 <div id="sres"></div>
 <div class="sec"><h3>${T('التخصصات','Specialties')}</h3></div>
 <div class="spec8">${SPECS.slice(0,7).map(sp=>`<button data-a="specResults" data-id="${sp.id}"><span class="sp-i">${ic(sp.ic)}</span><small>${L(sp)}</small></button>`).join('')}<button data-a="go" data-id="specs"><span class="sp-i more">${ic('grid')}</span><small>${T('المزيد','More')}</small></button></div>
 <div class="sec"><h3>${T('الأعلى تقييمًا قريب منك','Top rated near you')}</h3></div>
 ${DOCTORS.filter(d=>!d.ad).sort((a,b)=>b.rating-a.rating).slice(0,3).map(dcard).join('')}
</div>`;
AFTER.search=()=>{const i=$('#sq');i.focus();const f=()=>{SQ.q=i.value;const q=i.value.trim().toLowerCase();$('#sres').innerHTML=!q?'':(()=>{const ds=DOCTORS.filter(d=>(d.name.ar+d.name.en+spec(d.spec).ar+spec(d.spec).en).toLowerCase().includes(q));const ts=TESTS.filter(t=>(t.name.ar+t.name.en+t.code).toLowerCase().includes(q));
  return `<div class="list" style="margin-top:8px">${ds.map(d=>`<button class="li" data-a="openDoc" data-id="${d.id}">${av(d,'sm')}<span class="grow"><b>${L(d.name)}</b><div class="small mut">${L(spec(d.spec))}</div></span>${ic('chevron','chev chev-f')}</button>`).join('')}${ts.map(t=>`<button class="li" data-a="dxFromSearch" data-id="${t.id}"><span class="tile">${ic(t.kind==='lab'?'lab':'scan')}</span><span class="grow"><b>${L(t.name)}</b><div class="small mut">${T('فحص','Test')} — ${T('من','from')} ${money(t.price)}</div></span>${ic('chevron','chev chev-f')}</button>`).join('')}
  ${!ds.length&&!ts.length?`<div class="empty"><span class="tile">${ic('search')}</span><h4>${T('مفيش نتايج بالاسم ده','No matches')}</h4><p>${T('جرّب اسم تخصص زي «باطنة» أو «أسنان».','Try a specialty such as “Dermatology” or “Dentistry”.')}</p></div>`:''}</div>`})()};i.addEventListener('input',f);f()};

/* ---------- PT-07 Results ---------- */
function dcard(d){const ns=nextSlot(d);return `<button class="dcard" data-a="openDoc" data-id="${d.id}"><div class="top">${av(d)}<div class="grow"><div class="row" style="gap:6px;justify-content:space-between"><h4>${L(d.name)}</h4>${d.ad?`<span class="ad">${T('إعلان','Sponsored')}</span>`:''}</div>
 <div class="small mut">${L(d.title)}</div>
 <div class="meta"><span>${stars(d.rating)}<span class="mut">(${d.reviews})</span></span><span>${ic('pin')}${L(area(d.area))} — ${d.dist} ${T('كم','km')}</span>${d.ins?`<span>${ic('shield')}${T('تأمين','Insurance')}</span>`:''}${d.prices.video?`<span>${ic('video')}${T('فيديو','Video')}</span>`:''}</div></div></div>
 <div class="bot"><span class="price num">${money(d.prices.visit)} <small>${T('الكشف','visit')}</small></span>${ns?`<span class="slotnext">${ic('clock')}${rel(ns)} ${ftime(ns)}</span>`:`<span class="small mut">${T('مفيش مواعيد قريبة','No slots soon')}</span>`}</div></button>`}
function filtered(){let ds=DOCTORS.filter(d=>(!SQ.spec||d.spec===SQ.spec));const f=SQ.f;
 if(f.type)ds=ds.filter(d=>d.prices[f.type]!=null);if(f.ins)ds=ds.filter(d=>d.ins);if(f.max)ds=ds.filter(d=>d.prices.visit<=f.max);if(f.gender)ds=ds.filter(d=>d.g===f.gender);if(f.lang)ds=ds.filter(d=>d.langs.includes(f.lang));
 if(f.today){const t=new Date().toDateString();ds=ds.filter(d=>{const n=nextSlot(d);return n&&new Date(n).toDateString()===t})}
 const s=SQ.sort;ds=[...ds].sort((a,b)=>s==='near'?a.dist-b.dist:s==='price'?a.prices.visit-b.prices.visit:s==='rating'?b.rating-a.rating:new Date(nextSlot(a)||9e15)-new Date(nextSlot(b)||9e15));
 const ad=ds.find(d=>d.ad);if(ad){ds=ds.filter(d=>!d.ad);ds.splice(1,0,ad)}return ds}
SCR.results=()=>{const ds=filtered();const n=Object.values(SQ.f).filter(Boolean).length;
 return `${hd(SQ.spec?L(spec(SQ.spec)):T('كل الدكاترة','All doctors'),{sub:`${ds.length} ${T('دكتور','doctors')} — ${L(area(S.user.area))}`,right:`<button class="ib" data-a="filters" aria-label="${T('فلاتر','Filters')}">${ic('filter')}${n?'<span class="badge" style="box-shadow:0 0 0 2px #fff"></span>':''}</button>`})}
 <div class="bd"><div class="chips" style="margin-bottom:14px">${[['near',T('الأقرب','Nearest')],['soon',T('أقرب موعد','Soonest')],['price',T('الأقل سعرًا','Lowest price')],['rating',T('الأعلى تقييمًا','Top rated')]].map(([k,l])=>`<button class="chip ${SQ.sort===k?'on':''}" data-a="sort" data-id="${k}">${l}</button>`).join('')}</div>
 ${ds.map(dcard).join('')||(SQ.spec&&!DOCTORS.some(d=>d.spec===SQ.spec)?`<div class="empty"><span class="tile">${ic(spec(SQ.spec).ic)}</span><h4>${T('التخصص ده جاي قريب في منطقتك','This specialty is coming to your area soon')}</h4><p>${T('بنضيف عيادات جديدة كل أسبوع. جرّب تخصص قريب أو استشارة فيديو.','We add clinics every week. Try a related specialty or a video consult.')}</p><button class="btn sm" data-a="go" data-id="specs">${T('كل التخصصات','All specialties')}</button></div>`:'')||`<div class="empty"><span class="tile">${ic('filter')}</span><h4>${T('مفيش دكاترة بالفلاتر دي','No doctors match these filters')}</h4><p>${T('شيل فلتر أو اتنين علشان تشوف نتايج أكتر.','Remove a filter or two to see more results.')}</p><button class="btn sm" data-a="clearFilters">${T('امسح الفلاتر','Clear filters')}</button></div>`}</div>`};

/* ---------- PT-08 Filters (sheet) ---------- */
function filtersSheet(){const f=SQ.f;const ch=(k,v,l)=>`<button class="chip ${f[k]===v?'on':''}" data-a="fset" data-k="${k}" data-v="${v}">${l}</button>`;
 sheet(T('الفلاتر','Filters'),`
 <p class="small mut" style="margin:4px 0 8px">${T('نوع الزيارة','Visit type')}</p><div class="chips">${ch('type','',T('الكل','All'))}${Object.entries(VTYPES).map(([k,v])=>ch('type',k,L(v))).join('')}</div>
 <p class="small mut" style="margin:16px 0 8px">${T('السعر','Price')}</p><div class="chips">${ch('max',0,T('أي سعر','Any'))}${ch('max',400,T('حتى','Up to')+' 400')}${ch('max',500,T('حتى','Up to')+' 500')}${ch('max',600,T('حتى','Up to')+' 600')}</div>
 <p class="small mut" style="margin:16px 0 8px">${T('جنس الطبيب (اختياري)','Doctor gender (optional)')}</p><div class="chips">${ch('gender','',T('الكل','Any'))}${ch('gender','f',T('دكتورة','Female'))}${ch('gender','m',T('دكتور','Male'))}</div>
 <p class="small mut" style="margin:16px 0 8px">${T('لغة الطبيب','Doctor language')}</p><div class="chips">${ch('lang','',T('الكل','Any'))}${ch('lang','en','English')}</div>
 <div class="divider"></div>
 <button class="check ${f.ins?'on':''}" data-a="ftog" data-k="ins" style="align-items:center"><span class="grow">${T('يقبل تأميني','Accepts my insurance')}</span><span class="toggle"></span></button>
 <button class="check ${f.today?'on':''}" data-a="ftog" data-k="today" style="align-items:center"><span class="grow">${T('متاح النهارده','Available today')}</span><span class="toggle"></span></button>`,
 `<div class="row2" style="display:flex;gap:10px"><button class="btn out" data-a="clearFilters">${T('مسح','Clear')}</button><button class="btn" data-a="applyFilters">${T('اعرض النتايج','Show results')}</button></div>`)}

/* ---------- PT-09/10 Doctor profile + slot picker ---------- */
SCR.doctor=({id})=>{const d=doc(id);if(B.doc!==id)B={doc:id,branch:0,type:'visit',day:null,slot:null,patient:'me',ins:null,pay:null};
 const ds=days(d,10);if(!B.day){const f=ds.find(x=>x.on&&slotsFor(d,x.date).some(s=>!s.taken));B.day=f?f.date.toISOString():ds[0].date.toISOString()}
 const sl=slotsFor(d,new Date(B.day),B.type);const price=d.prices[B.type];
 return `${hd('',{right:`<button class="ib" data-a="shareDoc" aria-label="${T('مشاركة','Share')}">${ic('share')}</button>`})}<div class="bd">
 <div class="prof-hd"><div class="prof-ph"><img src="${PH[d.id]}" alt="${esc(L(d.name))}"></div><h2 class="h3" style="font-size:21px">${L(d.name)}</h2><div class="mut small">${L(d.title)}</div>
  <div style="margin-top:8px;display:flex;gap:6px;justify-content:center;flex-wrap:wrap"><span class="pill">${ic('verified')}${T('رخصة موثقة','Verified license')}</span>${d.ins?`<span class="pill grey">${ic('shield')}${T('يقبل التأمين','Accepts insurance')}</span>`:''}</div></div>
 <div class="stats"><div class="stat"><b>${stars(d.rating)}</b><small>${d.reviews} ${T('تقييم','reviews')}</small></div><div class="stat"><b class="num">${d.years}</b><small>${T('سنة خبرة','years')}</small></div><div class="stat"><b class="num">${d.dist} ${T('كم','km')}</b><small>${T('منك','away')}</small></div></div>
 <div class="sec" style="margin-top:6px"><h3>${T('نوع الزيارة','Visit type')}</h3></div>
 <div class="chips">${Object.entries(VTYPES).filter(([k])=>d.prices[k]!=null).map(([k,v])=>`<button class="chip ${B.type===k?'on':''}" data-a="btype" data-id="${k}">${ic(v.ic)}${L(v)} — ${d.prices[k]===0?T('مجانًا','Free'):money(d.prices[k])}</button>`).join('')}</div>
 ${B.type==='urgent'?`<div class="note amber" style="margin-top:12px">${ic('alert')}<span>${T('المستعجل موعد قريب يحدده الطبيب، مش خدمة طوارئ. في الطوارئ اتصل بالإسعاف','Urgent is a near-term slot set by the doctor, not emergency care. In an emergency call the ambulance on')} <b class="num">123</b>.</span></div>`:''}
 ${B.type==='followup'&&d.prices.followup===0?`<div class="note teal" style="margin-top:12px">${ic('info')}<span>${T(`الإعادة مجانية خلال ${d.followDays} يوم من الكشف.`,`Follow-up is free within ${d.followDays} days of the visit.`)}</span></div>`:''}
 ${B.type!=='video'?`<div class="sec"><h3>${T('الفرع','Branch')}</h3></div>${d.branches.map((b,i)=>`<button class="radio ${B.branch===i?'on':''}" data-a="bbranch" data-id="${i}"><span class="dot"></span><span class="grow"><b class="small" style="font-size:14px">${L(b)}</b></span>${ic('map')}</button>`).join('')}`:''}
 <div class="sec"><h3>${T('اختار الميعاد','Pick a time')}</h3></div>
 <div class="days">${ds.map(x=>`<button class="day ${x.on?'':'off'} ${new Date(B.day).toDateString()===x.date.toDateString()?'on':''}" data-a="bday" data-id="${x.date.toISOString()}" ${x.on?'':'disabled'}><span>${fdate(x.date,{weekday:'short'})}</span><b class="num">${x.date.getDate()}</b><span>${fdate(x.date,{month:'short'})}</span></button>`).join('')}</div>
 <div class="slots" style="margin-top:12px">${sl.length?sl.map(s=>`<button class="slot num ${s.taken?'taken':''} ${B.slot===s.iso?'on':''}" data-a="bslot" data-id="${s.iso}" ${s.taken?`aria-label="${T('محجوز','Booked')}"`:''}>${ftime(s.iso)}</button>`).join(''):`<p class="mut small" style="grid-column:1/-1">${T('الطبيب مش متاح اليوم ده. اختار يوم تاني.','Not available on this day. Pick another day.')}</p>`}</div>
 <div class="sec"><h3>${T('عن الطبيب','About')}</h3></div><p class="mut" style="margin:0 0 8px">${L(d.bio)}</p><p class="small" style="margin:0">${ic('verified')} ${L(d.degree)}</p>
 <div class="sec"><h3>${T('السياسات','Policies')}</h3></div>
 <div class="note">${ic('info')}<span>${T(`إلغاء مجاني قبل الموعد بـ 6 ساعات. الإعادة خلال ${d.followDays} يوم ${d.prices.followup===0?'مجانية':'بسعر '+money(d.prices.followup)}.`,`Free cancellation up to 6 hours before. Follow-up within ${d.followDays} days is ${d.prices.followup===0?'free':money(d.prices.followup)}.`)}</span></div>
 <div class="sec"><h3>${T('تقييمات من زيارات مؤكدة','Reviews from confirmed visits')}</h3></div>
 ${REVIEWS.map(r=>`<div class="review"><div class="row" style="justify-content:space-between"><b class="small">${L(r.n)}</b>${stars(r.r)}</div><p class="small mut" style="margin:6px 0 0">${L(r.t)}</p></div>`).join('')}
 </div><div class="ft"><div class="row"><div class="grow"><div class="price num">${price===0?T('مجانًا','Free'):money(price)}</div><div class="tiny mut">${B.slot?rel(B.slot)+' — '+ftime(B.slot):T('اختار ميعاد الأول','Pick a time first')}</div></div><button class="btn" style="width:auto;min-width:150px" data-a="bookNext" ${B.slot?'':'disabled'}>${T('احجز','Book')}</button></div></div>`};

/* ---------- PT-11 Choose patient ---------- */
SCR.bpatient=()=>`${hd(T('الحجز لمين؟','Who is this for?'))}<div class="bd">
 ${S.family.map(f=>`<button class="radio ${B.patient===f.id?'on':''} ${f.status==='pending'?'dis':''}" data-a="bpat" data-id="${f.id}"><span class="dot"></span><span class="tile">${ic(f.self?'user':'family')}</span><span class="grow"><b>${f.self?L(S.user.name):L(f.name)}</b><div class="small mut">${f.self?T('أنا','Me'):L(f.rel)}${f.status==='pending'?' — '+T('التحقق قيد المراجعة','verification pending'):''}</div></span></button>`).join('')}
 <button class="btn out" data-a="addFamily">${ic('plus')}${T('أضف فرد من العيلة','Add a family member')}</button>
 <div class="note" style="margin-top:16px">${ic('lock')}<span>${T('الحجز لقاصر أو فرد تابع محتاج صلاحية متحقق منها.','Booking for a minor or dependant needs verified permission.')}</span></div>
</div><div class="ft"><button class="btn" data-a="go" data-id="bsummary">${T('كمّل','Continue')}</button></div>`;

/* ---------- PT-12 Summary + insurance + hold ---------- */
function bPrices(){const d=doc(B.doc);const base=d.prices[B.type];const fee=B.payMode==='online'||B.type==='video'?10:0;let cover=0;if(B.ins==='eligible')cover=Math.round(base*.8);const you=base+fee-cover;return {base,fee,cover,you}}
SCR.bsummary=()=>{const d=doc(B.doc);const p=bPrices();const policy=S.insurance[0];const canIns=d.ins&&policy&&B.type!=='video';const exp=B.holdUntil&&Date.now()>B.holdUntil;
 return `${hd(T('مراجعة الحجز','Review booking'))}<div class="bd">
 ${B.holdUntil?`<div class="hold ${exp?'exp':''}" id="hold">${ic('clock')}<span>${exp?T('انتهى الحجز المؤقت. اختار الميعاد تاني.','Your hold expired. Pick the time again.'):T('الميعاد محجوز لك مؤقتًا لمدة','Time held for you for')+' <b class="num" data-cd="'+B.holdUntil+'"></b>'}</span></div>`:''}
 <div class="card"><div class="row">${av(d,'sm')}<div class="grow"><b>${L(d.name)}</b><div class="small mut">${L(spec(d.spec))}</div></div></div><div class="divider"></div>
  <div class="kv"><span>${T('النوع','Type')}</span><span>${L(VTYPES[B.type])}</span></div>
  <div class="kv"><span>${T('الميعاد','Time')}</span><span class="num">${rel(B.slot)} — ${ftime(B.slot)}</span></div>
  <div class="kv"><span>${T('المكان','Where')}</span><span style="text-align:end">${B.type==='video'?T('أونلاين','Online'):L(d.branches[B.branch])}</span></div>
  <div class="kv"><span>${T('المريض','Patient')}</span><span>${pname(B.patient)}</span></div></div>
 ${canIns?`<div class="sec"><h3>${T('التأمين الطبي','Insurance')}</h3></div>
  ${B.ins==='checking'?`<div class="card row"><div class="skel" style="width:46px;height:46px"></div><div class="grow"><b>${T('بنتحقق من التغطية…','Checking coverage…')}</b><div class="small mut">${L(policy.co)}</div></div></div>`:
   B.ins==='eligible'?`<div class="card"><div class="row"><span class="tile">${ic('shield')}</span><div class="grow"><b>${L(policy.co)} — ${policy.plan}</b><div class="small mut num">${policy.member}</div></div><span class="pill">${T('مؤهل','Eligible')}</span></div><div class="note teal" style="margin-top:12px">${ic('info')}<span>${T('التغطية 80%. المبلغ تقديري لحين التأكيد النهائي من شركة التأمين في العيادة.','80% coverage. Amount is an estimate until the insurer confirms at the clinic.')}</span></div><button class="link" style="margin-top:10px" data-a="insOff">${T('ادفع كاش بدل التأمين','Pay cash instead')}</button></div>`:
   B.ins==='denied'?`<div class="card"><div class="row"><span class="tile" style="background:var(--redbg)">${ic('shield')}</span><div class="grow"><b>${T('شركة التأمين رفضت التغطية','The insurer declined coverage')}</b><div class="small mut">${T('الخدمة دي مش ضمن خطتك الحالية.','This service is not in your current plan.')}</div></div></div><div class="note red" style="margin-top:12px">${ic('alert')}<span>${T('مش هنحوّلك للدفع الكاش من غير موافقتك. تحب تكمّل بالسعر الكامل ولا تلغي؟','We will not switch you to cash without your approval. Continue at full price or cancel?')}</span></div><div class="row" style="margin-top:12px"><button class="btn sm" data-a="insCash">${T('كمّل بالسعر الكامل','Continue at full price')}</button><button class="btn sm out" data-a="back">${T('إلغاء','Cancel')}</button></div></div>`:
   `<button class="card row" data-a="insCheck" style="width:100%;text-align:start"><span class="tile">${ic('shield')}</span><span class="grow"><b>${T('استخدم تأميني','Use my insurance')}</b><div class="small mut">${L(policy.co)} — ${T('هنتحقق من الأهلية','we will check eligibility')}</div></span>${ic('chevron','chev chev-f')}</button>`}`:''}
 <div class="sec"><h3>${T('التكلفة','Cost')}</h3></div>
 <div class="card"><div class="kv"><span>${L(VTYPES[B.type])}</span><span class="num">${money(p.base)}</span></div>
  ${p.fee?`<div class="kv"><span>${T('رسوم الخدمة','Service fee')}</span><span class="num">${money(p.fee)}</span></div>`:''}
  ${p.cover?`<div class="kv"><span>${T('تغطية التأمين المتوقعة','Expected insurance cover')}</span><span class="num" style="color:var(--teal)">− ${money(p.cover)}</span></div>`:''}
  <div class="kv total"><span>${T('المتوقع عليك','You pay')}</span><span class="num">${money(p.you)}</span></div></div>
 <div class="note" style="margin-top:12px">${ic('info')}<span>${T('إلغاء مجاني قبل الموعد بـ 6 ساعات، بعدها مفيش استرداد. الاسترداد بيرجع لنفس وسيلة الدفع.','Free cancellation up to 6 hours before; no refund after that. Refunds go to the original payment method.')}</span></div>
 </div><div class="ft"><button class="btn" data-a="toPay" ${exp||B.ins==='checking'||B.ins==='denied'?'disabled':''}>${T('كمّل للدفع','Continue to payment')}</button></div>`};

/* ---------- PT-13 Payment ---------- */
SCR.bpay=()=>{const d=doc(B.doc);const p=bPrices();const methods=[['card','card',T('كارت بنكي','Bank card'),T('دفع آمن عبر بوابة دفع مرخصة','Secure licensed payment gateway')],['wallet','wallet',T('محفظة موبايل','Mobile wallet'),T('هيوصلك طلب تأكيد على موبايلك','You will get a prompt on your phone')],['clinic','cash',T('الدفع في العيادة','Pay at the clinic'),B.type==='video'?T('مش متاح للاستشارة بالفيديو','Not available for video'):T('ادفع كاش أو كارت هناك','Cash or card on site')]];
 return `${hd(T('الدفع','Payment'))}<div class="bd">
 ${B.holdUntil?`<div class="hold" id="hold">${ic('clock')}<span>${T('الميعاد محجوز لك مؤقتًا لمدة','Time held for you for')} <b class="num" data-cd="${B.holdUntil}"></b></span></div>`:''}
 ${methods.map(([k,i,t,s])=>`<button class="radio ${B.pay===k?'on':''} ${k==='clinic'&&B.type==='video'?'dis':''}" data-a="bpaym" data-id="${k}"><span class="dot"></span><span class="tile">${ic(i)}</span><span class="grow"><b>${t}</b><div class="small mut">${s}</div></span></button>`).join('')}
 <div class="note" style="margin-top:6px">${ic('lock')}<span>${T('Rx مش بيحفظ رقم الكارت أو الـ CVV. الحجز بيتأكد بعد ما بوابة الدفع تأكد العملية.','Rx never stores your card number or CVV. The booking is confirmed only after the gateway confirms payment.')}</span></div>
 <div class="kv total" style="margin-top:16px"><span>${T('الإجمالي','Total')}</span><span class="num">${money(B.pay==='clinic'?p.you-p.fee:p.you)}</span></div>
 </div><div class="ft"><button class="btn" data-a="payNow" ${B.pay?'':'disabled'}>${B.pay==='clinic'?T('أكّد الحجز','Confirm booking'):T('ادفع وأكّد الحجز','Pay and confirm')}</button></div>`};

/* ---------- PT-14 Booking result ---------- */
SCR.bdone=({id,fail})=>{if(fail)return `<div class="bd" style="padding-top:60px"><div class="done-hero"><div class="done-mark fail">${ic('close')}</div><h1 class="h1">${T('الدفع ما تمش','Payment did not go through')}</h1><p class="mut">${T('البنك رفض العملية. مفيش أي مبلغ اتخصم، والميعاد لسه محجوز لك مؤقتًا.','Your bank declined it. Nothing was charged and your time is still on hold.')}</p></div></div>
 <div class="ft"><button class="btn" data-a="payRetry">${T('جرّب تاني','Try again')}</button><button class="btn sec2" data-a="payChange">${T('غيّر وسيلة الدفع','Change payment method')}</button></div>`;
 const a=S.appts.find(x=>x.id===id);const d=doc(a.doc);
 return `<div class="bd" style="padding-top:60px"><div class="done-hero"><div class="done-mark">${ic('check')}</div><h1 class="h1">${T('حجزك اتأكد','Booking confirmed')}</h1><p class="mut" style="margin:0">${L(d.name)} — ${rel(a.start)} <span class="num">${ftime(a.start)}</span></p><div class="ref num">${ic('ticket')}${a.id}</div></div>
 <div class="card tint" style="margin-top:22px"><div class="kv"><span>${T('النوع','Type')}</span><span>${L(VTYPES[a.type])}</span></div><div class="kv"><span>${T('المكان','Where')}</span><span style="text-align:end">${a.type==='video'?T('أونلاين','Online'):L(d.branches[a.branch])}</span></div><div class="kv"><span>${T('الدفع','Payment')}</span><span>${a.pay==='clinic'?T('في العيادة','At the clinic'):T('مدفوع','Paid')} — ${money(a.price)}</span></div></div>
 <div class="note teal" style="margin-top:12px">${ic('bell')}<span>${T('هنفكّرك قبل الموعد بيوم وبساعتين.','We will remind you a day and two hours before.')}</span></div></div>
 <div class="ft"><button class="btn" data-a="apptFromDone" data-id="${a.id}">${T('تفاصيل الموعد','View appointment')}</button><button class="btn sec2" data-a="tab" data-id="home">${T('الرئيسية','Home')}</button></div>`};
