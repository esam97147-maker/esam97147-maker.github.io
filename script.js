/* ==========================================================================
   Esam Mohamed — portfolio 2026
   Vanilla JS: bilingual render, motion engine, live demos, gallery pin.
   ========================================================================== */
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
'use strict';
const GH='https://github.com/esam97147-maker';
const MAIL='esam97147@gmail.com';
const FEATURED=['showroom','sanaa','shop','dash','tasks','book','blog','chat','app'];
const TECH=['HTML','CSS3','JavaScript','Vue.js','PHP','Laravel','MySQL','Git'];
const app=document.getElementById('app');
const ovl=document.getElementById('ovl');

const ICN={
  arrow:'<svg class="flip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  ext:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 4.5v15l12-7.5z"/></svg>',
  gh:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 015.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.05.78 2.13v3.16c0 .31.21.68.8.56A11.5 11.5 0 0023.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z"/></svg>',
  up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  zoom:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M11 8v6M8 11h6"/></svg>',
  copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H5.5A2.5 2.5 0 0 0 3 5.5v7A2.5 2.5 0 0 0 5.5 15"/></svg>'
};
const projects=[
{id:'showroom',page:'showroom.html',g:'linear-gradient(135deg,#7c5cff,#00e0b8)',ic:'bolt',cv:'esam97147.github.io/showroom',img:'20-cover-showroom.jpg',alt:{ar:'معرض العربيات التفاعلي: عربية حمراء على أرضية المعرض',en:'The interactive car showroom: a red car on the showroom floor'},
 name:{ar:'معرض عربيات تفاعلي',en:'Interactive car showroom'},
 desc:{ar:'عربية مرسومة بالكامل على Canvas: سبع ألوان بتمشي على الهيكل والزجاج واللمعة مع بعض، تلفّها بإيدك بالسحب، وأربع زوايا بضغطة. صفحة كاملة على الموقع.',en:'A car drawn entirely on Canvas: seven colours that carry across the body, glass and highlights together, spin it by dragging, and four angles in one tap. A full page on this site.'},
 tech:['JavaScript','Canvas API','3D projection']},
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
var CODE=[
"Schema::create('notes', function (Blueprint $table) {\n    $table->id();\n    $table->string('title', 120);\n    $table->text('body')->nullable();\n    $table->timestamps();\n});",
"class Note extends Model\n{\n    protected $fillable = ['title', 'body'];\n}",
"class NoteController extends Controller\n{\n    public function index()\n    {\n        return Note::latest()->get();\n    }\n\n    public function store(Request $request)\n    {\n        $data = $request->validate([\n            'title' => 'required|string|max:120',\n            'body'  => 'nullable|string',\n        ]);\n        return Note::create($data);\n    }\n\n    public function destroy(Note $note)\n    {\n        $note->delete();\n        return response()->noContent();\n    }\n}",
"Route::apiResource('notes', NoteController::class);"
];
var TOPICS=['HTML','CSS3','JavaScript','Vue.js','PHP','MySQL','Laravel'];
const copy={
ar:{
  nav:{about:'نبذة',certs:'الشهادات',projects:'المشاريع',stack:'التقنيات',contact:'تواصل'},
  langLabel:'English',theme:'تبديل الوضع',menuLabel:'القائمة',close:'إغلاق',
  pill:'منية سمنود، الدقهلية — مصر',
  hello:'أهلاً، أنا',
  name:'عصام محمد',
  role:'مطور ويب <em>فرونت إند وباك إند</em> تحت التدريب',
  intro:'بابني واجهات ويب من الصفر بـ HTML وCSS وJavaScript، واتدربت على الباك إند بـ PHP وLaravel وMySQL في دورة Full Stack من Createivo. الصفحة دي فيها اللي عملته وأنا بتعلم، وشغّله وجرّبه بنفسك.',
  cta1:'اتفرج على المشاريع',cta2:'GitHub',
  s1:'مشروع تدريبي',s2:'تجربة مباشرة',s3:'تقنية من الشهادة',s4:'شهادة من Createivo',
  aboutH:'مين أنا',
  aboutP1:'أنا عصام، مطور ويب في بداية الطريق من منية سمنود، الدقهلية. درست <strong>Full Stack</strong> في دورة TP-102 من Createivo: الواجهة الأمامية (HTML وCSS3 وJavaScript وVue.js)، والباك إند (PHP وLaravel وMySQL).',
  aboutP2:'واتدربت عملي في قسم تصميم وتطوير الويب بشركة <strong>Createivo</strong> (فرع المنصورة) من 25 أبريل لـ 21 يوليو 2026، وشهادة الخبرة موجودة تحت.',
  aboutNote:'كل مشروع في الصفحة دي اتعمل للتعلم والتجربة، مش عمل عميل، وكل تقنية مكتوبة هي حاجة اتدربت عليها فعلًا.',
  reelK:'فيديو تعريفي',reelT:'SEMSEM — عشرين ثانية',
  reelP:'فيلم تعريفي قصير: لقطات متخيّلة، ومونتاج وصوت متصاعد لحد ما الاسم يظهر. من غير كلام.',
  reelPlay:'شغّل الفيديو',reelAlt:'لقطة واسعة من الفيلم التعريفي: شخص قاعد قدام لابتوب والمدينة مولّعة ورا الشباك',
  reelNote:'اللقطات متخيّلة، مش لقطات من شغل حقيقي.',
  pathTitle:'طريق التعلّم',
  path:[['أساسيات الويب','HTML وCSS3 وتصميم متجاوب'],['JavaScript وVue.js','تفاعل، واجهات برمجية، ومكونات Vue'],['الواجهات الخلفية','PHP وLaravel وقاعدة بيانات MySQL'],['التالي: React','بناء واجهات حديثة بالمكونات']],
  certsH:'الشهادات',certsSub:'شهادتين من Createivo: دورة Full Stack كاملة، وتدريب عملي في قسم تصميم وتطوير الويب. اضغط على أي شهادة لتكبيرها وقراءتها.',zoom:'اضغط للتكبير',
  projH:'المشاريع',projSub:'تسعة مشاريع كاملة بتجربة مباشرة، وجرّبهم من غير ما تسيبها.',hint:'اسكرول — المشاريع بتتحرك معاك',
  moreH:'مشاريع أخرى',moreSub:'مشاريع تدريبية أصغر على أساسيات الويب.',
  badge:'مشروع تدريبي',demoBtn:'جرّبها مباشرة',visitBtn:'زيارة المشروع',
  stackH:'التقنيات والتطبيق العملي',stackSub:'التقنيات اللي اتدربت عليها في دورة Full Stack (TP-102) من Createivo، مع تطبيق تجريبي وأمثلة كود. كلها أمثلة تدريبية، وليست أعمال عملاء.',
  stackListH:'الـ Stack اللي درسته',layers:[['الواجهة الأمامية','HTML · CSS3 · JavaScript · Vue.js'],['الواجهة الخلفية','PHP · Laravel'],['قاعدة البيانات','MySQL']],
  vueH:'مثال Vue.js: قائمة موضوعات الدورة',vueP:'مثال تدريبي صغير بـ Vue 3: عرض بـ v-for، وربط بـ v-model، وشريط تقدم محسوب. العلامات للتجربة فقط ولا تُحفظ.',
  vueLoad:'جاري تحميل المثال...',vueFail:'تعذر تحميل Vue.js. جرّب تحديث الصفحة.',vDone:'تم',vOf:'من',vReset:'إعادة',
  codeH:'Laravel وMySQL: واجهة برمجية للملاحظات',codeP:'نموذج كود تدريبي يوضح هيكل واجهة CRUD بـ Laravel وجدول MySQL. كود للقراءة فقط، مش خادم شغال، لأن GitHub Pages مش بيشغّل PHP.',
  files:['migration','Model','Controller','routes/api.php'],codeNote:'مشروع تدريبي، وليس عملًا لعميل.',
  skillsH:'المهارات',skill1:'من الشهادة',skill2:'أدوات بشتغل بيها',skill3:'بتعلمها دلوقتي',
  contactH:'عندك مشروع أو فرصة تدريب؟',contactP:'ابعتلي على الإيميل أو كلّمني على GitHub، وأنا برد عليك. موجود في منية سمنود وبشتغل عن بُعد.',
  btnMail:'ابعت إيميل',btnCopy:'انسخ الإيميل',copied:'اتنسخ ✓',btnGh:'GitHub',
  footNote:'كل المشاريع المعروضة تجارب تفاعلية ضمن بورتفوليو التعلّم، وليست أعمالًا لعملاء.',
  built:'بُني بـ HTML وCSS وJavaScript خالص، بلا أطر جاهزة',updated:'آخر تحديث: ديسمبر 2026',top:'فوق'
},
en:{
  nav:{about:'About',certs:'Certificates',projects:'Projects',stack:'Stack',contact:'Contact'},
  langLabel:'عربي',theme:'Toggle theme',menuLabel:'Menu',close:'Close',
  pill:'Menia Samannud, Dakahlia — Egypt',
  hello:'hello, I am',
  name:'Esam Mohamed',
  role:'Front-end & back-end <em>web developer</em> in training',
  intro:'I build web interfaces from scratch with HTML, CSS and JavaScript, and I trained on the back end with PHP, Laravel and MySQL in a Full Stack course at Createivo. This page holds what I have built while learning, and you can try all of it yourself.',
  cta1:'See the projects',cta2:'GitHub',
  s1:'practice projects',s2:'live demos',s3:'certified technologies',s4:'Createivo certificates',
  aboutH:'Who I am',
  aboutP1:'I am Esam, a web developer at the start of the road, from Menia Samannud in Dakahlia. I studied <strong>Full Stack</strong> in the TP-102 course at Createivo: front end (HTML, CSS3, JavaScript, Vue.js) and back end (PHP, Laravel and MySQL).',
  aboutP2:'I trained on the job in the web design and development department at <strong>Createivo</strong> (El Mansoura branch) from 25 April to 21 July 2026, and the certificate is below.',
  aboutNote:'Every project on this page was made for learning and practice, not client work, and every technology listed is one I have actually trained on.',
  reelK:'intro film',reelT:'SEMSEM — twenty seconds',
  reelP:'A short intro film: imagined shots, edited with a rising score until the name lands. No narration.',
  reelPlay:'Play the film',reelAlt:'Wide shot from the intro film: someone at a laptop with the city lit up behind the window',
  reelNote:'The shots are imagined, not footage of real work.',
  pathTitle:'learning path',
  path:[['Web fundamentals','HTML, CSS3 and responsive design'],['JavaScript & Vue.js','Interaction, APIs and Vue components'],['Back end','PHP, Laravel and a MySQL database'],['Next: React','Modern component-based interfaces']],
  certsH:'Certificates',certsSub:'Two certificates from Createivo: a full Full Stack course, and hands-on training in the web design and development department. Tap any certificate to enlarge it.',zoom:'Tap to enlarge',
  projH:'Projects',projSub:'Nine complete projects with a live demo. Try them without leaving.',hint:'Scroll — the projects move with you',
  moreH:'More projects',moreSub:'Smaller practice projects on web fundamentals.',
  badge:'Practice project',demoBtn:'Try it live',visitBtn:'Visit project',
  stackH:'Stack & hands-on',stackSub:'The technologies I trained on in the Createivo Full Stack course (TP-102), with a small demo and code samples. All of it is practice work, not client work.',
  stackListH:'The stack I studied',layers:[['Front end','HTML · CSS3 · JavaScript · Vue.js'],['Back end','PHP · Laravel'],['Database','MySQL']],
  vueH:'Vue.js demo: course topics checklist',vueP:'A small practice demo built with Vue 3: v-for rendering, v-model binding and a computed progress bar. Ticks are for trying only and are not saved.',
  vueLoad:'Loading the demo...',vueFail:'Could not load Vue.js. Try refreshing the page.',vDone:'Done',vOf:'of',vReset:'Reset',
  codeH:'Laravel & MySQL: a notes API',codeP:'A practice code sample showing the structure of a CRUD API in Laravel with a MySQL table. It is code to read, not a running server, because GitHub Pages cannot run PHP.',
  files:['migration','Model','Controller','routes/api.php'],codeNote:'Practice project, not client work.',
  skillsH:'Skills',skill1:'From the certificates',skill2:'Tools I work with',skill3:'Learning now',
  contactH:'Have a project or a training opportunity?',contactP:'Email me or find me on GitHub and I will get back to you. I am in Menia Samannud and work remotely.',
  btnMail:'Send an email',btnCopy:'Copy email',copied:'Copied ✓',btnGh:'GitHub',
  footNote:'All projects shown are interactive practice demos in a learning portfolio, not client work.',
  built:'Built with plain HTML, CSS and JavaScript, no frameworks',updated:'Last updated December 2026',top:'Top'
}};

const certs={
ar:[
 {img:'1-cert-work.jpg',alt:'شهادة خبرة من شركة Createivo',kind:'خبرة عملية',title:'مطور ويب باستخدام PHP',org:'شركة Createivo (فرع المنصورة)',
  lines:['قسم تصميم وتطوير الويب','من <bdi>25/4/2026</bdi> إلى <bdi>21/7/2026</bdi>']},
 {img:'2-cert-course.jpg',alt:'شهادة إتمام دورة TP-102 من Createivo',kind:'شهادة دورة',title:'TP-102 - Full Stack',org:'Createivo',
  lines:['بناء مواقع الويب باستخدام HTML وCSS3 وJavaScript وVue.js وPHP وMySQL مع إطار Laravel','أتممت الدورة بنجاح، <bdi>17/3/2026</bdi>','رمز التحقق المكتوب على الشهادة: <bdi dir="ltr">EpLSrK5</bdi>']}
],
en:[
 {img:'1-cert-work.jpg',alt:'Work certificate from Createivo Company',kind:'Work experience',title:'Web developer using PHP',org:'Createivo Company (El Mansoura branch)',
  lines:['Department of web design and development','25/4/2026 to 21/7/2026']},
 {img:'2-cert-course.jpg',alt:'Certificate of achievement, course TP-102, Createivo',kind:'Course certificate',title:'TP-102 - Full Stack',org:'Createivo',
  lines:['Building web sites using HTML, CSS3, JavaScript, Vue.js, PHP and MySQL with the Laravel framework','Successfully completed, 17/3/2026','Verification code shown on the certificate: <bdi dir="ltr">EpLSrK5</bdi>']}
]};

const SKILLS={
ar:[['HTML','CSS3','JavaScript','Vue.js','PHP','Laravel','MySQL'],['Git','GitHub','GitHub Pages','Chrome DevTools'],['React','Node.js','Express','قواعد بيانات']],
en:[['HTML','CSS3','JavaScript','Vue.js','PHP','Laravel','MySQL'],['Git','GitHub','GitHub Pages','Chrome DevTools'],['React','Node.js','Express','Databases']]};
let lang=(function(){try{return localStorage.getItem('em_lang')||'ar'}catch(e){return 'ar'}})();
let theme=(function(){try{return localStorage.getItem('em_theme')||'dark'}catch(e){return 'dark'}})();
let modal=null;
const st={todo:null,weather:{city:0,data:null,state:'idle'},quiz:{step:0,picked:null,score:0},codeTab:0};
const esc=s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
const dirOf=()=>lang==='ar'?'rtl':'ltr';
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const hasDemo=p=>!!(p.demo||p.frame||p.page);
const T=()=>copy[lang];
const NAV=[['about','about'],['certs','certs'],['projects','projects'],['stack','stack'],['contact','contact']];
const MENU=[['about','about'],['certs','certs'],['projects','projects'],['stack','stack'],['skills','skillsH'],['contact','contact']];

function codeHTML(i){
  const lines=CODE[i].split('\n').map((l,n)=>`<span class="ln">${n+1}</span>${esc(l)}`).join('\n');
  return `<pre class="code" tabindex="0"><code>${lines}</code></pre>`;
}

function navHTML(t){
  return `<nav class="nav" id="nav">
  <a class="nav-brand" href="#top"><b>EM</b><span>${t.name}</span></a>
  <div class="nav-links">${NAV.map(s=>`<a href="#${s[0]}" data-nav="${s[0]}">${t.nav[s[1]]}</a>`).join('')}</div>
  <div class="nav-tools">
    <button type="button" class="ib" data-a="theme" aria-label="${t.theme}"><span class="i-sun">${ICN.sun}</span><span class="i-moon">${ICN.moon}</span></button>
    <button type="button" class="ib t" data-a="lang" aria-label="${t.langLabel}">${t.langLabel}</button>
    <button type="button" class="ib nav-burger" data-a="menu" aria-label="${t.menuLabel}">${ICN.menu}</button>
  </div>
</nav>`;
}

function heroHTML(t){
  const demos=projects.filter(hasDemo).length;
  return `<header class="hero" id="top">
  <div class="hero-in">
    <div class="hero-txt">
      <span class="pill" data-rv><i class="dot"></i>${t.pill}</span>
      <p class="eyebrow" data-rv style="transition-delay:70ms;margin:20px 0 0"><i aria-hidden="true"></i><span>${t.hello}</span></p>
      <div class="mask" data-mask><h1>${t.name}</h1></div>
      <p class="hero-role" data-rv style="transition-delay:240ms">${t.role}</p>
      <p class="hero-p" data-rv style="transition-delay:320ms">${t.intro}</p>
      <div class="hero-cta" data-rv style="transition-delay:400ms">
        <a class="btn pri" href="#projects" data-magnet><span>${t.cta1}</span>${ICN.arrow}</a>
        <a class="btn gho" href="${GH}" target="_blank" rel="noopener" data-magnet>${ICN.gh}<span>GitHub</span></a>
      </div>
      <div class="stats" data-rv style="transition-delay:480ms">
        <div><b data-count="${projects.length}">0</b><span>${t.s1}</span></div>
        <div><b data-count="${demos}">0</b><span>${t.s2}</span></div>
        <div><b data-count="7">0</b><span>${t.s3}</span></div>
        <div><b data-count="2">0</b><span>${t.s4}</span></div>
      </div>
    </div>
    <div class="hero-art" data-rv style="transition-delay:180ms">
      <figure class="portrait" style="margin:0">
        <img src="4-photo.jpg" alt="${esc(lang==='ar'?'عصام محمد':'Esam Mohamed')}" width="800" height="1000" fetchpriority="high">
        <figcaption><div><b>${t.name}</b><span dir="ltr">MENIA SAMANNUD · EG</span></div></figcaption>
      </figure>
      <div class="badge-ring" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="rp" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"/></defs><text><textPath href="#rp" startOffset="0">FRONT END · BACK END · FULL STACK · </textPath></text></svg></div>
      <div class="float-chip c1"><i></i><span dir="ltr">TP-102 · Full Stack</span></div>
      <div class="float-chip c2"><i></i><span dir="ltr">Createivo</span></div>
    </div>
  </div>
  <div class="scroll-cue" aria-hidden="true"><span>SCROLL</span><i></i></div>
</header>`;
}

function marqHTML(){
  const items=TECH.map(x=>`<span><b dir="ltr">${x}</b><i></i></span>`).join('');
  return `<div class="marq" aria-hidden="true"><div class="marq-track">${items}${items}</div></div>`;
}

function secHead(num,title,sub){
  return `<div class="sec-head"><span class="sec-num" dir="ltr">${num}</span><div class="mask" data-mask><h2>${title}</h2></div><span class="line"></span></div>${sub?`<p class="sec-sub" data-rv>${sub}</p>`:''}`;
}

function aboutHTML(t){
  return `<section class="sec" id="about">
  ${secHead('01',t.aboutH)}
  <div class="about">
    <div class="about-txt">
      <p data-rv>${t.aboutP1}</p>
      <p data-rv style="transition-delay:80ms">${t.aboutP2}</p>
      <p class="note" data-rv style="transition-delay:160ms">${t.aboutNote}</p>
    </div>
    <div class="pathcard" data-rv style="transition-delay:120ms">
      <h3>${t.pathTitle}</h3>
      <ol class="path">${t.path.map((p,i)=>`<li class="${i===t.path.length-1?'dim':''}"><b>${p[0]}</b><span>${p[1]}</span></li>`).join('')}</ol>
    </div>
  </div>
  <figure class="reel" data-rv>
    <button type="button" class="reel-shot" data-reel aria-label="${esc(t.reelPlay)}">
      <img src="semsem-intro-poster.jpg" alt="${esc(t.reelAlt)}" width="1440" height="810" loading="lazy" decoding="async">
      <span class="reel-len" dir="ltr">00:20</span>
      <span class="reel-play">${ICN.play}<span>${t.reelPlay}</span></span>
    </button>
    <figcaption class="reel-cap">
      <span class="reel-k" dir="ltr">${t.reelK}</span>
      <b>${t.reelT}</b>
      <span class="reel-p">${t.reelP}</span>
      <span class="reel-note">${t.reelNote}</span>
    </figcaption>
  </figure>
</section>`;
}

function certsHTML(t){
  return `<section class="sec" id="certs">
  ${secHead('02',t.certsH,t.certsSub)}
  <div class="certs">${certs[lang].map((it,i)=>`<article class="cert" data-rv style="transition-delay:${i*90}ms" data-tilt>
    <button type="button" class="cert-shot" data-cert="${i}" aria-label="${esc(it.alt)}">
      <img src="${it.img}" alt="${esc(it.alt)}" loading="lazy" decoding="async" width="1000" height="700">
      <span class="zoom-hint">${ICN.zoom}<span>${t.zoom}</span></span>
    </button>
    <div class="cert-body">
      <span class="badge">${it.kind}</span>
      <h3>${it.title}</h3>
      <p class="cert-org">${it.org}</p>
      ${it.lines.map(l=>`<p class="cert-line">${l}</p>`).join('')}
    </div>
  </article>`).join('')}</div>
</section>`;
}

function cardHTML(p,i,t,small){
  const n=String(i+1).padStart(2,'0');
  return `<article class="gcard${small?' sm':''}"${small?' data-rv style="transition-delay:'+(i%3)*70+'ms"':''}>
    <div class="gshot">
      <span class="gnum" dir="ltr">${n}</span>
      <div class="chrome" aria-hidden="true"><i></i><i></i><i></i></div>
      <img src="${p.img}" alt="${esc(p.alt[lang])}" loading="lazy" decoding="async" width="900" height="563">
    </div>
    <div class="gbody">
      <div class="gtop"><span class="badge">${t.badge}</span></div>
      <h3>${p.name[lang]}</h3>
      <p>${p.desc[lang]}</p>
      <div class="tags">${p.tech.map(x=>`<span class="tag" dir="ltr">${x}</span>`).join('')}</div>
      <div class="gacts">
        ${p.page?`<a class="btn sm pri" href="${p.page}">${ICN.play}<span>${t.demoBtn}</span></a>`:''}
        ${hasDemo(p)&&!p.page?`<button type="button" class="btn sm pri" data-demo="${p.id}">${ICN.play}<span>${t.demoBtn}</span></button>`:''}
        ${p.url?`<a class="btn sm gho" href="${p.url}" target="_blank" rel="noopener">${ICN.ext}<span>${t.visitBtn}</span></a>`:''}
      </div>
    </div>
  </article>`;
}

function projectsHTML(t){
  const feat=FEATURED.map(id=>projects.find(p=>p.id===id)).filter(Boolean);
  const rest=projects.filter(p=>FEATURED.indexOf(p.id)<0);
  return `<section class="sec" id="projects">
  ${secHead('03',t.projH,t.projSub)}
  </section>
  <div class="gal" id="gal"><div class="gal-pin"><div class="gal-track" id="gal-track">${feat.map((p,i)=>cardHTML(p,i,t,false)).join('')}</div></div></div>
  <section class="sec" style="padding-top:clamp(10px,2vw,20px)">
    <p class="gal-hint" aria-hidden="true"><i></i>${t.hint}</p>
    <div style="margin-top:clamp(46px,7vw,80px)">${secHead('03.1',t.moreH,t.moreSub)}</div>
    <div class="grid">${rest.map((p,i)=>cardHTML(p,i+FEATURED.length,t,true)).join('')}</div>
  </section>`;
}

function stackHTML(t){
  return `<section class="sec" id="stack">
  ${secHead('04',t.stackH,t.stackSub)}
  <div class="stack-cols">
    <div class="stack-col">
      <div class="panel" data-rv>
        <h3>${t.stackListH}</h3>
        <div class="layers">${t.layers.map(l=>`<div class="layer"><b>${l[0]}</b><span>${l[1]}</span></div>`).join('')}</div>
      </div>
      <div class="panel" data-rv style="transition-delay:80ms">
        <h3>${t.vueH}</h3>
        <p class="p-p">${t.vueP}</p>
        <div class="vue-demo" id="vue-demo">${t.vueLoad}</div>
      </div>
    </div>
    <div class="stack-col">
      <div class="panel" data-rv style="transition-delay:120ms">
        <h3>${t.codeH}</h3>
        <p class="p-p">${t.codeP}</p>
        <div class="tabs">${t.files.map((f,i)=>`<button type="button" class="tab${i===st.codeTab?' is-on':''}" data-code="${i}">${f}</button>`).join('')}</div>
        <div id="code-out">${codeHTML(st.codeTab)}</div>
        <p class="p-note">${t.codeNote}</p>
      </div>
    </div>
  </div>
</section>`;
}

function skillsHTML(t){
  const g=SKILLS[lang],labels=[t.skill1,t.skill2,t.skill3];
  return `<section class="sec" id="skills">
  ${secHead('05',t.skillsH)}
  <div class="skills">${g.map((list,i)=>`<div class="skillcard" data-rv style="transition-delay:${i*80}ms">
    <h3>${labels[i]}</h3>
    <div class="chips">${list.map(s=>`<span class="chip${i===2?' gho':''}" dir="ltr">${s}</span>`).join('')}</div>
  </div>`).join('')}</div>
</section>`;
}

function contactHTML(t){
  return `<section class="sec" id="contact" style="padding-bottom:0">
  <div class="contact" data-rv>
    <h2>${t.contactH}</h2>
    <p>${t.contactP}</p>
    <div class="contact-row">
      <a class="btn pri" href="mailto:${MAIL}" data-magnet>${ICN.mail}<span>${t.btnMail}</span></a>
      <button type="button" class="btn gho" data-a="copy" data-magnet>${ICN.copy}<span data-copy-label>${t.btnCopy}</span></button>
      <a class="btn gho" href="${GH}" target="_blank" rel="noopener" data-magnet>${ICN.gh}<span>${t.btnGh}</span></a>
    </div>
  </div>
  <footer class="foot">
    <div class="f-line"><b>${t.name}</b><span>${t.footNote}</span></div>
    <div class="f-line"><span>${t.built}</span><span>${t.updated}</span>
      <button type="button" class="top" data-a="top">${ICN.up}<span>${t.top}</span></button>
    </div>
  </footer>
</section>`;
}

function render(){
  const t=T();
  document.documentElement.lang=lang;
  document.documentElement.dir=dirOf();
  document.documentElement.setAttribute('data-theme',theme);
  document.title=lang==='ar'?'عصام محمد | مطور ويب':'Esam Mohamed | Web Developer';
  app.innerHTML=navHTML(t)+heroHTML(t)+marqHTML()+aboutHTML(t)+certsHTML(t)+projectsHTML(t)+stackHTML(t)+skillsHTML(t)+contactHTML(t);
  afterRender();
}
/* ================= motion ================= */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;

function splitHeads(){}

let io=null;
function bindReveal(){
  const els=document.querySelectorAll('[data-rv],[data-mask]');
  if(!('IntersectionObserver' in window)||reduce){els.forEach(e=>e.classList.add('in'));countUpAll();return}
  if(io) io.disconnect();
  io=new IntersectionObserver((es)=>{
    es.forEach(e=>{
      if(!e.isIntersecting) return;
      e.target.classList.add('in');
      if(e.target.classList.contains('stats')) countUp(e.target);
      io.unobserve(e.target);
    });
  },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach(e=>io.observe(e));
}
function countUp(scope){
  scope.querySelectorAll('[data-count]').forEach(el=>{
    if(el.dataset.done) return;
    el.dataset.done='1';
    const to=+el.dataset.count,t0=performance.now(),dur=1150;
    (function step(now){
      const p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,3);
      el.textContent=String(Math.round(to*e));
      if(p<1) requestAnimationFrame(step);
    })(t0);
  });
}
function countUpAll(){document.querySelectorAll('.stats').forEach(countUp)}

function bindTilt(){
  if(!fine||reduce) return;
  document.querySelectorAll('[data-tilt]').forEach(el=>{
    el.addEventListener('pointermove',ev=>{
      const r=el.getBoundingClientRect();
      const px=(ev.clientX-r.left)/r.width-.5, py=(ev.clientY-r.top)/r.height-.5;
      el.style.transform=`perspective(900px) rotateY(${px*7}deg) rotateX(${-py*7}deg) translateY(-4px)`;
    });
    el.addEventListener('pointerleave',()=>{el.style.transform=''});
  });
}
function bindMagnet(){
  if(!fine||reduce) return;
  document.querySelectorAll('[data-magnet]').forEach(el=>{
    el.addEventListener('pointermove',ev=>{
      const r=el.getBoundingClientRect();
      el.style.transform=`translate(${((ev.clientX-r.left)/r.width-.5)*10}px,${((ev.clientY-r.top)/r.height-.5)*8}px)`;
    });
    el.addEventListener('pointerleave',()=>{el.style.transform=''});
  });
}

/* custom cursor */
(function cursor(){
  const box=document.getElementById('cur'); if(!box||!fine||reduce) return;
  const dot=box.querySelector('.cur-d'),ring=box.querySelector('.cur-r');
  let tx=innerWidth/2,ty=innerHeight/2,rx=tx,ry=ty;
  addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;dot.style.transform=`translate(${tx}px,${ty}px) translate(-50%,-50%)`;box.classList.add('is-live')},{passive:true});
  (function loop(){rx+=(tx-rx)*.16;ry+=(ty-ry)*.16;ring.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`;requestAnimationFrame(loop)})();
  document.addEventListener('pointerover',e=>{
    const hot=e.target.closest('a,button,[data-tilt],.gcard');
    box.classList.toggle('is-hot',!!hot);
  });
})();

/* pinned horizontal gallery */
const gal=()=>document.getElementById('gal');
function measureGallery(){
  const g=gal(); if(!g) return;
  const track=document.getElementById('gal-track'); if(!track) return;
  if(innerWidth<=980){g.style.height='auto';track.style.transform='';return}
  const dist=Math.max(0,track.scrollWidth-innerWidth);
  g.dataset.dist=dist;
  g.style.height=(innerHeight+dist)+'px';
  updateGallery();
}
function updateGallery(){
  const g=gal(); if(!g||innerWidth<=980) return;
  const dist=+(g.dataset.dist||0); if(!dist) return;
  const track=document.getElementById('gal-track');
  const p=Math.min(1,Math.max(0,-g.getBoundingClientRect().top/dist));
  const x=(getComputedStyle(track).direction==='rtl'?1:-1)*p*dist;
  track.style.transform=`translate3d(${x}px,0,0)`;
}

/* ================= demos ================= */
function todoHTML(){
  const d=demoCopy.todo[lang];
  if(!st.todo||(st.todo.lang!==lang&&!st.todo.edited)){st.todo={lang,edited:st.todo?st.todo.edited:false,draft:'',tasks:d.seed.map(x=>({text:x,done:false}))}}
  const W=st.todo,done=W.tasks.filter(x=>x.done).length,pct=W.tasks.length?Math.round(done/W.tasks.length*100):0;
  return `<div class="demo" dir="${dirOf()}">
    <div class="d-t">${d.title}</div>
    <div class="d-prog"><i style="width:${pct}%"></i></div>
    <form class="d-add" id="todo-form"><input id="todo-in" value="${esc(W.draft)}" placeholder="${d.placeholder}" aria-label="${d.placeholder}" autocomplete="off"><button type="submit">${d.add}</button></form>
    <div>${W.tasks.length?W.tasks.map((x,i)=>`<div class="d-task${x.done?' done':''}"><button type="button" class="d-chk" data-a="t-toggle" data-i="${i}" aria-label="${d.done}">${x.done?'✓':''}</button><span>${esc(x.text)}</span><button type="button" class="d-del" data-a="t-del" data-i="${i}" aria-label="×">×</button></div>`).join(''):`<p class="d-e">${d.empty}</p>`}</div>
  </div>`;
}
function weatherHTML(){
  const d=demoCopy.weather[lang],W=st.weather;
  return `<div class="demo" dir="${dirOf()}">
    <div class="d-cities"><span class="d-t">${d.choose}</span>${cities.map((c,i)=>`<button type="button" class="d-city${i===W.city&&W.data?' on':''}" data-a="w-city" data-i="${i}">${c.name[lang]}</button>`).join('')}</div>
    ${W.state==='loading'?`<p class="d-e">${d.loading}</p>`:''}
    ${W.state==='error'?`<p class="d-e">${d.error}</p>`:''}
    ${W.state==='idle'&&W.data?`<div class="d-now"><div class="d-temp"><bdi>${Math.round(W.data.temperature_2m)}°</bdi></div><div class="d-cond">${weatherText(W.data.weather_code,lang)}</div><div class="d-rows"><span>${d.wind}: <bdi>${Math.round(W.data.wind_speed_10m)} ${d.kmh}</bdi></span><span>${d.humidity}: <bdi>${Math.round(W.data.relative_humidity_2m)}%</bdi></span><span>${d.feels}: <bdi>${Math.round(W.data.apparent_temperature)}°</bdi></span></div></div>`:''}
  </div>`;
}
function quizHTML(){
  const d=demoCopy.quiz[lang],Q=st.quiz,n=quizQuestions.length,fin=Q.step>=n,q=quizQuestions[Math.min(Q.step,n-1)];
  if(fin) return `<div class="demo" dir="${dirOf()}"><div class="d-res"><div class="d-t">${d.result}: <bdi>${Q.score} ${d.of} ${n}</bdi></div><button type="button" class="d-btn" data-a="q-restart" style="margin-top:14px">${d.restart}</button></div></div>`;
  return `<div class="demo" dir="${dirOf()}">
    <div class="d-t">${d.score}: <bdi>${Q.score}</bdi> · <bdi>${Q.step+1} ${d.of} ${n}</bdi></div>
    <div class="d-prog"><i style="width:${Q.step/n*100}%"></i></div>
    <p class="d-q">${q.q[lang]}</p>
    ${q.options.map((o,i)=>{const cls=Q.picked===null?'':(i===q.correct?' ok':(i===Q.picked?' no':''));return `<button type="button" class="d-opt${cls}" data-a="q-pick" data-i="${i}">${o[lang]}</button>`}).join('')}
    ${Q.picked!==null?`<button type="button" class="d-btn" data-a="q-next">${d.next}</button>`:''}
  </div>`;
}
function demoBody(p){return p.demo==='todo'?todoHTML():p.demo==='weather'?weatherHTML():quizHTML()}

function bindDemo(p){
  const host=ovl.querySelector('.native');
  if(!host) return;
  const paint=()=>{host.innerHTML=demoBody(p)};
  if(p.demo==='todo'){
    host.addEventListener('submit',e=>{
      if(!e.target.matches('#todo-form')) return;
      e.preventDefault();
      const inp=host.querySelector('#todo-in'),v=inp.value.trim();
      if(!v) return;
      st.todo.tasks.push({text:v,done:false});st.todo.draft='';st.todo.edited=true;paint();
      const f=host.querySelector('#todo-in'); if(f) f.focus();
    });
    host.addEventListener('input',e=>{if(e.target.id==='todo-in'&&st.todo) st.todo.draft=e.target.value});
  }
}

/* ================= intro reel ================= */
function playReel(btn){
  const fig=btn.closest('.reel'); if(!fig) return;
  const v=document.createElement('video');
  v.className='reel-video';
  v.src='semsem-intro.mp4';
  v.poster='semsem-intro-poster.jpg';
  v.controls=true; v.playsInline=true; v.preload='auto';
  v.setAttribute('playsinline','');
  v.setAttribute('aria-label',T().reelT);
  btn.replaceWith(v);
  const p=v.play(); if(p&&p.catch) p.catch(()=>{});
  try{v.focus()}catch(e){}
}

/* ================= overlay ================= */
function closeOverlay(){
  ovl.hidden=true;ovl.innerHTML='';ovl.className='ovl';document.body.style.overflow='';modal=null;
}
function openDemo(id){
  const p=projects.find(x=>x.id===id); if(!p) return;
  const t=T();modal={type:'demo',id};
  ovl.hidden=false;ovl.className='ovl';document.body.style.overflow='hidden';
  ovl.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(p.name[lang])}">
    <div class="sheet-h"><div class="t"><span class="badge">${t.badge}</span><b>${p.name[lang]}</b></div>
      <button type="button" class="sheet-x" data-a="close" aria-label="${t.close}">${ICN.close}</button></div>
    <div class="sheet-b">${p.frame?`<iframe src="${p.frame}.html?lang=${lang}" title="${esc(p.name[lang])}"></iframe>`:`<div class="native">${demoBody(p)}</div>`}</div>
  </div>`;
  if(!p.frame) bindDemo(p);
  ovl.querySelector('.sheet-x').focus();
}
function openCert(i){
  const it=certs[lang][i]; if(!it) return;
  modal={type:'cert',id:i};
  ovl.hidden=false;ovl.className='ovl';document.body.style.overflow='hidden';
  ovl.innerHTML=`<div class="lb"><button type="button" class="sheet-x" data-a="close" aria-label="${T().close}">${ICN.close}</button>
    <img src="${it.img}" alt="${esc(it.alt)}"><div class="lb-cap">${it.title} — ${it.org}</div></div>`;
  ovl.querySelector('.sheet-x').focus();
}

/* ================= vue demo ================= */
let vueScript=null;
function mountVue(){
  const el=document.getElementById('vue-demo'); if(!el) return;
  const t=T();
  function go(){
    const V=window.Vue;
    if(!V){el.textContent=t.vueFail;return}
    el.innerHTML='';
    try{
      V.createApp({
        data(){return{topics:TOPICS.map(n=>({name:n,on:false}))}},
        computed:{done(){return this.topics.filter(x=>x.on).length},pct(){return Math.round(this.done/this.topics.length*100)}},
        methods:{reset(){this.topics.forEach(x=>{x.on=false})}},
        template:'<div><ul><li v-for="t in topics" :key="t.name"><label><input type="checkbox" v-model="t.on"><span dir="ltr">{{ t.name }}</span></label></li></ul>'
          +'<div class="vbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="pct"><i :style="{width:pct+\'%\'}"></i></div>'
          +'<div class="vfoot"><span>{{ done }} '+t.vOf+' {{ topics.length }} · {{ pct }}%</span><button type="button" @click="reset">'+t.vReset+'</button></div></div>'
      }).mount(el);
    }catch(err){el.textContent=t.vueFail}
  }
  if(window.Vue){go();return}
  if(!vueScript){
    vueScript=document.createElement('script');
    vueScript.src='https://cdn.jsdelivr.net/npm/vue@3.4.38/dist/vue.global.prod.js';
    vueScript.async=true;
    vueScript.addEventListener('load',mountVue);
    vueScript.addEventListener('error',()=>{const e=document.getElementById('vue-demo');if(e)e.textContent=T().vueFail});
    document.head.appendChild(vueScript);
  }
}

/* ================= after render ================= */
function afterRender(){
  splitHeads();
  bindReveal();
  bindTilt();
  bindMagnet();
  measureGallery();
  mountVue();
  document.querySelectorAll('.gal-track').forEach(t=>{t.scrollLeft=0});
}

/* ================= events ================= */
document.addEventListener('click',e=>{
  const reelBtn=e.target.closest('[data-reel]');
  if(reelBtn){playReel(reelBtn);return}
  const certBtn=e.target.closest('[data-cert]');
  if(certBtn){openCert(+certBtn.dataset.cert);return}
  const demoBtn=e.target.closest('[data-demo]');
  if(demoBtn){openDemo(demoBtn.dataset.demo);return}
  const codeBtn=e.target.closest('[data-code]');
  if(codeBtn){
    st.codeTab=+codeBtn.dataset.code;
    document.querySelectorAll('[data-code]').forEach(b=>b.classList.toggle('is-on',+b.dataset.code===st.codeTab));
    const out=document.getElementById('code-out'); if(out) out.innerHTML=codeHTML(st.codeTab);
    return;
  }
  if(e.target===ovl){closeOverlay();return}
  const b=e.target.closest('[data-a]'); if(!b) return;
  const a=b.dataset.a;
  if(a==='close'){closeOverlay();return}
  if(a==='theme'){
    theme=theme==='dark'?'light':'dark';
    document.documentElement.setAttribute('data-theme',theme);
    save('em_theme',theme);
    return;
  }
  if(a==='lang'){
    lang=lang==='ar'?'en':'ar';
    save('em_lang',lang);
    closeOverlay();
    const y=window.scrollY;
    render();
    requestAnimationFrame(()=>{window.scrollTo(0,y);measureGallery()});
    return;
  }
  if(a==='menu'){openMenu();return}
  if(a==='top'){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});return}
  if(a==='copy'){
    const done=()=>{const l=b.querySelector('[data-copy-label]');if(!l)return;const old=l.textContent;l.textContent=T().copied;setTimeout(()=>{l.textContent=old},1800)};
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(MAIL).then(done,()=>{});
    else{const i=document.createElement('input');i.value=MAIL;document.body.appendChild(i);i.select();try{document.execCommand('copy')}catch(err){}i.remove();done()}
    return;
  }
  /* native demo actions */
  if(a==='t-toggle'&&st.todo){const i=+b.dataset.i;st.todo.tasks[i].done=!st.todo.tasks[i].done;st.todo.edited=true;repaintDemo();return}
  if(a==='t-del'&&st.todo){st.todo.tasks.splice(+b.dataset.i,1);st.todo.edited=true;repaintDemo();return}
  if(a==='w-city'){loadWeather(+b.dataset.i);return}
  if(a==='q-pick'){const Q=st.quiz;if(Q.picked===null){Q.picked=+b.dataset.i;if(Q.picked===quizQuestions[Q.step].correct)Q.score++;repaintDemo()}return}
  if(a==='q-next'){st.quiz.step++;st.quiz.picked=null;repaintDemo();return}
  if(a==='q-restart'){st.quiz={step:0,picked:null,score:0};repaintDemo();return}
});
function repaintDemo(){
  const p=modal&&projects.find(x=>x.id===modal.id);
  const host=ovl.querySelector('.native');
  if(!p||!host) return;
  host.innerHTML=demoBody(p);
}
function loadWeather(i){
  const W=st.weather;W.city=i;W.state='loading';repaintDemo();
  const c=cities[i];
  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`)
    .then(r=>r.json())
    .then(j=>{W.data=j.current;W.state='idle';repaintDemo()})
    .catch(()=>{W.state='error';repaintDemo()});
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(!ovl.hidden){closeOverlay();return}
    const m=document.getElementById('menu'); if(m) m.remove();
  }
});
document.addEventListener('click',e=>{
  const link=e.target.closest('.nav a, .menu a');
  if(!link) return;
  const m=document.getElementById('menu'); if(m) m.remove();
});

/* mobile menu */
function openMenu(){
  const t=T();
  const old=document.getElementById('menu'); if(old){old.remove();return}
  const m=document.createElement('div');
  m.className='menu';m.id='menu';
  m.innerHTML=MENU.map((s,i)=>`<a href="#${s[0]}" style="animation-delay:${i*45}ms"><i>0${i+1}</i>${t[s[1]]}</a>`).join('')
    +`<button type="button" class="ib menu-x" data-a="menu" aria-label="${t.close}">${ICN.close}</button>`;
  document.body.appendChild(m);
}

/* scroll: progress bar, gallery, nav state */
let raf=null;
function onScroll(){
  if(raf) return;
  raf=requestAnimationFrame(()=>{
    raf=null;
    const h=document.documentElement;
    const max=h.scrollHeight-innerHeight;
    const p=max>0?Math.min(1,Math.max(0,h.scrollTop/max)):0;
    const fill=document.getElementById('sbar-fill');
    if(fill) fill.style.transform=`scaleX(${p})`;
    updateGallery();
  });
}
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',()=>{measureGallery();onScroll()},{passive:true});
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(measureGallery);

/* nav active section */
(function navState(){
  const obs=new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(!e.isIntersecting) return;
      const id=e.target.id;
      document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('is-on',a.dataset.nav===id));
    });
  },{rootMargin:'-45% 0px -50% 0px'});
  const watch=()=>['about','certs','projects','stack','skills','contact'].forEach(id=>{const s=document.getElementById(id);if(s)obs.observe(s)});
  watch();
  window.__watchNav=watch;
})();

/* ================= boot ================= */
(function boot(){
  document.documentElement.classList.add('js');
  const ld=document.getElementById('ld');
  const pct=ld&&ld.querySelector('.ld-pct');
  if(pct&&!reduce){
    let v=0;const iv=setInterval(()=>{v=Math.min(100,v+Math.round(4+Math.random()*9));pct.textContent=String(v).padStart(2,'0')+' — 100';if(v>=100)clearInterval(iv)},90);
  }
  const kill=()=>{document.documentElement.classList.add('ld-done');if(ld&&ld.parentNode)ld.parentNode.removeChild(ld)};
  setTimeout(kill,reduce?0:2350);
  render();
  onScroll();
})();
})();
