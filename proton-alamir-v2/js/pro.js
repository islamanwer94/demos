'use strict';
/* ===== نسخة Pro: المواعيد، فحص السيارة، سجل السيارة، شريط سفلي للموبايل ===== */
const SLOTS=(()=>{const a=[];for(let h=9;h<=18;h++)for(const m of ['00','30'])a.push(String(h).padStart(2,'0')+':'+m);return a})();
const APPT_SVCS=['صيانة دورية','تغيير زيت وفلتر','فحص فرامل','فحص تكييف','فحص كمبيوتر','صوت أو عطل','فحص قبل سفر','كهرباء وبطارية'];
const APST={booked:{l:'محجوز',c:'info'},arrived:{l:'وصل — اتفتح أمر',c:'ok'},cancel:{l:'اتلغى',c:'mute'},noshow:{l:'ما جاش',c:'warn'}};
const INSP=[['oil','زيت المحرك'],['cvt','زيت الفتيس (CVT)'],['cool','مياه التبريد والردياتير'],['brf','الفرامل الأمامية'],['brr','الفرامل الخلفية'],['tire','الكاوتش وضغط الهوا'],['bat','البطارية والدينامو'],['ac','التكييف'],['susp','العفشة والمساعدين'],['belt','السيور'],['light','الإضاءة والكهرباء'],['scan','فحص كمبيوتر']];
const INST={ok:{l:'سليم',c:'ok'},att:{l:'يحتاج متابعة',c:'warn'},urg:{l:'لازم يتغير',c:'err'}};
const fmtTime=t=>{if(!t)return'';let [h,m]=t.split(':').map(Number);const pm=h>=12;const h12=h%12||12;return `${h12}:${String(m).padStart(2,'0')} ${pm?'م':'ص'}`};

function proMigrate(){
 if(!DB.appts){const T=today(),cars=DB.cars,pick=i=>cars[(i*7+3)%cars.length];
  const plan=[[0,'09:30',0,'booked'],[0,'11:00',1,'booked'],[0,'12:30',2,'booked'],[0,'15:00',3,'booked'],[1,'10:00',4,'booked'],[1,'13:30',5,'booked'],[2,'09:00',6,'booked'],[2,'16:00',0,'booked'],[3,'11:30',7,'booked'],[4,'10:30',1,'booked'],[5,'12:00',2,'booked'],[-1,'10:00',3,'arrived'],[-1,'14:30',4,'noshow']];
  DB.appts=plan.map(([dd,t,sv,st],i)=>{const k=pick(i);return{id:'a'+(i+1),cid:k.cid,carid:k.id,d:addDays(T,dd),t,svc:APPT_SVCS[sv],note:i===1?'العميل طالب يستلمها قبل 5':'',st,by:'بيانات العينة'}})}
 if(!DB.insp){DB.insp={};DB.wos.filter(w=>w.st==='inspect'||w.st==='approval'||w.st==='inprogress').forEach((w,i)=>{const it={};INSP.forEach(([k],j)=>{it[k]=(j+i)%7===0?'urg':(j+i)%4===0?'att':'ok'});DB.insp[w.id]={items:it,t:w.created+'T11:00:00Z',by:'أحمد حسن'}})}
}

/* ---------- شريط سفلي للموبايل ---------- */
function bottomNav(v){const b=badge('appts');const it=(k,l,i)=>`<a href="#/${k}" class="${v===k?'on':''}">${ic(i,22)}<span>${l}</span>${k==='appts'&&b?`<em>${b}</em>`:''}</a>`;
 return `<nav class="bnav" aria-label="تنقل سريع">${it('dashboard','الرئيسية','dash')}${can('wo')?it('appts','المواعيد','calendar'):''}${can('wo')?`<button class="fab" data-act="newWo" aria-label="أمر تشغيل جديد">${ic('plus',26)}</button>`:''}${can('wo')?it('orders','الأوامر','wrench'):''}<button data-act="more" class="${['dashboard','appts','orders'].includes(v)?'':'on'}">${ic('menu',22)}<span>المزيد</span></button></nav>`}

/* ---------- الجداول تبقى كروت على الموبايل ---------- */
function cardify(){document.querySelectorAll('#page table.t').forEach(t=>{const hs=[...t.querySelectorAll('thead th')].map(th=>th.textContent.trim());t.classList.add('cardy');t.querySelectorAll('tbody tr').forEach(tr=>[...tr.children].forEach((td,i)=>{if(hs[i])td.setAttribute('data-label',hs[i]);else td.classList.add('nolab')}))})}

/* ---------- لوحة المالك: الأرقام تظهر نهائية من غير عدّاد ---------- */
function countUp(){document.querySelectorAll('.cu').forEach(el=>{const v=+el.dataset.v,d=+el.dataset.d||0;el.textContent=(d?v.toFixed(1):fmt0(v))+(el.dataset.suf||'')})}

/* ---------- المواعيد ---------- */
ST.appts={day:null};
const appt=id=>by(DB.appts,id);
VIEWS.appts=()=>{if(!can('wo'))return lockView('غير مصرح بالدخول للمواعيد');const T=today(),s=ST.appts,day=s.day||T;
 const days=[];for(let i=0;i<7;i++)days.push(addDays(T,i));
 const strip=`<div class="daystrip">${days.map(d=>{const n=DB.appts.filter(a=>a.d===d&&a.st==='booked').length,dt=new Date(d+'T12:00:00');return `<button class="${d===day?'on':''}" data-act="apDay" data-k="${d}"><small>${d===T?'النهارده':d===addDays(T,1)?'بكرة':DAYN[dt.getDay()]}</small><b>${dt.getDate()}</b><em>${n?n+' حجز':'فاضي'}</em></button>`}).join('')}</div>`;
 const l=DB.appts.filter(a=>a.d===day).sort((a,b)=>a.t<b.t?-1:1);
 const booked=l.filter(a=>a.st==='booked').length,free=SLOTS.length-l.filter(a=>a.st!=='cancel').length;
 let h=`<div class="ph"><div><h2>المواعيد</h2></div><button class="btn pri" data-act="newAppt">${ic('plus')}حجز جديد</button></div>${strip}
 <div class="apsum"><span><b>${booked}</b> محجوز</span><span><b>${l.filter(a=>a.st==='arrived').length}</b> وصل</span><span><b>${free}</b> ميعاد فاضي</span></div>`;
 h+=l.length?`<div class="aplist">${l.map(a=>{const c=cust(a.cid),k=car(a.carid),S=APST[a.st];return `<div class="apc st-${a.st}"><div class="apt"><b>${fmtTime(a.t)}</b></div><div class="apb"><div class="row" style="gap:6px"><b class="apn">${esc(c.n)}</b>${chip(S.l,S.c)}</div><small>${esc(carLabel(k))}</small><div class="apsv">${ic('wrench',14)}${esc(a.svc)}${a.note?` — <span class="mutedtxt">${esc(a.note)}</span>`:''}</div>
 ${a.st==='booked'?`<div class="row apact"><button class="btn sm pri" data-act="apToWo" data-id="${a.id}">${ic('car',15)}وصل — افتح أمر</button><button class="btn sm wa" data-act="apWA" data-id="${a.id}">${ic('wa',15)}تأكيد</button><button class="btn sm ghost" data-act="apMore" data-id="${a.id}" aria-label="خيارات تانية">⋯</button></div>`:a.wid&&wo(a.wid)?`<div class="row apact"><a class="btn sm" href="#/orders/${a.wid}">${ic('clip',15)}افتح ${wo(a.wid).no}</a></div>`:''}</div></div>`}).join('')}</div>`:`<div class="card">${empty('مفيش حجوزات في اليوم ده — اضغط «حجز جديد»','calendar')}</div>`;
 return h};
ACT.apMore=d=>{const a=appt(d.id);if(!a)return;modal('الحجز: '+esc(cust(a.cid).n),`<p style="margin-top:0">${fmtTime(a.t)} — ${esc(a.svc)}</p>`,[{l:'العميل ما جاش',fn:()=>ACT.apSt({id:a.id,k:'noshow'})},{l:'إلغاء الحجز',c:'dn',fn:()=>{setTimeout(()=>ACT.apSt({id:a.id,k:'cancel'}),30)}},{l:'رجوع'}])};
ACT.apDay=d=>{ST.appts.day=d.k;render()};
ACT.apSt=d=>{const a=appt(d.id);if(!a||!need('wo'))return;const go=()=>{a.st=d.k;logEvent('حجز '+APST[d.k].l+': '+cust(a.cid).n);save();render();toast(APST[d.k].l,'ok')};if(d.k==='cancel')confirmBox('تلغي الحجز ده؟',go,'إلغاء الحجز','dn');else go()};
ACT.apToWo=d=>{const a=appt(d.id);if(!a||!need('wo'))return;const k=car(a.carid);const w=newWo({cid:a.cid,carid:a.carid,km:k?k.km:0,tech:'',due:addDays(today(),1),cmp:a.svc+(a.note?' — '+a.note:'')});a.st='arrived';a.wid=w.id;save(true);toast('اتفتح أمر '+w.no,'ok');location.hash='#/orders/'+w.id};
ACT.apWA=d=>{const a=appt(d.id);if(!a||!need('cust'))return;const k=car(a.carid),dt=new Date(a.d+'T12:00:00');sendWA('booking',a.cid,{customer:cust(a.cid).n,car:k?k.model:'',plate:k?k.plate:'',workshop:DB.settings.name,day:DAYN[dt.getDay()]+' '+fd(a.d),time:fmtTime(a.t),service:a.svc})};
ACT.newAppt=()=>{if(!need('wo'))return;const c0=DB.cust[0],day=ST.appts.day||today();const taken=DB.appts.filter(a=>a.d===day&&a.st!=='cancel').map(a=>a.t);
 const m=modal('حجز ميعاد جديد',`<div class="fg"><div class="f"><label>العميل</label><select name="cid" data-chg="apCust">${opts(DB.cust,c0.id,c=>c.n)}</select></div><div class="f"><label>السيارة</label><select name="carid"></select></div>
 <div class="f"><label>اليوم</label><input type="date" name="d" value="${day}" min="${today()}"></div><div class="f"><label>الساعة</label><select name="t">${SLOTS.map(t=>`<option value="${t}" ${taken.includes(t)?'disabled':''}>${fmtTime(t)}${taken.includes(t)?' (محجوز)':''}</option>`).join('')}</select></div>
 <div class="f full"><label>الخدمة</label><select name="svc">${APPT_SVCS.map(x=>`<option>${x}</option>`).join('')}</select></div><div class="f full"><label>ملاحظة (اختياري)</label><input type="text" name="note" placeholder="مثلاً: عايز يستلمها قبل الضهر"></div></div>`,
 [{l:'تأكيد الحجز',c:'pri',fn:m=>{const f=fv(m);if(!f.cid||!f.carid){toast('اختار العميل والسيارة','err');return false}if(DB.appts.some(a=>a.d===f.d&&a.t===f.t&&a.st!=='cancel')){toast('الميعاد ده محجوز — اختار ساعة تانية','err');return false}const a={id:uid('a'),cid:f.cid,carid:f.carid,d:f.d,t:f.t,svc:f.svc,note:(f.note||'').trim(),st:'booked'};DB.appts.push(a);ST.appts.day=f.d;logEvent('حجز جديد: '+cust(f.cid).n);save(true);if(location.hash!=='#/appts')location.hash='#/appts';else render();toast('اتسجل الحجز — تقدر تبعت تأكيد واتساب','ok')}},{l:'إلغاء'}]);
 const ts=$('[name=t]',m);const fr=[...ts.options].find(o=>!o.disabled);if(fr)ts.value=fr.value;ACT.apCust({},$('[name=cid]',m))};
ACT.apCust=(d,el)=>{const m=el.closest('.mdl'),cs=$('[name=carid]',m),list=DB.cars.filter(k=>k.cid===el.value);cs.innerHTML=opts(list,list[0]?.id,k=>carLabel(k))};

/* ---------- الرئيسية: بسيطة ومركزة ---------- */
VIEWS.dashboard=()=>{const T=today(),S=DB.settings,open=DB.wos.filter(w=>w.st!=='delivered'),ready=open.filter(w=>w.st==='ready'),late=open.filter(woDelayed);
 const ap=(DB.appts||[]).filter(a=>a.d===T&&a.st==='booked').sort((a,b)=>a.t<b.t?-1:1);
 const remN=DB.rem.filter(r=>['overdue','due'].includes(remState(r))).length,lowN=DB.parts.filter(p=>partStatus(p).k!=='ok').length;
 const hr=new Date().getHours(),hello=hr<12?'صباح الخير':hr<18?'نهارك سعيد':'مساء الخير';
 let h=`<div class="hello"><div><small>${DAYN[new Date().getDay()]}، ${fd(T)}</small><h2>${hello}</h2></div>${can('wo')?`<div class="row hbtns"><button class="btn ghost" data-act="newAppt">${ic('calendar',18)}حجز ميعاد</button><button class="btn pri" data-act="newWo">${ic('plus',18)}أمر تشغيل جديد</button></div>`:''}</div>`;
 const tile=(href,act,k,v,l,sub)=>`<a class="stat" ${href?`href="${href}"`:''} ${act?`data-act="${act}" data-k="${k}"`:''}><span>${l}</span><b>${v}</b><small>${sub}</small></a>`;
 h+=`<div class="stats">${tile('#/orders','','',open.length,'في الورشة',late.length?late.length+' متأخرة عن الموعد':'كله في الميعاد')}${tile('','goOrders','ready',ready.length,'جاهزة للتسليم','مستنية العميل')}${can('wo')?tile('#/appts','','',ap.length,'مواعيد النهارده',ap[0]?'أول ميعاد '+fmtTime(ap[0].t):'اليوم فاضي'):''}</div>`;
 const rows=open.slice().sort((a,b)=>(a.due||'')<(b.due||'')?-1:1).slice(0,6);
 const work=`<div class="card"><div class="ch"><h3>شغل الورشة</h3><a href="#/orders" class="lnk">كل الأوامر ${ic('prev',14)}</a></div>${rows.length?rows.map(w=>`<a class="wrow" href="#/orders/${w.id}"><span class="wn">${w.no.replace('WO-','#')}</span><span class="wb"><b>${esc(cust(w.cid).n)}</b><small>${esc((car(w.carid)||{}).model||'')} — ${esc(w.cmp)}</small></span><span class="we">${stChip(w.st)}<small class="${woDelayed(w)?'late':''}">${woDelayed(w)?'متأخر — ':''}${fd(w.due)}</small></span></a>`).join(''):empty('مفيش عربيات في الورشة دلوقتي','car')}</div>`;
 const apC=can('wo')?`<div class="card"><div class="ch"><h3>مواعيد النهارده</h3><a href="#/appts" class="lnk">الكل ${ic('prev',14)}</a></div>${ap.length?ap.slice(0,4).map(a=>`<a class="tap" href="#/appts"><b>${fmtTime(a.t)}</b><span>${esc(cust(a.cid).n)}<small>${esc(a.svc)}</small></span></a>`).join(''):`<p class="mutedtxt" style="margin:0">مفيش حجوزات النهارده.</p>`}</div>`:'';
 const al=[];if(late.length)al.push(['clock',late.length+' أوامر متأخرة عن موعد التسليم','goOrders','inprogress','err']);if(can('cust')&&remN)al.push(['bell',remN+' عملاء مستحق لهم صيانة — ابعت تذكير','goRem','','warn']);if(can('inv_view')&&lowN)al.push(['box',lowN+' أصناف ناقصة في المخزن','goLow','','warn']);
 const alC=`<div class="card"><div class="ch"><h3>محتاج انتباهك</h3></div>${al.length?al.map(([i,t,act,k,c])=>`<button class="arow ${c}" data-act="${act}" data-k="${k}"><span class="ico">${ic(i,16)}</span><span>${t}</span>${ic('prev',14)}</button>`).join(''):`<p class="mutedtxt" style="margin:0">${ic('check',16)} كله تمام.</p>`}</div>`;
 h+=`<div class="dgrid">${work}<div class="dside">${apC}${alC}</div></div>`;
 return h};
ACT.goLow=()=>{ST.inv.tab='items';ST.inv.f='low';location.hash='#/inventory'};

/* ---------- أمر التشغيل: فحص السيارة + سجلها + تحديث للعميل ---------- */
const _woView=woView;
woView=function(w){let h=_woView(w);const k=car(w.carid),ed=can('wo')&&w.st!=='delivered',ins=DB.insp[w.id],it=ins?ins.items:{};
 const cnt={ok:0,att:0,urg:0};INSP.forEach(([x])=>{if(it[x])cnt[it[x]]++});const done=INSP.filter(([x])=>it[x]).length;
 const rows=INSP.map(([x,l])=>{const v=it[x];return `<div class="irow ${v||''}"><span>${l}</span><div class="seg">${Object.entries(INST).map(([s,o])=>`<button class="${v===s?'on '+s:''}" ${ed?`data-act="inSet" data-k="${x}" data-v="${s}"`:'disabled'}>${o.l}</button>`).join('')}</div></div>`}).join('');
 const insCard=`<details class="card insp fold" style="margin-bottom:14px" ${w.st==='inspect'?'open':''}><summary class="row"><h3 style="margin:0;flex:1">${ic('check')}فحص السيارة <small class="mutedtxt" style="font-weight:500">${done}/${INSP.length} بند</small></h3>${done?`<span class="row" style="gap:6px">${cnt.urg?chip(cnt.urg+' لازم يتغير','err'):''}${cnt.att?chip(cnt.att+' متابعة','warn'):''}${chip(cnt.ok+' سليم','ok')}</span>`:chip('لسه ما اتعملش','mute')}<i class="chev">${ic('down',18)}</i></summary>
 <div class="igrid">${rows}</div><div class="row" style="margin-top:12px">${ed?`<button class="btn sm" data-act="inAllOk">${ic('check',15)}علّم الباقي سليم</button>`:''}<span class="sp"></span>${can('cust')&&done?`<button class="btn sm wa" data-act="inWA">${ic('wa',15)}ابعت تقرير الفحص للعميل</button>`:''}</div>${ins&&ins.t?`<p class="hint" style="margin:8px 0 0">آخر تحديث ${fdt(ins.t)} — ${esc(ins.by||'')}</p>`:''}</details>`;
 const hist=DB.wos.filter(x=>x.carid===w.carid&&x.id!==w.id&&x.st==='delivered').sort((a,b)=>a.delivered<b.delivered?1:-1);
 const histCard=`<details class="card fold" style="margin-bottom:14px"><summary class="row"><h3 style="margin:0;flex:1">${ic('clock')}سجل السيارة <small class="mutedtxt" style="font-weight:500">${hist.length?hist.length+' زيارة سابقة':'أول زيارة'}</small></h3><i class="chev">${ic('down',18)}</i></summary><div style="margin-top:8px">${hist.length?hist.slice(0,5).map(x=>`<a class="li hli" href="#/orders/${x.id}"><span class="ico">${ic('wrench',15)}</span><div style="flex:1;min-width:0"><b>${fd(x.delivered)} — ${x.items.filter(i=>i.k==='svc').map(i=>esc(i.n)).join('، ')||esc(x.cmp)}</b><small>${x.no} — عداد <span class="num">${fmt(x.km)}</span> كم</small></div><b class="num">${fmt(woT(x).total)}</b></a>`).join('')+(hist.length>5?`<p class="hint">و${hist.length-5} زيارات أقدم</p>`:''):`<p class="mutedtxt" style="margin:0">أول زيارة للسيارة دي في الورشة.</p>`}</div></details>`;
 const mk='<div class="card" style="margin-bottom:14px"><div class="row"><h3 style="margin:0;flex:1">';const i=h.indexOf(mk);
 if(i>-1)h=h.slice(0,i)+insCard+h.slice(i);
 const mk2='<div class="grid g2"><div class="card"><h3>';const j=h.indexOf(mk2);if(j>-1)h=h.slice(0,j)+histCard+h.slice(j);
 h=h.replace(/<div class="note" style="margin-bottom:14px">[\s\S]*?قطع الغيار بتتخصم[\s\S]*?<\/div><\/div>/,'');
 if(can('cust')&&w.st!=='delivered'){const q=h.lastIndexOf('<span class="sp"></span>');if(q>-1)h=h.slice(0,q)+`<span class="sp"></span><button class="btn wa sm" data-act="woTrack">${ic('wa',15)}تحديث للعميل</button>`+h.slice(q+24)}
 h=h.replace('<div class="ph">','<div class="ph wo-ph">');
 return h};
ACT.inSet=d=>{const w=curWo();if(!w||!need('wo'))return;const r=DB.insp[w.id]=DB.insp[w.id]||{items:{}};r.items[d.k]=r.items[d.k]===d.v?undefined:d.v;r.t=nowISO();r.by=who();save();render()};
ACT.inAllOk=()=>{const w=curWo();if(!w||!need('wo'))return;const r=DB.insp[w.id]=DB.insp[w.id]||{items:{}};INSP.forEach(([x])=>{if(!r.items[x])r.items[x]='ok'});r.t=nowISO();r.by=who();save();render();toast('اتعلّم الباقي سليم','ok')};
ACT.inWA=()=>{const w=curWo();if(!w||!need('cust'))return;const it=(DB.insp[w.id]||{}).items||{};const g=s=>INSP.filter(([x])=>it[x]===s).map(([,l])=>l);
 const rep=[g('urg').length?'لازم يتغير: '+g('urg').join('، '):'',g('att').length?'يحتاج متابعة: '+g('att').join('، '):'',g('ok').length?'سليم: '+g('ok').join('، '):''].filter(Boolean).join('\n');
 sendWA('inspect',w.cid,Object.assign(woCtx(w),{report:rep}),w.id)};
ACT.woTrack=()=>{const w=curWo();if(!w||!need('cust'))return;const msg={new:'استلمنا السيارة وهنبدأ الفحص',inspect:'السيارة في الفحص دلوقتي',approval:'خلصنا الفحص ومستنيين موافقتك على التكلفة',inprogress:'الشغل في السيارة شغال دلوقتي',ready:'السيارة جاهزة للاستلام'}[w.st]||STATUS[w.st].l;
 sendWA('track',w.cid,Object.assign(woCtx(w),{status:msg,due:fd(w.due)}),w.id)};

/* ---------- رسوم أهدى: لون واحد للأعمدة بدل ألوان كتير ---------- */
function hbars(list,o={}){const mx=Math.max(1,...list.map(x=>Math.abs(x.v)));return list.length?`<div class="hbs">${list.map((x,i)=>`<div class="hb"><span class="l" title="${esc(x.l)}">${esc(x.l)}</span><div class="bar"><i style="width:${Math.max(2,Math.abs(x.v)/mx*100)}%;background:${x.c&&!PAL.includes(x.c)?x.c:(o.c||(i===0?'var(--or)':'var(--bar)'))}"></i></div><b class="num">${o.f?o.f(x.v):fmt(x.v)}</b></div>`).join('')}</div>`:`<p class="mutedtxt" style="text-align:center;padding:24px 0">لا بيانات في الفترة</p>`}
