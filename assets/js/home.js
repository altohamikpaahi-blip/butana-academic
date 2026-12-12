const COLS='id,name_ar,name_en,title,specialization,department,photo_url,faculties(name_ar,name_en)';
track('home');
(async()=>{const[{count:d},{count:f},{data:r}]=await Promise.all([sb.from('doctors').select('id',{count:'exact',head:true}),sb.from('faculties').select('id',{count:'exact',head:true}),sb.from('doctors').select(COLS).order('created_at',{ascending:false}).limit(8)]);
 sD.textContent=d??0;sF.textContent=f??0;grid.innerHTML=(r||[]).map(card).join('')||'<p>لم يُنشر أي ملف بعد. أضف أول عضو من لوحة التحكم.</p>'})();
let timer,items=[],idx=-1;
const hl=(t,q)=>{const n=norm(t),i=n.indexOf(q);return i<0?esc(t):esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+q.length))+'</mark>'+esc(t.slice(i+q.length))};
q.oninput=()=>{clearTimeout(timer);timer=setTimeout(run,120)};
async function run(){const v=norm(q.value.trim());if(!v){close();return}
 const{data}=await sb.from('doctors').select(COLS).ilike('search','%'+v.replace(/[%_]/g,'')+'%').limit(8);items=data||[];idx=-1;
 sug.innerHTML=items.length?items.map((d,i)=>`<li role="option" data-i="${i}"><img src="${esc(d.photo_url||'assets/images/avatar.svg')}" alt=""><div><b>${esc(ti(d.title))} ${hl(pick(d.name_ar,d.name_en),v)}</b><span>${hl((LANG==='en'?d.name_ar:d.name_en)||'',v)}</span><small>${esc(fn(d.faculties))} · ${esc(d.specialization)}</small></div></li>`).join(''):'<li class="none">لا توجد نتائج مطابقة. جرّب جزءًا آخر من الاسم أو التخصص.</li>';
 sug.classList.add('open');q.setAttribute('aria-expanded','true')}
function close(){sug.classList.remove('open');q.setAttribute('aria-expanded','false')}
q.onkeydown=e=>{const li=[...sug.querySelectorAll('li[data-i]')];if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();idx=(idx+(e.key==='ArrowDown'?1:-1)+li.length)%li.length;li.forEach((l,i)=>l.classList.toggle('act',i===idx))}
 else if(e.key==='Enter'&&items[Math.max(idx,0)]){open(items[Math.max(idx,0)].id);close()}else if(e.key==='Escape')close()};
sug.onclick=e=>{const l=e.target.closest('li[data-i]');if(l){open(items[l.dataset.i].id);close()}};
document.onclick=e=>{if(!e.target.closest('.search'))close()};
grid.onclick=e=>{const c=e.target.closest('.dcard');if(c)open(c.dataset.id)};
modal.onclick=e=>{if(e.target===modal)modal.close()};
async function open(id){const{data:d}=await sb.from('doctors').select('*,faculties(name_ar,name_en)').eq('id',id).single();if(!d)return;const s=d.sections||{};
 mBody.innerHTML=`<div class="mhead"><img src="${esc(d.photo_url||'assets/images/avatar.svg')}" alt=""><div><h2>${esc(ti(d.title))} ${esc(pick(d.name_ar,d.name_en))}</h2><p>${esc(LANG==='en'?d.name_ar:d.name_en)}</p><p>${esc(fn(d.faculties))} — ${esc(d.department)} — ${esc(d.specialization)}</p></div></div><p>${esc(d.bio)}</p>
 ${(s.qualifications||[]).length?'<h3>المؤهلات</h3><ul>'+s.qualifications.slice(0,3).map(x=>`<li>${esc(x.join(' — '))}</li>`).join('')+'</ul>':''}
 ${(s.awards||[]).length?'<h3>أبرز الإنجازات</h3><ul>'+s.awards.slice(0,3).map(x=>`<li>${esc(x.join(' — '))}</li>`).join('')+'</ul>':''}
 <div class="row">${d.cv_url?`<a class="btn ghost" href="${esc(d.cv_url)}" download target="_blank">تحميل السيرة الذاتية</a>`:''}<a class="btn" href="doctor.html?id=${d.id}">عرض الملف الأكاديمي الكامل</a></div>`;modal.showModal()}
