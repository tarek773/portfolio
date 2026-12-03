/* ---------- Catalog (fictional sample data for the prototype) ---------- */
const SPECS=[
 {id:'internal',ar:'باطنة',en:'Internal medicine',ic:'doctor'},
 {id:'cardio',ar:'قلب وأوعية',en:'Cardiology',ic:'heart'},
 {id:'peds',ar:'أطفال',en:'Pediatrics',ic:'baby'},
 {id:'derma',ar:'جلدية',en:'Dermatology',ic:'sparkle'},
 {id:'dent',ar:'أسنان',en:'Dentistry',ic:'tooth'},
 {id:'ortho',ar:'عظام',en:'Orthopedics',ic:'bone'},
 {id:'eye',ar:'عيون',en:'Ophthalmology',ic:'eyeSpec'},
 {id:'neuro',ar:'مخ وأعصاب',en:'Neurology',ic:'brain'},
 {id:'gyn',ar:'نسا وتوليد',en:'Obstetrics & gynecology',ic:'female'},
 {id:'ent',ar:'أنف وأذن وحنجرة',en:'ENT',ic:'ear'},
 {id:'psych',ar:'نفسية',en:'Psychiatry',ic:'mind'},
 {id:'endo',ar:'سكر وغدد صماء',en:'Diabetes & endocrinology',ic:'drop'},
 {id:'chest',ar:'صدر وجهاز تنفسي',en:'Chest & respiratory',ic:'lungs'},
 {id:'uro',ar:'مسالك بولية',en:'Urology',ic:'kidney'},
 {id:'nephro',ar:'كلى',en:'Nephrology',ic:'kidney'},
 {id:'gastro',ar:'جهاز هضمي وكبد',en:'Gastroenterology & hepatology',ic:'stomach'},
 {id:'surg',ar:'جراحة عامة',en:'General surgery',ic:'scalpel'},
 {id:'rheum',ar:'روماتيزم ومفاصل',en:'Rheumatology',ic:'hand'},
 {id:'physio',ar:'علاج طبيعي',en:'Physiotherapy',ic:'run'},
 {id:'nutri',ar:'تغذية علاجية',en:'Clinical nutrition',ic:'apple'},
 {id:'onco',ar:'أورام',en:'Oncology',ic:'awareness'},
 {id:'vasc',ar:'جراحة أوعية دموية',en:'Vascular surgery',ic:'vitals'},
 {id:'plastic',ar:'جراحة تجميل',en:'Plastic surgery',ic:'sparkle'},
 {id:'hema',ar:'أمراض الدم',en:'Hematology',ic:'drop'},
 {id:'allergy',ar:'حساسية ومناعة',en:'Allergy & immunology',ic:'allergy'},
 {id:'speech',ar:'تخاطب وسمعيات',en:'Speech & audiology',ic:'speech'},
 {id:'geri',ar:'طب المسنين',en:'Geriatrics',ic:'elder'},
 {id:'family',ar:'طب الأسرة',en:'Family medicine',ic:'family'}];
const AREAS=[
 {id:'nasr',ar:'مدينة نصر',en:'Nasr City'},{id:'helio',ar:'مصر الجديدة',en:'Heliopolis'},
 {id:'maadi',ar:'المعادي',en:'Maadi'},{id:'newcairo',ar:'التجمع الخامس',en:'New Cairo'},
 {id:'zayed',ar:'الشيخ زايد',en:'Sheikh Zayed'},{id:'dokki',ar:'الدقي',en:'Dokki'}];
const VTYPES={
 visit:{ar:'كشف',en:'Consultation',ic:'doctor'},
 followup:{ar:'إعادة',en:'Follow-up',ic:'history'},
 video:{ar:'فيديو',en:'Video',ic:'video'},
 urgent:{ar:'مستعجل',en:'Urgent',ic:'urgent'}};
const D=(o)=>o;
const DOCTORS=[
 D({id:'d1',name:{ar:'د. منى عادل',en:'Dr. Mona Adel'},spec:'internal',c:'#06304F',g:'f',
  title:{ar:'استشاري الباطنة والسكر',en:'Consultant, internal medicine & diabetes'},
  degree:{ar:'دكتوراه الباطنة — طب القاهرة',en:'MD Internal Medicine — Cairo University'},
  years:15,rating:4.9,reviews:312,ins:true,langs:['ar','en'],work:[0,1,2,3,4,6],hours:[17,21],
  prices:{visit:450,followup:0,video:350,urgent:700},followDays:14,
  branches:[{ar:'مدينة نصر — شارع عباس العقاد',en:'Nasr City — Abbas El-Akkad St.'},{ar:'مصر الجديدة — الكوربة',en:'Heliopolis — Korba'}],area:'nasr',dist:1.1,
  bio:{ar:'متابعة السكر والضغط والغدة الدرقية، وخطط علاج طويلة المدى مع متابعة منتظمة.',en:'Diabetes, blood pressure and thyroid care with long-term treatment plans and regular follow-up.'}}),
 D({id:'d2',name:{ar:'د. كريم فتحي',en:'Dr. Karim Fathy'},spec:'cardio',c:'#0A4A7E',g:'m',
  title:{ar:'استشاري أمراض القلب',en:'Consultant cardiologist'},degree:{ar:'زمالة القلب — عين شمس',en:'Cardiology fellowship — Ain Shams'},
  years:18,rating:4.8,reviews:198,ins:true,langs:['ar','en'],work:[0,2,4,6],hours:[18,22],
  prices:{visit:600,followup:200,video:450},followDays:10,branches:[{ar:'مصر الجديدة — الميرغني',en:'Heliopolis — El-Merghany'}],area:'helio',dist:3.4,
  bio:{ar:'رسم وإيكو القلب، متابعة الضغط وعوامل الخطورة.',en:'ECG and echo, hypertension and risk-factor follow-up.'}}),
 D({id:'d3',name:{ar:'د. ياسمين الشربيني',en:'Dr. Yasmine El-Sherbiny'},spec:'peds',c:'#075877',g:'f',
  title:{ar:'أخصائي طب الأطفال وحديثي الولادة',en:'Pediatrics & neonatology specialist'},degree:{ar:'ماجستير طب الأطفال — القاهرة',en:'MSc Pediatrics — Cairo University'},
  years:9,rating:4.9,reviews:421,ins:false,langs:['ar'],work:[0,1,3,5,6],hours:[16,20],
  prices:{visit:400,followup:0,video:300},followDays:7,branches:[{ar:'المعادي — شارع 9',en:'Maadi — Road 9'}],area:'maadi',dist:6.2,
  bio:{ar:'متابعة النمو والتطعيمات وأمراض الأطفال الشائعة.',en:'Growth, vaccinations and common childhood illnesses.'}}),
 D({id:'d4',name:{ar:'د. أحمد رضوان',en:'Dr. Ahmed Radwan'},spec:'ortho',c:'#0B4F63',g:'m',
  title:{ar:'استشاري جراحة العظام',en:'Consultant orthopedic surgeon'},degree:{ar:'دكتوراه العظام — الأزهر',en:'MD Orthopedics — Al-Azhar'},
  years:14,rating:4.7,reviews:156,ins:true,langs:['ar','en'],work:[1,2,3,4],hours:[17,21],
  prices:{visit:550,followup:250},followDays:14,branches:[{ar:'التجمع الخامس — التسعين الشمالي',en:'New Cairo — North 90th St.'}],area:'newcairo',dist:9.8,
  bio:{ar:'إصابات الملاعب والمفاصل والعمود الفقري.',en:'Sports injuries, joints and spine.'}}),
 D({id:'d5',name:{ar:'د. نهى سليمان',en:'Dr. Noha Soliman'},spec:'derma',c:'#14506E',g:'f',
  title:{ar:'استشاري الجلدية والتجميل',en:'Consultant dermatologist'},degree:{ar:'دكتوراه الجلدية — القاهرة',en:'MD Dermatology — Cairo University'},
  years:12,rating:4.8,reviews:274,ins:false,langs:['ar','en'],work:[0,1,2,3,4,5,6],hours:[15,21],
  prices:{visit:500,followup:200,video:400},followDays:14,branches:[{ar:'الشيخ زايد — أركان بلازا',en:'Sheikh Zayed — Arkan area'}],area:'zayed',dist:22,
  bio:{ar:'حب الشباب، الأكزيما، ومتابعة الجلد عن بعد للحالات المناسبة.',en:'Acne, eczema and remote skin follow-up when suitable.'}}),
 D({id:'d6',name:{ar:'د. شريف منصور',en:'Dr. Sherif Mansour'},spec:'dent',c:'#2A4E6C',g:'m',
  title:{ar:'أخصائي طب وجراحة الفم والأسنان',en:'Dental surgeon'},degree:{ar:'ماجستير طب الأسنان — عين شمس',en:'MSc Dentistry — Ain Shams'},
  years:8,rating:4.6,reviews:98,ins:true,langs:['ar'],work:[0,1,2,3,6],hours:[12,20],
  prices:{visit:350,followup:150},followDays:7,branches:[{ar:'الدقي — شارع التحرير',en:'Dokki — Tahrir St.'}],area:'dokki',dist:11,
  bio:{ar:'حشو وعلاج عصب وتركيبات.',en:'Fillings, root canals and crowns.'}}),
 D({id:'d7',name:{ar:'د. هالة عبد الرحمن',en:'Dr. Hala Abdelrahman'},spec:'eye',c:'#0D3D5E',g:'f',
  title:{ar:'استشاري طب وجراحة العيون',en:'Consultant ophthalmologist'},degree:{ar:'دكتوراه العيون — القاهرة',en:'MD Ophthalmology — Cairo University'},
  years:16,rating:4.8,reviews:233,ins:true,langs:['ar','en'],work:[0,2,3,4,6],hours:[17,21],
  prices:{visit:450,followup:0},followDays:14,branches:[{ar:'مدينة نصر — مكرم عبيد',en:'Nasr City — Makram Ebeid'}],area:'nasr',dist:0.8,
  bio:{ar:'فحص قاع العين للسكر، المياه البيضاء وتصحيح النظر.',en:'Diabetic eye screening, cataract and vision correction.'}}),
 D({id:'d8',name:{ar:'د. عمرو جلال',en:'Dr. Amr Galal'},spec:'neuro',c:'#083A61',g:'m',
  title:{ar:'استشاري المخ والأعصاب',en:'Consultant neurologist'},degree:{ar:'دكتوراه الأعصاب — عين شمس',en:'MD Neurology — Ain Shams'},
  years:20,rating:4.9,reviews:187,ins:true,langs:['ar','en'],work:[1,3,6],hours:[18,22],
  prices:{visit:700,followup:300,video:500},followDays:14,branches:[{ar:'مصر الجديدة — روكسي',en:'Heliopolis — Roxy'}],area:'helio',dist:4.1,
  bio:{ar:'الصداع النصفي، الصرع، وأعصاب الأطراف.',en:'Migraine, epilepsy and peripheral nerves.'}}),
 D({id:'d9',name:{ar:'د. ريم توفيق',en:'Dr. Reem Tawfik'},spec:'internal',c:'#0E5A6E',g:'f',ad:true,
  title:{ar:'أخصائي الباطنة العامة',en:'Internal medicine specialist'},degree:{ar:'ماجستير الباطنة — القاهرة',en:'MSc Internal Medicine — Cairo University'},
  years:7,rating:4.7,reviews:88,ins:false,langs:['ar','en'],work:[0,1,2,3,4,5,6],hours:[11,15],
  prices:{visit:380,followup:0,video:300,urgent:600},followDays:10,branches:[{ar:'المعادي — زهراء المعادي',en:'Maadi — Zahraa'}],area:'maadi',dist:7.5,
  bio:{ar:'الحالات الباطنية العامة والمتابعة الدورية.',en:'General internal medicine and routine check-ups.'}})
];
const REVIEWS=[
 {n:{ar:'م. أ.',en:'M. A.'},r:5,t:{ar:'شرح الحالة بهدوء وكتب خطة واضحة، والروشتة وصلت على التطبيق قبل ما أخرج من العيادة.',en:'Explained everything calmly with a clear plan; the prescription was in the app before I left.'}},
 {n:{ar:'س. ع.',en:'S. E.'},r:5,t:{ar:'الموعد كان في وقته بالظبط تقريبًا.',en:'Seen almost exactly on time.'}},
 {n:{ar:'ه. ك.',en:'H. K.'},r:4,t:{ar:'دكتورة ممتازة، الانتظار كان ربع ساعة.',en:'Excellent doctor, about fifteen minutes of waiting.'}}];

const MEDS={
 m1:{name:'Glucophage 500 mg',sci:'Metformin',form:{ar:'أقراص',en:'Tablets'},dose:{ar:'قرص واحد مرتين يوميًا بعد الأكل',en:'1 tablet twice daily after meals'},dur:{ar:'30 يوم',en:'30 days'},qty:{ar:'2 علبة',en:'2 packs'},price:92,times:['09:00','21:00']},
 m2:{name:'Concor 5 mg',sci:'Bisoprolol',form:{ar:'أقراص',en:'Tablets'},dose:{ar:'قرص واحد صباحًا',en:'1 tablet every morning'},dur:{ar:'30 يوم',en:'30 days'},qty:{ar:'1 علبة',en:'1 pack'},price:98,times:['09:00']},
 m3:{name:'Lipitor 20 mg',sci:'Atorvastatin',form:{ar:'أقراص',en:'Tablets'},dose:{ar:'قرص واحد مساءً',en:'1 tablet every evening'},dur:{ar:'30 يوم',en:'30 days'},qty:{ar:'1 علبة',en:'1 pack'},price:210,times:['21:00']},
 m4:{name:'Vitamin D3 50,000 IU',sci:'Cholecalciferol',form:{ar:'كبسولات',en:'Capsules'},dose:{ar:'كبسولة واحدة أسبوعيًا',en:'1 capsule weekly'},dur:{ar:'8 أسابيع',en:'8 weeks'},qty:{ar:'2 علبة',en:'2 packs'},price:50,times:['10:00']}
};
const OTC=[
 {id:'o1',name:'Panadol Extra',d:{ar:'مسكن وخافض حرارة — 24 قرص',en:'Pain relief — 24 tablets'},price:45},
 {id:'o2',name:'Vitamin C 1000 mg',d:{ar:'فوار — 20 قرص',en:'Effervescent — 20 tablets'},price:60},
 {id:'o3',name:{ar:'ترمومتر ديجيتال',en:'Digital thermometer'},d:{ar:'قياس سريع',en:'Fast reading'},price:150},
 {id:'o4',name:{ar:'شرائط قياس سكر',en:'Glucose test strips'},d:{ar:'50 شريط',en:'50 strips'},price:320},
 {id:'o5',name:{ar:'كمامات طبية',en:'Medical masks'},d:{ar:'50 قطعة',en:'Box of 50'},price:50},
 {id:'o6',name:'Amoxicillin 500 mg',d:{ar:'مضاد حيوي',en:'Antibiotic'},price:70,rxOnly:true}];
const PHARMS=[
 {id:'p1',name:{ar:'صيدلية الشفاء الحديثة',en:'Al-Shifa Modern Pharmacy'},dist:'800',unit:'m',eta:'20–35',fee:25,adj:0,miss:[],ins:true,delay:1200},
 {id:'p2',name:{ar:'صيدليات رحمة',en:'Rahma Pharmacies'},dist:'1.2',unit:'km',eta:'45–60',fee:15,adj:-10,miss:[],ins:true,delay:2300},
 {id:'p3',name:{ar:'صيدلية النور',en:'Al-Nour Pharmacy'},dist:'500',unit:'m',eta:'15–25',fee:20,adj:-6,miss:['m4'],ins:false,delay:3200},
 {id:'p4',name:{ar:'صيدلية الحياة',en:'Al-Hayah Pharmacy'},dist:'2.1',unit:'km',eta:'60–90',fee:10,adj:12,miss:[],ins:true,delay:4600}];
const TESTS=[
 {id:'cbc',kind:'lab',name:{ar:'صورة دم كاملة',en:'Complete blood count'},code:'CBC',price:250,tat:{ar:'نفس اليوم',en:'Same day'},prep:{ar:'لا يحتاج صيام',en:'No fasting needed'}},
 {id:'hba1c',kind:'lab',name:{ar:'السكر التراكمي',en:'HbA1c'},code:'HbA1c',price:350,tat:{ar:'يوم واحد',en:'1 day'},prep:{ar:'لا يحتاج صيام',en:'No fasting needed'}},
 {id:'lipid',kind:'lab',name:{ar:'دهون الدم',en:'Lipid profile'},code:'LIPID',price:400,tat:{ar:'يوم واحد',en:'1 day'},prep:{ar:'صيام 10–12 ساعة',en:'Fast 10–12 hours'}},
 {id:'vitd',kind:'lab',name:{ar:'فيتامين د',en:'Vitamin D'},code:'25-OH-D',price:900,tat:{ar:'3 أيام',en:'3 days'},prep:{ar:'لا يحتاج صيام',en:'No fasting needed'}},
 {id:'tsh',kind:'lab',name:{ar:'وظائف الغدة الدرقية',en:'Thyroid (TSH)'},code:'TSH',price:300,tat:{ar:'يوم واحد',en:'1 day'},prep:{ar:'لا يحتاج صيام',en:'No fasting needed'}},
 {id:'cxr',kind:'rad',name:{ar:'أشعة عادية على الصدر',en:'Chest X-ray'},code:'CXR',price:300,tat:{ar:'نفس اليوم',en:'Same day'},prep:{ar:'اخلع أي معادن',en:'Remove metal items'}},
 {id:'usab',kind:'rad',name:{ar:'سونار على البطن',en:'Abdominal ultrasound'},code:'US-ABD',price:600,tat:{ar:'نفس اليوم',en:'Same day'},prep:{ar:'صيام 6 ساعات ومثانة ممتلئة',en:'Fast 6 hours, full bladder'}},
 {id:'mri',kind:'rad',name:{ar:'رنين مغناطيسي على الركبة',en:'Knee MRI'},code:'MRI-KNEE',price:2200,tat:{ar:'يومين',en:'2 days'},prep:{ar:'يحتاج إحالة طبيب واستبيان أمان',en:'Needs a referral and safety form'},ref:true}];
const CENTERS=[
 {id:'l1',name:{ar:'معمل المدينة للتحاليل',en:'Al-Madina Labs'},kinds:['lab'],area:'nasr',dist:'1.4 km',adj:0,ins:true,home:true,first:{ar:'النهارده 7:30 م',en:'Today 7:30 PM'},c:'#075877'},
 {id:'l2',name:{ar:'مركز نبض للأشعة والتحاليل',en:'Nabd Radiology & Labs'},kinds:['lab','rad'],area:'helio',dist:'3.0 km',adj:40,ins:true,home:false,first:{ar:'بكرة 9:00 ص',en:'Tomorrow 9:00 AM'},c:'#0A4A7E'},
 {id:'l3',name:{ar:'معامل الشروق',en:'Al-Shorouk Labs'},kinds:['lab'],area:'newcairo',dist:'8.6 km',adj:-30,ins:false,home:true,first:{ar:'بكرة 8:00 ص',en:'Tomorrow 8:00 AM'},c:'#0B4F63'},
 {id:'l4',name:{ar:'مركز رؤية للأشعة',en:'Roya Imaging Center'},kinds:['rad'],area:'dokki',dist:'10 km',adj:-50,ins:true,home:false,first:{ar:'بكرة 11:00 ص',en:'Tomorrow 11:00 AM'},c:'#2A4E6C'}];
const CBC_VALUES=[
 {k:{ar:'هيموجلوبين',en:'Hemoglobin'},v:'13.1',u:'g/dL',r:'13.5–17.5',f:1},
 {k:{ar:'كرات حمراء',en:'RBC'},v:'4.6',u:'10⁶/µL',r:'4.5–5.9'},
 {k:{ar:'هيماتوكريت',en:'Hematocrit'},v:'40',u:'%',r:'41–53',f:1},
 {k:{ar:'كرات بيضاء',en:'WBC'},v:'7.2',u:'10³/µL',r:'4.0–11.0'},
 {k:{ar:'صفائح دموية',en:'Platelets'},v:'245',u:'10³/µL',r:'150–450'}];
const FAQ=[
 {q:{ar:'إزاي ألغي أو أغيّر موعد؟',en:'How do I cancel or reschedule?'},a:{ar:'من مواعيدي افتح الموعد واختار إلغاء أو تغيير الموعد. سياسة الإلغاء بتظهر قبل التأكيد، وأغلب العيادات بتسمح بإلغاء مجاني قبل الموعد بـ 6 ساعات.',en:'Open the appointment in My appointments and choose Cancel or Reschedule. The cancellation policy shows before you confirm; most clinics allow free cancellation up to 6 hours before.'}},
 {q:{ar:'مين يقدر يشوف ملفي الطبي؟',en:'Who can see my medical file?'},a:{ar:'إنت بس، والطبيب اللي زرته في زيارة موثقة. أي مشاركة تانية بتبقى بإذنك ولمدة تحددها، وتقدر تلغيها من الخصوصية والمشاركة.',en:'Only you, and the doctor you visited. Any other sharing needs your permission for a period you choose, and you can revoke it in Privacy & sharing.'}},
 {q:{ar:'هل الصيدلية تقدر تغيّر الدواء؟',en:'Can the pharmacy substitute a medicine?'},a:{ar:'مفيش استبدال تلقائي. لو صنف مش متوفر، الصيدلي يقترح بديل حسب الضوابط ويحتاج موافقتك، وموافقة الطبيب لو لزم.',en:'Never automatically. If an item is unavailable the pharmacist may suggest an alternative under the rules, which needs your approval and the doctor\'s when required.'}},
 {q:{ar:'التأمين بيتحسب إزاي؟',en:'How is insurance calculated?'},a:{ar:'بنعرض المبلغ المتوقع عليك بعد التحقق من الأهلية. المبلغ النهائي بيتأكد بعد رد شركة التأمين، ولو اترفض بنسألك قبل أي دفع.',en:'We show your expected share after checking eligibility. The final amount is confirmed once the insurer replies; if declined we ask before any payment.'}},
 {q:{ar:'إزاي أسترد فلوسي؟',en:'How do refunds work?'},a:{ar:'الاسترداد بيرجع لنفس وسيلة الدفع خلال 5–10 أيام عمل حسب البنك.',en:'Refunds go back to the original payment method within 5–10 business days depending on your bank.'}}];

function seed(){
  const now=new Date();const day=(o,h,m=0)=>{const d=new Date(now);d.setDate(d.getDate()+o);d.setHours(h,m,0,0);return d.toISOString()};
  return {
    v:3,lang:S0lang(),authed:false,
    user:{name:{ar:'عمر حسن',en:'Omar Hassan'},phone:'01012345678',area:'nasr',email:''},
    family:[{id:'me',self:true},{id:'mom',name:{ar:'سميرة محمود',en:'Samira Mahmoud'},rel:{ar:'الوالدة',en:'Mother'},status:'verified',dob:'1958'}],
    insurance:[{id:'ins1',co:{ar:'الرعاية المتكاملة للتأمين',en:'Integrated Care Insurance'},plan:'Gold',member:'IC-4471902',exp:'06/2027',holder:'me',status:'eligible'}],
    addresses:[{id:'a1',label:{ar:'البيت',en:'Home'},text:{ar:'12 شارع مكرم عبيد، الدور 4، شقة 8 — مدينة نصر',en:'12 Makram Ebeid St., 4th floor, apt 8 — Nasr City'}},
               {id:'a2',label:{ar:'الشغل',en:'Work'},text:{ar:'مبنى 5، سيتي ستارز — مدينة نصر',en:'Building 5, City Stars — Nasr City'}}],
    appts:[
      {id:'BK-24816',doc:'d1',branch:0,type:'followup',patient:'me',start:day(1,18),status:'confirmed',price:0,pay:'none',linked:'BK-23590'},
      {id:'BK-24902',doc:'d5',branch:0,type:'video',patient:'me',start:day(2,20,30),status:'confirmed',price:400,pay:'card'},
      {id:'BK-23590',doc:'d1',branch:0,type:'visit',patient:'me',start:day(-7,17,30),status:'completed',price:450,pay:'clinic',visit:'v1',rated:true},
      {id:'BK-22114',doc:'d2',branch:0,type:'visit',patient:'mom',start:day(-30,19),status:'completed',price:600,pay:'card',visit:'v2'},
      {id:'BK-21876',doc:'d7',branch:0,type:'visit',patient:'me',start:day(-52,18),status:'cancelled',price:450,pay:'clinic'}],
    visits:{
      v1:{doc:'d1',patient:'me',date:day(-7,17,30),reason:{ar:'متابعة السكر والضغط',en:'Diabetes & blood pressure follow-up'},
        dx:{ar:'سكر من النوع الثاني — يحتاج ضبط',en:'Type 2 diabetes — needs adjustment'},
        plan:{ar:'الالتزام بالأدوية، مشي 30 دقيقة يوميًا، تحليل سكر تراكمي وصورة دم، وإعادة بعد أسبوع.',en:'Take medicines as prescribed, walk 30 minutes daily, HbA1c and CBC tests, follow-up in one week.'},
        vitals:[['BP','135/85'],['Pulse','78'],['Weight','84 kg'],['Sugar','186 mg/dL']],rx:'RX-1187',refs:['cbc','hba1c']},
      v2:{doc:'d2',patient:'mom',date:day(-30,19),reason:{ar:'خفقان',en:'Palpitations'},dx:{ar:'ضغط مرتفع — تحت السيطرة',en:'Hypertension — controlled'},
        plan:{ar:'استمرار العلاج ومتابعة القياسات.',en:'Continue treatment and track readings.'},vitals:[['BP','140/90'],['Pulse','92']],rx:null,refs:[]}},
    rxs:[{id:'RX-1187',visit:'v1',doc:'d1',patient:'me',issued:day(-7,18,5),valid:day(23,23),status:'issued',items:['m1','m2','m3','m4'],fill:{m1:'unfilled',m2:'unfilled',m3:'unfilled',m4:'unfilled'}}],
    refs:[{id:'REF-1',visit:'v1',doc:'d1',test:'cbc',status:'done',result:'R-5521'},{id:'REF-2',visit:'v1',doc:'d1',test:'hba1c',status:'open'}],
    dx:[{id:'DX-7710',tests:['cbc'],center:'l1',patient:'me',start:day(-3,9),status:'result',mode:'center',price:250,pay:'center'}],
    results:[{id:'R-5521',test:'cbc',center:'l1',patient:'me',date:day(-2,14),status:'ready',seen:false,version:1}],
    orders:[],
    reminders:{m1:{on:true,times:['09:00','21:00']}},
    taken:{},
    shares:[{id:'SH-1',what:'R-5521',to:'d1',until:day(5,23)}],
    notifs:[
      {id:'n1',k:'result',ic:'file',t:{ar:'نتيجتك جاهزة',en:'Your result is ready'},b:{ar:'افتح التطبيق علشان تشوف نتيجة الفحص.',en:'Open the app to view your test result.'},at:day(-2,14),unread:true,go:['result',{id:'R-5521'}]},
      {id:'n2',k:'appt',ic:'calendar',t:{ar:'تذكير بموعد بكرة',en:'Appointment tomorrow'},b:{ar:'موعد إعادة مع د. منى عادل الساعة 6:00 م.',en:'Follow-up with Dr. Mona Adel at 6:00 PM.'},at:day(0,9),unread:true,go:['appt',{id:'BK-24816'}]},
      {id:'n3',k:'rx',ic:'rx',t:{ar:'روشتة جديدة',en:'New prescription'},b:{ar:'طبيبك أصدر روشتة جديدة لك.',en:'Your doctor issued a new prescription.'},at:day(-7,18,5),unread:false,go:['rx',{id:'RX-1187'}]}],
    tickets:[{id:'T-3091',subj:{ar:'استرداد موعد ملغي',en:'Refund for a cancelled visit'},about:'BK-21876',status:'closed',at:day(-50,12),msgs:[{me:true,t:{ar:'لغيت الموعد قبلها بيوم، الاسترداد هيرجع امتى؟',en:'I cancelled a day before, when will the refund arrive?'}},{me:false,t:{ar:'الحجز كان دفع في العيادة، فمفيش مبلغ مستحق. شكرًا لتواصلك.',en:'That booking was pay-at-clinic, so no amount was charged.'}}]}],
    consents:{terms:true,privacy:true,share:true,marketing:false,research:false},
    prefs:{appt:true,rx:true,orders:true,reminders:true,offers:false,sms:true},
    demo:{slotTaken:false,payFail:false,offerExpired:false,insDenied:false,videoDrop:false,offline:false}
  };
}
