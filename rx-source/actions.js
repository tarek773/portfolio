/* ---------- Actions ---------- */
const needAuth=fn=>(...a)=>{if(!S.authed){sheet(T('سجّل دخولك الأول','Sign in first'),`<p class="mut" style="margin-top:0">${T('الحجز والروشتات والنتايج محتاجين حساب علشان نحافظ على ملفك الطبي.','Booking, prescriptions and results need an account to keep your medical file safe.')}</p>`,`<button class="btn" data-a="authStart">${T('سجّل برقم موبايلك','Sign in with your phone')}</button>`);return}fn(...a)};
let FREL='child',TABOUT=null;
const ACT={
 noop(){},
 skipSplash(){clearTimeout(splT);replace(S.authed?'home':'welcome')},
 openFilters(){SQ.spec='';go('results');filtersSheet()},
 allDocs(){SQ.spec='';go('results')},back(){back()},closeSheet(){closeSheet()},go(e){go(e.id)},
 tab(e){if(!S.authed&&e.id!=='home'){ACT.authStart();return}closeSheet();reset(e.id)},
 lang(){S.lang=S.lang==='en'?'ar':'en';rerender()},
 setLang(e){S.lang=e.id;rerender()},
 /* auth */
 authStart(){closeSheet();AUTH={phone:'',name:'',area:'',terms:false,privacy:false,mkt:false,gps:false};go('phone')},
 browse(){S.authed=false;reset('home')},
 sendOtp(){const v=AUTH.phone;if(!/^01[0125]\d{8}$/.test(v)){$('#ph').classList.add('err');$('#pherr').textContent=T('اكتب رقم موبايل مصري صحيح من 11 رقم يبدأ بـ 01','Enter a valid 11-digit Egyptian mobile starting with 01');return}if(offlineGuard())return;busy($('.ft .btn'),700,()=>go('otp'))},
 resend(){toast(T('بعتنا كود جديد','New code sent'));AFTER.otp()},
 gps(){AUTH.gps=true;AUTH.area='nasr';rerenderKeep()},
 pickArea(e){AUTH.area=e.id;AUTH.gps=false;rerenderKeep()},
 authCheck(e){AUTH[e.id]=!AUTH[e.id];rerenderKeep()},
 finishAuth(){S.authed=true;S.user.name={ar:AUTH.name.trim(),en:AUTH.name.trim()};S.user.phone=AUTH.phone;S.user.area=AUTH.area;S.consents.marketing=AUTH.mkt;reset('home');toast(T('أهلًا بيك يا ','Welcome, ')+firstName())},
 logout(){sheet(T('تسجيل الخروج؟','Sign out?'),`<p class="mut" style="margin-top:0">${T('بياناتك هتفضل محفوظة في حسابك.','Your data stays safe in your account.')}</p>`,`<button class="btn danger" data-a="logoutDo">${T('سجّل خروج','Sign out')}</button>`)},
 logoutDo(){S.authed=false;reset('splash')},
 pickLoc(){sheet(T('موقعك','Your location'),AREAS.map(a=>`<button class="radio ${S.user.area===a.id?'on':''}" data-a="setArea" data-id="${a.id}"><span class="dot"></span>${L(a)}</button>`).join(''))},
 setArea(e){S.user.area=e.id;closeSheet();rerender()},
 notifs:needAuth(()=>go('notifs')),
 /* search & doctors */
 openSearch(){closeSheet();go('search')},
 specResults(e){SQ.spec=e.id;go('results')},
 openVideoDocs(){SQ.spec='';SQ.f.type='video';go('results')},
 openDoc(e){go('doctor',{id:e.id})},
 sort(e){SQ.sort=e.id;rerender()},
 filters(){filtersSheet()},
 fset(e){SQ.f[e.k]=e.k==='max'?Number(e.v):e.v;filtersSheet()},
 ftog(e){SQ.f[e.k]=!SQ.f[e.k];filtersSheet()},
 applyFilters(){closeSheet();rerender()},
 clearFilters(){SQ.f={type:'',ins:false,today:false,max:0,gender:'',lang:''};closeSheet();rerender()},
 shareDoc(){toast(T('اتنسخ رابط ملف الطبيب','Doctor profile link copied'),'link')},
 btype(e){B.type=e.id;B.slot=null;rerender()},bbranch(e){B.branch=+e.id;rerender()},
 bday(e){B.day=e.id;B.slot=null;rerender()},bslot(e){B.slot=e.id;rerender()},
 bookNext:needAuth(()=>{if(offlineGuard())return;
  if(S.demo.slotTaken&&!B.slotRetry){B.slotRetry=true;const d=doc(B.doc);const alt=slotsFor(d,new Date(B.day)).filter(s=>!s.taken&&s.iso!==B.slot).slice(0,3);
   sheet(T('الميعاد ده اتحجز','That time was just booked'),`<p class="mut" style="margin-top:0">${T('حد تاني أكّد نفس الميعاد قبلك بلحظات. مفيش أي مبلغ اتخصم. دي أقرب مواعيد متاحة:','Someone confirmed the same time moments before you. Nothing was charged. Nearest free times:')}</p><div class="slots">${alt.map(s=>`<button class="slot num" data-a="altSlot" data-id="${s.iso}">${ftime(s.iso)}</button>`).join('')}</div>`);return}
  if(B.reschedule){const old=S.appts.find(a=>a.id===B.reschedule);const n={...old,id:uid('BK'),start:B.slot,linked:old.id,status:'confirmed'};old.status='cancelled';old.note='rescheduled';S.appts.push(n);B={};reset('appts');go('appt',{id:n.id});toast(T('الموعد اتغيّر والميعاد القديم اتلغى','Rescheduled — the old time was released'));return}
  B.holdUntil=Date.now()+5*60000;B.ins=null;go('bpatient')}),
 altSlot(e){B.slot=e.id;closeSheet();rerender();toast(T('اخترنا الميعاد الجديد — كمّل الحجز','New time selected — continue'),'clock')},
 bpat(e){B.patient=e.id;rerender()},
 insCheck(){if(offlineGuard())return;B.ins='checking';rerender();setTimeout(()=>{B.ins=S.demo.insDenied?'denied':'eligible';if(cur().name==='bsummary')rerender()},1300)},
 insOff(){B.ins=null;rerender()},insCash(){B.ins='cash';rerender()},
 toPay(){go('bpay')},bpaym(e){B.pay=e.id;rerender()},
 payNow(e,el){if(offlineGuard())return;busy(el,1500,()=>{if(S.demo.payFail&&B.pay!=='clinic'&&!B.failed){B.failed=true;go('bdone',{fail:true});return}const p=bPrices();const a={id:uid('BK'),doc:B.doc,branch:B.branch,type:B.type,patient:B.patient,start:B.slot,status:'confirmed',price:B.pay==='clinic'?p.you-p.fee:p.you,pay:B.pay};S.appts.push(a);
   S.notifs.unshift({id:uid('n'),ic:'calendar',t:{ar:'حجزك اتأكد',en:'Booking confirmed'},b:{ar:'تفاصيل الموعد في مواعيدي.',en:'Details are in My appointments.'},at:new Date().toISOString(),unread:true,go:['appt',{id:a.id}]});B={};stack=[{name:'home',p:{}}];go('bdone',{id:a.id})})},
 payRetry(){B.failed=true;back()},payChange(){B.pay=null;back()},
 /* appointments */
 apptTab(e){APPT_TAB=e.id;rerender()},
 openAppt:needAuth(e=>go('appt',{id:e.id})),
 apptFromDone(e){reset('appts');go('appt',{id:e.id})},
 toastDir(){toast(T('بيفتح الخريطة في التطبيق النهائي','Opens maps in the full app'),'map')},
 cancelAppt(e){CANCEL_R='';cancelSheet(e.id)},
 cReason(e){CANCEL_R=e.id;cancelSheet(e.x)},
 cancelDo(e){if(offlineGuard())return;const a=S.appts.find(x=>x.id===e.id);const free=(new Date(a.start)-Date.now())/36e5>6;a.status='cancelled';if(a.pay!=='clinic'&&a.price&&free)a.refund=a.price;closeSheet();rerender();toast(T('الموعد اتلغى','Appointment cancelled'))},
 resched(e){const a=S.appts.find(x=>x.id===e.id);B={doc:a.doc,branch:a.branch,type:a.type,day:null,slot:null,patient:a.patient,reschedule:a.id};go('doctor',{id:a.doc});toast(T('اختار الميعاد الجديد','Pick the new time'),'calendar')},
 rate(e){VID.rate=0;go('rateVisit',{id:e.id})},
 stars(e){VID.rate=+e.id;rerender()},
 rateSend(e){const a=S.appts.find(x=>x.id===e.id);a.rated=true;back();toast(T('شكرًا على تقييمك','Thanks for your rating'),'star')},
 /* health */
 hmem(e){HMEM=e.id;rerender()},htab(e){HTAB=e.id;rerender()},
 openVisit:needAuth(e=>go('visit',{id:e.id})),
 openRx:needAuth(e=>go('rx',{id:e.id})),
 editAllergy(){sheet(T('إضافة لملفك','Add to your file'),`<div class="seg"><button class="on">${T('حساسية','Allergy')}</button><button>${T('دواء حالي','Current medicine')}</button></div><div class="field"><label for="alx">${T('الاسم','Name')}</label><input id="alx" class="inp" placeholder="${T('مثلًا: أسبرين','e.g. Aspirin')}"></div><div class="note">${ic('info')}<span>${T('هيتسجل إن المصدر «أنت»، والطبيب يقدر يأكده في الزيارة.','Recorded with “you” as the source; your doctor can confirm it at a visit.')}</span></div>`,`<button class="btn" data-a="allergySave">${T('احفظ','Save')}</button>`)},
 allergySave(){closeSheet();toast(T('اتضاف لملفك','Added to your file'))},
 openReminders:needAuth(()=>go('reminders')),
 rxRemind(e){const r=S.rxs.find(x=>x.id===e.id);r.items.forEach(k=>S.reminders[k]={on:true,times:MEDS[k].times});go('reminders');toast(T('فعّلنا التذكيرات حسب تعليمات الطبيب','Reminders set from the doctor\'s instructions'),'alarm')},
 remTog(e){const k=e.id;S.reminders[k]=S.reminders[k]||{times:MEDS[k].times};S.reminders[k].on=!S.reminders[k].on;rerender()},
 take(e){S.taken[e.id]='take';rerender()},skip(e){S.taken[e.id]='skip';rerender()},
 dose(e){const k=e.id;const now=new Date();const t=S.reminders[k].times.find(x=>{const [h,m]=x.split(':');const d=new Date();d.setHours(h,m);return d>=now})||S.reminders[k].times[0];S.taken[k+t]='take';toast(T('اتسجّل — هنفكّرك بالجرعة الجاية','Logged — we will remind you of the next dose'),'alarm')},
 shareItem(e){const id=e.id;sheet(T('شارك مع طبيب','Share with a doctor'),`<p class="small mut" style="margin-top:0">${T('الطبيب هيقدر يشوفها بس للمدة اللي تختارها، وتقدر تلغي في أي وقت.','The doctor can view it only for the period you pick; revoke any time.')}</p>
  ${[DOCTORS[0],DOCTORS[1],DOCTORS[6]].map((d,i)=>`<button class="radio ${i===0?'on':''}" data-a="shDoc" data-id="${d.id}">${av(d,'sm')}<span class="grow"><b>${L(d.name)}</b><div class="small mut">${L(spec(d.spec))}</div></span><span class="dot"></span></button>`).join('')}
  <p class="small mut">${T('المدة','For')}</p><div class="chips">${[[1,T('24 ساعة','24 hours')],[7,T('7 أيام','7 days')],[30,T('30 يوم','30 days')]].map(([n,l],i)=>`<button class="chip ${i===1?'on':''}" data-a="shDur" data-id="${n}">${l}</button>`).join('')}</div>`,`<button class="btn" data-a="shDo" data-id="${id}">${T('شارك','Share')}</button>`);SH={doc:'d1',dur:7}},
 shDoc(e){SH.doc=e.id;document.querySelectorAll('#sh .radio').forEach(b=>b.classList.toggle('on',b.dataset.id===e.id))},
 shDur(e){SH.dur=+e.id;document.querySelectorAll('#sh .chip').forEach(b=>b.classList.toggle('on',b.dataset.id===e.id))},
 shDo(e){const u=new Date();u.setDate(u.getDate()+SH.dur);S.shares.push({id:uid('SH'),what:e.id,to:SH.doc,until:u.toISOString()});closeSheet();rerender();toast(T('اتشاركت مع ','Shared with ')+L(doc(SH.doc).name),'share')},
 revoke(e){S.shares=S.shares.filter(s=>s.id!==e.id);rerender();toast(T('المشاركة اتلغت','Access revoked'),'lock')},
 dl(){toast(T('تنزيل PDF — بيشتغل في التطبيق النهائي','PDF download — works in the full app'),'download')},
 /* pharmacy */
 openPharmacy:needAuth(()=>{O={items:[],cart:{}};const r=S.rxs.find(x=>x.status==='issued');if(r){O.rx=r.id;O.items=[...r.items].filter(k=>r.fill[k]!=='filled')}PTAB='rx';go('pharmacy')}),
 orderFromRx:needAuth(e=>{const r=S.rxs.find(x=>x.id===e.id);O={rx:r.id,items:r.items.filter(k=>r.fill[k]!=='filled'),cart:{}};PTAB='rx';go('pharmacy')}),
 ptab(e){PTAB=e.id;if(e.id==='otc'){O.rx=null}else{const r=S.rxs[0];O.rx=r.id;O.items=[...r.items]}rerender()},
 oRx(e){O.rx=e.id;O.items=[...S.rxs.find(r=>r.id===e.id).items];rerender()},
 oItem(e){O.items=O.items.includes(e.id)?O.items.filter(x=>x!==e.id):[...O.items,e.id];rerender()},
 cart(e){O.cart=O.cart||{};O.cart[e.id]=Math.max(0,(O.cart[e.id]||0)+(+e.d));if(!O.cart[e.id])delete O.cart[e.id];const q=$('#otcq')?.value||'';$('#otcl').innerHTML=otcList(q);const b=$('.ft .btn');const n=Object.values(O.cart).reduce((a,b)=>a+b,0);b.disabled=!n;b.textContent=T('كمّل','Continue')+(n?` (${n})`:'')},
 uploadRx(){sheet(T('روشتة خارجية','Outside prescription'),`<div class="empty" style="padding:20px 0"><span class="tile">${ic('upload')}</span><h4>${T('صوّر الروشتة أو اختار صورة','Take or choose a photo')}</h4><p>${T('الصيدلي هيراجعها ويتأكد منها قبل أي عرض سعر. الروشتات الممسوحة أو الناقصة بترجع لك.','A pharmacist verifies it before any quote. Unclear or incomplete ones are returned to you.')}</p></div><label class="btn out" style="cursor:pointer">${ic('upload')}${T('اختار صورة','Choose a photo')}<input type="file" accept="image/*" hidden data-up="1"></label>`)},
 oNext(){if(!O.addr)O.addr=S.addresses[0]?.id;if(PTAB==='otc')O.rx=null;go('paddress')},
 oAddr(e){O.addr=e.id;rerender()},oIns(){O.ins=!O.ins;rerender()},oConsent(){O.consent=!O.consent;rerender()},
 oQuote(){if(offlineGuard())return;O.reqAt=Date.now();O.offer=null;go('poffers')},
 osort(e){OSORT=e.id;rerender()},
 oPick(e){const o=offers().find(x=>x.id===e.id);if(o.have<o.all){sheet(T('العرض ده ناقص صنف','This offer is missing an item'),`<p class="mut" style="margin-top:0">${L(o.name)} ${T('عندها','has')} ${o.have} ${T('من','of')} ${o.all}. ${T('الناقص:','Missing:')} <b dir="ltr">${o.lines.filter(l=>!l.ok).map(l=>l.name).join(', ')}</b></p><p class="small mut">${T('مفيش بديل تلقائي. تقدر تكمّل بطلب جزئي والناقص يفضل في روشتتك، أو تختار صيدلية تانية.','No automatic substitute. Continue with a partial order and keep the missing item on your prescription, or pick another pharmacy.')}</p>`,`<button class="btn" data-a="oPartial" data-id="${o.id}">${T('موافق على طلب جزئي','Accept partial order')}</button><button class="btn sec2" data-a="closeSheet">${T('اختار صيدلية تانية','Pick another pharmacy')}</button>`);return}O.offer=e.id;rerender()},
 oPartial(e){O.offer=e.id;O.partial=true;closeSheet();rerender()},
 oSelect(){if(S.demo.offerExpired&&!O.expShown){O.expShown=true;sheet(T('العرض انتهت صلاحيته','This offer has expired'),`<p class="mut" style="margin-top:0">${T('الصيدلية حدّثت أسعارها. مش هنأكد أو ندفع على عرض منتهي.','The pharmacy updated its prices. We never confirm or charge on an expired offer.')}</p>`,`<button class="btn" data-a="oRefresh">${ic('refresh')}${T('اطلب عروض جديدة','Request fresh offers')}</button>`);return}O.pay=null;go('porder')},
 oRefresh(){closeSheet();O.reqAt=Date.now();O.offer=null;replace('poffers')},
 oPay(e){O.pay=e.id;rerender()},
 oConfirm(e,el){if(offlineGuard())return;const o=offers().find(x=>x.id===O.offer);busy(el,1200,()=>{const ord={id:uid('OR'),rx:O.rx,items:O.items,pharm:o.id,total:o.total,status:'review',pay:O.pay,updated:new Date().toISOString()};S.orders.unshift(ord);stack=[{name:'home',p:{}}];go('order',{id:ord.id});toast(T('طلبك وصل للصيدلية','Your order reached the pharmacy'))})},
 openOrder:needAuth(e=>go('order',{id:e.id})),
 rateOrder(){toast(T('شكرًا على تقييمك','Thanks for your rating'),'star')},
 addAddr(){addrSheet()},
 addrSave(){const l=$('#al').value.trim(),t=$('#at').value.trim();if(!l||!t){toast(T('اكتب اسم العنوان والتفاصيل','Add a label and the details'),'alert');return}const a={id:uid('a'),label:{ar:l,en:l},text:{ar:t,en:t}};S.addresses.push(a);if(O)O.addr=a.id;closeSheet();rerender()},
 delAddr(e){S.addresses=S.addresses.filter(a=>a.id!==e.id);rerender()},
 /* diagnostics */
 openDx:needAuth(()=>{X={tests:[],center:null,mode:'center',day:null,slot:null,patient:'me',pay:'center'};const open=S.refs.filter(r=>r.status==='open');DXTAB=open.length?'ref':'all';X.tests=open.map(r=>r.test);go('dx')}),
 bookRef:needAuth(e=>{X={tests:[e.id],center:null,mode:'center',day:null,slot:null,patient:'me',pay:'center'};DXTAB='ref';go('dx')}),
 dxFromSearch(e){ACT.openDx();X.tests=[e.id];DXTAB='all';rerender()},
 dxtab(e){DXTAB=e.id;rerender()},
 xTest(e){X.tests=X.tests.includes(e.id)?X.tests.filter(x=>x!==e.id):[...X.tests,e.id];const s=$('#dxq');if(s){const v=s.value;rerender();$('#dxq').value=v;$('#dxl').innerHTML=dxList(v)}else rerender()},
 xCenters(){go('centers')},openCenter(e){X.slot=null;X.day=null;go('center',{id:e.id})},
 xMode(e){X.mode=e.id;rerender()},xDay(e){X.day=e.id;X.slot=null;rerender()},xSlot(e){X.slot=e.id;rerender()},xPat(e){X.patient=e.id;rerender()},xPay(e){X.pay=e.id;rerender()},
 xBook(e,el){if(offlineGuard())return;busy(el,1000,()=>{const c=center(X.center);const b={id:uid('DX'),tests:[...X.tests],center:X.center,patient:X.patient,start:X.slot,status:'booked',mode:X.mode,price:cPrice(c)+(X.mode==='home'?75:0),pay:X.pay};S.dx.push(b);X.tests.forEach(t=>{const r=S.refs.find(x=>x.test===t&&x.status==='open');if(r)r.status='booked'});stack=[{name:'home',p:{}}];go('xdone',{id:b.id})})},
 openResult:needAuth(e=>go('result',{id:e.id})),
 /* video */
 vStart(e){VID={};go('vcheck',{id:e.id})},
 vConsent(){VID.consent=!VID.consent;rerender()},
 vWait(e){replace('vwait',{id:e.id})},
 vLeave(){clearInterval(vwT);back()},
 vMic(){VID.mic=VID.mic===false;rerender()},vCam(){VID.cam=VID.cam===false;rerender()},
 vReconnect(){VID.drop=false;rerender();toast(T('رجعت للجلسة','Reconnected'),'video')},
 vEnd(e){clearInterval(vsT);VID.rate=0;replace('vdone',{id:e.id})},
 vFinish(e){const a=S.appts.find(x=>x.id===e.id);a.status='completed';a.rated=!!VID.rate;reset('appts');toast(T('الملخص هيوصلك قريب','Summary coming soon'),'video')},
 /* account */
 saveMe(){const n=$('#un').value.trim();if(n)S.user.name={ar:n,en:n};S.user.email=$('#ue').value.trim();back();toast(T('اتحفظ','Saved'))},
 addFamily(){FREL='child';famSheet()},
 frel(e){FREL=e.id;document.querySelectorAll('#frel .chip').forEach(c=>c.classList.toggle('on',c.dataset.id===e.id))},
 noopUp(){toast(T('اتّرفع المستند للمراجعة','Document uploaded for review'),'upload')},
 famSave(){const n=$('#fn').value.trim();if(!n){toast(T('اكتب الاسم','Enter a name'),'alert');return}const rel={child:{ar:'ابن/بنت',en:'Child'},parent:{ar:'والد/والدة',en:'Parent'},spouse:{ar:'زوج/زوجة',en:'Spouse'}}[FREL];S.family.push({id:uid('f'),name:{ar:n,en:n},rel,status:FREL==='child'?'pending':'verified'});closeSheet();rerender();toast(FREL==='child'?T('اتضاف — التحقق قيد المراجعة','Added — verification under review'):T('اتضاف','Added'))},
 pref(e){S.prefs[e.id]=!S.prefs[e.id];rerender()},
 consent(e){S.consents[e.id]=!S.consents[e.id];rerender()},
 noopLock(){toast(T('الموافقة دي مطلوبة لتشغيل الخدمة','This consent is required for the service'),'lock')},
 exportData(){toast(T('هنبعتلك نسخة من بياناتك خلال 72 ساعة','We will send a copy of your data within 72 hours'),'download')},
 deleteAcc(){sheet(T('حذف الحساب','Delete account'),`<div class="note red">${ic('alert')}<span>${T('هيتمسح حسابك ومشاركاتك. السجلات الطبية اللي القانون بيلزم بحفظها هتفضل محفوظة للمدة المطلوبة بس.','Your account and shares will be deleted. Records the law requires us to keep are retained only for that period.')}</span></div>`,`<button class="btn danger" data-a="closeSheet">${T('اطلب حذف الحساب','Request deletion')}</button>`)},
 toastSoon(){toast(T('صوّر كارت التأمين أو اكتب رقم العضوية — في التطبيق النهائي','Scan your card or enter your member number — in the full app'),'shield')},
 openTicket(e){go('ticket',{id:e.id})},
 newTicket(e){TABOUT=e.id||null;ticketSheet(e.id)},
 tAbout(e){TABOUT=e.id;document.querySelectorAll('#tab .chip').forEach(c=>c.classList.toggle('on',c.dataset.id===e.id))},
 tSend(){const m=$('#tm').value.trim();if(!m){toast(T('اكتب المشكلة الأول','Describe the issue first'),'alert');return}const t={id:uid('T'),subj:{ar:'مشكلة في '+(TABOUT||'الخدمة'),en:'Issue with '+(TABOUT||'service')},about:TABOUT||'',status:'open',at:new Date().toISOString(),msgs:[{me:true,t:{ar:m,en:m}}]};S.tickets.unshift(t);closeSheet();go('ticket',{id:t.id});toast(T('التذكرة اتبعتت','Ticket sent'),'ticket')},
 readAll(){S.notifs.forEach(n=>n.unread=false);rerender()},
 openNotif(e){const n=S.notifs.find(x=>x.id===e.id);n.unread=false;go(n.go[0],n.go[1])},
 /* demo panel */
 demo(){openDemo()},demoTog(e){S.demo[e.id]=!S.demo[e.id];save();openDemo();render('')},
 demoReset(){const l=S.lang;S=seed();S.lang=l;S.authed=true;B={};O={};X={tests:[]};closeDemo();reset('home');toast(T('الديمو رجع من الأول','Demo reset'),'refresh')},
 demoFresh(){const l=S.lang;S=seed();S.lang=l;S.authed=true;S.appts=[];S.visits={};S.rxs=[];S.refs=[];S.dx=[];S.results=[];S.orders=[];S.reminders={};S.shares=[];S.notifs=[];S.tickets=[];S.family=[{id:'me',self:true}];closeDemo();reset('home')},
 demoWelcome(){S.authed=false;closeDemo();reset('splash')},closeDemo(){closeDemo()},
 jump(e){closeDemo();if(e.id!=='welcome')S.authed=true;const m={welcome:()=>{S.authed=false;reset('splash')},home:()=>reset('home'),doctor:()=>{reset('home');go('doctor',{id:'d1'})},specs:()=>{reset('home');go('specs')},appts:()=>reset('appts'),book:()=>{reset('home');SQ.spec='internal';go('results')},rx:()=>{reset('home');go('rx',{id:'RX-1187'})},result:()=>{reset('home');go('result',{id:'R-5521'})},video:()=>{reset('appts');VID={};go('vcheck',{id:'BK-24902'})}};
  const v=S.appts.find(a=>a.id==='BK-24902');if(e.id==='video'&&v)v.status='confirmed';m[e.id]()}
};
let SH={doc:'d1',dur:7};
function rerenderKeep(){const a=document.activeElement?.id;const v=a&&$('#'+a)?.value;rerender();if(a&&$('#'+a)){$('#'+a).focus()}}

/* ---------- Demo panel ---------- */
function openDemo(){let w=document.getElementById('demo');if(!w){w=document.createElement('div');w.id='demo';document.body.appendChild(w)}const d=S.demo;
 const tg=(k,t,s)=>`<button class="check ${d[k]?'on':''}" data-a="demoTog" data-id="${k}" style="align-items:center"><span class="grow"><b style="font-weight:500">${t}</b><div class="small mut">${s}</div></span><span class="toggle"></span></button>`;
 w.innerHTML=`<div class="demo" dir="${S.lang==='en'?'ltr':'rtl'}" role="dialog" aria-label="Demo"><div class="row" style="justify-content:space-between"><h3>${T('سيناريوهات العرض','Demo scenarios')}</h3><button class="ib" data-a="closeDemo" aria-label="${T('إغلاق','Close')}">${ic('close')}</button></div>
 <p class="small mut" style="margin:4px 0 0">${T('شغّل حالة استثنائية علشان توريها جوه التطبيق.','Switch on an edge case to show it inside the app.')}</p>
 <div class="grp">${T('حالات استثنائية','Edge cases')}</div>
 ${tg('slotTaken',T('الميعاد اتحجز','Slot just taken'),T('عند الضغط على احجز','When tapping Book'))}${tg('payFail',T('الدفع يفشل','Payment fails'),T('مرة واحدة بالكارت أو المحفظة','Once, by card or wallet'))}${tg('insDenied',T('التأمين يرفض','Insurance declines'),T('عند التحقق من الأهلية','On eligibility check'))}${tg('offerExpired',T('عرض الصيدلية ينتهي','Pharmacy offer expires'),T('عند اختيار العرض','When choosing an offer'))}${tg('videoDrop',T('انقطاع الفيديو','Video drops'),T('بعد 5 ثواني من الجلسة','5 seconds into the call'))}${tg('offline',T('من غير إنترنت','Offline'),T('شريط تنبيه ومنع الإرسال','Banner and blocked submits'))}
 <div class="grp">${T('البيانات','Data')}</div>
 <button class="li" data-a="demoFresh">${ic('user')}<span class="grow">${T('حساب جديد (حالات فاضية)','New account (empty states)')}</span></button>
 <button class="li" data-a="demoWelcome">${ic('home')}<span class="grow">${T('ابدأ من شاشة الترحيب','Start from welcome')}</span></button>
 <button class="li" data-a="demoReset">${ic('refresh')}<span class="grow">${T('إعادة الديمو','Reset demo')}</span></button></div>`}
function closeDemo(){const w=document.getElementById('demo');if(w)w.remove()}

/* ---------- Side panel ---------- */
function sideSync(){const s=document.getElementById('side');if(!s)return;document.querySelector('.stage').dir=S.lang==='en'?'ltr':'rtl';
 const j=[['welcome','home',T('البداية والتسجيل','Welcome & sign-up'),T('رقم موبايل، كود، موافقات','Phone, code, consents')],['home','health',T('الرئيسية ورحلة العلاج','Home & care journey'),T('الحلقة اللي بتربط الخدمات','The thread that ties services')],['book','doctor',T('حجز دكتور','Book a doctor'),T('بحث، ميعاد، تأمين، دفع','Search, slot, insurance, pay')],['rx','rx',T('الروشتة ← الصيدليات','Prescription → pharmacies'),T('مقارنة عروض وتتبّع','Compare offers and track')],['result','lab',T('نتيجة تحليل','Lab result'),T('عرض ومشاركة بصلاحية','View and share with consent')],['video','video',T('استشارة فيديو','Video consult'),T('تجهيز، انتظار، جلسة','Check, wait, session')]];
 s.innerHTML=`<img class="logo" src="${LOGO_T}" alt="Rx"><h1>${T('نسخة المريض','Patient app')}</h1><p>${T('نموذج تفاعلي كامل: كل الشاشات شغالة ببيانات وهمية، والتجربة بتتحفظ في المتصفح.','A fully interactive prototype: every screen works with sample data, saved in this browser.')}</p>
 <div class="jumps">${j.map(([k,i,t,s])=>`<button class="jump" data-a="jump" data-id="${k}">${ic(i)}<span><b style="font-weight:500">${t}</b><small>${s}</small></span></button>`).join('')}</div>
 <div class="side-foot"><button class="ghost" data-a="lang">${S.lang==='en'?'العربية':'English'}</button><button class="ghost" data-a="demoReset">${T('إعادة الديمو','Reset demo')}</button></div>`}

/* ---------- Boot ---------- */
document.addEventListener('click',ev=>{const el=ev.target.closest('[data-a]');if(!el||el.disabled)return;const f=ACT[el.dataset.a];if(f){ev.preventDefault();f(el.dataset,el)}});
document.addEventListener('change',ev=>{if(ev.target.dataset.up){closeSheet();toast(T('اتبعتت للصيدلي يراجعها','Sent for pharmacist review'),'upload')}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){if(document.getElementById('sh'))closeSheet();else if(document.getElementById('demo'))closeDemo()}});
setInterval(()=>{document.querySelectorAll('[data-cd]').forEach(e=>{const ms=+e.dataset.cd-Date.now();if(ms<=0){e.textContent='0:00';if(cur().name==='bsummary'&&!e.dataset.done){e.dataset.done=1;rerender()}return}const s=Math.ceil(ms/1000);e.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')});
 const c=document.getElementById('clk');if(c){const d=new Date();c.textContent=d.getHours()%12||12;c.textContent+=':'+String(d.getMinutes()).padStart(2,'0')}},1000);
let taps=0,tapT;document.querySelector('.sb').addEventListener('click',()=>{taps++;clearTimeout(tapT);tapT=setTimeout(()=>taps=0,600);if(taps>=3){taps=0;openDemo()}});
stack=[{name:'splash',p:{}}];render('fade');

window.addEventListener('message',e=>{const d=e.data;if(e.origin===location.origin&&d&&d.rx==='jump'&&typeof d.id==='string')try{ACT.jump({id:d.id})}catch(_){}});
