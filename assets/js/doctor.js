const LABELS={qualifications:['المؤهلات الأكاديمية','الدرجة | الجامعة | الدولة | السنة'],experiences:['الخبرات','المنصب | المؤسسة | الوصف | من | إلى'],research:['البحوث العلمية','العنوان | المجلة | السنة | DOI | الرابط'],books:['الكتب والمؤلفات'],conferences:['المؤتمرات'],awards:['الجوائز والإنجازات'],courses:['الدورات التدريبية']};
(async()=>{const id=new URLSearchParams(location.search).get('id');const{data:d}=await sb.from('doctors').select('*,faculties(name_ar)').eq('id',id).maybeSingle();
 if(!d){prof.innerHTML='<h1>الملف غير متاح</h1><a class="btn" href="index.html">العودة للبحث</a>';return}
 document.title=d.name_ar+' – جامعة البطانة';track('doctor',d.id);const s=d.sections||{};
 const link=u=>/^https?:\/\//.test(u)?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u)}</a>`:esc(u);
 prof.innerHTML=`<div class="phead card"><img src="${esc(d.photo_url||'assets/images/avatar.svg')}" alt=""><div><h1>${esc(d.title)} ${esc(d.name_ar)}</h1><p class="en">${esc(d.name_en)}</p><p>${esc(d.faculties?.name_ar||'')} — ${esc(d.department)}</p><p>${esc(d.specialization)}${d.specialization_detail?' — '+esc(d.specialization_detail):''}</p>
 <div class="row no-print">${d.cv_url?`<a class="btn" href="${esc(d.cv_url)}" download target="_blank">تحميل PDF</a>`:''}<button class="btn ghost" onclick="print()">طباعة السيرة</button></div></div></div>
 ${d.bio?`<section class="card"><h2>نبذة</h2><p>${esc(d.bio)}</p></section>`:''}
 ${Object.keys(LABELS).filter(k=>(s[k]||[]).length).map(k=>`<section class="card"><h2>${LABELS[k][0]}</h2><ul class="tl">${s[k].map(r=>`<li>${r.map(link).join(' — ')}</li>`).join('')}</ul></section>`).join('')}
 ${(d.email||d.website||d.linkedin)?`<section class="card"><h2>التواصل</h2><p>${[d.email&&`<a href="mailto:${esc(d.email)}">${esc(d.email)}</a>`,d.website&&link(d.website),d.linkedin&&link(d.linkedin)].filter(Boolean).join('<br>')}</p></section>`:''}
 ${d.cv_url?`<section class="card no-print"><h2>السيرة الذاتية</h2><iframe src="${esc(d.cv_url)}" title="CV"></iframe></section>`:''}`})();
