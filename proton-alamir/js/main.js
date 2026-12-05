'use strict';
const NAV=[['dashboard','لوحة التحكم','dash',null],['orders','أوامر التشغيل','wrench','wo'],['customers','العملاء والسيارات','users','cust'],['inventory','المخزن والجرد','box','inv_view'],['suppliers','الموردون والمشتريات','truck','sup'],['staff','الفريق والحضور','team','att'],['accounts','الحسابات','coin','acct'],['reports','التقارير والتحليلات','chart','rep'],['settings','الإعدادات','gear','settings']];
function route(){const p=(location.hash||'#/dashboard').split('/');return{name:p[1]||'dashboard',param:p[2]}}
function badge(k){if(k==='orders'){const n=DB.wos.filter(w=>w.st!=='delivered').length;return n||''}if(k==='inventory'){const n=DB.parts.filter(p=>partStatus(p).k!=='ok').length+DB.counts.filter(c=>c.st==='pending'&&can('approve')).length;return n||''}if(k==='customers'){const n=DB.rem.filter(r=>['overdue','due'].includes(remState(r))).length;return n||''}return''}
let RENDERING=false,RE=false;
function render(){if(RENDERING){RE=true;return}RENDERING=true;try{render0()}finally{RENDERING=false}if(RE){RE=false;render()}}
function render0(){const {name,param}=route();const v=VIEWS[name]?name:'dashboard',S=DB.settings,item=NAV.find(n=>n[0]===v);
 const ae=document.activeElement,fid=ae&&ae.id,fs=ae&&ae.selectionStart;if(ae&&ae!==document.body&&$('#page')&&$('#page').contains(ae))ae.blur();
 const roleOpts=`<option value="owner" ${DB.role==='owner'?'selected':''}>المالك</option>`+DB.staff.map(x=>`<option value="${x.id}" ${DB.role==='emp'&&DB.empId===x.id?'selected':''}>موظف: ${esc(x.n)}</option>`).join('');
 const nav=NAV.filter(n=>!n[3]||can(n[3])).map(n=>`<a href="#/${n[0]}" class="${n[0]===v?'on':''}" data-act="navGo">${ic(n[2],20)}<span>${n[1]}</span>${badge(n[0])?`<span class="bd">${badge(n[0])}</span>`:''}</a>`).join('');
 let body;try{body=VIEWS[v](param)}catch(e){console.error(e);body=`<div class="note er">${ic('alert')}<div>حصل خطأ في عرض الصفحة: ${esc(e.message)}</div></div>`}
 $('#app').innerHTML=`<div class="app"><aside class="side" id="side" aria-label="القائمة الرئيسية"><div class="brand"><div class="logo has"><img src="${S.logo||'assets/logo-emblem.png'}" alt="شعار الورشة"></div><div><b>${esc(S.name)}</b><small>نظام إدارة الورشة</small></div></div><nav class="nav">${nav}</nav><div class="roleBox"><label for="roleSel">تبديل الدور (للعرض التجريبي)</label><select id="roleSel" data-chg="roleSel">${roleOpts}</select></div></aside><div class="scrim" id="scrim" data-act="menu"></div>
 <div class="main"><header class="top"><button class="ib menuBtn" data-act="menu" aria-label="القائمة">${ic('menu')}</button><h1>${item?item[1]:''}</h1><span class="rolePill ${DB.role==='owner'?'':'emp'}">${esc(who())}</span><button class="ib" data-act="toggleTheme" aria-label="تبديل المظهر" title="فاتح / داكن">${ic(S.theme==='dark'?'sun':'moon')}</button></header>
 ${DB.sample?`<div class="banner">${ic('info',17)}<span>النسخة دي تجريبية والبيانات (أسماء وأرقام وأسعار) <b>عينة وهمية</b> للعرض فقط.</span>${can('settings')?`<button data-act="toSample">مسح بيانات العينة</button>`:''}</div>`:''}
 <main class="page" id="page">${body}</main></div></div>`;
 document.title=(item?item[1]+' — ':'')+S.name;
 if(fid){const e=document.getElementById(fid);if(e){e.focus();try{if(fs!=null)e.setSelectionRange(fs,fs)}catch(x){}}}
 const cs=$('.steps .s.cur');if(cs)try{cs.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}
 if(AFTER[v])AFTER[v]()}
ACT.mclose=()=>closeModal();
ACT.menu=()=>{$('#side').classList.toggle('open');$('#scrim').classList.toggle('open')};
ACT.navGo=()=>{$('#side')&&$('#side').classList.remove('open');$('#scrim')&&$('#scrim').classList.remove('open')};
ACT.toggleTheme=()=>{DB.settings.theme=DB.settings.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=DB.settings.theme;save(true);render()};
ACT.toSample=()=>{ST.set.tab='data';location.hash='#/settings'};
ACT.roleSel=(d,el)=>{if(el.value==='owner'){DB.role='owner'}else{DB.role='emp';DB.empId=el.value}logEvent('تبديل الدور إلى '+who());save();const {name}=route(),it=NAV.find(n=>n[0]===name);if(it&&it[3]&&!can(it[3]))location.hash='#/dashboard';render();toast('الدور الحالي: '+who())};
document.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(!a)return;const fn=ACT[a.dataset.act];if(fn)fn(a.dataset,a,e)});
document.addEventListener('change',e=>{const a=e.target.closest('[data-chg]');if(a&&ACT[a.dataset.chg])ACT[a.dataset.chg](a.dataset,a,e)});
document.addEventListener('input',e=>{const a=e.target.closest('[data-inp]');if(a&&ACT[a.dataset.inp])ACT[a.dataset.inp](a.dataset,a,e)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=button][data-act]')){e.preventDefault();e.target.click()}});
window.addEventListener('hashchange',()=>{closeModal();render();window.scrollTo(0,0)});
window.addEventListener('beforeunload',()=>{try{flush()}catch(e){}});
load();
try{const sl=snapList();if(!sl.length||sl[0].t.slice(0,10)!==today())takeSnap('تلقائي يومي')}catch(e){}
document.documentElement.dataset.theme=DB.settings.theme;
if(!location.hash)location.hash='#/dashboard';render();
