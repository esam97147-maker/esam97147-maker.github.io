(function(){
var C={
ar:{label:'الشهادات والخبرة',hint:'اضغط على الصورة لتكبيرها',close:'إغلاق',
items:[
{img:'1-cert-work.jpg',alt:'شهادة خبرة من شركة Createivo',kind:'خبرة عملية',title:'مطور ويب باستخدام PHP',org:'شركة Createivo (فرع المنصورة)',lines:['قسم تصميم وتطوير الويب','من <bdi>25/4/2026</bdi> إلى <bdi>21/7/2026</bdi>']},
{img:'2-cert-course.jpg',alt:'شهادة إتمام دورة TP-102 من Createivo',kind:'شهادة دورة',title:'TP-102 - Full Stack',org:'Createivo',lines:['بناء مواقع الويب باستخدام HTML وCSS3 وJavaScript وVue.js وPHP وMySQL مع إطار Laravel','أتممت الدورة بنجاح، <bdi>17/3/2026</bdi>','رمز التحقق المكتوب على الشهادة: <bdi dir="ltr">EpLSrK5</bdi>']}]},
en:{label:'Certificates & experience',hint:'Tap an image to enlarge',close:'Close',
items:[
{img:'1-cert-work.jpg',alt:'Work certificate from Createivo Company',kind:'Work experience',title:'Web developer using PHP',org:'Createivo Company (El Mansoura branch)',lines:['Department of web design and development','25/4/2026 to 21/7/2026']},
{img:'2-cert-course.jpg',alt:'Certificate of achievement, course TP-102, Createivo',kind:'Course certificate',title:'TP-102 - Full Stack',org:'Createivo',lines:['Building web sites using HTML, CSS3, JavaScript, Vue.js, PHP and MySQL with the Laravel framework','Successfully completed, 17/3/2026','Verification code shown on the certificate: <bdi dir="ltr">EpLSrK5</bdi>']}]}
};
var app=document.getElementById('app');if(!app)return;
function html(l){var c=C[l];return '<div class="sec-h"><span class="sec-n" dir="ltr">01.5.</span><h2>'+c.label+'</h2></div><p class="sec-sub">'+c.hint+'</p><div class="cert-grid">'+c.items.map(function(it,i){return '<article class="cert-card"><button type="button" class="cert-thumb" data-cert="'+i+'" aria-label="'+it.alt+'"><img src="'+it.img+'" alt="'+it.alt+'" loading="lazy" decoding="async"></button><div class="cert-info"><span class="badge">'+it.kind+'</span><h3>'+it.title+'</h3><p class="cert-org">'+it.org+'</p>'+it.lines.map(function(t){return '<p class="cert-line">'+t+'</p>'}).join('')+'</div></article>'}).join('')+'</div>'}
function lang(){return document.documentElement.lang==='en'?'en':'ar'}
var busy=false;
function inject(){if(busy)return;busy=true;var about=document.getElementById('about');if(about){var s=document.getElementById('certs');var l=lang();if(!s||s.getAttribute('data-l')!==l){if(!s){s=document.createElement('section');s.className='sec';s.id='certs';about.parentNode.insertBefore(s,about.nextSibling)}s.setAttribute('data-l',l);s.innerHTML=html(l)}}busy=false}
new MutationObserver(inject).observe(app,{childList:true});
new MutationObserver(inject).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
inject();
var lb=null;
function closeLb(){if(lb){lb.remove();lb=null;document.body.style.overflow=''}}
function openLb(i){closeLb();var l=lang(),c=C[l],it=c.items[i];lb=document.createElement('div');lb.className='cert-lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.dir=l==='ar'?'rtl':'ltr';lb.innerHTML='<button type="button" class="cert-lb-x" aria-label="'+c.close+'">×</button><img src="'+it.img+'" alt="'+it.alt+'">';document.body.appendChild(lb);document.body.style.overflow='hidden'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-cert]');if(b){openLb(+b.getAttribute('data-cert'));return}if(lb&&(e.target===lb||e.target.closest('.cert-lb-x')||e.target.tagName==='IMG'))closeLb()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb()});
})();
