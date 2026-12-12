const SECS={qualifications:'المؤهلات (الدرجة | الجامعة | الدولة | السنة)',experiences:'الخبرات (المنصب | المؤسسة | الوصف | من | إلى)',research:'البحوث (العنوان | المجلة | السنة | DOI | الرابط)',books:'الكتب',conferences:'المؤتمرات',awards:'الجوائز',courses:'الدورات'};
let facs=[];
(async()=>{const{data:{session}}=await sb.auth.getSession();if(!session)return location.href='login.html';
 const{data:a}=await sb.from('admin_profiles').select('active').eq('user_id',session.user.id).maybeSingle();
 if(!a?.active){pane.innerHTML='<p class="err">هذا الحساب ليس مشرفًا. اطلب من المشرف إضافته في جدول admin_profiles.</p>';return}
 document.querySelectorAll('aside [data-t]').forEach(b=>b.onclick=()=>T[b.dataset.t]());out.onclick=async()=>{await sb.auth.signOut();location.href='login.html'};T.dash()})();
async function up(bucket,file,max,types){if(!file)return null;if(file.size>max*1048576)throw new Error(`الحد الأقصى ${max}MB`);if(!types.includes(file.type))throw new Error('نوع الملف غير مدعوم');
 const p=Date.now()+'-'+file.name.replace(/[^\w.-]/g,'_');const{error}=await sb.storage.from(bucket).upload(p,file,{upsert:true});if(error)throw error;return sb.storage.from(bucket).getPublicUrl(p).data.publicUrl}
const since=d=>new Date(Date.now()-d*864e5).toISOString();
const cnt=async(t,f=q=>q)=>(await f(sb.from(t).select('*',{count:'exact',head:true}))).count??0;
const T={
async dash(){const[a,p,f,v,t]=await Promise.all([cnt('doctors'),cnt('doctors',q=>q.eq('published',true)),cnt('faculties'),cnt('page_views'),cnt('page_views',q=>q.gte('created_at',new Date().toISOString().slice(0,10)))]);
 pane.innerHTML=`<h2>الإحصائيات</h2><div class="kpis"><div><b>${a}</b>كل الملفات</div><div><b>${p}</b>منشور</div><div><b>${a-p}</b>غير منشور</div><div><b>${f}</b>كليات</div><div><b>${v}</b>مشاهدات</div><div><b>${t}</b>اليوم</div></div>`},
async docs(){facs=(await sb.from('faculties').select('*').order('name_ar')).data||[];const{data}=await sb.from('doctors').select('id,name_ar,title,published').order('created_at',{ascending:false});
 pane.innerHTML=`<h2>أعضاء هيئة التدريس</h2><button class="btn" onclick="openForm()">إضافة عضو</button><input id="fl" placeholder="تصفية بالاسم" oninput="document.querySelectorAll('#dt tr').forEach(r=>r.hidden=!norm(r.textContent).includes(norm(this.value)))"><div class="tw"><table id="dt">${(data||[]).map(d=>`<tr><td>${esc(d.title)} ${esc(d.name_ar)}</td><td>${d.published?'منشور':'مسودة'}</td><td><button onclick="openForm('${d.id}')">تعديل</button><a href="doctor.html?id=${d.id}" target="_blank">معاينة</a><button class="danger" onclick="delDoc('${d.id}')">حذف</button></td></tr>`).join('')}</table></div>`},
async facs(){const{data}=await sb.from('faculties').select('*').order('name_ar');pane.innerHTML=`<h2>الكليات</h2><form id="ff" class="row"><input name="name_ar" placeholder="اسم الكلية" required><input name="name_en" placeholder="English name"><button class="btn">إضافة كلية</button></form><div class="tw"><table>${(data||[]).map(f=>`<tr><td>${esc(f.name_ar)}</td><td>${esc(f.name_en)}</td><td><button class="danger" onclick="sb.from('faculties').delete().eq('id','${f.id}').then(T.facs)">حذف</button></td></tr>`).join('')}</table></div>`;
 ff.onsubmit=async e=>{e.preventDefault();await sb.from('faculties').insert(Object.fromEntries(new FormData(ff)));T.facs()}},
async set(){const{data:s}=await sb.from('university_settings').select('*').eq('id',1).single();
 pane.innerHTML=`<h2>إعدادات الجامعة</h2><form id="sf" class="card"><label>الشعار<input type="file" name="logo" accept="image/png,image/jpeg,image/svg+xml,image/webp"></label>${s.logo_url?`<img src="${esc(s.logo_url)}" class="prev">`:''}
 <label>الاسم بالعربية<input name="name_ar" value="${esc(s.name_ar)}"></label><label>English name<input name="name_en" value="${esc(s.name_en)}"></label><label>البريد<input name="email" value="${esc(s.email||'')}"></label><label>الهاتف<input name="phone" value="${esc(s.phone||'')}"></label>
 <label>شفافية العلامة المائية <input type="range" name="wm_opacity" min="0" max=".3" step=".01" value="${s.wm_opacity}"></label><label>حجم العلامة المائية <input type="range" name="wm_size" min="20" max="120" value="${s.wm_size}"></label>
 <label>الموضع<select name="wm_pos">${['center','top','bottom','left','right'].map(p=>`<option ${p===s.wm_pos?'selected':''}>${p}</option>`).join('')}</select></label><button class="btn">حفظ الإعدادات</button><p id="msg"></p></form>`;
 const prev=()=>{const w=$('#wm');w.style.opacity=sf.wm_opacity.value;w.style.backgroundSize=sf.wm_size.value+'vmin';w.style.backgroundPosition=sf.wm_pos.value};sf.oninput=prev;
 sf.onsubmit=async e=>{e.preventDefault();try{const fd=Object.fromEntries(new FormData(sf));const u=await up('university-assets',sf.logo.files[0],3,['image/png','image/jpeg','image/svg+xml','image/webp']);delete fd.logo;if(u)fd.logo_url=u;
  const{error}=await sb.from('university_settings').update(fd).eq('id',1);if(error)throw error;msg.textContent='تم الحفظ';loadSettings()}catch(x){msg.textContent=x.message}}},
async vis(){const today=new Date().toLocaleDateString('en-CA');
 pane.innerHTML=`<h2>الزوار (للمشرفين فقط)</h2><div class="row"><select id="rng"><option value="1">اليوم</option><option value="7" selected>آخر 7 أيام</option><option value="30">آخر 30 يومًا</option><option value="90">آخر 90 يومًا</option><option value="c">فترة مخصصة</option></select><select id="gr"><option value="d">يومي</option><option value="w">أسبوعي</option><option value="m">شهري</option></select><span id="cr" hidden><input type="date" id="d1" max="${today}"><input type="date" id="d2" max="${today}"></span></div><div id="vb"></div>`;
 const ld=x=>new Date(x.created_at).toLocaleDateString('en-CA'),wk=k=>{const x=new Date(k+'T00:00');x.setDate(x.getDate()-((x.getDay()+1)%7));return x.toLocaleDateString('en-CA')};
 const cn=(a,f)=>{const m={};a.forEach(x=>{const k=f(x);if(k)m[k]=(m[k]||0)+1});return Object.entries(m).sort((p,q)=>q[1]-p[1])};
 const hb=(a,c)=>{const m=Math.max(1,...a.map(x=>x[1]));return a.slice(0,8).map(x=>`<div style="display:grid;grid-template-columns:1fr 2fr auto;gap:.6rem;align-items:center;margin:.35rem 0"><span>${esc(x[0])}</span><div style="background:var(--surf);border-radius:6px;overflow:hidden"><i style="display:block;height:10px;width:${x[1]/m*100}%;background:${c}"></i></div><b>${x[1]}</b></div>`).join('')||'<p>لا توجد بيانات.</p>'};
 const chart=a=>{const W=600,H=180,m=Math.max(1,...a.map(x=>x[1])),bw=W/Math.max(a.length,1);
  return `<svg viewBox="0 0 ${W} ${H+22}" style="width:100%;height:auto;direction:ltr" role="img" aria-label="النشاط">${a.map((x,k)=>{const h=x[1]/m*H,u=x[2]/m*H;return `<rect x="${k*bw+bw*.15}" y="${H-h}" width="${bw*.7}" height="${h}" rx="2" fill="#2B4CF2"><title>${x[0]}: ${x[1]}</title></rect><rect x="${k*bw+bw*.33}" y="${H-u}" width="${bw*.34}" height="${u}" rx="2" fill="#D9B66A"/>`}).join('')}<text x="0" y="${H+16}" font-size="11" style="fill:var(--mut)">${a[0]?esc(a[0][0]):''}</text><text x="${W}" y="${H+16}" font-size="11" text-anchor="end" style="fill:var(--mut)">${a.length?esc(a[a.length-1][0]):''}</text><text x="${W}" y="11" font-size="11" text-anchor="end" style="fill:var(--gold)">${m}</text></svg>`};
 const load=async()=>{let a,b=new Date(Date.now()+864e5).toISOString();
  if(rng.value==='c'){if(!d1.value||!d2.value)return;a=new Date(d1.value+'T00:00').toISOString();b=new Date(new Date(d2.value+'T00:00').getTime()+864e5).toISOString()}else a=since(+rng.value);
  const{data,error}=await sb.from('page_views').select('visitor_id,page,doctor_id,created_at,doctors(name_ar,faculties(name_ar))').gte('created_at',a).lt('created_at',b).order('created_at',{ascending:false}).limit(10000);
  if(error){vb.innerHTML='<p class="err">'+esc(error.message)+'</p>';return}
  const r=data||[],dr=r.filter(x=>x.doctor_id),gk={d:k=>k,w:wk,m:k=>k.slice(0,7)}[gr.value],per={};
  r.forEach(x=>{const k=gk(ld(x));(per[k]=per[k]||{v:0,u:new Set()}).v++;per[k].u.add(x.visitor_id)});
  let keys=Object.keys(per).sort();
  if(gr.value==='d'&&keys.length){const s0=new Date(keys[0]+'T00:00'),e0=new Date(keys[keys.length-1]+'T00:00');keys=[];for(let t=s0;t<=e0;t=new Date(t.getTime()+864e5))keys.push(t.toLocaleDateString('en-CA'))}
  const ser=keys.map(k=>[k,per[k]?.v||0,per[k]?.u.size||0]);
  vb.innerHTML=`<div class="kpis"><div><b>${r.length}</b>مشاهدات</div><div><b>${new Set(r.map(x=>x.visitor_id)).size}</b>زوار فريدون</div><div><b>${dr.length}</b>مشاهدات الملفات</div><div><b>${new Set(r.filter(x=>ld(x)===today).map(x=>x.visitor_id)).size}</b>زوار اليوم</div></div>
  <h3>النشاط <small style="color:var(--mut)">(الأزرق: مشاهدات — الذهبي: زوار فريدون)</small></h3><div class="card">${ser.length?chart(ser):'<p>لا توجد بيانات في هذه الفترة.</p>'}</div>
  <h3>الأكثر زيارة</h3><div class="card">${hb(cn(dr,x=>x.doctors?.name_ar),'#2B4CF2')}</div>
  <h3>الكليات الأكثر اهتمامًا</h3><div class="card">${hb(cn(dr,x=>x.doctors?.faculties?.name_ar),'#5B2A9E')}</div>
  <h3>الرئيسية مقابل الملفات</h3><div class="card">${hb([['الصفحة الرئيسية',r.length-dr.length],['ملفات الأطباء',dr.length]],'#D9B66A')}</div>
  <h3>آخر الزيارات</h3><div class="tw"><table><tr><th>زائر مجهول</th><th>الصفحة</th><th>الوقت</th></tr>${r.slice(0,50).map(x=>`<tr><td>${esc(x.visitor_id.slice(0,8))}</td><td>${esc(x.doctors?.name_ar||(x.page==='home'?'الرئيسية':x.page))}</td><td>${new Date(x.created_at).toLocaleString('ar')}</td></tr>`).join('')}</table></div>`};
 rng.onchange=()=>{cr.hidden=rng.value!=='c';load()};gr.onchange=d1.onchange=d2.onchange=load;load()}};
async function delDoc(id){if(document.querySelector('#cf'))return;const b=event.target;b.insertAdjacentHTML('afterend','<span id="cf"> متأكد؟ <button class="danger" id="y">نعم، احذف</button></span>');y.onclick=async()=>{await sb.from('doctors').delete().eq('id',id);T.docs()}}
async function openForm(id){const d=id?(await sb.from('doctors').select('*').eq('id',id).single()).data:{sections:{}};const s=d.sections||{};
 const f=(n,l,t='text')=>`<label>${l}<input type="${t}" name="${n}" value="${esc(d[n]||'')}"></label>`;
 pane.innerHTML=`<h2>${id?'تعديل':'إضافة'} عضو</h2><form id="df" class="card grid2">${f('name_ar','الاسم بالعربية')}${f('name_en','English name')}${f('title','اللقب (د. / بروف.)')}
 <label>الكلية<select name="faculty_id"><option value="">—</option>${facs.map(x=>`<option value="${x.id}" ${x.id===d.faculty_id?'selected':''}>${esc(x.name_ar)}</option>`).join('')}</select></label>
 ${f('department','القسم')}${f('specialization','التخصص العام')}${f('specialization_detail','التخصص الدقيق')}${f('email','البريد الرسمي','email')}${f('website','الموقع')}${f('linkedin','LinkedIn')}
 <label class="full">النبذة<textarea name="bio">${esc(d.bio||'')}</textarea></label>
 ${Object.entries(SECS).map(([k,l])=>`<label class="full">${l} — سطر لكل عنصر<textarea name="s_${k}">${esc((s[k]||[]).map(r=>r.join(' | ')).join('\n'))}</textarea></label>`).join('')}
 <label>الصورة<input type="file" name="photo" accept="image/png,image/jpeg,image/webp"></label><label>السيرة PDF<input type="file" name="cv" accept="application/pdf"></label>
 <label><input type="checkbox" name="published" ${d.published?'checked':''}> منشور للعامة</label><progress id="pg" hidden></progress><button class="btn full">حفظ العضو</button><p id="msg"></p></form>`;
 df.onsubmit=async e=>{e.preventDefault();pg.hidden=false;try{const o={sections:{}};for(const[k,v]of new FormData(df))if(k.startsWith('s_'))o.sections[k.slice(2)]=v.split('\n').map(x=>x.split('|').map(y=>y.trim())).filter(r=>r[0]);else if(!['photo','cv','published'].includes(k))o[k]=v||null;
  o.published=df.published.checked;const ph=await up('doctor-photos',df.photo.files[0],2,['image/png','image/jpeg','image/webp']);if(ph)o.photo_url=ph;const cv=await up('doctor-cvs',df.cv.files[0],10,['application/pdf']);if(cv)o.cv_url=cv;
  const{error}=id?await sb.from('doctors').update(o).eq('id',id):await sb.from('doctors').insert(o);if(error)throw error;T.docs()}catch(x){msg.textContent=x.message;pg.hidden=true}}}
