const sb=supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652]/g,'');
(function(){let t;try{t=localStorage.getItem('theme')}catch(e){}t=t||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t})();
addEventListener('DOMContentLoaded',()=>{const b=$('#themeBtn');if(b){const set=()=>b.textContent=document.documentElement.dataset.theme==='dark'?'☀':'☾';set();b.onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}set()}}loadSettings()});
async function loadSettings(){const{data:s}=await sb.from('university_settings').select('*').eq('id',1).maybeSingle();if(!s)return;
 if(s.logo_url){$('#logo')&&($('#logo').src=s.logo_url);const w=$('#wm');w.style.cssText=`background-image:url("${s.logo_url}");opacity:${s.wm_opacity};background-size:${s.wm_size}vmin;background-position:${s.wm_pos}`}
 const f=$('#foot');if(f)f.innerHTML=`<img src="${esc(s.logo_url||'')}" alt="" class="flogo"><p>${esc(s.name_ar)} — ${esc(s.name_en)}</p><p>${esc(s.email||'')} ${esc(s.phone||'')}</p><p class="small">نسجّل زيارات مجهولة الهوية لتحسين المنصة؛ لا نجمع أسماء أو بريدًا للزوار.</p>`}
async function track(page,doctor_id=null){try{let v=localStorage.getItem('vid');if(!v){v=crypto.randomUUID();localStorage.setItem('vid',v)}
 let s=sessionStorage.getItem('sid');if(!s){s=crypto.randomUUID();sessionStorage.setItem('sid',s)}
 const k='seen:'+page+(doctor_id||'');if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,1);
 await sb.from('page_views').insert({visitor_id:v,session_id:s,page,doctor_id})}catch(e){}}
function card(d){return `<button class="dcard" data-id="${d.id}"><img loading="lazy" src="${esc(d.photo_url||'assets/images/avatar.svg')}" alt=""><b>${esc(d.title)} ${esc(d.name_ar)}</b><span>${esc(d.name_en)}</span><small>${esc(d.faculties?.name_ar||'')} · ${esc(d.specialization)}</small></button>`}
