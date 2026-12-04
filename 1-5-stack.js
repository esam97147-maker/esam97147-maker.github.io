(function(){
var T={
ar:{label:'التقنيات والتطبيق العملي',sub:'التقنيات اللي اتدربت عليها في دورة <bdi dir="ltr" style="white-space:nowrap">Full Stack</bdi> (<bdi dir="ltr" style="white-space:nowrap">TP-102</bdi>) من Createivo، مع تطبيق تجريبي وأمثلة كود. كلها أمثلة تدريبية، وليست أعمال عملاء.',
stackH:'الـ Stack اللي درسته',layers:[['الواجهة الأمامية','HTML · CSS3 · JavaScript · Vue.js'],['الواجهة الخلفية','PHP · Laravel'],['قاعدة البيانات','MySQL']],
vueBadge:'تجربة مباشرة',vueH:'مثال Vue.js: قائمة موضوعات الدورة',vueP:'مثال تدريبي صغير مبني بـ Vue 3: عرض بـ v-for، وربط بـ v-model، وشريط تقدم محسوب. العلامات هنا للتجربة فقط ولا تُحفظ.',
vueLoad:'جاري تحميل المثال...',vueFail:'تعذر تحميل Vue.js. جرّب تحديث الصفحة.',vDone:'تم',vOf:'من',vReset:'إعادة تعيين',
codeBadge:'نموذج كود',codeH:'Laravel وMySQL: واجهة برمجية للملاحظات',codeP:'نموذج كود تدريبي يوضح هيكل واجهة CRUD بـ Laravel وجدول MySQL. هذا كود للقراءة فقط وليس خادمًا شغالًا، لأن GitHub Pages لا يشغّل PHP.',
files:['قاعدة البيانات (migration)','النموذج (Model)','المتحكم (Controller)','المسارات (routes/api.php)'],
note:'مشروع تدريبي، وليس عملًا لعميل.'},
en:{label:'Stack & hands-on',sub:'The technologies I trained on in the Createivo Full Stack course (TP-102), with a small demo and code samples. All of it is practice work, not client work.',
stackH:'The stack I studied',layers:[['Front end','HTML · CSS3 · JavaScript · Vue.js'],['Back end','PHP · Laravel'],['Database','MySQL']],
vueBadge:'Live demo',vueH:'Vue.js demo: course topics checklist',vueP:'A small practice demo built with Vue 3: v-for rendering, v-model binding and a computed progress bar. Ticks are for trying only and are not saved.',
vueLoad:'Loading the demo...',vueFail:'Could not load Vue.js. Try refreshing the page.',vDone:'Done',vOf:'of',vReset:'Reset',
codeBadge:'Code sample',codeH:'Laravel & MySQL: a notes API',codeP:'A practice code sample showing the structure of a CRUD API in Laravel with a MySQL table. It is code to read, not a running server, because GitHub Pages cannot run PHP.',
files:['Database (migration)','Model','Controller','Routes (routes/api.php)'],
note:'Practice project, not client work.'}
};
var CODE=[
"Schema::create('notes', function (Blueprint $table) {\n    $table->id();\n    $table->string('title', 120);\n    $table->text('body')->nullable();\n    $table->timestamps();\n});",
"class Note extends Model\n{\n    protected $fillable = ['title', 'body'];\n}",
"class NoteController extends Controller\n{\n    public function index()\n    {\n        return Note::latest()->get();\n    }\n\n    public function store(Request $request)\n    {\n        $data = $request->validate([\n            'title' => 'required|string|max:120',\n            'body'  => 'nullable|string',\n        ]);\n        return Note::create($data);\n    }\n\n    public function destroy(Note $note)\n    {\n        $note->delete();\n        return response()->noContent();\n    }\n}",
"Route::apiResource('notes', NoteController::class);"
];
var TOPICS=['HTML','CSS3','JavaScript','Vue.js','PHP','MySQL','Laravel'];
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
var app=document.getElementById('app');if(!app)return;
function lang(){return document.documentElement.lang==='en'?'en':'ar'}
function html(l){var c=T[l];
return '<div class="sec-h"><span class="sec-n" dir="ltr">01.6.</span><h2>'+c.label+'</h2></div><p class="sec-sub">'+c.sub+'</p>'
+'<h3 class="st-h">'+c.stackH+'</h3><div class="st-layers">'+c.layers.map(function(x){return '<div class="st-layer"><span class="st-l">'+x[0]+'</span><span class="st-v" dir="ltr">'+x[1]+'</span></div>'}).join('')+'</div>'
+'<div class="st-grid"><article class="st-card"><span class="badge">'+c.vueBadge+'</span><h3>'+c.vueH+'</h3><p class="st-p">'+c.vueP+'</p><div class="st-vue" id="st-vue" dir="'+(l==='ar'?'rtl':'ltr')+'">'+c.vueLoad+'</div></article>'
+'<article class="st-card"><span class="badge">'+c.codeBadge+'</span><h3>'+c.codeH+'</h3><p class="st-p">'+c.codeP+'</p>'
+CODE.map(function(code,i){return '<p class="st-f">'+c.files[i]+'</p><pre class="st-code" dir="ltr" tabindex="0"><code>'+esc(code)+'</code></pre>'}).join('')
+'<p class="st-note">'+c.note+'</p></article></div>'}
var vueState=null;
function mountVue(l){var c=T[l],el=document.getElementById('st-vue');if(!el)return;
function go(){var V=window.Vue;if(!V){el.textContent=c.vueFail;return}
el.textContent='';
V.createApp({data:function(){return{topics:TOPICS.map(function(t){return{name:t,on:false}})}},
computed:{done:function(){return this.topics.filter(function(t){return t.on}).length},pct:function(){return Math.round(this.done/this.topics.length*100)}},
methods:{reset:function(){this.topics.forEach(function(t){t.on=false})}},
template:'<div><ul class="vu-list"><li v-for="t in topics" :key="t.name"><label><input type="checkbox" v-model="t.on"><span dir="ltr">{{ t.name }}</span></label></li></ul><div class="vu-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="pct"><i :style="{width:pct+\'%\'}"></i></div><div class="vu-foot"><span>{{ done }} '+c.vOf+' {{ topics.length }} · {{ pct }}%</span><button type="button" @click="reset">'+c.vReset+'</button></div></div>'}).mount(el)}
if(window.Vue){go();return}
if(!vueState){vueState=document.createElement('script');vueState.src='https://cdn.jsdelivr.net/npm/vue@3.4.38/dist/vue.global.prod.js';vueState.async=true;document.head.appendChild(vueState)}
vueState.addEventListener('load',function(){mountVue(lang())});
vueState.addEventListener('error',function(){var e=document.getElementById('st-vue');if(e)e.textContent=T[lang()].vueFail})}
var busy=false;
function patchSkills(){var sk=document.getElementById('skills');if(!sk)return;var tags=sk.querySelector('.tags');if(!tags||tags.getAttribute('data-st'))return;tags.setAttribute('data-st','1');['Vue.js','MySQL','Laravel'].forEach(function(n){if(tags.textContent.indexOf(n)<0){var s=document.createElement('span');s.className='tag';s.dir='ltr';s.textContent=n;tags.appendChild(s)}})}
function inject(){if(busy)return;busy=true;try{var after=document.getElementById('certs')||document.getElementById('about');if(after){var s=document.getElementById('stack');var l=lang();if(!s||s.getAttribute('data-l')!==l){if(!s){s=document.createElement('section');s.className='sec';s.id='stack';after.parentNode.insertBefore(s,after.nextSibling)}s.setAttribute('data-l',l);s.innerHTML=html(l);mountVue(l)}}patchSkills()}finally{busy=false}}
new MutationObserver(inject).observe(app,{childList:true,subtree:true});
new MutationObserver(inject).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
inject();setTimeout(inject,400);
})();
