const sb=supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652]/g,'');
(function(){let t;try{t=localStorage.getItem('theme')}catch(e){}t=t||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t})();
addEventListener('DOMContentLoaded',()=>{const b=$('#themeBtn');if(b){const set=()=>b.textContent=document.documentElement.dataset.theme==='dark'?'☀':'☾';set();b.onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}set()}}loadSettings()});
async function loadSettings(){const{data:s}=await sb.from('university_settings').select('*').eq('id',1).maybeSingle();if(!s)return;
 if(s.logo_url){$('#logo')&&($('#logo').src=s.logo_url);const w=$('#wm');w.style.cssText=`background-image:url("${s.logo_url}");opacity:${s.wm_opacity};background-size:${s.wm_size}vmin;background-position:${s.wm_pos}`}
 const f=$('#foot');if(f)f.innerHTML=`<img src="${esc(s.logo_url||'')}" alt="" class="flogo"><p style="color:var(--gold);margin:.3rem 0;font-family:'Reem Kufi',sans-serif">الغد الواعد والمستقبل المشرق</p><p>${esc(s.name_ar)} — ${esc(s.name_en)}</p><p>${s.email?`<a dir="ltr" href="mailto:${esc(s.email.trim())}" style="display:inline-block;margin:0 .6rem">${esc(s.email)}</a>`:''}${s.phone?`<a dir="ltr" href="tel:${esc(s.phone.replace(/[^\d+]/g,''))}" style="display:inline-block;margin:0 .6rem">${esc(s.phone)}</a>`:''}</p>`}
async function track(page,doctor_id=null){try{let v=localStorage.getItem('vid');if(!v){v=crypto.randomUUID();localStorage.setItem('vid',v)}
 let s=sessionStorage.getItem('sid');if(!s){s=crypto.randomUUID();sessionStorage.setItem('sid',s)}
 const k='seen:'+page+(doctor_id||'');if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,1);
 await sb.from('page_views').insert({visitor_id:v,session_id:s,page,doctor_id})}catch(e){}}
function card(d){return `<button class="dcard" data-id="${d.id}"><img loading="lazy" src="${esc(d.photo_url||'assets/images/avatar.svg')}" alt=""><b>${esc(ti(d.title))} ${esc(pick(d.name_ar,d.name_en))}</b><span>${esc(LANG==='en'?d.name_ar:d.name_en)}</span><small>${esc(fn(d.faculties))} · ${esc(d.specialization)}</small></button>`}

/* ===== اللغة / Language ===== */
const ADMIN=/admin\.html/.test(location.pathname);
let LANG='ar';try{if(!ADMIN)LANG=localStorage.getItem('lang')||'ar'}catch(e){}
document.documentElement.lang=LANG;document.documentElement.dir=LANG==='en'?'ltr':'rtl';
const pick=(a,b)=>LANG==='en'&&b?b:(a||b||'');
const TI={"د.":"Dr.","د":"Dr.","دكتور":"Dr.","بروف.":"Prof.","بروفيسور":"Prof.","أ.د.":"Prof.","أ.د":"Prof.","أستاذ":"Prof.","أستاذ مشارك":"Assoc. Prof.","أستاذ مساعد":"Asst. Prof.","م.":"Eng."};
const ti=t=>t?(LANG==='en'?(TI[t.trim()]||t):t):'';
const fn=f=>f?pick(f.name_ar,f.name_en):'';
const EN={"جامعة البطانة":"University of Butana","المنصة الأكاديمية – جامعة البطانة":"Academic Platform – University of Butana","أعضاء هيئة التدريس":"Faculty Members","بجامعة البطانة":"at the University of Butana",
"ابحث بالاسم أو الكلية أو التخصص — النتائج تظهر من أول حرف.":"Search by name, faculty or specialization. Results appear from the first letter.","اكتب حرفًا… أ ، A ، Ahmed":"Type a letter… A, أ, Ahmed","بحث":"Search",
"عضو هيئة تدريس":"faculty members","كلية":"faculties","الأعضاء":"Members","الغد الواعد والمستقبل المشرق":"A Promising Tomorrow and a Bright Future","لم يُنشر أي ملف بعد. أضف أول عضو من لوحة التحكم.":"No profiles published yet.",
"لا توجد نتائج مطابقة. جرّب جزءًا آخر من الاسم أو التخصص.":"No matching results. Try another part of the name or specialization.","المؤهلات":"Qualifications","أبرز الإنجازات":"Key achievements",
"تحميل السيرة الذاتية":"Download CV","عرض الملف الأكاديمي الكامل":"View full academic profile","إغلاق":"Close","تبديل المظهر":"Toggle theme",
"نسجّل زيارات مجهولة الهوية لتحسين المنصة؛ لا نجمع أسماء أو بريدًا للزوار.":"We record anonymous visits to improve the platform; we do not collect visitors’ names or emails.",
"الملف الأكاديمي":"Academic profile","جارٍ التحميل…":"Loading…","الملف غير متاح":"Profile not available","العودة للبحث":"Back to search","تحميل PDF":"Download PDF","طباعة السيرة":"Print CV","واتساب":"WhatsApp","مشاركة":"Share","رمز QR":"QR code",
"نبذة":"About","التواصل":"Contact","السيرة الذاتية":"Curriculum vitae","المؤهلات الأكاديمية":"Academic qualifications","الخبرات":"Experience","البحوث العلمية":"Research","الكتب والمؤلفات":"Books & publications","المؤتمرات":"Conferences",
"الجوائز والإنجازات":"Awards & achievements","الدورات التدريبية":"Training courses","تم نسخ الرابط ✓":"Link copied ✓","تحميل الصورة":"Download image",
"دخول المشرف":"Admin login","البريد":"Email","كلمة المرور":"Password","دخول":"Log in","بيانات الدخول غير صحيحة":"Incorrect email or password","الصفحة غير موجودة":"Page not found","العودة للرئيسية":"Back to home","غير موجود":"Not found"};
function applyLang(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){const k=n.nodeValue.trim();if(EN[k]){const v=n.nodeValue.replace(k,EN[k]);if(v!==n.nodeValue)n.nodeValue=v}}
 document.querySelectorAll('[placeholder],[aria-label]').forEach(e=>['placeholder','aria-label'].forEach(x=>{const v=e.getAttribute(x);if(v&&EN[v])e.setAttribute(x,EN[v])}));
 if(EN[document.title])document.title=EN[document.title]}
addEventListener('DOMContentLoaded',()=>{const tb=$('#themeBtn');const bs=$('.brand span');if(bs)bs.insertAdjacentHTML('beforeend','<small>الغد الواعد والمستقبل المشرق</small>');
 if(!ADMIN&&tb){const d=document.createElement('div');d.style.cssText='display:flex;gap:.5rem;align-items:center';tb.before(d);const b=document.createElement('button');b.textContent=LANG==='en'?'ع':'EN';b.setAttribute('aria-label','Language');
  b.style.cssText='width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:var(--surf);color:var(--gold);font-weight:600;font-size:.85rem;cursor:pointer';
  b.onclick=()=>{LANG=LANG==='en'?'ar':'en';try{localStorage.setItem('lang',LANG)}catch(e){}location.reload()};d.append(b,tb)}
 if(LANG==='en'){applyLang();let f;new MutationObserver(()=>{cancelAnimationFrame(f);f=requestAnimationFrame(applyLang)}).observe(document.body,{childList:true,subtree:true,characterData:true})}});
