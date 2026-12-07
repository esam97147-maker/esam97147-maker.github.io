/* GoatCounter — private, cookie-free visit statistics */
(function () {
  if (window.goatcounter && window.goatcounter.count) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://esam97147.goatcounter.com/count');
  document.head.appendChild(s);
})();
(function(){
const GH='https://github.com/esam97147-maker';
const projects=[
{id:'sanaa',url:'https://esam97147-maker.github.io/sanaa-al-amal-app/',g:'linear-gradient(135deg,#0D5A35,#8CC63F)',ic:'spark',cv:'github.io/sanaa-al-amal-app',img:'10-cover-sanaa.jpg',alt:{ar:'صفحة المركز التعريفية في نظام صناع الأمل — نظام الإدارة',en:'Center landing page of the Sanaa Al-Amal admin system'},
 name:{ar:'صناع الأمل — نظام الإدارة',en:'Sanaa Al-Amal — admin system'},
 desc:{ar:'نظام إدارة كامل لمركز صناع الأمل للطب النفسي وعلاج الإدمان: صفحة تعريفية للمركز بصور المكان والمواعيد ووسائل التواصل، ودخول للفريق إلى لوحة فيها مواعيد اليوم وحالة كل موعد، وعدد الجلسات والمرضى النشطين ونسبة الحضور، وقائمة محتاجين متابعة، مع ملف لكل مريض، وحجز المواعيد، وتسجيل الجلسات والحضور، وتقارير. عربي بالكامل من اليمين للشمال، بيشتغل من غير إنترنت، وبيتثبت على شاشة الموبايل.',en:'A complete admin system for the Sanaa Al-Amal mental-health and addiction center: a public center page with photos of the place, opening hours and contact details, plus a staff login to a dashboard that lists the appointments of the day with the status of each, session and active-patient counts and attendance rate, a follow-up list, a file for every patient, appointment booking, session and attendance logging, and reports. Fully Arabic right-to-left, works offline, and installs to the home screen.'},
 tech:['HTML','CSS','JavaScript','PWA','RTL']},
{id:'shop',frame:'shop',h:720,g:'linear-gradient(135deg,#4f46e5,#9333ea)',ic:'store',cv:'nova-store.demo',img:'3-cover-shop.jpg',alt:{ar:'صفحة متجر نوفا الإلكتروني مع المنتجات والفلاتر',en:'Nova online store page with products and filters'},
 name:{ar:'متجر إلكتروني متكامل',en:'Full-featured online store'},
 desc:{ar:'متجر تجريبي كامل: بحث وفلاتر وتصنيفات وترتيب بالسعر، صفحة تفاصيل لكل منتج، سلة بأكواد خصم (جرّب SAVE10)، وصفحة دفع بتحقق من البيانات. السلة محفوظة بين الزيارات.',en:'A complete demo store: search, category filters and price sorting, product quick view, a cart with promo codes (try SAVE10), and a validated checkout. The cart persists between visits.'},
 tech:['HTML','CSS','JavaScript','localStorage']},
{id:'dash',frame:'dash',h:640,g:'linear-gradient(135deg,#1e3a8a,#2563eb)',ic:'chart',cv:'pulse-analytics.demo',img:'4-cover-dash.jpg',alt:{ar:'شاشة تسجيل الدخول للوحة تحليلية باسم بلس',en:'Sign-in screen of the Pulse analytics dashboard'},
 name:{ar:'لوحة تحكم تحليلات بتسجيل دخول',en:'Analytics dashboard with login'},
 desc:{ar:'نظام دخول وخروج (demo / demo123) ثم لوحة بمؤشرات أداء، رسم بياني خطي وشريطي ودائري مرسومة بالكامل على Canvas، وجدول طلبات بترتيب تفاعلي.',en:'Sign in/out flow (demo / demo123) then a dashboard with KPI cards, line, bar and donut charts drawn entirely on Canvas, and an interactive sortable orders table.'},
 tech:['JavaScript','Canvas API','CSS Grid']},
{id:'tasks',frame:'tasks',h:640,g:'linear-gradient(135deg,#0f766e,#14b8a6)',ic:'grid',cv:'flowboard.demo',img:'5-cover-tasks.jpg',alt:{ar:'لوحة كانبان بأربعة أعمدة للمهام',en:'Kanban board with four task columns'},
 name:{ar:'لوحة كانبان لإدارة المهام',en:'Kanban task board'},
 desc:{ar:'أربعة أعمدة بسحب وإفلات حقيقي للبطاقات، إضافة وتعديل وحذف المهام مع أولويات وتصنيفات وتواريخ تسليم، بحث فوري وشريط تقدم. كل شيء محفوظ في المتصفح.',en:'Four columns with real drag and drop, add/edit/delete tasks with priorities, labels and due dates, instant search and a progress bar. Everything persists in the browser.'},
 tech:['JavaScript','Drag & Drop API','localStorage']},
{id:'chat',frame:'chat',h:560,g:'linear-gradient(135deg,#047857,#34d399)',ic:'chat',cv:'wasl-chat.demo',img:'6-cover-chat.jpg',alt:{ar:'تطبيق محادثات وصل مع محادثة مفتوحة',en:'Wasl chat app with an open conversation'},
 name:{ar:'تطبيق محادثات فورية',en:'Instant messaging app'},
 desc:{ar:'قائمة محادثات ببحث وشارات غير المقروء، فقاعات رسائل بأوقاتها، مؤشر "يكتب الآن" وردود تلقائية للتجربة، وتصميم يتكيف مع شاشة الموبايل.',en:'A chat list with search and unread badges, message bubbles with timestamps, a typing indicator with automatic demo replies, and a layout that adapts to phones.'},
 tech:['JavaScript','CSS','localStorage']},
{id:'book',frame:'book',h:720,g:'linear-gradient(135deg,#c2410c,#f59e0b)',ic:'cal',cv:'mawid-booking.demo',img:'7-cover-book.jpg',alt:{ar:'نظام حجز المواعيد: اختيار الخدمة والموعد',en:'Appointment booking flow with service and slot picker'},
 name:{ar:'نظام حجز مواعيد',en:'Appointment booking system'},
 desc:{ar:'رحلة حجز بأربع خطوات: اختيار الخدمة، تقويم شهري يمنع الأيام الماضية وأيام الجمعة، مواعيد محجوزة تُقفل تلقائيًا، وقائمة حجوزاتي مع إمكانية الإلغاء.',en:'A four-step booking flow: pick a service, a monthly calendar that blocks past days and Fridays, taken slots lock automatically, and a my-bookings list with cancellation.'},
 tech:['JavaScript','Date handling','localStorage']},
{id:'blog',frame:'blog',h:620,g:'linear-gradient(135deg,#7c3aed,#c084fc)',ic:'pencil',cv:'mudawwin-blog.demo',img:'8-cover-blog.jpg',alt:{ar:'مدونة مدوّن مع لوحة إدارة المقالات',en:'Mudawwin blog with its post admin panel'},
 name:{ar:'مدونة بلوحة إدارة كاملة',en:'Blog with a full admin panel'},
 desc:{ar:'وضع قارئ ووضع مشرف: نشر مقالات جديدة وتعديلها وحذفها، بحث فوري، وقت قراءة محسوب، وتصنيفات. المحتوى محفوظ بين الزيارات.',en:'Reader and admin modes: publish, edit and delete posts, instant search, computed read time and tags. Content persists between visits.'},
 tech:['JavaScript','CRUD','localStorage']},
{id:'app',frame:'app',h:720,g:'linear-gradient(135deg,#db2777,#9333ea)',ic:'wallet',cv:'masroof-app.demo',img:'9-cover-app.jpg',alt:{ar:'تطبيق مصروف لتتبع المصروفات داخل إطار هاتف',en:'Masroof expense tracker app in a phone frame'},
 name:{ar:'تطبيق موبايل لتتبع المصروفات',en:'Mobile expense tracker app'},
 desc:{ar:'تطبيق داخل إطار هاتف: ميزانية شهرية بشريط تقدم، رسم دائري لتوزيع المصروفات على الفئات، إضافة وحذف مصروفات بملاحظات، وكلها محفوظة في المتصفح.',en:'An app in a phone frame: monthly budget with a progress bar, a donut chart of spending by category, add/delete expenses with notes, all saved in the browser.'},
 tech:['JavaScript','Canvas API','Mobile UI']},
{id:'portfolio',g:'linear-gradient(135deg,#134e4a,#2dd4bf)',ic:'user',cv:'esam97147-maker.github.io',img:'11-cover-portfolio.jpg',alt:{ar:'الصفحة الرئيسية للموقع الشخصي',en:'Home page of this portfolio site'},
 name:{ar:'الموقع الشخصي (هذا الموقع)',en:'Personal portfolio (this site)'},
 desc:{ar:'بورتفوليو ثنائي اللغة (عربي وإنجليزي) باتجاه RTL وLTR، وضع ليلي ونهاري، وتحسين لمحركات البحث. متجاوب مع الموبايل والكمبيوتر.',en:'A bilingual Arabic-English portfolio with RTL/LTR directions, dark and light modes, and search-engine optimization. Responsive on phones and desktops.'},
 tech:['HTML','CSS','JavaScript','SEO']},
{id:'todo',demo:'todo',g:'linear-gradient(135deg,#0ea5e9,#38bdf8)',ic:'list',cv:'inline-demo',img:'17-cover-todo-v3.jpg',alt:{ar:'واجهة تطبيق قائمة المهام',en:'To-do list app interface'},
 name:{ar:'تطبيق قائمة المهام',en:'To-do list app'},
 desc:{ar:'إضافة المهام وحذفها وتحديد المنجز منها، مع شريط يوضح نسبة الإنجاز.',en:'Add, complete and delete tasks, with a bar that tracks your progress.'},
 tech:['HTML','CSS','JavaScript']},
{id:'weather',demo:'weather',g:'linear-gradient(135deg,#0369a1,#7dd3fc)',ic:'sun',cv:'inline-demo',img:'18-cover-weather-v3.jpg',alt:{ar:'واجهة تطبيق الطقس المباشر',en:'Live weather app interface'},
 name:{ar:'تطبيق الطقس المباشر',en:'Live weather app'},
 desc:{ar:'حالة الطقس الحالية لأي مدينة عبر واجهة برمجية (API) ببيانات حية وقت التشغيل.',en:'Live current weather for any city through a public API.'},
 tech:['JavaScript','REST API','Fetch']},
{id:'quiz',demo:'quiz',g:'linear-gradient(135deg,#a21caf,#e879f9)',ic:'spark',cv:'inline-demo',img:'19-cover-quiz-v3.jpg',alt:{ar:'واجهة تطبيق الأسئلة التفاعلي',en:'Interactive quiz app interface'},
 name:{ar:'تطبيق أسئلة تفاعلي',en:'Interactive quiz app'},
 desc:{ar:'أسئلة اختيار من متعدد مع تصحيح فوري وشريط تقدم وحساب النتيجة النهائية.',en:'Multiple-choice questions with instant feedback, a progress bar and a final score.'},
 tech:['JavaScript','CSS']},
{id:'landing',g:'linear-gradient(135deg,#b45309,#fbbf24)',ic:'bolt',cv:'landing.demo',img:'12-cover-landing.jpg',alt:{ar:'معاينة صفحة الهبوط لنشاط تجاري',en:'Preview of the business landing page'},
 name:{ar:'صفحة هبوط لنشاط تجاري',en:'Business landing page'},
 desc:{ar:'صفحة تعريفية متجاوبة لنشاط تجاري افتراضي بأقسام للخدمات والتواصل.',en:'A responsive landing page for a fictional business with services and contact sections.'},
 tech:['HTML','CSS']},
{id:'api',g:'linear-gradient(135deg,#334155,#94a3b8)',ic:'code',cv:'notes-api.demo',img:'13-cover-api.jpg',alt:{ar:'معاينة مسارات واجهة الملاحظات واستجابة JSON',en:'Preview of the notes API routes and JSON response'},
 name:{ar:'واجهة برمجية للملاحظات',en:'Notes REST API'},
 desc:{ar:'خادم صغير لإنشاء الملاحظات وقراءتها وتعديلها وحذفها (عمليات CRUD) مع توثيق للمسارات.',en:'A small server to create, read, update and delete notes (CRUD) with documented routes.'},
 tech:['Node.js','Express','REST']}];
const copy={
ar:{toggle:'English',theme:'الوضع',name:'عصام محمد',hello:'// مرحبًا، أنا',
role:'مطور ويب <span class="hl">فرونت إند وباك إند</span> تحت التدريب',
intro:'أدرس تطوير الويب من خلال دورات متخصصة وأطبّق ما أتعلمه على مشاريع حقيقية تعمل. هذه الصفحة تجمع مشاريعي التدريبية ومهاراتي، وتكبر معي كلما تعلمت أكثر.',
cta1:'شاهد المشاريع',cta2:'تواصل معي',
stat1:'مشروع تدريبي',stat2:'تجربة مباشرة',stat3:'تقنيات أستخدمها',
navProjects:'المشاريع',navAbout:'نبذة',navSkills:'المهارات',navContact:'تواصل',
aboutLabel:'نبذة عني',
about1:'درست تطوير الويب Full Stack في دورة متخصصة: الواجهات الأمامية (HTML وCSS3 وJavaScript وVue.js) والواجهات الخلفية (PHP وLaravel وقاعدة بيانات MySQL)، وأهتم كثيرًا بتصميم الواجهات وتجربة الاستخدام.',
about2:'كل مشروع في هذه الصفحة معروض كتجربة تفاعلية ضمن بورتفوليو تعلّمي، وليس عملًا لعميل.',
pathTitle:'// رحلة التعلم',
path:[['أساسيات الويب','HTML وCSS3 وتصميم متجاوب'],['JavaScript وVue.js','تفاعل، واجهات برمجية، ومكونات Vue'],['الواجهات الخلفية','PHP وLaravel وقاعدة بيانات MySQL'],['التالي: React','بناء واجهات حديثة بالمكونات']],
projectsLabel:'المشاريع',featured:'مشاريع رئيسية',featuredHint:'مشاريع متكاملة بتجارب تفاعلية كاملة، جرّبها بنفسك',
more:'مشاريع أخرى',moreHint:'مشاريع تدريبية أصغر على أساسيات الويب',
practiceBadge:'مشروع تدريبي',demoButton:'تجربة مباشرة',hideDemo:'إخفاء',close:'إغلاق',
skillsLabel:'المهارات',skillsNow:'// أستخدم الآن',skillsLearning:'// أتعلم حاليًا',
contactLabel:'تواصل معي',
contactText:'أكواد كل المشاريع مفتوحة على GitHub. روابط LinkedIn والبريد الإلكتروني ستُضاف هنا قريبًا.',
ghButton:'عصام على GitHub',soon:'قريبًا',
closing:'كل المشاريع المعروضة تجارب تفاعلية ضمن بورتفوليو التعلّم، وليست أعمالًا لعملاء.',
builtWith:'بُني بـ HTML وCSS وJavaScript خالص، بلا أطر جاهزة',
updated:'آخر تحديث: ديسمبر 2026'},
en:{toggle:'عربي',theme:'Theme',name:'Esam Mohamed',hello:'// hello, I am',
role:'Front-end & back-end <span class="hl">web developer</span> in training',
intro:'I study web development through dedicated courses and apply what I learn to real, working projects. This page gathers my practice projects and skills, and grows as I learn more.',
cta1:'View projects',cta2:'Get in touch',
stat1:'practice projects',stat2:'live demos',stat3:'technologies I use',
navProjects:'Projects',navAbout:'About',navSkills:'Skills',navContact:'Contact',
aboutLabel:'About me',
about1:"I studied full stack web development in a dedicated course: front end (HTML, CSS3, JavaScript, Vue.js) and back end (PHP, Laravel and a MySQL database), and I care deeply about interface design and user experience.",
about2:'Every project on this page is presented as an interactive practice demo in my learning portfolio, not client work.',
pathTitle:'// learning path',
path:[['Web fundamentals','HTML, CSS3 and responsive design'],['JavaScript & Vue.js','Interaction, APIs and Vue components'],['Back end','PHP, Laravel and a MySQL database'],['Next: React','Modern component-based interfaces']],
projectsLabel:'Projects',featured:'Featured projects',featuredHint:'End-to-end projects with full interactive demos, try them yourself',
more:'More projects',moreHint:'Smaller practice projects on web fundamentals',
practiceBadge:'Practice project',demoButton:'Live demo',hideDemo:'Hide',close:'Close',
skillsLabel:'Skills',skillsNow:'// using now',skillsLearning:'// currently learning',
contactLabel:'Get in touch',
contactText:'The code for every project is open on GitHub. LinkedIn and email links are coming soon.',
ghButton:'Esam on GitHub',soon:'soon',
closing:'All projects shown are interactive practice demos in a learning portfolio, not client work.',
builtWith:'Built with vanilla HTML, CSS and JavaScript, no frameworks',
updated:'Last updated December 2026'}};
const demoCopy={
todo:{ar:{title:'مهامي',placeholder:'اكتب مهمة جديدة...',add:'إضافة',done:'أنجزت',empty:'لا توجد مهام بعد، أضف أول مهمة.',seed:['مراجعة درس JavaScript','تجهيز مشروع الطقس']},en:{title:'My tasks',placeholder:'Write a new task...',add:'Add',done:'Done',empty:'No tasks yet, add your first one.',seed:['Review the JavaScript lesson','Prepare the weather project']}},
weather:{ar:{choose:'اختر مدينة:',loading:'جاري تحميل الطقس...',error:'التجربة المباشرة غير متاحة الآن.',wind:'الرياح',humidity:'الرطوبة',feels:'الإحساس',kmh:'كم/س'},en:{choose:'Pick a city:',loading:'Loading weather...',error:'The live demo is unavailable right now.',wind:'Wind',humidity:'Humidity',feels:'Feels like',kmh:'km/h'}},
quiz:{ar:{score:'النقاط',next:'التالي',result:'نتيجتك',restart:'إعادة',of:'من'},en:{score:'Score',next:'Next',result:'Your score',restart:'Restart',of:'of'}}};
const cities=[{name:{ar:'القاهرة',en:'Cairo'},lat:30.04,lon:31.24},{name:{ar:'الإسكندرية',en:'Alexandria'},lat:31.2,lon:29.92},{name:{ar:'العلمين',en:'Al Alamein'},lat:30.83,lon:28.95},{name:{ar:'لندن',en:'London'},lat:51.5,lon:-0.12}];
const quizQuestions=[
{q:{ar:'أي لغة مسؤولة عن تنسيق شكل صفحات الويب؟',en:'Which language styles the look of web pages?'},options:[{ar:'CSS',en:'CSS'},{ar:'HTML',en:'HTML'},{ar:'SQL',en:'SQL'}],correct:0},
{q:{ar:'أي تقنية تُستخدم لبناء خوادم الويب بجافاسكريبت؟',en:'Which technology builds web servers with JavaScript?'},options:[{ar:'Node.js',en:'Node.js'},{ar:'Photoshop',en:'Photoshop'},{ar:'Excel',en:'Excel'}],correct:0},
{q:{ar:'ماذا يعني اختصار API؟',en:'What does API stand for?'},options:[{ar:'واجهة برمجة التطبيقات',en:'Application Programming Interface'},{ar:'برنامج تصميم صور',en:'An image design program'},{ar:'نوع من قواعد البيانات',en:'A type of database'}],correct:0}];
function weatherText(code,lang){if(code<=1)return lang==='ar'?'مشمس':'Sunny';if(code<=3)return lang==='ar'?'غائم جزئيًا':'Partly cloudy';if(code<=48)return lang==='ar'?'ضباب':'Fog';if(code<=67)return lang==='ar'?'مطر':'Rain';if(code<=77)return lang==='ar'?'ثلج':'Snow';if(code<=82)return lang==='ar'?'أمطار خفيفة':'Showers';return lang==='ar'?'عاصفة رعدية':'Thunderstorm'}
const skillsNow=['HTML','CSS','JavaScript','PHP','Git'];
const skillsLearning={ar:['React','Node.js','Express','قواعد البيانات'],en:['React','Node.js','Express','Databases']};
let lang=(function(){try{return localStorage.getItem('em_lang')||'ar'}catch(e){return 'ar'}})(),theme=(function(){try{return localStorage.getItem('em_theme')||'dark'}catch(e){return 'dark'}})(),modal=null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dirOf=()=>lang==='ar'?'rtl':'ltr';
const st={todo:null,weather:{city:0,data:null,state:'idle'},quiz:{step:0,picked:null,score:0}};
const root=document.getElementById('app');
const hasDemo=p=>!!(p.demo||p.frame);
const ICN={arrow:'<svg class="flip" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',play:'<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>',gh:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 015.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.05.78 2.13v3.16c0 .31.21.68.8.56A11.5 11.5 0 0023.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',sun:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',moon:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z"/></svg>'};
const DI={store:'<path d="M4 9l1-5h14l1 5M5 9v11h14V9M9 20v-6h6v6"/>',chart:'<path d="M5 20V10M12 20V4M19 20v-8"/>',grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',pencil:'<path d="M4 20l1-5L16 4l4 4L9 19z"/>',wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M15 15h3"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',bolt:'<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>',code:'<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>'};
const DIc=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${DI[n]||DI.spark}</svg>`;
function todoHtml(){const d=demoCopy.todo[lang];if(!st.todo||(st.todo.lang!==lang&&!st.todo.edited)){st.todo={lang,edited:st.todo?st.todo.edited:false,draft:'',tasks:d.seed.map(t=>({text:t,done:false}))}}
const T=st.todo,done=T.tasks.filter(t=>t.done).length,pct=T.tasks.length?Math.round(done/T.tasks.length*100):0;
return `<div class="port-demo" dir="${dirOf()}"><div class="port-demo-title">${d.title} · <bdi>${pct}%</bdi> ${d.done}</div><div class="port-progress"><span style="width:${pct}%"></span></div><div class="port-todo-add"><input id="todo-in" value="${esc(T.draft)}" placeholder="${d.placeholder}"><button type="button" data-a="todo-add">${d.add}</button></div>${T.tasks.length?'':`<p class="port-demo-empty">${d.empty}</p>`}${T.tasks.map((t,i)=>`<div class="port-task${t.done?' is-done':''}"><button type="button" class="port-task-check" data-a="todo-toggle" data-i="${i}" aria-label="done">${t.done?'✓':''}</button><span>${esc(t.text)}</span><button type="button" class="port-task-del" data-a="todo-del" data-i="${i}" aria-label="delete">×</button></div>`).join('')}</div>`}
function weatherHtml(){const d=demoCopy.weather[lang],W=st.weather;
return `<div class="port-demo" dir="${dirOf()}"><div class="port-weather-cities"><span class="port-demo-title">${d.choose}</span>${cities.map((c,i)=>`<button type="button" class="port-city${i===W.city&&W.data?' is-active':''}" data-a="city" data-i="${i}">${c.name[lang]}</button>`).join('')}</div>${W.state==='loading'?`<p class="port-demo-empty">${d.loading}</p>`:''}${W.state==='error'?`<p class="port-demo-empty">${d.error}</p>`:''}${W.state==='idle'&&W.data?`<div class="port-weather-now"><div class="port-weather-temp"><bdi>${Math.round(W.data.temperature_2m)}°</bdi></div><div class="port-weather-cond">${weatherText(W.data.weather_code,lang)}</div><div class="port-weather-stats"><span>${d.wind}: <bdi>${Math.round(W.data.wind_speed_10m)} ${d.kmh}</bdi></span><span>${d.humidity}: <bdi>${Math.round(W.data.relative_humidity_2m)}%</bdi></span><span>${d.feels}: <bdi>${Math.round(W.data.apparent_temperature)}°</bdi></span></div></div>`:''}</div>`}
function quizHtml(){const d=demoCopy.quiz[lang],Q=st.quiz,n=quizQuestions.length,fin=Q.step>=n,q=quizQuestions[Math.min(Q.step,n-1)];
if(fin)return `<div class="port-demo" dir="${dirOf()}"><div class="port-quiz-result"><div class="port-quiz-score">${d.result}: <bdi>${Q.score} ${d.of} ${n}</bdi></div><button type="button" class="port-demo-btn" data-a="quiz-restart">${d.restart}</button></div></div>`;
return `<div class="port-demo" dir="${dirOf()}"><div class="port-demo-title">${d.score}: <bdi>${Q.score}</bdi> · <bdi>${Q.step+1} ${d.of} ${n}</bdi></div><div class="port-progress"><span style="width:${Q.step/n*100}%"></span></div><p class="port-quiz-q">${q.q[lang]}</p>${q.options.map((o,i)=>{const cls=Q.picked===null?'':i===q.correct?' is-correct':i===Q.picked?' is-wrong':'';return `<button type="button" class="port-quiz-opt${cls}" data-a="quiz-pick" data-i="${i}">${o[lang]}</button>`}).join('')}${Q.picked!==null?`<button type="button" class="port-demo-btn" data-a="quiz-next">${d.next}</button>`:''}</div>`}
function demoBody(p){return p.frame?`<iframe class="port-frame" title="${esc(p.name[lang])}" src="${p.frame}.html?lang=${lang}" style="height:${p.h}px" loading="lazy"></iframe>`:`<div class="port-native">${p.demo==='todo'?todoHtml():p.demo==='weather'?weatherHtml():quizHtml()}</div>`}
function panelHtml(p,c){return `<div class="pp" id="pp-${p.id}" dir="${dirOf()}"><div class="m-head"><div><span class="badge">${c.practiceBadge}</span><h3>${p.name[lang]}</h3></div><button type="button" class="m-x" data-a="close" aria-label="${c.close}">×</button></div><div class="m-body">${demoBody(p)}</div></div>`}
function renderModal(){const p=projects.find(x=>x.id===modal);if(!p||p.frame)return;const nb=root.querySelector('#pp-'+p.id+' .port-native');if(!nb)return;const act=document.activeElement&&document.activeElement.id==='todo-in';nb.innerHTML=(p.demo==='todo'?todoHtml():p.demo==='weather'?weatherHtml():quizHtml());if(act){const i=document.getElementById('todo-in');i.focus();i.setSelectionRange(i.value.length,i.value.length)}}
function coverH(p){return `<div class="cover${p.img?' has-i':''}" style="background:${p.g}">${DIc(p.ic)}${p.img?`<img class="cv-i" src="${p.img}" alt="${esc(p.alt[lang])}" width="900" height="529" loading="lazy" decoding="async">`:''}<span class="cv-t" dir="ltr">${p.cv}</span></div>`}
function card(p,i,big,c){const n=String(i+1).padStart(2,'0');
return `<article class="pc ${big?'big':'small'}${big&&i%2?' alt':''} rv"><div class="pc-media"><div class="frame-chrome"><i></i><i></i><i></i></div>${coverH(p)}</div><div class="pc-info"><span class="pc-n">${n}${big?'':' · '+p.tech[0]}</span><div class="pc-top"><h3>${p.name[lang]}</h3><span class="badge">${c.practiceBadge}</span></div><p>${p.desc[lang]}</p><div class="tags">${p.tech.map(t=>`<span class="tag" dir="ltr">${t}</span>`).join('')}</div>${hasDemo(p)?`<button type="button" class="cta${modal===p.id?' open':''}" data-a="demo" data-id="${p.id}">${ICN.play}<span>${modal===p.id?c.hideDemo:c.demoButton}</span></button>`:''}${p.url?`<a class="cta" href="${p.url}" target="_blank" rel="noopener">${ICN.arrow}<span>${lang==='ar'?'زيارة المشروع':'Visit the project'}</span></a>`:''}</div></article>${modal===p.id?panelHtml(p,c):''}`}
function secH(n,title){return `<div class="sec-h rv"><span class="sec-n" dir="ltr">${n}.</span><h2>${title}</h2></div>`}
function render(){const c=copy[lang];const demos=projects.filter(hasDemo).length;
document.documentElement.lang=lang;document.documentElement.dir=dirOf();document.documentElement.setAttribute('data-theme',theme);
document.title=lang==='ar'?'عصام محمد | مطور ويب':'Esam Mohamed | Web Developer';
const feat=projects.filter(hasDemo).slice(0,7),rest=projects.filter(p=>!feat.includes(p));
root.innerHTML=`<nav class="nav"><a class="logo" href="#top"><span>EM</span></a><div class="nav-links"><a href="#about"><i>01.</i>${c.navAbout}</a><a href="#projects"><i>02.</i>${c.navProjects}</a><a href="#skills"><i>03.</i>${c.navSkills}</a><a href="#contact"><i>04.</i>${c.navContact}</a></div><div class="nav-act"><a class="ib" href="${GH}" target="_blank" rel="noopener" aria-label="GitHub">${ICN.gh}</a><button type="button" class="ib" data-a="theme" aria-label="${c.theme}">${theme==='dark'?ICN.sun:ICN.moon}</button><button type="button" class="ib txt" data-a="lang">${c.toggle}</button></div></nav>
<header class="hero" id="top"><div class="blob b1"></div><div class="blob b2"></div><div class="hero-in"><p class="hello">${c.hello}</p><h1 class="hname">${c.name}</h1><p class="role">${c.role}</p><p class="intro">${c.intro}</p><div class="hero-cta"><a class="btn pri" href="#projects">${c.cta1} ${ICN.arrow}</a><a class="btn alt" href="${GH}" target="_blank" rel="noopener">${ICN.gh} GitHub</a></div><div class="stats"><div><b>${projects.length}</b><span>${c.stat1}</span></div><div><b>${demos}</b><span>${c.stat2}</span></div><div><b>${skillsNow.length}</b><span>${c.stat3}</span></div></div></div></header>
<section class="sec" id="about">${secH('01',c.aboutLabel)}<div class="about-grid"><div class="about rv"><img class="about-photo" src="4-photo.jpg" alt="Esam Mohamed / عصام محمد" width="360" height="480" loading="lazy" decoding="async"><p>${c.about1}</p><p class="mut">${c.about2}</p></div><aside class="pathcard rv"><h3>${c.pathTitle}</h3><ol class="path">${c.path.map(p=>`<li><b>${p[0]}</b><span>${p[1]}</span></li>`).join('')}</ol></aside></div></section>
<section class="sec" id="projects">${secH('02',c.featured)}<p class="sec-sub rv">${c.featuredHint}</p><div class="pgrid big">${feat.map((p,i)=>card(p,i,true,c)).join('')}</div><div style="margin-top:70px">${secH('02.5',c.more)}<p class="sec-sub rv">${c.moreHint}</p></div><div class="pgrid small">${rest.map((p,i)=>card(p,feat.length+i,false,c)).join('')}</div></section>
<section class="sec" id="skills">${secH('03',c.skillsLabel)}<div class="skills"><div class="sk rv"><h3>${c.skillsNow}</h3><div class="tags lg">${skillsNow.map(s=>`<span class="tag" dir="ltr">${s}</span>`).join('')}</div></div><div class="sk rv"><h3>${c.skillsLearning}</h3><div class="tags lg">${skillsLearning[lang].map(s=>`<span class="tag ghost" dir="ltr">${s}</span>`).join('')}</div></div></div></section>
<section class="sec" id="contact"><div class="contact rv"><h2>${c.contactLabel}</h2><p>${c.contactText}</p><div class="row-c"><a class="gh-btn" href="${GH}" target="_blank" rel="noopener">${ICN.gh} ${c.ghButton}</a></div></div></section>
<footer class="foot"><div>${c.closing}</div><div class="mono" dir="ltr" style="margin-top:6px">${c.builtWith} · ${c.updated}</div></footer>`;
observe()}
let io;function observe(){const els=root.querySelectorAll('.rv');if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});els.forEach(e=>io.observe(e));setTimeout(()=>els.forEach(e=>e.classList.add('in')),2500)}
function loadWeather(i){const W=st.weather;W.city=i;W.state='loading';renderModal();const c=cities[i];
fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code&wind_speed_unit=kmh`).then(r=>r.json()).then(j=>{W.data=j.current;W.state='idle';renderModal()}).catch(()=>{W.state='error';renderModal()})}
function todoAdd(){const T=st.todo,t=T.draft.trim();if(t){T.tasks.push({text:t,done:false});T.draft='';T.edited=true}renderModal()}
function save(k,v){try{localStorage.setItem(k,v)}catch(e){}}
document.addEventListener('input',e=>{if(e.target.id==='todo-in'&&st.todo)st.todo.draft=e.target.value});
document.addEventListener('keydown',e=>{if(e.target.id==='todo-in'&&e.key==='Enter')todoAdd();if(e.key==='Escape'&&modal){modal=null;render()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,i=+b.dataset.i;
if(a==='close'){modal=null;render();return}
if(a==='lang'){lang=lang==='ar'?'en':'ar';save('em_lang',lang);render()}
else if(a==='theme'){theme=theme==='dark'?'light':'dark';save('em_theme',theme);render()}
else if(a==='demo'){const id=b.dataset.id;modal=modal===id?null:id;render();if(modal)setTimeout(()=>{const el=document.getElementById('pp-'+modal);el&&el.scrollIntoView({behavior:'smooth',block:'nearest'})},60)}
else if(a==='todo-add')todoAdd();
else if(a==='todo-toggle'){st.todo.tasks[i].done=!st.todo.tasks[i].done;st.todo.edited=true;renderModal()}
else if(a==='todo-del'){st.todo.tasks.splice(i,1);st.todo.edited=true;renderModal()}
else if(a==='city')loadWeather(i);
else if(a==='quiz-pick'){const Q=st.quiz;if(Q.picked===null){Q.picked=i;if(i===quizQuestions[Q.step].correct)Q.score++;renderModal()}}
else if(a==='quiz-next'){st.quiz.step++;st.quiz.picked=null;renderModal()}
else if(a==='quiz-restart'){st.quiz={step:0,picked:null,score:0};renderModal()}});
render();
})();
