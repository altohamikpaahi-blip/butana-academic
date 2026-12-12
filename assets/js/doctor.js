const LABELS={qualifications:['المؤهلات الأكاديمية','الدرجة | الجامعة | الدولة | السنة'],experiences:['الخبرات','المنصب | المؤسسة | الوصف | من | إلى'],research:['البحوث العلمية','العنوان | المجلة | السنة | DOI | الرابط'],books:['الكتب والمؤلفات'],conferences:['المؤتمرات'],awards:['الجوائز والإنجازات'],courses:['الدورات التدريبية']};
(async()=>{const id=new URLSearchParams(location.search).get('id');const{data:d}=await sb.from('doctors').select('*,faculties(name_ar,name_en)').eq('id',id).maybeSingle();
 if(!d){prof.innerHTML='<h1>الملف غير متاح</h1><a class="btn" href="index.html">العودة للبحث</a>';return}
 document.title=pick(d.name_ar,d.name_en)+' – '+(LANG==='en'?'University of Butana':'جامعة البطانة');track('doctor',d.id);const s=d.sections||{};
 const link=u=>/^https?:\/\//.test(u)?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u)}</a>`:esc(u);
 prof.innerHTML=`<div class="phead card"><img src="${esc(d.photo_url||'assets/images/avatar.svg')}" alt=""><div><h1>${esc(ti(d.title))} ${esc(pick(d.name_ar,d.name_en))}</h1><p class="en">${esc(LANG==='en'?d.name_ar:d.name_en)}</p><p>${esc(fn(d.faculties))} — ${esc(d.department)}</p><p>${esc(d.specialization)}${d.specialization_detail?' — '+esc(d.specialization_detail):''}</p>
 <div class="row no-print">${d.cv_url?`<a class="btn" href="${esc(d.cv_url)}" download target="_blank">تحميل PDF</a>`:''}<button class="btn ghost" onclick="print()">طباعة السيرة</button><a class="btn ghost" id="wa" target="_blank" rel="noopener">واتساب</a><button class="btn ghost" id="cp">مشاركة</button><button class="btn ghost" id="qrBtn">رمز QR</button></div></div></div>
 ${d.bio?`<section class="card"><h2>نبذة</h2><p>${esc(d.bio)}</p></section>`:''}
 ${Object.keys(LABELS).filter(k=>(s[k]||[]).length).map(k=>`<section class="card"><h2>${LABELS[k][0]}</h2><ul class="tl">${s[k].map(r=>`<li>${r.map(link).join(' — ')}</li>`).join('')}</ul></section>`).join('')}
 ${(d.email||d.website||d.linkedin)?`<section class="card"><h2>التواصل</h2><p>${[d.email&&`<a href="mailto:${esc(d.email)}">${esc(d.email)}</a>`,d.website&&link(d.website),d.linkedin&&link(d.linkedin)].filter(Boolean).join('<br>')}</p></section>`:''}
 ${d.cv_url?`<section class="card no-print"><h2>السيرة الذاتية</h2><iframe src="${esc(d.cv_url)}" title="CV"></iframe></section>`:''}`;
 const url=location.origin+location.pathname+'?id='+d.id,ttl=(ti(d.title)+' '+pick(d.name_ar,d.name_en)).trim();
 wa.href='https://wa.me/?text='+encodeURIComponent(ttl+'\n'+url);
 cp.onclick=async()=>{try{if(navigator.share)await navigator.share({title:ttl,url});else{await navigator.clipboard.writeText(url);cp.textContent='تم نسخ الرابط ✓'}}catch(e){}};
 qrBtn.onclick=()=>{const q=qrcode(0,'M');q.addData(url);q.make();const n=q.getModuleCount(),z=10,m=4,c=document.createElement('canvas');c.width=c.height=(n+2*m)*z;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#0A1230';
  for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect((k+m)*z,(r+m)*z,z,z);c.style.cssText='width:min(280px,70vw);height:auto';qrc.innerHTML='';qrc.append(c);qrt.textContent=ttl;dl.href=c.toDataURL('image/png');qrd.showModal()};
 qrd.onclick=e=>{if(e.target===qrd)qrd.close()};
})();
