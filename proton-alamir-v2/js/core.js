'use strict';
/* ============ أدوات عامة ============ */
const KEY='proton_alamir_pro',SNAPK=KEY+'_snaps',THEMEK='proton_alamir_pro_theme';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NF=new Intl.NumberFormat('en-US',{maximumFractionDigits:2});
const fmt=n=>NF.format(Math.round((+n||0)*100)/100);
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>iso(new Date());
const nowISO=()=>new Date().toISOString();
const parse=s=>{const [y,m,d]=String(s).slice(0,10).split('-').map(Number);return new Date(y,m-1,d)};
const addDays=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const addMonths=(s,n)=>{const d=parse(s);d.setMonth(d.getMonth()+n);return iso(d)};
const diff=(a,b)=>Math.round((parse(b)-parse(a))/864e5);
const fd=s=>{if(!s)return'—';const [y,m,d]=String(s).slice(0,10).split('-');return DB&&DB.settings.dfmt==='ymd'?`${y}/${m}/${d}`:`${d}/${m}/${y}`};
const fdt=s=>{if(!s)return'—';const d=new Date(s);return fd(iso(d))+' '+pad(d.getHours())+':'+pad(d.getMinutes())};
const monthKey=s=>String(s).slice(0,7);
const MN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const monthName=k=>MN[+k.slice(5,7)-1]+' '+k.slice(0,4);
const money=n=>`<span class="num">${fmt(n)}</span> ${esc(DB.settings.cur)}`;
const moneyT=n=>fmt(n)+' '+DB.settings.cur;
const uid=p=>p+(++DB.seq).toString(36);
const sum=(a,f)=>a.reduce((s,x)=>s+(+f(x)||0),0);
const by=(a,id)=>a.find(x=>x.id===id);
const DAYN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
let REV=0;const M={};const touch=()=>{REV++};
const memo=(k,f)=>{const e=M[k];if(e&&e.r===REV)return e.v;const v=f();M[k]={r:REV,v};return v};
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

const ICONS={dash:'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',wrench:'M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.2-.6-.6-2.2z',users:'M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20c0-3 2.7-5 6-5s6 2 6 5M14.5 15.3c.5-.2 1-.3 1.5-.3 3 0 6 1.7 6 5',box:'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',truck:'M2 6h11v10H2zM13 9h4l3 3v4h-7M6 19.2a1.6 1.6 0 1 0 0-.01M17 19.2a1.6 1.6 0 1 0 0-.01',team:'M4 4h16v16H4zM8 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0M6.5 17c.5-2 2-3 3.5-3s3 1 3.5 3M15 9h3M15 12h3',coin:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6v2M12 16v2',chart:'M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-8',gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',plus:'M12 5v14M5 12h14',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',check:'M5 12.5l4.5 4.5L19 7.5',flag:'M5 21V4M5 4h11l-2 4 2 4H5',alert:'M12 3l10 18H2zM12 10v5M12 18v.01',x:'M6 6l12 12M18 6L6 18',edit:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',print:'M7 8V3h10v5M7 17H4v-7h16v7h-3M7 14h10v7H7z',wa:'M4 20l1.3-4A8.5 8.5 0 1 1 8 18.7zM9 9c0 3 3 6 6 6l1.5-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z',download:'M12 4v11M7 11l5 5 5-5M5 20h14',upload:'M12 16V5M7 9l5-5 5 5M5 20h14',moon:'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5',menu:'M4 6h16M4 12h16M4 18h16',lock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',file:'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6',info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 8v.01',clip:'M9 4h6v3H9zM6 5h3M15 5h3v16H6V5M9 12h6M9 16h4',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6',car:'M3 15v-3l2-5h14l2 5v3zM3 15v3h3v-3M18 15v3h3v-3M6 12h12M7.5 14.5v.01M16.5 14.5v.01',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',next:'M9 6l6 6-6 6',prev:'M15 6l-6 6 6 6',shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',calendar:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',bell:'M6 17h12l-1.5-2v-4a4.5 4.5 0 0 0-9 0v4zM10 20a2 2 0 0 0 4 0',down:'M6 9l6 6 6-6',scale:'M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z',trend:'M3 17l6-6 4 4 8-8M15 7h6v6'};
const ic=(n,s=18)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[n]||ICONS.info}"/></svg>`;

/* ============ ثوابت ============ */
const STATUS={new:{l:'جديد',c:'info',i:'plus',n:0},inspect:{l:'قيد الفحص',c:'info',i:'search',n:1},approval:{l:'بانتظار موافقة العميل',c:'warn',i:'clock',n:2},inprogress:{l:'قيد التنفيذ',c:'pri',i:'wrench',n:3},ready:{l:'جاهز للتسليم',c:'ok',i:'check',n:4},delivered:{l:'تم التسليم',c:'mute',i:'flag',n:5}};
const SKEYS=Object.keys(STATUS);
const OWNER_ONLY=['perm'];
const PERMS={wo:'أوامر التشغيل (إنشاء وتعديل)',cust:'العملاء والسيارات',pay:'تسجيل دفعات العملاء',inv_view:'عرض المخزن',inv_edit:'تعديل بيانات الأصناف',count:'إجراء الجرد',cost:'رؤية تكلفة القطع وأسعار الشراء',sup:'الموردون والمشتريات',att:'تسجيل الحضور',rep:'التقارير (بدون أرقام مالية)',acct:'الحسابات ولوحة المالك والمصروفات',salary:'صرف الرواتب',approve:'اعتماد الجرد',staffprof:'إضافة وتعديل الموظفين',backup:'النسخ الاحتياطي',settings:'الإعدادات'};
const PERM_GROUPS=[['التشغيل',['wo','cust','pay','att']],['المخزن والمشتريات',['inv_view','inv_edit','count','cost','sup','approve']],['التقارير والمالية',['rep','acct','salary']],['الإدارة',['staffprof','backup','settings']]];
const PERM_PRESETS={basic:['wo','cust','pay','inv_view','count','att'],reception:['wo','cust','pay','att','rep'],stock:['inv_view','inv_edit','count','cost','sup','rep'],none:[],all:Object.keys({wo:1,cust:1,pay:1,inv_view:1,inv_edit:1,count:1,cost:1,sup:1,att:1,rep:1,acct:1,salary:1,approve:1,staffprof:1,backup:1,settings:1})};
const EXP_CATS={fixed:['إيجار','إنترنت واتصالات','تأمين وتراخيص','اشتراكات وبرامج','رسوم حكومية'],variable:['كهرباء ومياه','مستهلكات الورشة','صيانة معدات','وقود ونقل','تسويق وإعلان','عمولات وإكراميات','أدوات وعدد'],petty:['ضيافة وبوفيه','نظافة','مواصلات صغيرة','مشتريات صغيرة','نثريات أخرى']};
const EXP_KIND={fixed:'ثابتة',variable:'متغيرة',petty:'نثرية'};
const EXPK=Object.fromEntries(Object.entries(EXP_CATS).flatMap(([k,l])=>l.map(c=>[c,k])));
const expKind=x=>x.kind||EXPK[x.cat]||'variable';
const DEFAULT_TPL={ready:'أهلاً {customer}، سيارتك {car} ({plate}) جاهزة للاستلام من {workshop}. الإجمالي {total}، المتبقي {balance}.',approval:'أهلاً {customer}، تم فحص سيارتك {car}. التكلفة المتوقعة للإصلاح {total}. برجاء الرد بالموافقة لنبدأ التنفيذ.',invoice:'أهلاً {customer}، فاتورة سيارتك {car} رقم {no}: الإجمالي {total}، المدفوع {paid}، المتبقي {balance}. شكراً لثقتك في {workshop}.',delivered:'أهلاً {customer}، تم تسليم سيارتك {car} ({plate}). شكراً لثقتك في {workshop}. فاتورة رقم {no}: الإجمالي {total}، المتبقي {balance}. نتمنى لك سلامة الطريق.',reminder:'أهلاً {customer}، تذكير ودي من {workshop}: سيارتك {car} موعد {service} {when}. تحب نحجز لك ميعاد؟',booking:'أهلاً {customer}، تم تأكيد حجزك في {workshop} يوم {day} الساعة {time} لسيارتك {car} ({service}). مستنيينك.',inspect:'أهلاً {customer}، دا تقرير فحص سيارتك {car} ({plate}) من {workshop}:\n{report}\nلو موافق على الإصلاحات المطلوبة رد علينا بكلمة موافق.',track:'أهلاً {customer}، تحديث على سيارتك {car} ({plate}): {status}. الموعد المتوقع للتسليم {due}. {workshop}'};
const COUNTRIES={EG:{n:'مصر',cur:'ج.م',code:'EGP',cc:'20'},SA:{n:'السعودية',cur:'ر.س',code:'SAR',cc:'966'},AE:{n:'الإمارات',cur:'د.إ',code:'AED',cc:'971'},KW:{n:'الكويت',cur:'د.ك',code:'KWD',cc:'965'},QA:{n:'قطر',cur:'ر.ق',code:'QAR',cc:'974'},JO:{n:'الأردن',cur:'د.أ',code:'JOD',cc:'962'},OTHER:{n:'دولة أخرى',cur:'',code:'',cc:''}};

/* ============ المخزن المحلي ============ */
let DB=null;
function load(){try{const s=localStorage.getItem(KEY);if(s){const d=JSON.parse(s);if(d&&d.v===3){DB=d;migrate();return}}}catch(e){}DB=seed();migrate();save(true)}
function migrate(){DB.anotes=DB.anotes||[];stampBy(true);if(DB.sample){const fk=x=>{if(x&&/^01[0125]\d{8}$/.test(x.ph||''))x.ph='019'+x.ph.slice(3)};(DB.cust||[]).forEach(fk);(DB.staff||[]).forEach(fk);(DB.sup||[]).forEach(fk);DB.outbox=(DB.outbox||[]).filter(o=>o.test)}if(DB.settings.waOn===undefined)DB.settings.waOn=false;DB.settings.tpl=Object.assign({},DEFAULT_TPL,DB.settings.tpl||{});DB.outbox=DB.outbox||[];DB.log=DB.log||[];if(typeof proMigrate==='function')proMigrate()}
const BYARR=['anotes','cust','cars','parts','sup','staff','wos','txns','att','purch','counts','rem'];
function stampBy(init){const w=init?(DB.sample?'بيانات العينة':'—'):who();BYARR.forEach(k=>(DB[k]||[]).forEach(o=>{if(o&&typeof o==='object'&&!o.by)o.by=w}))}
let _t;function save(now){stampBy(false);touch();if(now){clearTimeout(_t);flush()}else{clearTimeout(_t);_t=setTimeout(flush,120)}}
function flush(){try{localStorage.setItem(KEY,JSON.stringify(DB));localStorage.setItem(THEMEK,DB.settings.theme)}catch(e){toast('تعذر الحفظ — مساحة التخزين ممتلئة','err')}}
function snapList(){try{return JSON.parse(localStorage.getItem(SNAPK)||'[]')}catch(e){return[]}}
function takeSnap(label){let l=snapList();l.unshift({t:nowISO(),label,v:DB.v,data:JSON.stringify(DB)});l=l.slice(0,3);while(l.length){try{localStorage.setItem(SNAPK,JSON.stringify(l));return}catch(e){l.pop()}}}
function logEvent(a){DB.log.unshift({t:nowISO(),by:who(),a});if(DB.log.length>300)DB.log.length=300}

/* ============ الصلاحيات (طبقة المنطق) ============ */
const staff=id=>by(DB.staff,id);
function who(){return DB.role==='owner'?'المالك':((staff(DB.empId)||{}).n||'موظف')+' (موظف)'}
const myPerms=()=>{const s=staff(DB.empId);return s&&s.perms?s.perms:DB.perms};
const can=p=>DB.role==='owner'||(!OWNER_ONLY.includes(p)&&myPerms().includes(p));
function need(p){if(can(p))return true;toast('غير مصرح لدورك بتنفيذ العملية دي','err');logEvent('محاولة غير مصرح بها: '+p);save();return false}

/* ============ محددات البيانات ============ */
const part=id=>by(DB.parts,id),cust=id=>by(DB.cust,id),car=id=>by(DB.cars,id),wo=id=>by(DB.wos,id),sup=id=>by(DB.sup,id),purch=id=>by(DB.purch,id);
const stockMap=()=>memo('stock',()=>{const m={};DB.parts.forEach(p=>m[p.id]=0);DB.moves.forEach(x=>{m[x.pid]=(m[x.pid]||0)+x.q});return m});
const stock=id=>stockMap()[id]||0;
const payMap=()=>memo('pay',()=>{const m={};DB.txns.forEach(x=>{if(x.type==='cust_in')m[x.ref]=(m[x.ref]||0)+x.a});return m});
const spayMap=()=>memo('spay',()=>{const m={};DB.txns.forEach(x=>{if(x.type==='sup_out')m[x.ref]=(m[x.ref]||0)+x.a});return m});
function woT(w){let sub=0,cost=0,labor=0,pr=0;w.items.forEach(i=>{const v=i.q*i.p;sub+=v;if(i.k==='part'){cost+=i.q*(i.c||0);pr+=v}else labor+=v});const total=Math.max(0,sub-(w.disc||0));const paid=payMap()[w.id]||0;return{sub,cost,labor,pr,total,paid,bal:total-paid}}
const pT=p=>sum(p.items,i=>i.q*i.c);
const pPaid=p=>spayMap()[p.id]||0;
function pState(p){if(p.st==='draft')return{k:'draft',l:'مسودة',c:'mute'};const t=pT(p),pd=pPaid(p);if(t-pd<=0.005)return{k:'paid',l:'مدفوعة',c:'ok'};const od=diff(p.d,today())>(sup(p.sid)?.credit||0);if(od)return{k:'over',l:pd>0?'متأخرة (دفع جزئي)':'متأخرة',c:'err'};return pd>0?{k:'part',l:'دفع جزئي',c:'warn'}:{k:'unpaid',l:'غير مدفوعة',c:'info'}}
const supBal=sid=>sum(DB.purch.filter(p=>p.sid===sid&&p.st==='received'),p=>pT(p)-pPaid(p));
const carLabel=c=>c?`${c.model} ${c.year||''} — ${c.plate}`:'—';
const woDelayed=w=>w.st==='delivered'?(w.due&&w.delivered>w.due):(w.due&&w.due<today());
const partStatus=p=>{const s=stock(p.id);return s<=0?{k:'out',l:'نفد',c:'err'}:s<=p.min?{k:'low',l:'منخفض',c:'warn'}:{k:'ok',l:'متوفر',c:'ok'}};
function remState(r){if(r.st==='done')return'done';const c=car(r.carid);const km=c?c.km:0;const wd=DB.settings.warnDays,wk=DB.settings.warnKm;const od=(r.dd&&r.dd<today())||(r.dk&&km>=r.dk);if(od)return'overdue';const du=(r.dd&&diff(today(),r.dd)<=wd)||(r.dk&&r.dk-km<=wk);return du?'due':'upcoming'}
const REMST={overdue:{l:'متأخر',c:'err'},due:{l:'مستحق قريبًا',c:'warn'},upcoming:{l:'قادم',c:'info'},done:{l:'تم',c:'mute'}};
const remWhen=r=>{const a=[];if(r.dd)a.push('بتاريخ '+fd(r.dd));if(r.dk)a.push('أو عند '+fmt(r.dk)+' كم');return a.join(' ')};
function range(k){const t=today(),y=t.slice(0,4),m=t.slice(5,7);if(k==='month')return[`${y}-${m}-01`,t];if(k==='last'){const d=parse(`${y}-${m}-01`);d.setMonth(d.getMonth()-1);const f=iso(d);const e=addDays(`${y}-${m}-01`,-1);return[f,e]}if(k==='d7')return[addDays(t,-6),t];if(k==='d30')return[addDays(t,-29),t];if(k==='d90')return[addDays(t,-89),t];return['2000-01-01',t]}
const PER=[['month','هذا الشهر'],['last','الشهر الماضي'],['d7','آخر 7 أيام'],['d30','آخر 30 يوم'],['d90','آخر 90 يوم'],['all','الكل']];
function fin(from,to){const inR=d=>d&&d>=from&&d<=to;let rev=0,pc=0,lab=0,pr=0,n=0;DB.wos.forEach(w=>{if(w.st==='delivered'&&inR(w.delivered)){const t=woT(w);rev+=t.total;pc+=t.cost;lab+=t.labor;pr+=t.pr;n++}});const ex={},exk={fixed:0,variable:0,petty:0};let exp=0,sal=0,cin=0,sout=0,salCash=0,adv=0,advRet=0;DB.txns.forEach(x=>{if(!inR(x.d))return;if(x.type==='expense'){exp+=x.a;ex[x.cat]=(ex[x.cat]||0)+x.a;exk[expKind(x)]+=x.a}else if(x.type==='salary'){sal+=x.a;salCash+=(x.cash!==undefined?x.cash:x.a)}else if(x.type==='advance')adv+=x.a;else if(x.type==='adv_ret')advRet+=x.a;else if(x.type==='cust_in')cin+=x.a;else if(x.type==='sup_out')sout+=x.a});return{n,rev,pc,gross:rev-pc,exp,ex,exk,sal,net:rev-pc-exp-sal,cin,sout,lab,pr,salCash,adv,advRet,cashNet:cin+advRet-sout-exp-salCash-adv}}
const advBal=sid=>sum(DB.txns.filter(t=>t.ref===sid&&t.type==='advance'),t=>t.a)-sum(DB.txns.filter(t=>t.ref===sid&&t.type==='adv_ret'),t=>t.a)-sum(DB.txns.filter(t=>t.ref===sid&&t.type==='salary'),t=>t.ded||0);
const monthAdj=(sid,mk)=>sum(DB.txns.filter(t=>t.type==='adj'&&t.ref===sid&&t.mk===mk),t=>t.a);
const monthDue=(x,mk)=>x.sal+monthAdj(x.id,mk);
const monthPaid=(sid,mk)=>sum(DB.txns.filter(t=>t.type==='salary'&&t.ref===sid&&monthKey(t.d)===mk),t=>t.a);
const receivables=()=>sum(DB.wos.filter(w=>w.st==='delivered'||w.st==='ready'),w=>Math.max(0,woT(w).bal));
const payables=()=>sum(DB.sup,s=>Math.max(0,supBal(s.id)));
function uses(pid,days){const f=addDays(today(),-days);return -sum(DB.moves.filter(m=>m.pid===pid&&m.type==='wo'&&m.d>=f),m=>m.q)}

/* ============ العمليات (المنطق) ============ */
function addMove(pid,q,type,ref,d,note){DB.moves.push({id:uid('m'),pid,q,type,ref:ref||'',d:d||today(),by:who(),note:note||''});touch()}
function addTxn(o){DB.txns.push(Object.assign({id:uid('x'),d:today(),by:who()},o));touch()}
function syncStock(w,d){const want={};if(STATUS[w.st].n>=3)w.items.forEach(i=>{if(i.k==='part')want[i.id]=(want[i.id]||0)+i.q});w.applied=w.applied||{};const ids=new Set([...Object.keys(want),...Object.keys(w.applied)]);ids.forEach(pid=>{const dl=(w.applied[pid]||0)-(want[pid]||0);if(dl)addMove(pid,dl,'wo',w.id,d)});w.applied=want}
function makeReminders(w){const rs=new Set();w.items.filter(i=>i.k==='svc').forEach(i=>{const sv=by(DB.services,i.id);if(!sv||!sv.rule||rs.has(sv.rule))return;const r=by(DB.rules,sv.rule);if(!r)return;rs.add(r.id);DB.rem.forEach(x=>{if(x.carid===w.carid&&x.rule===r.id&&x.st==='open'){x.st='done';x.note='استُبدل بتذكير أحدث'}});DB.rem.push({id:uid('r'),cid:w.cid,carid:w.carid,wid:w.id,rule:r.id,name:r.name,dd:r.months?addMonths(w.delivered,r.months):null,dk:r.km?(w.km||0)+r.km:null,st:'open'})})}
function setStatus(w,st){if(!need('wo'))return false;const o=STATUS[w.st].n,n=STATUS[st].n;if(o===n)return true;if(o===5&&DB.role!=='owner'){toast('إعادة فتح أمر مُسلَّم للمالك فقط','err');return false}
 if(n===5){if(!w.items.length){toast('أضف بنود للأمر قبل التسليم','err');return false}}
 w.st=st;w.hist.push({t:nowISO(),st,by:who()});
 if(n===5){w.delivered=today();const c=car(w.carid);if(c&&w.km>c.km)c.km=w.km;makeReminders(w)}else{if(o===5){w.delivered=null;DB.rem=DB.rem.filter(r=>r.wid!==w.id)}}
 syncStock(w);logEvent(`أمر ${w.no}: ${STATUS[st].l}`);save();return true}
function addPayment(w,a,method){if(!need('pay'))return false;a=+a;if(!(a>0)){toast('المبلغ غير صحيح','err');return false}const t=woT(w);if(a>t.bal+0.005){toast('المبلغ أكبر من المتبقي ('+moneyT(t.bal)+')','err');return false}addTxn({type:'cust_in',a,ref:w.id,method:method||'نقدًا',note:w.no});logEvent(`دفعة ${moneyT(a)} على ${w.no}`);save();return true}
function newWo(o){const c=car(o.carid);const w={id:uid('w'),no:'',cid:o.cid,carid:o.carid,km:+o.km||(c?c.km:0),cmp:o.cmp||'',tech:o.tech||'',st:'new',by:who(),created:today(),due:o.due||addDays(today(),2),delivered:null,items:[],disc:0,notes:[],hist:[{t:nowISO(),st:'new',by:who()}],applied:{}};
 const mx=DB.wos.reduce((m,x)=>Math.max(m,+String(x.no).replace(/\D/g,'')||0),1000);w.no='WO-'+(mx+1);DB.wos.unshift(w);if(c&&w.km>c.km)c.km=w.km;logEvent('أمر جديد '+w.no);save();return w}
function receivePurchase(p){if(!need('sup'))return false;if(p.st==='received')return false;if(!p.items.length||p.items.some(i=>!(i.q>0)||!(i.c>=0))){toast('راجع الكميات والأسعار','err');return false}p.st='received';p.rd=today();p.items.forEach(i=>{addMove(i.pid,i.q,'purchase',p.id,p.d);const pt=part(i.pid);if(pt)pt.cost=i.c});logEvent(`استلام فاتورة ${p.ref} من ${sup(p.sid).n}`);save();return true}
const dupPurchase=(sid,ref,ex)=>DB.purch.find(p=>p.sid===sid&&String(p.ref).trim().toLowerCase()===String(ref).trim().toLowerCase()&&p.id!==ex);
function payPurchase(p,a){if(!need('sup'))return false;a=+a;const bal=pT(p)-pPaid(p);if(p.st!=='received'){toast('استلم الفاتورة الأول','err');return false}if(!(a>0)||a>bal+0.005){toast('المبلغ غير صحيح (المتبقي '+moneyT(bal)+')','err');return false}addTxn({type:'sup_out',a,ref:p.id,note:p.ref});logEvent(`دفع ${moneyT(a)} للمورد ${sup(p.sid).n} (فاتورة ${p.ref})`);save();return true}
function approveCount(c,ok,note){if(!need('approve'))return false;if(c.st!=='pending')return false;c.st=ok?'approved':'rejected';c.by2=who();c.at=nowISO();c.rnote=note||'';if(ok){c.lines.forEach(l=>{if(l.diff)addMove(l.pid,l.diff,'adjust',c.id,today(),'تسوية جرد')})}logEvent(`${ok?'اعتماد':'رفض'} جرد ${c.no}`);save();return true}
function stockValue(){return sum(DB.parts,p=>Math.max(0,stock(p.id))*p.cost)}

/* ============ مُولِّد الملاحظات الذكية (قائم على قواعد) ============ */
function insights(){const out=[],T=today();const add=(sev,title,why,link,own)=>{if(own&&!can(own))return;out.push({sev,title,why,link})};
 DB.parts.forEach(p=>{const s=stock(p.id),u=uses(p.id,30)/30;if(s<=0)add('high',`${p.n} نفد من المخزن`,`الرصيد الحالي صفر والحد الأدنى ${p.min}. ${u>0?`معدل الاستهلاك آخر 30 يوم ≈ ${(u*7).toFixed(1)} في الأسبوع.`:''}`,'#/inventory','inv_view');else if(s<=p.min){const dl=u>0?Math.floor(s/u):null;add('med',`${p.n} قرّب يخلص (${s} متبقي)`,`الرصيد وصل للحد الأدنى (${p.min}).${dl!==null?` بمعدل الاستهلاك الحالي يكفي ≈ ${dl} يوم تقريبًا.`:''}`,'#/inventory','inv_view')}});
 const rec=DB.purch.filter(p=>p.st==='received').sort((a,b)=>a.d<b.d?-1:1);const last={};rec.forEach(p=>p.items.forEach(i=>{const k=p.sid+'|'+i.pid;(last[k]=last[k]||[]).push({c:i.c,d:p.d})}));
 Object.entries(last).forEach(([k,a])=>{if(a.length<2)return;const x=a[a.length-2].c,y=a[a.length-1].c;if(x>0&&(y-x)/x>0.05){const [sid,pid]=k.split('|');add('med',`ارتفاع سعر ${part(pid).n} عند ${sup(sid).n}`,`آخر فاتورة ${moneyT(y)} مقابل ${moneyT(x)} قبلها (+${Math.round((y-x)/x*100)}%).`,'#/suppliers','sup')}});
 const cnt={};DB.counts.filter(c=>c.st==='approved').forEach(c=>c.lines.forEach(l=>{if(l.diff<0)cnt[l.pid]=(cnt[l.pid]||0)+1}));Object.entries(cnt).forEach(([pid,n])=>{if(n>=2)add('high',`عجز متكرر في جرد ${part(pid).n}`,`ظهر عجز في ${n} عمليات جرد معتمدة. راجع الصرف على الأوامر أو احتمال فقد/تسريب.`,'#/inventory','inv_view')});
 const od=DB.rem.filter(r=>remState(r)==='overdue').length,du=DB.rem.filter(r=>remState(r)==='due').length;if(od+du)add(od?'med':'low',`${od+du} تذكير صيانة محتاج متابعة`,`${od} متأخر و ${du} مستحق قريبًا — تواصل مع العملاء بواتساب.`,'#/customers','cust');
 const f30=addDays(T,-29);DB.staff.filter(s=>s.role.includes('فني')).forEach(s=>{const n=DB.wos.filter(w=>w.tech===s.id&&woDelayed(w)&&(w.delivered||T)>=f30).length;if(n>=2)add('med',`${s.n}: ${n} أوامر متأخرة آخر 30 يوم`,'تم التسليم بعد الموعد المحدد أو ما زال مفتوحًا بعد موعده.','#/staff','att')});
 const p1=range('d30'),span=29;const cur=fin(p1[0],p1[1]),prev=fin(addDays(p1[0],-30),addDays(p1[0],-1));if(prev.exp>0&&cur.exp>prev.exp*1.15)add('med','المصروفات زادت عن الفترة السابقة',`مصروفات آخر 30 يوم ${moneyT(cur.exp)} مقابل ${moneyT(prev.exp)} (+${Math.round((cur.exp/prev.exp-1)*100)}%).`,'#/accounts','acct');
 DB.purch.forEach(p=>{const s=pState(p);if(s.k==='over')add('high',`فاتورة ${p.ref} متأخرة السداد`,`${sup(p.sid).n} — المتبقي ${moneyT(pT(p)-pPaid(p))} وتجاوزت مهلة ${sup(p.sid).credit} يوم.`,'#/suppliers','sup')});
 const f7=addDays(T,-7);const dbts=DB.wos.filter(w=>w.st==='delivered'&&w.delivered<=f7&&woT(w).bal>0.5);if(dbts.length)add('med',`${dbts.length} عميل عليهم مبالغ متبقية أكثر من أسبوع`,`إجمالي ${moneyT(sum(dbts,w=>woT(w).bal))}.`,'#/accounts','acct');
 const pc=DB.counts.filter(c=>c.st==='pending').length;if(pc)add('high',`${pc} جرد بانتظار اعتماد المالك`,'الفروق لن تُسجل في المخزن إلا بعد الاعتماد.','#/inventory','approve');
 const f60=addDays(T,-60);DB.parts.forEach(p=>{if(stock(p.id)>p.min*3&&!DB.moves.some(m=>m.pid===p.id&&m.type==='wo'&&m.d>=f60))add('low',`${p.n} راكد`,'رصيد كبير ومفيش صرف عليه من 60 يوم.','#/inventory','inv_view')});
 const o={high:0,med:1,low:2};return out.sort((a,b)=>o[a.sev]-o[b.sev])}

/* ============ واجهة مساعدة ============ */
const ACT={};
const chip=(t,c,i)=>`<span class="chip ${c||''}">${i?ic(i,13):''}${esc(t)}</span>`;
const stChip=k=>{const s=STATUS[k];return chip(s.l,s.c,s.i)};
const kpi=(l,v,s,t,i,hot)=>`<div class="kpi ${t||''} ${hot?'hot':''}"><div class="kh">${i?ic(i,17):''}<span>${l}</span></div><div class="kv">${v}</div>${s?`<div class="ks">${s}</div>`:''}</div>`;
const empty=(m,i)=>`<div class="empty">${ic(i||'info',30)}<p>${m}</p></div>`;
const tabs=(cur,list,act)=>`<div class="tabs" role="tablist">${list.map(([k,l])=>`<button role="tab" class="${k===cur?'on':''}" data-act="${act}" data-k="${k}">${l}</button>`).join('')}</div>`;
const pills=(cur,list,act)=>`<div class="pills">${list.map(([k,l])=>`<button class="${k===cur?'on':''}" data-act="${act}" data-k="${k}">${l}</button>`).join('')}</div>`;
const opts=(arr,sel,lf,vf)=>arr.map(x=>`<option value="${esc(vf?vf(x):x.id)}" ${(vf?vf(x):x.id)===sel?'selected':''}>${esc(lf(x))}</option>`).join('');
const lockView=(m)=>`<div class="lockbox">${ic('lock',44)}<h3>${m||'القسم ده للمالك فقط'}</h3><p class="mutedtxt">صلاحيات دورك الحالي لا تسمح بعرض الصفحة دي. المالك يقدر يعدّل الصلاحيات من الإعدادات ← الفريق.</p></div>`;
function toast(m,k){const t=document.createElement('div');t.className='toast '+(k||'');t.textContent=m;$('#toasts').appendChild(t);setTimeout(()=>t.remove(),k==='err'?4200:2800)}
function closeModal(){$('#modal-root').innerHTML=''}
function modal(title,body,btns=[],wide){closeModal();const m=document.createElement('div');m.className='mw';m.innerHTML=`<div class="mdl ${wide?'wide':''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="mh"><h3>${title}</h3><button class="ib" data-act="mclose" aria-label="إغلاق">${ic('x')}</button></div><div class="mb">${body}</div>${btns.length?`<div class="mf">${btns.map((b,i)=>`<button class="btn ${b.c||''}" data-mb="${i}">${b.l}</button>`).join('')}<small class="mutedtxt" style="margin-inline-start:auto">التسجيل باسم: <b>${esc(who())}</b></small></div>`:''}</div>`;$('#modal-root').appendChild(m);
 m.addEventListener('mousedown',e=>{if(e.target===m)closeModal()});m.addEventListener('click',e=>{const b=e.target.closest('[data-mb]');if(b){const r=btns[b.dataset.mb].fn&&btns[b.dataset.mb].fn(m);if(r!==false)closeModal()}});setTimeout(()=>{const f=$('input:not([type=hidden]),select,textarea',m);f&&f.focus()},40);return m}
const fv=m=>{const o={};$$('[name]',m).forEach(e=>{o[e.name]=e.type==='checkbox'?e.checked:e.value});return o};
function confirmBox(msg,fn,label,cls){modal('تأكيد',`<p>${msg}</p>`,[{l:label||'تأكيد',c:cls||'pri',fn:()=>{fn()}},{l:'إلغاء'}])}
function csv(rows,name){const b=new Blob(['﻿'+rows.map(r=>r.map(c=>`"${String(c??'').replace(/"/g,'""')}"`).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});dl(b,name)}
function dl(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function printHTML(h){$('#print-area').innerHTML=h;setTimeout(()=>window.print(),80)}
function exportJSON(){if(!need('backup'))return;const b=new Blob([JSON.stringify(DB)],{type:'application/json'});dl(b,`proton-alamir-backup-${today()}.json`);logEvent('تصدير نسخة احتياطية');save();toast('تم تنزيل النسخة الاحتياطية','ok')}
function importJSON(txt){if(!need('backup'))return;let d;try{d=JSON.parse(txt)}catch(e){toast('الملف مش نسخة صالحة','err');return}if(!d||typeof d.v!=='number'||!d.wos||!d.parts){toast('الملف مش نسخة احتياطية من النظام','err');return}
 const go=()=>{takeSnap('قبل الاستعادة');DB=d;migrate();logEvent('استعادة نسخة احتياطية');save(true);location.hash='#/dashboard';location.reload()};
 if(d.v<3)confirmBox(`النسخة دي من إصدار أقدم (v${d.v}) وممكن بعض البيانات متظهرش صح. هنحفظ نسخة من بياناتك الحالية الأول. نكمّل؟`,go,'استعادة');else confirmBox('الاستعادة هتستبدل كل البيانات الحالية (هنحفظ نسخة تلقائية قبلها). نكمّل؟',go,'استعادة')}

/* ============ واتساب (فتح محادثة فقط — لا إرسال تلقائي) ============ */
function waNum(ph){let d=String(ph||'').replace(/\D/g,'');const cc=DB.settings.cc;if(d.startsWith('00'))d=d.slice(2);else if(d.startsWith('0'))d=cc+d.slice(1);else if(cc&&!d.startsWith(cc)&&d.length<=10)d=cc+d;return d}
const tpl=(k,x)=>(DB.settings.tpl[k]||'').replace(/\{(\w+)\}/g,(_,n)=>x[n]??'');
function woCtx(w){const c=cust(w.cid),cr=car(w.carid),t=woT(w);return{customer:c.n,car:cr?cr.model:'',plate:cr?cr.plate:'',workshop:DB.settings.name,total:moneyT(t.total),paid:moneyT(t.paid),balance:moneyT(t.bal),no:w.no}}
function sendWA(kind,cid,ctx,wid){const S=DB.settings,c=cust(cid),go=()=>setTimeout(()=>sendWA(kind,cid,ctx,wid),40);
 if(!S.waOn){modal('إرسال واتساب (ميزة اختيارية)',`<div class="note wn">${ic('info')}<div>الميزة دي مقفولة افتراضيًا. بعد التفعيل، النظام بيفتح واتساب برسالة جاهزة وإنت اللي بتضغط «إرسال» بنفسك — مفيش إرسال تلقائي ولا بنخزّن محادثات.</div></div><p>مسؤولية مراسلة العملاء (وموافقتهم على استقبال الرسائل) على صاحب الورشة.</p>`,[{l:'تفعيل (للمالك)',c:'pri',fn:()=>{if(!need('settings'))return false;S.waOn=true;logEvent('تفعيل إرسال واتساب');save();render();toast('اتفعّل إرسال واتساب','ok')}},{l:'إلغاء'}]);return}
 if(DB.sample&&!S.test){modal('نسخة تجريبية — الأرقام وهمية',`<div class="note wn">${ic('alert')}<div>أرقام العملاء في العينة <b>وهمية</b> ومش بنفتح بيها واتساب علشان ما نوصلش لأي شخص حقيقي. لو عايز تجرب الشكل، اكتب <b>رقمك أنت</b> وهتتفتح المحادثة عليه.</div></div><div class="f" style="margin-top:12px"><label>رقمك للتجربة (بكود الدولة)</label><input type="tel" name="own" placeholder="مثال: 2010XXXXXXXX"></div>`,[{l:'جرّب على رقمي',c:'wa',fn:m=>{const v=(fv(m).own||'').replace(/[^\d]/g,'');if(v.length<9){toast('اكتب رقم صحيح','err');return false}S.test=v;save();go()}},{l:'إلغاء'}]);return}
 if(!S.test&&!c.ph){toast('مفيش رقم موبايل للعميل','err');return}
 if(!ctx.__ok){const to=S.test||c.ph;modal('راجع قبل الفتح',`<p style="margin-top:0">هتتفتح محادثة واتساب مع <b>${esc(S.test?'رقم التجربة':c.n)}</b> <span class="mono">${esc(to)}</span></p><div class="note" style="white-space:pre-wrap">${esc(tpl(kind,ctx))}</div><p class="hint" style="margin-top:8px">هتضغط «إرسال» بنفسك جوه واتساب.</p>`,[{l:'افتح واتساب',c:'wa',fn:()=>{ctx.__ok=1;go()}},{l:'إلغاء'}]);return}
 const test=DB.settings.test;const text=tpl(kind,ctx),num=waNum(test||c.ph);const o={id:uid('o'),t:nowISO(),cid,kind,wid:wid||'',text,to:num,test:!!test,st:'opened'};
 if(!navigator.onLine){o.st='queued';DB.outbox.unshift(o);save();toast('مفيش إنترنت — الرسالة اتحفظت في طابور الانتظار','err');render();return}
 DB.outbox.unshift(o);logEvent('فتح واتساب: '+kind);save();window.open('https://wa.me/'+num+'?text='+encodeURIComponent(text),'_blank','noopener');toast('اتفتح واتساب — راجع الرسالة واضغط إرسال بنفسك');render()}
const OBST={opened:{l:'اتفتح واتساب — الإرسال غير مؤكد',c:'warn'},queued:{l:'في طابور الانتظار (أوفلاين)',c:'info'},sent_confirmed:{l:'تم الإرسال (تأكيد يدوي)',c:'ok'}};
window.addEventListener('online',()=>{if(DB&&DB.outbox.some(o=>o.st==='queued'))toast('الإنترنت رجع — في رسائل في الطابور (الإعدادات ← الرسائل)','ok')});

/* ============ بيانات العينة ============ */
function seed(){
 const R=rng(2026),ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pk=a=>a[Math.floor(R()*a.length)];const T=today();
 const db=DB={v:3,sample:true,seq:1000,role:'owner',empId:'t1',perms:['wo','cust','pay','inv_view','count','att'],
 settings:{name:'بروتون الأمير',tag:'متخصصون في صيانة سيارات بروتون',phone:'',addr:'',logo:'',country:'EG',cur:'ج.م',code:'EGP',cc:'20',dfmt:'dmy',theme:'light',test:'',waOn:false,warnDays:14,warnKm:500,tpl:{...DEFAULT_TPL}},
 parts:[],moves:[],sup:[],purch:[],cust:[],cars:[],wos:[],services:[],rules:[],staff:[],att:[],txns:[],counts:[],rem:[],outbox:[],log:[]};
 const P=[['p1','زيت محرك 5W-30 (4 لتر)','OIL-530','زيوت وسوائل','A1',620,850,8,5],['p2','فلتر زيت','FLT-OIL','فلاتر','B1',70,120,10,22],['p3','فلتر هواء','FLT-AIR','فلاتر','B2',90,160,6,14],['p4','فلتر مكيف','FLT-CAB','فلاتر','B3',85,150,6,12],['p5','تيل فرامل أمامي (طقم)','BRK-F','فرامل','C1',420,650,4,3],['p6','تيل فرامل خلفي (طقم)','BRK-R','فرامل','C2',380,580,4,7],['p7','بطارية 12V','BAT-12','كهرباء','D1',2300,2900,2,0],['p8','بوجيهات (طقم 4)','SPK-4','كهرباء','D2',380,550,6,11],['p9','سائل تبريد (4 لتر)','COOL-4','زيوت وسوائل','A2',140,220,8,16],['p10','زيت ناقل حركة CVT (4 لتر)','CVT-4','زيوت وسوائل','A3',900,1250,3,2],['p11','سير مبيّن','BLT-1','ملحقات','E1',260,400,3,9],['p12','مساحات زجاج (زوج)','WPR-2','ملحقات','E2',120,200,5,15]];
 const target={};P.forEach(r=>{db.parts.push({id:r[0],n:r[1],sku:r[2],cat:r[3],loc:r[4],cost:r[5],price:r[6],min:r[7],u:'قطعة'});target[r[0]]=r[8]});
 db.rules=[{id:'r_oil',name:'تغيير الزيت',months:6,km:5000},{id:'r_air',name:'تغيير الفلاتر',months:12,km:15000},{id:'r_brake',name:'فحص/تغيير الفرامل',months:12,km:20000},{id:'r_per',name:'الصيانة الدورية',months:12,km:20000}];
 db.services=[{id:'sv1',n:'تغيير زيت وفلتر',p:560,rule:'r_oil',parts:[['p1',1],['p2',1]],w:5},{id:'sv2',n:'تغيير فلتر هواء',p:210,rule:'r_air',parts:[['p3',1]],w:2},{id:'sv3',n:'تغيير فلتر مكيف',p:210,rule:'r_air',parts:[['p4',1]],w:2},{id:'sv4',n:'تغيير تيل فرامل أمامي',p:840,rule:'r_brake',parts:[['p5',1]],w:2.2},{id:'sv5',n:'تغيير تيل فرامل خلفي',p:700,rule:'r_brake',parts:[['p6',1]],w:1.2},{id:'sv6',n:'تركيب بطارية',p:350,rule:'',parts:[['p7',1]],w:.5},{id:'sv7',n:'تغيير بوجيهات',p:630,rule:'r_per',parts:[['p8',1]],w:1.2},{id:'sv8',n:'تغيير سائل تبريد',p:420,rule:'',parts:[['p9',1]],w:1},{id:'sv9',n:'تغيير زيت CVT',p:980,rule:'r_per',parts:[['p10',1]],w:.8},{id:'sv10',n:'فحص كمبيوتر وتشخيص',p:700,rule:'',parts:[],w:1.5},{id:'sv11',n:'صيانة شاملة 20 ألف كم',p:1500,rule:'r_per',parts:[['p1',1],['p2',1],['p3',1],['p4',1]],w:.9}];
 db.staff=[{id:'t1',n:'أحمد حسن',role:'فني أول',sal:9500,ph:'01900000301'},{id:'t2',n:'محمود سمير',role:'فني',sal:8500,ph:'01900000302'},{id:'t3',n:'حسن عادل',role:'فني',sal:8000,ph:'01900000303'},{id:'t4',n:'كريم ياسر',role:'فني مساعد',sal:6500,ph:'01900000304'},{id:'r1',n:'ندى مصطفى',role:'استقبال وحسابات',sal:7000,ph:'01900000305'}];
 db.sup=[{id:'s1',n:'الحرمين لقطع الغيار',ph:'01900000201',credit:30,note:'زيوت وفلاتر وسوائل'},{id:'s2',n:'النور للفرامل والملحقات',ph:'01900000202',credit:15,note:'فرامل وسيور ومساحات'},{id:'s3',n:'الأمل للكهرباء والبطاريات',ph:'01900000203',credit:0,note:'دفع فوري'}];
 const CN=['أحمد السيد','محمد عبد الله','محمود فتحي','مصطفى جمال','كريم هشام','طارق شوقي','ياسر منصور','سامح رضا','هشام عادل','وليد سعيد','إيهاب نبيل','نادر فؤاد','د. منى كمال','أ. سلمى عادل','عمرو حسني','شركة النيل للتوريدات'];
 const MD=['بروتون ساجا','بروتون برسونا','بروتون بريفي','بروتون جين 2','بروتون إكسورا','بروتون X70','بروتون X50','بروتون S70'],LT='أبجدرسصطعقكلمنهوي'.split('');
 CN.forEach((n,i)=>{const id='c'+(i+1);db.cust.push({id,n,ph:'0190000'+String(1000+i*7).slice(-4),note:i===15?'عميل شركات (عدة سيارات)':''});const k=i===15?3:(i%3===0?2:1);for(let j=0;j<k;j++)db.cars.push({id:'k'+db.cars.length,cid:id,model:pk(MD),year:ri(2014,2024),plate:[pk(LT),pk(LT),pk(LT)].join(' ')+' '+ri(1000,9899),km:ri(25000,110000)})});
 db.cust.forEach((c,i)=>{c.ph='019'+String(10000000+i*1357).slice(0,8)});
 const CMP=['صيانة دورية','تغيير زيت','صوت في الفرامل','المكيف مش بيبرد','لمبة الموتور منورة','اهتزاز في الدركسيون','بطارية ضعيفة','سخونة في الموتور','صوت من العفشة'];
 const svPick=()=>{const tot=sum(db.services,s=>s.w);let x=R()*tot;for(const s of db.services){x-=s.w;if(x<=0)return s}return db.services[0]};
 const mkItems=(svs)=>{const it=[];svs.forEach(s=>{it.push({k:'svc',id:s.id,n:s.n,q:1,p:s.p});s.parts.forEach(([pid,q])=>{const p=by(db.parts,pid);const ex=it.find(i=>i.k==='part'&&i.id===pid);if(ex)ex.q+=q;else it.push({k:'part',id:pid,n:p.n,q,p:p.price,c:p.cost})})});if(R()<.14){const p=by(db.parts,pk(['p11','p12']));it.push({k:'part',id:p.id,n:p.n,q:1,p:p.price,c:p.cost})}return it};
 const techs=['t1','t1','t2','t2','t3','t4'];let wn=1000;
 const ago=[];for(let i=0;i<440;i++)ago.push(ri(1,182));ago.sort((a,b)=>b-a);
 ago.forEach(a=>{const cr=pk(db.cars),created=addDays(T,-a);const svs=[svPick()];if(R()<.45){const s2=svPick();if(s2.id!==svs[0].id)svs.push(s2)}
  const due=addDays(created,ri(1,3));let dv=addDays(created,ri(0,3));if(R()<.1)dv=addDays(due,ri(1,3));if(dv>T)dv=T;
  const w={id:'w'+(++wn),no:'WO-'+wn,cid:cr.cid,carid:cr.id,km:0,cmp:pk(CMP),tech:pk(techs),st:'delivered',created,due,delivered:dv,items:mkItems(svs),disc:R()<.1?pk([50,100,150]):0,notes:[],hist:[{t:created+'T09:10:00Z',st:'new',by:'ندى مصطفى (موظف)'},{t:dv+'T17:00:00Z',st:'delivered',by:'ندى مصطفى (موظف)'}],applied:{}};
  cr.km+=ri(150,700);w.km=cr.km;db.wos.push(w);syncStock(w,created);makeReminders(w);const t=woT(w);let paid=t.total;if(a<25&&R()<.16)paid=Math.round(t.total*pk([.5,.6,.7])/10)*10;addTxn({type:'cust_in',a:paid,ref:w.id,d:dv,method:pk(['نقدًا','نقدًا','فودافون كاش','انستاباي']),note:w.no})});
 const OP=[['new',0,3],['new',0,2],['inspect',1,2],['inspect',0,1],['approval',1,2],['inprogress',2,1],['inprogress',1,2],['inprogress',4,-1],['ready',3,0],['ready',2,0]];
 OP.forEach(([st,a,dd],i)=>{const cr=pk(db.cars),created=addDays(T,-a);const svs=[svPick()];if(i%2===0){const s2=svPick();if(s2.id!==svs[0].id)svs.push(s2)}
  const w={id:'w'+(++wn),no:'WO-'+wn,cid:cr.cid,carid:cr.id,km:cr.km+ri(10,200),cmp:pk(CMP),tech:pk(techs),st,created,due:addDays(T,dd),delivered:null,items:STATUS[st].n>=1&&st!=='new'?mkItems(svs):(st==='new'?[]:[]),disc:0,notes:[],hist:[{t:created+'T10:00:00Z',st:'new',by:'ندى مصطفى (موظف)'}],applied:{}};
  if(st==='new'&&i===1)w.items=mkItems(svs.slice(0,1));db.wos.push(w);syncStock(w,created);
  if(st==='ready'&&i===8){addTxn({type:'cust_in',a:Math.round(woT(w).total*.5/10)*10,ref:w.id,method:'نقدًا',note:'عربون'})}
  if(st==='inprogress'&&i===5){addTxn({type:'cust_in',a:500,ref:w.id,method:'نقدًا',note:'عربون'})}});
 db.wos.sort((a,b)=>b.created<a.created?-1:b.created>a.created?1:(+b.no.slice(3))-(+a.no.slice(3)));
 /* المشتريات */
 const cons={};db.moves.forEach(m=>{if(m.type==='wo'&&m.q<0)cons[m.pid]=(cons[m.pid]||0)-m.q});
 const sOf={p1:['s1','s3'],p2:['s1','s2'],p3:['s1','s2'],p4:['s1'],p9:['s1','s3'],p10:['s1'],p5:['s2'],p6:['s2'],p11:['s2'],p12:['s2'],p7:['s3'],p8:['s3']};
 const slots=[['s1',172],['s3',160],['s2',150],['s1',125],['s2',118],['s3',96],['s1',74],['s2',48],['s1',22],['s3',14]],inv=slots.map(([sid,a],i)=>({id:'pu'+(i+1),sid,ref:'INV-'+(2201+i*7),d:addDays(T,-a),items:[],st:'received',rd:addDays(T,-a)}));
 const fac={s1:1,s2:1,s3:1};const cf=(pid,sid,k)=>{const b=by(db.parts,pid).cost;let f=1;if(sid==='s2'&&(pid==='p2'||pid==='p3'))f=1.07;if(sid==='s3'&&pid==='p1')f=1.05;if(sid==='s3'&&pid==='p9')f=.96;let d=1+0.006*k;if(pid==='p1'&&sid==='s1')return[620,660,660,660][Math.min(k,3)];return Math.round(b*f*d)};
 db.parts.forEach(p=>{const tot=Math.round((cons[p.id]||0)*.7);if(tot<=0)return;const ss=sOf[p.id];const cand=inv.filter(v=>ss.includes(v.sid));const nch=Math.min(cand.length,ss.length>1?4:3);const chosen=cand.slice(-nch);let left=tot;chosen.forEach((v,k)=>{const q=k===chosen.length-1?left:Math.max(1,Math.round(tot/nch));left-=q;const kk=chosen.filter((x,idx)=>idx<=k&&x.sid===v.sid).length-1;v.items.push({pid:p.id,q:Math.max(1,q),c:cf(p.id,v.sid,kk)})})});
 const done=inv.filter(v=>v.items.length);done.forEach(v=>db.purch.push(v));
 const lastS1=[...done].filter(v=>v.sid==='s1').pop(),lastS2=[...done].filter(v=>v.sid==='s2').pop(),midS1=done.filter(v=>v.sid==='s1')[2];
 done.forEach(v=>{const s=by(db.sup,v.sid),t=pT(v);let pay=t;if(v===lastS1)pay=0;else if(v===lastS2)pay=Math.round(t*.5/10)*10;else if(v===midS1)pay=Math.round(t*.7/10)*10;else if(diff(v.d,T)<=s.credit)pay=0;
  if(pay>0){const parts2=pay===t?1:1;addTxn({type:'sup_out',a:pay,ref:v.id,d:s.credit===0?v.d:addDays(v.d,Math.max(0,s.credit-4)),method:'تحويل',note:v.ref})}});
 db.purch.push({id:'pud',sid:'s1',ref:'INV-DRAFT',d:addDays(T,-1),items:[{pid:'p1',q:24,c:690},{pid:'p2',q:30,c:72}],st:'draft'});
 db.purch.forEach(v=>{if(v.st==='received')v.items.forEach(i=>{const p=by(db.parts,i.pid);const last=db.purch.filter(x=>x.st==='received'&&x.items.some(y=>y.pid===i.pid));});});
 db.purch.filter(v=>v.st==='received').forEach(v=>v.items.forEach(i=>{addMove(i.pid,i.q,'purchase',v.id,v.d)}));
 db.parts.forEach(p=>{const l=db.purch.filter(v=>v.st==='received'&&v.sid==='s1'&&v.items.some(i=>i.pid===p.id)).pop();if(l){const it=l.items.find(i=>i.pid===p.id);p.cost=it.c}});
 /* جرد معتمد (عجز متكرر) */
 const mkc=(no,ago2,diffs)=>{const lines=db.parts.map(p=>{const d=diffs[p.id]||0;return{pid:p.id,sys:0,counted:0,diff:d}});const c={id:'cn'+no,no:'جرد-'+no,d:addDays(T,-ago2),st:'approved',by:'ندى مصطفى (موظف)',by2:'المالك',at:addDays(T,-ago2)+'T18:00:00Z',lines,note:''};db.counts.push(c);lines.forEach(l=>{if(l.diff)addMove(l.pid,l.diff,'adjust',c.id,c.d,'تسوية جرد')})};
 mkc(1,62,{p2:-2,p8:-1,p4:1});mkc(2,27,{p2:-3,p8:-2,p12:-1});
 /* مصروفات ورواتب */
 for(let m=0;m<=6;m++){const base=iso(new Date(new Date().getFullYear(),new Date().getMonth()-m,1));const at=(day)=>{const d=addDays(base,day-1);return d<=T?d:null};
  [[1,'إيجار',12000,'إيجار الورشة'],[10,'كهرباء ومياه',ri(2300,3100),'فواتير الشهر'],[12,'إنترنت واتصالات',420,'باقة الإنترنت'],[18,'مستهلكات الورشة',ri(700,1600),'قفازات ومنظفات ومستهلكات'],[22,'صيانة معدات',m%2?ri(300,900):0,'صيانة عدة وأجهزة']].forEach(([dy,cat,a,note])=>{const d=at(dy);if(d&&a>0)addTxn({type:'expense',cat,a,d,note,method:'نقدًا'})});
  const sd=at(28);if(sd)db.staff.forEach(s=>addTxn({type:'salary',a:s.sal,ref:s.id,d:sd,note:'راتب '+monthName(monthKey(sd))}))}
 /* حضور */
 for(let a=1;a<=40;a++){const d=addDays(T,-a);if(parse(d).getDay()===5)continue;db.staff.forEach(s=>{const x=R();db.att.push({d,sid:s.id,st:x<.04?'absent':x<.1?'late':x<.12?'leave':'present'})})}
 /* رصيد افتتاحي لضبط مخزون العينة */
 db.parts.forEach(p=>{const cur=db.moves.reduce((s,m)=>m.pid===p.id?s+m.q:s,0);db.moves.unshift({id:uid('m'),pid:p.id,q:target[p.id]-cur,type:'init',ref:'',d:addDays(T,-200),by:'المالك',note:'رصيد افتتاحي (عينة)'})});
 db.counts.forEach(c=>c.lines.forEach(l=>{l.sys=0}));
 /* تخصيص تذكيرات العينة: بعضها متأخر وبعضها قريب */
 const open2=db.rem.filter(r=>r.st==='open'&&r.rule==='r_oil'||r.st==='open'&&r.rule==='r_air');open2.slice(0,4).forEach((r,i)=>{r.dd=addDays(T,-(5+i*9))});open2.slice(4,8).forEach((r,i)=>{r.dd=addDays(T,3+i*3)});
 const brk=db.rem.filter(r=>r.st==='open'&&r.rule==='r_brake');if(brk[0]){const k=by(db.cars,brk[0].carid);k.km=Math.max(k.km,brk[0].dk+120)}
 /* رسائل سابقة وسجل */
 const rr=db.rem.find(r=>remState(r)==='overdue');if(rr){const c=by(db.cust,rr.cid);db.outbox.push({id:uid('o'),t:addDays(T,-3)+'T11:00:00Z',cid:c.id,kind:'reminder',wid:'',text:'(مثال) تذكير صيانة',to:waNum(c.ph),test:true,st:'sent_confirmed'})}
 db.log.push({t:nowISO(),by:'النظام',a:'تم تحميل بيانات عينة تجريبية'});
 touch();return db}
