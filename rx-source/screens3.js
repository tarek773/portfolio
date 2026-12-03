/* ---------- PT-26 Diagnostics catalog ---------- */
let X={tests:[],center:null,mode:'center',day:null,slot:null,patient:'me',pay:'center'};let DXTAB='ref';
SCR.dx=()=>{const open=S.refs.filter(r=>r.status==='open');
 return `${hd(T('تحاليل وأشعة','Labs & imaging'))}<div class="bd">
 <div class="seg"><button class="${DXTAB==='ref'?'on':''}" data-a="dxtab" data-id="ref">${T('من إحالة الطبيب','From a referral')}${open.length?` (${open.length})`:''}</button><button class="${DXTAB==='all'?'on':''}" data-a="dxtab" data-id="all">${T('كل الفحوصات','All tests')}</button></div>
 ${DXTAB==='ref'?(open.length?open.map(r=>`<button class="check ${X.tests.includes(r.test)?'on':''}" data-a="xTest" data-id="${r.test}" style="align-items:center;border:1.5px solid var(--line);border-radius:16px;padding:14px;margin-bottom:10px"><span class="box">${ic('check')}</span><span class="grow"><b>${L(test(r.test).name)}</b><div class="small mut">${T('من','From')} ${L(doc(r.doc).name)} — ${L(test(r.test).prep)}</div></span><span class="num small">${T('من','from')} ${money(test(r.test).price-30)}</span></button>`).join(''):empty('lab',T('مفيش إحالات مفتوحة','No open referrals'),T('الفحوصات اللي يطلبها دكتورك بتظهر هنا جاهزة للحجز.','Tests your doctor orders show up here ready to book.'))):
 `<label class="search" style="margin-bottom:12px">${ic('search')}<input id="dxq" placeholder="${T('ابحث عن تحليل أو أشعة','Search tests or scans')}" aria-label="${T('بحث','Search')}"></label><div id="dxl">${dxList('')}</div>`}
 </div><div class="ft"><button class="btn" data-a="xCenters" ${X.tests.length?'':'disabled'}>${T('اعرض المراكز','Show centers')}${X.tests.length?` (${X.tests.length})`:''}</button></div>`};
function dxList(q){const g=k=>TESTS.filter(t=>t.kind===k&&(L(t.name)+t.code).toLowerCase().includes(q.toLowerCase()));
 const row=t=>`<button class="check ${X.tests.includes(t.id)?'on':''}" data-a="xTest" data-id="${t.id}" style="align-items:center"><span class="box">${ic('check')}</span><span class="grow"><b>${L(t.name)}</b> <span class="tiny mut" dir="ltr">${t.code}</span><div class="small mut">${L(t.prep)}${t.ref?` — <span style="color:var(--amber)">${T('يحتاج إحالة','Referral needed')}</span>`:''}</div></span><span class="num small">${money(t.price)}</span></button>`;
 return `<p class="small mut" style="margin:6px 0 0">${T('تحاليل','Lab tests')}</p>${g('lab').map(row).join('')}<p class="small mut" style="margin:14px 0 0">${T('أشعة','Imaging')}</p>${g('rad').map(row).join('')}`}
AFTER.dx=()=>{const i=$('#dxq');if(i)i.addEventListener('input',()=>$('#dxl').innerHTML=dxList(i.value))};

/* ---------- PT-27 Centers ---------- */
const kindsNeeded=()=>[...new Set(X.tests.map(t=>test(t).kind))];
const cPrice=c=>X.tests.reduce((a,t)=>a+test(t).price+(c.adj||0),0);
SCR.centers=()=>{const cs=CENTERS.filter(c=>kindsNeeded().every(k=>c.kinds.includes(k))).sort((a,b)=>cPrice(a)-cPrice(b));
 return `${hd(T('اختار المركز','Choose a center'),{sub:X.tests.map(t=>L(test(t).name)).join('، ')})}<div class="bd">
 ${cs.map(c=>`<button class="dcard" data-a="openCenter" data-id="${c.id}"><div class="top">${cav(c,'sm')}<div class="grow"><h4>${L(c.name)}</h4><div class="meta"><span>${ic('verified')}${T('ترخيص موثق','Verified')}</span><span>${ic('pin')}${c.dist.replace('km',T('كم','km'))}</span>${c.ins?`<span>${ic('shield')}${T('تأمين','Insurance')}</span>`:''}${c.home?`<span>${ic('homevisit')}${T('زيارة منزلية','Home visit')}</span>`:''}</div></div></div>
 <div class="bot"><span class="price num">${money(cPrice(c))}</span><span class="slotnext">${ic('clock')}${L(c.first)}</span></div></button>`).join('')||empty('lab',T('مفيش مركز بيعمل كل الفحوصات دي','No single center does all of these'),T('احجز التحاليل والأشعة كل واحد لوحده.','Book lab tests and imaging separately.'))}
 </div>`};

/* ---------- PT-28 Center profile + PT-29 booking ---------- */
SCR.center=({id})=>{const c=center(id);X.center=id;if(!X.day){X.day=new Date().toISOString()}const ds=[...Array(7)].map((_,i)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+i);return d});
 const hrs=[];for(let h=8;h<21;h++)for(const m of[0,30]){const x=new Date(X.day);x.setHours(h,m,0,0);if(x>new Date(Date.now()+60*60000))hrs.push({iso:x.toISOString(),taken:hash(c.id+x.toISOString())%3===0})}
 return `${hd(L(c.name),{sub:L(area(c.area))+' — '+c.dist.replace('km',T('كم','km'))})}<div class="bd">
 <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:14px"><span class="pill">${ic('verified')}${T('ترخيص موثق','Verified license')}</span>${c.ins?`<span class="pill grey">${ic('shield')}${T('يقبل التأمين','Accepts insurance')}</span>`:''}</div>
 <div class="card">${X.tests.map(t=>`<div class="kv"><span>${L(test(t).name)}</span><span class="num">${money(test(t).price+(c.adj||0))}</span></div><div class="tiny mut" style="margin-top:-4px;padding-bottom:6px">${T('النتيجة:','Result:')} ${L(test(t).tat)} — ${L(test(t).prep)}</div>`).join('')}
  <div class="kv total"><span>${T('الإجمالي','Total')}</span><span class="num">${money(cPrice(c)+(X.mode==='home'?75:0))}</span></div>${X.mode==='home'?`<div class="tiny mut">${T('شامل رسوم الزيارة المنزلية','Includes home visit fee')} ${money(75)}</div>`:''}</div>
 ${X.tests.some(t=>test(t).ref)?`<div class="note amber" style="margin-top:12px">${ic('alert')}<span>${T('الرنين محتاج إحالة من طبيب واستبيان أمان يملاه المركز قبل الفحص.','MRI needs a doctor referral and a safety form completed by the center.')}</span></div>`:''}
 ${c.home&&kindsNeeded().every(k=>k==='lab')?`<div class="sec"><h3>${T('مكان سحب العينة','Sample collection')}</h3></div><div class="seg"><button class="${X.mode==='center'?'on':''}" data-a="xMode" data-id="center">${T('في المعمل','At the lab')}</button><button class="${X.mode==='home'?'on':''}" data-a="xMode" data-id="home">${T('في البيت','At home')}</button></div>`:''}
 <div class="sec"><h3>${T('الميعاد','Time')}</h3></div>
 <div class="days">${ds.map(d=>`<button class="day ${new Date(X.day).toDateString()===d.toDateString()?'on':''}" data-a="xDay" data-id="${d.toISOString()}"><span>${fdate(d,{weekday:'short'})}</span><b class="num">${d.getDate()}</b><span>${fdate(d,{month:'short'})}</span></button>`).join('')}</div>
 <div class="slots" style="margin-top:12px">${hrs.slice(0,15).map(s=>`<button class="slot num ${s.taken?'taken':''} ${X.slot===s.iso?'on':''}" data-a="xSlot" data-id="${s.iso}">${ftime(s.iso)}</button>`).join('')||`<p class="mut small" style="grid-column:1/-1">${T('مفيش مواعيد متاحة النهارده. اختار يوم تاني.','No times left today. Pick another day.')}</p>`}</div>
 <div class="sec"><h3>${T('للمريض','Patient')}</h3></div><div class="chips">${S.family.filter(f=>f.status!=='pending').map(f=>`<button class="chip ${X.patient===f.id?'on':''}" data-a="xPat" data-id="${f.id}">${f.self?T('أنا','Me'):L(f.name)}</button>`).join('')}</div>
 <div class="sec"><h3>${T('الدفع','Payment')}</h3></div><div class="seg"><button class="${X.pay==='center'?'on':''}" data-a="xPay" data-id="center">${X.mode==='home'?T('عند الزيارة','On visit'):T('في المركز','At the center')}</button><button class="${X.pay==='card'?'on':''}" data-a="xPay" data-id="card">${T('كارت الآن','Card now')}</button></div>
 ${X.mode==='home'?`<div class="note">${ic('homevisit')}<span>${T('العنوان:','Address:')} ${L(S.addresses[0].text)}</span></div>`:''}
 </div><div class="ft"><button class="btn" data-a="xBook" ${X.slot?'':'disabled'}>${T('أكّد الحجز','Confirm booking')}</button></div>`};

SCR.xdone=({id})=>{const x=S.dx.find(d=>d.id===id);const c=center(x.center);return `<div class="bd" style="padding-top:60px"><div class="done-hero"><div class="done-mark">${ic('check')}</div><h1 class="h1">${T('الفحص اتحجز','Test booked')}</h1><p class="mut" style="margin:0">${L(c.name)} — ${rel(x.start)} <span class="num">${ftime(x.start)}</span></p><div class="ref num">${ic('ticket')}${x.id}</div></div>
 <div class="sec"><h3>${T('التحضير','Preparation')}</h3></div>${x.tests.map(t=>`<div class="note" style="margin-bottom:8px">${ic('info')}<span><b>${L(test(t).name)}:</b> ${L(test(t).prep)}</span></div>`).join('')}
 <div class="note teal">${ic('bell')}<span>${T('هنفكّرك بالتحضير قبلها، والنتيجة هتوصلك هنا بعد مراجعة المعمل.','We will remind you to prepare, and the result arrives here after the lab reviews it.')}</span></div></div>
 <div class="ft"><button class="btn" data-a="tab" data-id="home">${T('الرئيسية','Home')}</button></div>`};

/* ---------- PT-30 Result ---------- */
SCR.result=({id})=>{const r=S.results.find(x=>x.id===id);if(!r.seen){r.seen=true}const c=center(r.center);const sh=S.shares.filter(s=>s.what===id);
 return `${hd(L(test(r.test).name),{sub:L(c.name)})}<div class="bd">
 <div class="card"><div class="row" style="justify-content:space-between"><span class="small mut">${T('تاريخ الفحص','Test date')}: <b class="num" style="color:var(--ink)">${fshort(r.date)}</b></span><span class="pill">${ic('verified')}${T('راجعها المعمل','Lab reviewed')}</span></div>
 <table class="rtab" style="margin-top:12px"><thead><tr><th>${T('الفحص','Test')}</th><th>${T('النتيجة','Result')}</th><th>${T('المعدل','Range')}</th></tr></thead><tbody>
 ${CBC_VALUES.map(v=>`<tr><td>${L(v.k)}</td><td class="n" dir="ltr" style="text-align:start"><b>${v.v}</b> <span class="tiny mut">${v.u}</span>${v.f?`<span class="flag">${T('خارج المعدل','Out of range')}</span>`:''}</td><td class="n tiny mut" dir="ltr" style="text-align:start">${v.r}</td></tr>`).join('')}</tbody></table>
 <div class="tiny mut" style="margin-top:10px">${T('إصدار','Version')} ${r.version} — ${T('الملف الأصلي PDF من المعمل','Original PDF from the lab')}</div></div>
 <div class="note" style="margin-top:12px">${ic('info')}<span>${T('Rx مش بيفسّر النتايج. اعرضها على طبيبك أو شاركها معاه من هنا.','Rx does not interpret results. Show them to your doctor or share them from here.')}</span></div>
 <div class="sec"><h3>${T('مشاركة مع','Shared with')}</h3></div>
 ${sh.map(s=>`<div class="li">${av(doc(s.to),'sm')}<span class="grow"><b>${L(doc(s.to).name)}</b><div class="small mut">${T('لحد','Until')} ${fshort(s.until)}</div></span><button class="btn sm danger" data-a="revoke" data-id="${s.id}">${T('إلغاء المشاركة','Revoke')}</button></div>`).join('')||`<p class="small mut">${T('مش متشاركة مع حد.','Not shared with anyone.')}</p>`}
 </div><div class="ft"><div class="row2" style="display:flex;gap:10px"><button class="btn out" data-a="dl">${ic('download')}PDF</button><button class="btn" data-a="shareItem" data-id="${id}">${ic('share')}${T('شارك مع طبيب','Share with a doctor')}</button></div></div>`};

/* ---------- PT-31..33 Video ---------- */
let VID={};
SCR.vcheck=({id})=>{const a=S.appts.find(x=>x.id===id);const d=doc(a.doc);const c=VID.checks||{};
 const row=(k,i,t)=>`<div class="chk"><span class="tile">${ic(i)}</span><b class="grow">${t}</b><span class="state">${c[k]?`<span class="pill">${ic('check')}${T('تمام','Ready')}</span>`:`<span class="pill grey">${T('بنختبر…','Testing…')}</span>`}</span></div>`;
 const all=c.cam&&c.mic&&c.net;
 return `${hd(T('جهّز للجلسة','Get ready'),{sub:L(d.name)+' — '+ftime(a.start)})}<div class="bd">
 <div class="vprev">${ribbon('rib')}<div style="text-align:center;position:relative">${ic('cam')}<div class="small" style="margin-top:6px">${T('معاينة الكاميرا (محاكاة)','Camera preview (simulated)')}</div></div></div>
 ${row('cam','cam',T('الكاميرا','Camera'))}${row('mic','mic',T('الميكروفون','Microphone'))}${row('net','globe',T('سرعة الاتصال','Connection'))}
 <button class="check ${VID.consent?'on':''}" data-a="vConsent" style="margin-top:8px"><span class="box">${ic('check')}</span><span>${T('أوافق على الاستشارة عن بعد، وفاهم إن الجلسة مش بتتسجل وإن الطبيب ممكن يطلب زيارة حضورية.','I consent to a remote consultation, understand it is not recorded, and that the doctor may ask for an in-person visit.')}</span></button>
 <div class="note amber" style="margin-top:8px">${ic('alert')}<span>${T('الفيديو مش للطوارئ. في الطوارئ اتصل بـ','Video is not for emergencies. In an emergency call')} <b class="num">123</b>.</span></div>
 </div><div class="ft"><button class="btn" data-a="vWait" data-id="${id}" ${all&&VID.consent?'':'disabled'}>${T('ادخل غرفة الانتظار','Enter waiting room')}</button></div>`};
AFTER.vcheck=()=>{if(VID.checks)return;VID.checks={};['cam','mic','net'].forEach((k,i)=>setTimeout(()=>{VID.checks[k]=true;if(cur().name==='vcheck')rerender()},700+i*600))};
SCR.vwait=({id})=>{const d=doc(S.appts.find(x=>x.id===id).doc);return `<div class="vid"><div class="remote"><img class="vbg blur" src="${PH[d.id]}" alt=""><div style="text-align:center;position:relative"><div class="pulse">${av(d,'lg round')}</div><h2 style="margin:20px 0 4px;font-weight:600;font-size:20px">${T('إنت في غرفة الانتظار','You are in the waiting room')}</h2><p style="color:#9DB5C6;margin:0">${L(d.name)} ${T('هتدخل خلال','will join in about')} <span class="num" id="wcd">0:08</span></p></div></div>
 <div class="ctrl"><button class="vbtn" data-a="noop">${ic('mic')}</button><button class="vbtn" data-a="noop">${ic('cam')}</button><button class="vbtn end" data-a="vLeave" aria-label="${T('خروج','Leave')}">${ic('hangup')}</button></div></div>`};
let vwT;AFTER.vwait=({id})=>{let n=8;clearInterval(vwT);vwT=setInterval(()=>{n--;const e=$('#wcd');if(!e){clearInterval(vwT);return}e.textContent='0:0'+Math.max(n,0);if(n<=0){clearInterval(vwT);VID.t0=Date.now();VID.drop=false;replace('vsession',{id})}},1000)};
SCR.vsession=({id})=>{const d=doc(S.appts.find(x=>x.id===id).doc);return `<div class="vid"><div class="topbar"><span class="timer"><i></i><span class="num" id="vt">00:00</span></span></div>
 <div class="remote">${VID.drop?`<div style="text-align:center;padding:24px"><div class="tile" style="margin:0 auto 14px;background:rgba(255,255,255,.1)">${ic('wifioff')}</div><h3 style="margin:0 0 6px;font-weight:600">${T('الاتصال اتقطع','Connection lost')}</h3><p style="color:#9DB5C6;margin:0 0 16px">${T('بنحاول نرجّعك للجلسة تلقائيًا…','Trying to reconnect you automatically…')}</p><button class="btn sm" style="background:#fff;color:var(--deep)" data-a="vReconnect" data-id="${id}">${ic('refresh')}${T('أعد الاتصال الآن','Reconnect now')}</button><p class="tiny" style="color:#7F98AA;margin-top:14px">${T('لو المشكلة من عندنا أو عند الطبيب، هتقدر تعيد الجدولة أو تسترد المبلغ.','If the issue is on our or the doctor\'s side, you can reschedule or get a refund.')}</p></div>`:
 `<img class="vbg" src="${PH[d.id]}" alt=""><div class="vname"><b>${L(d.name)}</b><small>${L(spec(d.spec))} — ${T('فيديو محاكاة','simulated video')}</small></div>`}
 <div class="self">${VID.cam===false?ic('camoff'):T('أنت','You')}</div></div>
 <div class="ctrl"><button class="vbtn ${VID.mic===false?'off':''}" data-a="vMic" aria-label="${T('الميكروفون','Microphone')}">${ic(VID.mic===false?'micoff':'mic')}</button><button class="vbtn ${VID.cam===false?'off':''}" data-a="vCam" aria-label="${T('الكاميرا','Camera')}">${ic(VID.cam===false?'camoff':'cam')}</button><button class="vbtn" data-a="noop">${ic('speaker')}</button><button class="vbtn end" data-a="vEnd" data-id="${id}" aria-label="${T('إنهاء','End')}">${ic('hangup')}</button></div></div>`};
let vsT;AFTER.vsession=({id})=>{clearInterval(vsT);vsT=setInterval(()=>{const e=$('#vt');if(!e){clearInterval(vsT);return}const s=Math.floor((Date.now()-VID.t0)/1000);e.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
 if(S.demo.videoDrop&&!VID.dropped&&s>=5){VID.drop=true;VID.dropped=true;rerender()}},1000)};
SCR.vdone=({id})=>{const a=S.appts.find(x=>x.id===id);const d=doc(a.doc);return `<div class="bd" style="padding-top:60px"><div class="done-hero"><div class="done-mark">${ic('check')}</div><h1 class="h1">${T('الجلسة خلصت','Session ended')}</h1><p class="mut">${T('الطبيب هيبعت ملخص الزيارة، والروشتة أو طلب زيارة حضورية لو لزم. هيوصلك إشعار.','The doctor will send a visit summary, and a prescription or in-person request if needed. You will be notified.')}</p></div>
 <div class="card tint"><b>${T('قيّم الجلسة مع','Rate your session with')} ${L(d.name)}</b><div class="rate">${[1,2,3,4,5].map(n=>`<button data-a="stars" data-id="${n}" class="${(VID.rate||0)>=n?'on':''}" aria-label="${n}">${ic('star')}</button>`).join('')}</div></div></div>
 <div class="ft"><button class="btn" data-a="vFinish" data-id="${id}">${T('تم','Done')}</button></div>`};

/* ---------- PT-34 Account ---------- */
SCR.account=()=>{const items=[['family','family',T('أفراد العيلة','Family members'),S.family.length-1+' '+T('فرد','member')],['insurance','shield',T('التأمين الطبي','Insurance'),S.insurance[0]?L(S.insurance[0].co):T('مش مضاف','Not added')],['addresses','pin',T('العناوين','Addresses'),S.addresses.length+''],['orders','truck',T('طلبات الصيدلية','Pharmacy orders'),S.orders.length+''],['reminders','alarm',T('تذكيرات الدواء','Medicine reminders'),''],['settings','cog',T('اللغة والإشعارات','Language & notifications'),S.lang==='en'?'English':'العربية'],['privacy','lock',T('الخصوصية والمشاركة','Privacy & sharing'),S.shares.length+' '+T('مشاركة نشطة','active shares')],['help','chat',T('المساعدة والدعم','Help & support'),'']];
 return `${hd(T('حسابي','Account'),{noBack:true})}<div class="bd pad-tab">
 <button class="card row" style="width:100%;text-align:start" data-a="go" data-id="me"><div class="av" style="background:var(--deep)"><svg viewBox="0 0 56 56" preserveAspectRatio="none"><path d="M-6 62C14 42 30 28 64 2l4 8C42 34 26 48 8 66z" fill="url(#rxg)" opacity=".6"/></svg><b>${esc(firstName()[0])}</b></div><div class="grow"><b style="font-size:17px">${esc(L(S.user.name))}</b><div class="small mut num" dir="ltr" style="text-align:start">+20 ${S.user.phone}</div></div>${ic('edit')}</button>
 <div class="list" style="margin-top:10px">${items.map(([k,i,t,s])=>`<button class="li" data-a="go" data-id="${k}"><span class="tile">${ic(i)}</span><span class="grow"><b style="font-weight:500">${t}</b>${s?`<div class="small mut">${s}</div>`:''}</span>${ic('chevron','chev chev-f')}</button>`).join('')}
 <button class="li" data-a="logout"><span class="tile" style="background:var(--redbg)">${ic('logout')}</span><b class="grow" style="font-weight:500;color:var(--red)">${T('تسجيل الخروج','Sign out')}</b></button></div>
 <p class="tiny mut" style="text-align:center;margin-top:20px">Rx — ${T('نسخة تجريبية للعرض. كل الأسماء والبيانات وهمية.','Demo prototype. All names and data are fictional.')}</p></div>`};
SCR.me=()=>`${hd(T('بياناتي','My details'))}<div class="bd">
 <div class="field"><label for="un">${T('الاسم','Name')}</label><input id="un" class="inp" value="${esc(L(S.user.name))}"></div>
 <div class="field"><label>${T('رقم الموبايل','Mobile')}</label><div class="inp row num" dir="ltr" style="color:var(--mut)">+20 ${S.user.phone} <span class="grow"></span><span class="pill" dir="auto">${ic('verified')}${T('متأكد','Verified')}</span></div><span class="tiny mut">${T('تغيير الرقم محتاج تأكيد بكود على الرقمين.','Changing your number needs a code on both numbers.')}</span></div>
 <div class="field"><label for="ue">${T('البريد الإلكتروني (اختياري)','Email (optional)')}</label><input id="ue" class="inp" type="email" value="${esc(S.user.email)}" placeholder="name@example.com" dir="ltr"></div>
 <div class="note">${ic('info')}<span>${T('تاريخ الميلاد مش مطلوب غير لخدمة محتاجاه، وهنقولك السبب ساعتها.','Birth date is only asked when a service needs it, and we will tell you why.')}</span></div>
</div><div class="ft"><button class="btn" data-a="saveMe">${T('احفظ التغييرات','Save changes')}</button></div>`;

/* ---------- PT-35 Family ---------- */
SCR.family=()=>`${hd(T('أفراد العيلة','Family members'))}<div class="bd">
 <p class="mut small" style="margin-top:0">${T('تقدر تحجز وتتابع ملفات أفراد عيلتك بصلاحية منفصلة لكل فرد.','Book and follow your family\'s files, with separate permission per person.')}</p>
 ${S.family.filter(f=>!f.self).map(f=>`<div class="li"><span class="tile">${ic('family')}</span><span class="grow"><b>${L(f.name)}</b><div class="small mut">${L(f.rel)}</div></span>${f.status==='verified'?`<span class="pill">${ic('verified')}${T('متحقق','Verified')}</span>`:`<span class="pill amber">${T('قيد المراجعة','Under review')}</span>`}</div>`).join('')}
 <button class="btn out" style="margin-top:14px" data-a="addFamily">${ic('plus')}${T('أضف فرد','Add a member')}</button></div>`;
function famSheet(){sheet(T('إضافة فرد من العيلة','Add a family member'),`
 <div class="field"><label for="fn">${T('الاسم','Name')}</label><input id="fn" class="inp"></div>
 <p class="small mut" style="margin:0 0 8px">${T('صلة القرابة','Relationship')}</p><div class="chips" id="frel">${[[T('ابن/بنت','Child'),'child'],[T('الوالد/الوالدة','Parent'),'parent'],[T('زوج/زوجة','Spouse'),'spouse']].map(([l,k],i)=>`<button class="chip ${i==0?'on':''}" data-a="frel" data-id="${k}">${l}</button>`).join('')}</div>
 <div class="field" style="margin-top:16px"><label for="fd">${T('سنة الميلاد','Birth year')}</label><input id="fd" class="inp num" inputmode="numeric" maxlength="4" placeholder="2015"></div>
 <div class="note">${ic('lock')}<span>${T('للأطفال تحت 18 سنة بنطلب إثبات ولاية (شهادة ميلاد). الحجز ليهم بيتفعل بعد المراجعة.','For children under 18 we ask for proof of guardianship (birth certificate). Booking for them unlocks after review.')}</span></div>
 <button class="btn out" style="margin-top:10px" data-a="noopUp">${ic('upload')}${T('ارفع المستند','Upload document')}</button>`,`<button class="btn" data-a="famSave">${T('أضف','Add')}</button>`)}

/* ---------- PT-36 Insurance ---------- */
SCR.insurance=()=>{const p=S.insurance[0];return `${hd(T('التأمين الطبي','Insurance'))}<div class="bd">
 ${p?`<div class="inscard">${ribbon('rib')}<div style="position:relative"><div class="small" style="color:#AFC6D4">${L(p.co)}</div><div style="font-size:22px;font-weight:600;margin-top:4px">${p.plan}</div><div class="num" style="margin-top:34px;font-size:17px;letter-spacing:.06em" dir="ltr">${p.member}</div><div class="row tiny" style="margin-top:6px;color:#AFC6D4;gap:18px"><span>${T('صاحب الوثيقة:','Holder:')} ${pname(p.holder)}</span><span>${T('صالحة حتى','Valid to')} <span class="num">${p.exp}</span></span></div></div></div>
 <div class="row" style="margin-top:14px"><span class="pill">${ic('check')}${T('مؤهل — آخر تحقق النهارده','Eligible — checked today')}</span></div>
 <div class="sec"><h3>${T('إزاي بنحسب','How we estimate')}</h3></div><div class="note">${ic('info')}<span>${T('بنعرض «يغطي خطتي» أو «يحتاج موافقة» أو «غير مؤكد» على كل دكتور وخدمة. المبلغ النهائي بيتأكد من شركة التأمين.','Each doctor and service shows “Covered”, “Needs approval” or “Unconfirmed”. The final amount is confirmed by the insurer.')}</span></div>`:''}
 <button class="btn out" style="margin-top:16px" data-a="toastSoon">${ic('plus')}${T('أضف وثيقة تأمين','Add a policy')}</button></div>`};

/* ---------- PT-37 Addresses ---------- */
SCR.addresses=()=>`${hd(T('العناوين','Addresses'))}<div class="bd">${S.addresses.map(a=>`<div class="li"><span class="tile">${ic('pin')}</span><span class="grow"><b>${L(a.label)}</b><div class="small mut">${L(a.text)}</div></span><button class="ib" data-a="delAddr" data-id="${a.id}" aria-label="${T('حذف','Delete')}">${ic('trash')}</button></div>`).join('')||empty('pin',T('مفيش عناوين','No addresses'),T('أضف عنوان للتوصيل والزيارات المنزلية.','Add one for deliveries and home visits.'))}
 <button class="btn out" style="margin-top:14px" data-a="addAddr">${ic('plus')}${T('عنوان جديد','New address')}</button></div>`;
function addrSheet(){sheet(T('عنوان جديد','New address'),`<div class="field"><label for="al">${T('اسم العنوان','Label')}</label><input id="al" class="inp" placeholder="${T('مثلًا: بيت الوالدة','e.g. Mum\'s place')}"></div><div class="field"><label for="at">${T('العنوان بالتفصيل','Full address')}</label><textarea id="at" class="inp" placeholder="${T('الشارع، رقم العمارة، الدور، الشقة، علامة مميزة','Street, building, floor, apartment, landmark')}"></textarea></div>`,`<button class="btn" data-a="addrSave">${T('احفظ العنوان','Save address')}</button>`)}

/* ---------- Orders list ---------- */
SCR.orders=()=>`${hd(T('طلبات الصيدلية','Pharmacy orders'))}<div class="bd">${S.orders.map(o=>`<button class="dcard" data-a="openOrder" data-id="${o.id}"><div class="top"><span class="tile">${ic('truck')}</span><div class="grow"><div class="row" style="justify-content:space-between"><h4>${L(pharm(o.pharm).name)}</h4><span class="pill ${o.status==='delivered'?'grey':''}">${T(...(o.status==='delivered'?['اتسلم','Delivered']:['جاري','In progress']))}</span></div><div class="small mut num">${o.id} — ${money(o.total)}</div></div></div></button>`).join('')||empty('truck',T('مفيش طلبات','No orders yet'),T('اطلب أدويتك من روشتتك وقارن عروض الصيدليات.','Order from your prescription and compare offers.'),'openPharmacy',T('اطلب دواء','Order medicines'))}</div>`;

/* ---------- PT-38 Settings & privacy ---------- */
SCR.settings=()=>{const p=S.prefs;const tg=(k,t,s)=>`<button class="check ${p[k]?'on':''}" data-a="pref" data-id="${k}" style="align-items:center"><span class="grow"><b style="font-weight:500">${t}</b>${s?`<div class="small mut">${s}</div>`:''}</span><span class="toggle"></span></button>`;
 return `${hd(T('اللغة والإشعارات','Language & notifications'))}<div class="bd">
 <div class="sec" style="margin-top:4px"><h3>${T('اللغة','Language')}</h3></div><div class="seg"><button class="${S.lang==='ar'?'on':''}" data-a="setLang" data-id="ar">العربية</button><button class="${S.lang==='en'?'on':''}" data-a="setLang" data-id="en">English</button></div>
 <div class="sec"><h3>${T('الإشعارات','Notifications')}</h3></div>
 ${tg('appt',T('المواعيد والتذكيرات','Appointments & reminders'),T('قبل الموعد بيوم وبساعتين','A day and two hours before'))}${tg('rx',T('روشتات ونتايج','Prescriptions & results'),T('إشعار عام من غير أسماء أدوية أو تشخيص','Generic, without medicine names or diagnosis'))}${tg('orders',T('طلبات الصيدلية','Pharmacy orders'))}${tg('reminders',T('مواعيد الدواء','Medicine times'))}${tg('sms',T('رسايل SMS للمواعيد','SMS for appointments'))}${tg('offers',T('عروض ونصايح','Offers & tips'))}
 </div>`};
SCR.privacy=()=>{const c=S.consents;const tg=(k,t,s,lock)=>`<button class="check ${c[k]?'on':''}" data-a="${lock?'noopLock':'consent'}" data-id="${k}" style="align-items:center;${lock?'opacity:.6':''}"><span class="grow"><b style="font-weight:500">${t}</b><div class="small mut">${s}</div></span><span class="toggle"></span></button>`;
 return `${hd(T('الخصوصية والمشاركة','Privacy & sharing'))}<div class="bd">
 <div class="sec" style="margin-top:4px"><h3>${T('مشاركات نشطة','Active shares')}</h3></div>
 ${S.shares.map(s=>{const what=S.results.find(r=>r.id===s.what)?L(test(S.results.find(r=>r.id===s.what).test).name):T('روشتة','Prescription')+' '+s.what;return `<div class="li">${av(doc(s.to),'sm')}<span class="grow"><b>${what}</b><div class="small mut">${L(doc(s.to).name)} — ${T('لحد','until')} ${fshort(s.until)}</div></span><button class="btn sm danger" data-a="revoke" data-id="${s.id}">${T('إلغاء','Revoke')}</button></div>`}).join('')||`<p class="small mut">${T('مفيش مشاركات نشطة.','No active shares.')}</p>`}
 <div class="sec"><h3>${T('الموافقات','Consents')}</h3></div>
 ${tg('privacy',T('معالجة البيانات الصحية لتقديم الخدمة','Health data processing for the service'),T('مطلوبة لاستخدام التطبيق','Required to use the app'),1)}
 ${tg('share',T('مشاركة الروشتة مع الصيدليات اللي أختارها','Share prescriptions with pharmacies I choose'),T('كل طلب بيسألك تاني','Asked again on each order'))}
 ${tg('research',T('استخدام بيانات مجهّلة لتحسين الخدمة','Anonymised data to improve the service'),T('اختياري — مفيش استخدام للإعلانات','Optional — never used for ads'))}
 ${tg('marketing',T('رسايل تسويقية','Marketing messages'),T('اختياري','Optional'))}
 <div class="sec"><h3>${T('بياناتك','Your data')}</h3></div>
 <button class="li" data-a="exportData"><span class="tile">${ic('download')}</span><b class="grow" style="font-weight:500">${T('اطلب نسخة من بياناتك','Request a copy of your data')}</b></button>
 <button class="li" data-a="deleteAcc"><span class="tile" style="background:var(--redbg)">${ic('trash')}</span><span class="grow"><b style="font-weight:500;color:var(--red)">${T('احذف الحساب','Delete account')}</b><div class="small mut">${T('بعض السجلات الطبية بتتحفظ للمدة اللي القانون بيطلبها.','Some medical records are kept for the legally required period.')}</div></span></button>
 </div>`};

/* ---------- PT-39..41 Help, tickets, notifications ---------- */
SCR.help=()=>`${hd(T('المساعدة والدعم','Help & support'))}<div class="bd">
 <div class="note red" style="margin-bottom:16px">${ic('alert')}<span>${T('حالة طارئة؟ اتصل بالإسعاف على','Emergency? Call the ambulance on')} <b class="num">123</b>. ${T('الدعم مش بيقدّم تشخيص.','Support cannot give a diagnosis.')}</span></div>
 <label class="search">${ic('search')}<input id="hq" placeholder="${T('دوّر في الأسئلة','Search questions')}" aria-label="${T('بحث','Search')}"></label>
 <div id="faq" style="margin-top:6px">${FAQ.map(f=>`<details class="acc"><summary>${L(f.q)}${ic('chevron')}</summary><p>${L(f.a)}</p></details>`).join('')}</div>
 <div class="sec"><h3>${T('تذاكري','My tickets')}</h3><button class="link" data-a="newTicket">${T('تذكرة جديدة','New ticket')}</button></div>
 ${S.tickets.map(t=>`<button class="li" data-a="openTicket" data-id="${t.id}"><span class="tile">${ic('ticket')}</span><span class="grow"><b style="font-weight:500">${L(t.subj)}</b><div class="small mut num">${t.id} — ${t.about||''}</div></span><span class="pill ${t.status==='closed'?'grey':'amber'}">${t.status==='closed'?T('مقفولة','Closed'):T('مفتوحة','Open')}</span></button>`).join('')}
 </div>`;
AFTER.help=()=>{const i=$('#hq');i.addEventListener('input',()=>{const q=i.value.toLowerCase();document.querySelectorAll('#faq details').forEach((d,k)=>d.style.display=(L(FAQ[k].q)+L(FAQ[k].a)).toLowerCase().includes(q)?'':'none')})};
SCR.ticket=({id})=>{const t=S.tickets.find(x=>x.id===id);return `${hd(L(t.subj),{sub:t.id})}<div class="bd">${t.msgs.map(m=>`<div style="display:flex;justify-content:${m.me?'flex-start':'flex-end'};margin-bottom:10px"><div style="max-width:80%;padding:12px 14px;border-radius:18px;background:${m.me?'var(--deep)':'var(--soft)'};color:${m.me?'#fff':'var(--ink)'};font-size:14px">${esc(L(m.t))}</div></div>`).join('')}
 ${t.status!=='closed'?`<div class="note" style="margin-top:6px">${ic('clock')}<span>${T('فريق الدعم هيرد خلال 24 ساعة.','Support replies within 24 hours.')}</span></div>`:''}</div>`};
function ticketSheet(about){sheet(T('تذكرة جديدة','New ticket'),`<div class="field"><label>${T('بخصوص','About')}</label><div class="chips" id="tab">${[...S.appts.slice(0,2).map(a=>a.id),...S.orders.map(o=>o.id)].map((x,i)=>`<button class="chip ${(about?x===about:i===0)?'on':''}" data-a="tAbout" data-id="${x}">${x}</button>`).join('')}</div></div>
 <div class="field"><label for="tm">${T('المشكلة','What happened?')}</label><textarea id="tm" class="inp" placeholder="${T('اكتب التفاصيل','Describe the issue')}"></textarea></div>`,`<button class="btn" data-a="tSend">${T('ابعت التذكرة','Send ticket')}</button>`)}
SCR.notifs=()=>`${hd(T('الإشعارات','Notifications'),{right:`<button class="link" data-a="readAll" style="padding:0 8px">${T('قراءة الكل','Mark all read')}</button>`})}<div class="bd">
 ${S.notifs.map(n=>`<button class="notif ${n.unread?'unread':''}" data-a="openNotif" data-id="${n.id}"><span class="tile">${ic(n.ic)}</span><span class="grow"><b>${L(n.t)}</b><div class="small mut">${L(n.b)}</div><div class="tiny mut">${rel(n.at)} ${ftime(n.at)}</div></span></button>`).join('')||empty('bell',T('مفيش إشعارات','No notifications'),T('هنبلغك بالمواعيد والنتايج والطلبات هنا.','Appointments, results and orders show up here.'))}
 <div class="note" style="margin-top:14px">${ic('lock')}<span>${T('الإشعارات مش بتعرض أسماء أدوية أو تشخيص على شاشة القفل.','Notifications never show medicine names or diagnoses on the lock screen.')}</span></div></div>`;
SCR.rateVisit=({id})=>{const a=S.appts.find(x=>x.id===id);const d=doc(a.doc);return `${hd(T('قيّم الزيارة','Rate your visit'))}<div class="bd"><div style="text-align:center;padding-top:10px">${av(d,'lg')}<h2 class="h3" style="margin-top:12px">${L(d.name)}</h2><p class="small mut">${fdate(a.start)}</p>
 <div class="rate">${[1,2,3,4,5].map(n=>`<button data-a="stars" data-id="${n}" class="${(VID.rate||0)>=n?'on':''}" aria-label="${n}">${ic('star')}</button>`).join('')}</div></div>
 <div class="field"><label for="rv">${T('تعليقك (اختياري)','Comment (optional)')}</label><textarea id="rv" class="inp" placeholder="${T('إيه اللي عجبك أو محتاج يتحسن؟','What went well or could be better?')}"></textarea></div>
 <div class="note">${ic('info')}<span>${T('التقييم بيظهر باسم مختصر، وبنراجعه ضد الإساءة.','Shown with initials only and moderated for abuse.')}</span></div></div>
 <div class="ft"><button class="btn" data-a="rateSend" data-id="${id}" ${VID.rate?'':'disabled'}>${T('ابعت التقييم','Send rating')}</button></div>`};
