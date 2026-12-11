(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const html=document.documentElement,WA='966569757575';
let L='ar';

/* ---------- diagram layout: desktop wide, phone stacked ---------- */
const DG=$('#diagram'),ORIG={vb:DG.getAttribute('viewBox'),n:{},w:{}};
$$('#diagram .node').forEach(g=>{const r=g.querySelector('rect');ORIG.n[g.id]={t:g.getAttribute('transform'),w:r.getAttribute('width'),h:r.getAttribute('height')}});
$$('#diagram .wire').forEach(p=>ORIG.w[p.id]=p.getAttribute('d'));
const MOB={vb:'0 0 360 464',n:{'n-sun':[4,10,112],'n-grid':[124,10,112],'n-gen':[244,10,112],'n-inv':[105,190,150],'n-load':[8,370,160],'n-bat':[192,370,160]},
 w:{'w-sun':'M60 94 C 60 150, 172 140, 174 190','w-grid':'M180 94 L 180 190','w-gen':'M300 94 C 300 150, 188 140, 186 190','w-load':'M172 274 C 172 330, 88 320, 88 370','w-bat':'M188 274 C 188 330, 272 320, 272 370'}};
const mqDiag=matchMedia('(max-width:640px)');
function layoutDiagram(){
  const m=mqDiag.matches;DG.setAttribute('viewBox',m?MOB.vb:ORIG.vb);
  $$('#diagram .node').forEach(g=>{const r=g.querySelector('rect'),ic=g.querySelector('svg.ic'),ts=[...g.querySelectorAll('text')],inv=g.id==='n-inv';
    if(m){const [x,y,w]=MOB.n[g.id];g.setAttribute('transform',`translate(${x} ${y})`);r.setAttribute('width',w);r.setAttribute('height',84);
      ic.setAttribute('x',w/2-14);ic.setAttribute('y',8);ts[0].setAttribute('y',57);ts[1].setAttribute('y',75);ts.forEach(t=>{t.setAttribute('x',w/2);t.setAttribute('text-anchor','middle')});}
    else{const o=ORIG.n[g.id];g.setAttribute('transform',o.t);r.setAttribute('width',o.w);r.setAttribute('height',o.h);
      if(inv){ic.setAttribute('x',46);ic.setAttribute('y',10);ts[0].setAttribute('y',56);ts[1].setAttribute('y',73);ts.forEach(t=>{t.setAttribute('x',60);t.setAttribute('text-anchor','middle')});}
      else{ic.setAttribute('x',L==='ar'?88:14);ic.setAttribute('y',24);ts[0].setAttribute('y',36);ts[1].setAttribute('y',56);ts.forEach(t=>{t.setAttribute('x',L==='ar'?80:52);t.removeAttribute('text-anchor')});}}
  });
  $$('#diagram .wire').forEach(p=>p.setAttribute('d',m?MOB.w[p.id]:ORIG.w[p.id]));
}
mqDiag.addEventListener('change',layoutDiagram);

/* ---------- hero solar field ---------- */
(function(){const svg=$('#solarfield');if(!svg)return;
  const cx=720,hz=-20,f=520;let polys='',cells='';
  const P=(X,Z)=>(cx+X*f/Z).toFixed(1)+','+(hz+f/Z).toFixed(1);
  const L2=(x1,z1,x2,z2)=>{const a=P(x1,z1).split(','),b=P(x2,z2).split(',');return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`};
  for(let z=16;z>1.25;z-=1.05){const z2=z-.48;if(z2<1.12)continue;
    const op=(1-Math.min(1,(z-1.3)/15)*.75).toFixed(2);
    for(let x=-26;x<26;x+=.66){const x2=x+.62,lx=cx+x*f/z2,rx=cx+x2*f/z2;if(rx<-40||lx>1480)continue;
      polys+=`<polygon points="${P(x,z)} ${P(x2,z)} ${P(x2,z2)} ${P(x,z2)}" opacity="${op}"/>`;
      if(z<6.5){cells+=L2(x,(z+z2)/2,x2,(z+z2)/2);for(let k=1;k<3;k++){const xm=x+(x2-x)*k/3;cells+=L2(xm,z,xm,z2)}}
    }}
  svg.innerHTML=`<defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A64C9"/><stop offset=".5" stop-color="#213F96"/><stop offset="1" stop-color="#152A66"/></linearGradient>
  <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6EBD3"/><stop offset="1" stop-color="#E2CFA8"/></linearGradient>
  <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#FFF6DC" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <clipPath id="pclip">${polys}</clipPath></defs>
  <rect x="-400" y="0" width="2240" height="420" fill="url(#gd)"/>
  <g class="pnl">${polys}</g><g class="cells">${cells}</g>
  <g clip-path="url(#pclip)"><rect class="glint" x="0" y="-40" width="300" height="520" fill="url(#gl)" style="transform-box:view-box"/></g>`;
  const mo=$('#motes');let s='';for(let i=0;i<16;i++){s+=`<i style="left:${(4+Math.random()*92).toFixed(1)}%;bottom:${(8+Math.random()*24).toFixed(1)}%;--d:${(6+Math.random()*5).toFixed(1)}s;--dl:${(-Math.random()*10).toFixed(1)}s"></i>`}mo.innerHTML=s;
})();

/* ---------- language ---------- */
function setLang(l){
  L=l;html.lang=l;html.dir=l==='ar'?'rtl':'ltr';
  $$('[data-ph-ar]').forEach(e=>e.placeholder=e.dataset['ph'+(l==='ar'?'Ar':'En')]);
  $$('option[data-ar]').forEach(o=>o.textContent=o.dataset[l]);
  document.title=l==='ar'?'SAYA INDUSTRIAL | أنظمة تخزين الطاقة بالليثيوم والطاقة الشمسية في الرياض':'SAYA INDUSTRIAL | Lithium energy storage and solar in Riyadh';
  try{localStorage.setItem('saya-lang',l)}catch(e){}
  layoutDiagram();
  renderSite(curSite,false);renderProd(curProd,false);
}
$('#langBtn').addEventListener('click',()=>setLang(L==='ar'?'en':'ar'));

/* ---------- header, progress, mobile bar ---------- */
const hdr=$('#hdr'),prog=$('#progress'),mbar=$('#mbar');
function onScroll(){
  const y=scrollY,h=document.body.scrollHeight-innerHeight;
  hdr.classList.toggle('solid',y>20);
  prog.style.width=(h>0?y/h*100:0)+'%';
  mbar.classList.toggle('show',y>innerHeight*.6);
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* dropdowns */
$$('.nav>li').forEach(li=>{
  const b=li.querySelector('button');if(!b)return;
  b.addEventListener('click',e=>{e.stopPropagation();const o=!li.classList.contains('open');$$('.nav>li').forEach(x=>{x.classList.remove('open');const bb=x.querySelector('button');bb&&bb.setAttribute('aria-expanded','false')});li.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
  li.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches){li.classList.add('open');b.setAttribute('aria-expanded','true')}});
  li.addEventListener('mouseleave',()=>{li.classList.remove('open');b.setAttribute('aria-expanded','false')});
});
document.addEventListener('click',()=>$$('.nav>li').forEach(x=>x.classList.remove('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$$('.nav>li').forEach(x=>x.classList.remove('open'));drawer.classList.remove('open')}});

/* drawer */
const drawer=$('#drawer');
$('#burger').addEventListener('click',()=>drawer.classList.add('open'));
$('#closeDrawer').addEventListener('click',()=>drawer.classList.remove('open'));
drawer.addEventListener('click',e=>{if(e.target===drawer||e.target.closest('a'))drawer.classList.remove('open')});

/* links that choose a site or product */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[data-site],a[data-prod]');if(!a)return;
  if(a.dataset.site)renderSite(a.dataset.site,true);
  if(a.dataset.prod!==undefined)renderProd(+a.dataset.prod,true);
  $$('.nav>li').forEach(x=>x.classList.remove('open'));
});

/* ---------- hero live card ---------- */
let lvl=64;
setInterval(()=>{lvl+=Math.random()*3.4-.8;if(lvl>97)lvl=58;$('#lvlNum').textContent=Math.round(lvl);$('#lvlBar').style.setProperty('--lvl',lvl+'%');$('#kwNum').textContent=(16+Math.random()*4.5).toFixed(1)},1800);
$('#lvlBar').style.setProperty('--lvl','64%');

/* ---------- configurator ---------- */
const T=(a,e)=>({ar:a,en:e});const I=x=>'\u2066'+x+'\u2069';
const SITES={
 home:{icon:'home',title:T('منزل أو فيلا','a home or villa'),store:'10–30',storeU:'kWh',second:'5–15',secondU:'kWp',secondL:T('ألواح شمسية','solar panels'),
  on:['sun','grid'],inv:T('إنفرتر هجين','Hybrid inverter'),load:T('المنزل','Home'),grid:T('أساسي','main'),gen:T('غير مطلوب','not needed'),
  pts:[T('التكييف والثلاجات تعمل حتى مع انقطاع الكهرباء','AC and fridges stay on through outages'),T('بدون صوت أو رائحة مولد','No generator noise or fumes'),T('ابدأ ببطارية واحدة ووسّع لاحقًا','Start with one battery, add more later')],
  prod:0,cta:T('اطلب دراسة لمنزلك','Request a study for your home')},
 farm:{icon:'farm',title:T('مزرعة أو استراحة','a farm or rest house'),store:'30–120',storeU:'kWh',second:'20–80',secondU:'kWp',secondL:T('ألواح شمسية','solar panels'),
  on:['sun','gen'],inv:T('إنفرتر هجين','Hybrid inverter'),load:T('المزرعة','Farm'),grid:T('غالبًا بعيدة','often far'),gen:T('احتياطي فقط','backup only'),
  pts:[T('المضخات والتكييف تعمل بالطاقة الشمسية نهارًا','Pumps and AC run on solar by day'),T('البطاريات تكمل ليلًا بدل الديزل','Batteries take over at night instead of diesel'),T('المولد يصبح احتياطيًا فقط، فتوفر الوقود والصيانة','The genset becomes backup only, saving fuel and service')],
  prod:1,cta:T('اطلب دراسة لمزرعتك','Request a study for your farm')},
 business:{icon:'factory',title:T('مصنع أو شركة','a factory or business'),store:'100–500',storeU:'kWh',second:'50–300',secondU:'kWp',secondL:T('ألواح شمسية','solar panels'),
  on:['sun','grid','gen'],inv:T('إنفرتر هجين','Hybrid inverter'),load:T('خطوط الإنتاج','Production'),grid:T('أساسي','main'),gen:T('احتياطي','backup'),
  pts:[T('تشغيل مستمر وقت انقطاع أو تذبذب الكهرباء','Nonstop operation through outages and dips'),T('تقليل السحب من الشبكة وقت الذروة','Cut grid draw at peak hours'),T('مراقبة النظام كله من شاشة واحدة','Monitor the whole system from one screen')],
  prod:1,cta:T('اطلب دراسة لمنشأتك','Request a study for your facility')},
 telecom:{icon:'tower',title:T('برج اتصالات','a telecom tower'),store:'5–30',storeU:'kWh',second:'48',secondU:'V',secondL:T('جهد النظام','system voltage'),
  on:['grid','gen'],inv:T('مقوّم ومتحكم','Rectifier & control'),load:T('معدات البرج','Tower equipment'),grid:T('أساسي','main'),gen:T('احتياطي','backup'),
  pts:[T('بطاريات راك معتمدة من توال','Tawal-approved rack batteries'),T('عمر أطول من بطاريات الرصاص في المواقع الحارة','Longer life than lead-acid at hot sites'),T('زيارات صيانة وتشغيل مولد أقل','Fewer service visits and genset hours')],
  prod:2,cta:T('اطلب عرضًا لأبراجك','Request a quote for your towers')},
 datacenter:{icon:'server',title:T('مركز بيانات','a data center'),store:'50–500',storeU:'kWh',second:'0',secondU:'',secondL:T('لحظة انقطاع','moments of interruption'),
  on:['grid'],inv:T('UPS متصل','In-line UPS'),load:T('السيرفرات','Servers'),grid:T('أساسي','main'),gen:T('اختياري','optional'),
  pts:[T('الإنفرتر يعمل باستمرار، فلا توجد أي لحظة انقطاع','The inverter is always on, so there is no interruption'),T('حماية الأحمال الحرجة والسيرفرات','Protects critical loads and servers'),T('خزائن أصغر وأخف من UPS الرصاص','Smaller, lighter cabinets than lead-acid UPS')],
  prod:0,cta:T('اطلب دراسة UPS','Request a UPS study')},
 ev:{icon:'ev',title:T('محطة شحن سيارات','an EV charging site'),store:'50–232',storeU:'kWh',second:'20–360',secondU:'kW',secondL:T('قدرة الشحن','charging power'),
  on:['grid','sun'],inv:T('PCS وبطارية','PCS + storage'),load:T('الشواحن','Chargers'),grid:T('أساسي','main'),gen:T('غير مطلوب','not needed'),
  pts:[T('شحن DC سريع حتى 360 كيلوواط','Fast DC charging up to 360 kW'),T('البطارية تدعم الشحن دون رفع قدرة الشبكة','Storage boosts charging without a bigger grid connection'),T('مناسب للمولات والفنادق ومحطات الطرق','Fits malls, hotels and highway stations')],
  prod:3,cta:T('اطلب دراسة لمحطتك','Request a study for your site')}
};
const PRODS=[
 {id:'ess',name:T('خزانة تخزين ESS','ESS cabinet'),tag:T('من 4 حتى 232 كيلوواط ساعة في خزانة واحدة','From 4 to 232 kWh in a single cabinet'),big:'232',u:'kWh',imgs:['cab.webp'],
  specs:[[T('الكيمياء','Chemistry'),T('ليثيوم فوسفات الحديد LiFePO4','Lithium iron phosphate (LiFePO4)')],[T('عمر البطارية','Cycle life'),T('أكثر من 6000 دورة','6,000+ cycles')],[T('المزايا','Benefits'),T('تبريد أقل، مساحة أصغر، وزن أخف','Less cooling, smaller footprint, lighter')],[T('الاستخدام','Use'),T('منازل، مزارع، مراكز بيانات','Homes, farms, data centers')]]},
 {id:'multi',name:T('منظومة خزائن متعددة','Multi-cabinet system'),tag:T('خزائن بطاريات وإنفرتر هجين تشتغل بالتوازي','Battery cabinets and a hybrid inverter in parallel'),big:'2',u:'MWh',imgs:['duo.webp'],
  specs:[[T('التوسعة','Scaling'),T('خزائن إضافية بالتوازي','Add cabinets in parallel')],[T('مثال تنفيذ','Example build'),T('شمسي 900 kWp + بطاريات 250 kWh','900 kWp solar + 250 kWh storage')],[T('الإنفرتر','Inverter'),T('هجين حتى 600 كيلوواط','Hybrid up to 600 kW')],[T('الاستخدام','Use'),T('مصانع، مزارع، شبكات مستقلة','Factories, farms, microgrids')]]},
 {id:'rack',name:T('بطاريات راك 48V','48V rack batteries'),tag:T('بطاريات ليثيوم راك لأبراج الاتصالات وأنظمة UPS','Lithium rack batteries for telecom and UPS'),big:'48',u:'V',imgs:['rack.webp'],wide:true,
  specs:[[T('الاعتماد','Approval'),T('معتمدة من توال','Approved by Tawal')],[T('السعة','Capacity'),T('100Ah و 150Ah','100Ah and 150Ah')],[T('الحجم','Size'),T('راك قياسي 3U','Standard 3U rack')],[T('الاستخدام','Use'),T('اتصالات، UPS، أنظمة شمسية','Telecom, UPS, solar')]]},
 {id:'ev',name:T('شواحن سيارات DC','DC EV chargers'),tag:T('شواحن سريعة مع بطارية احتياطية و PCS','Fast chargers with battery backup and PCS'),big:'360',u:'kW',imgs:['front.webp','ev.webp','ev.webp'],
  specs:[[T('القدرة','Power'),T('من 20 حتى 360 كيلوواط','20 to 360 kW')],[T('النوع','Type'),T('شحن سريع DC','Fast DC charging')],[T('الدعم','Support'),T('بطارية احتياطية + PCS','Battery backup + PCS')],[T('الاستخدام','Use'),T('مولات، فنادق، محطات طرق','Malls, hotels, highway stations')]]}
];
const ICON={home:'#i-home',farm:'#i-farm',factory:'#i-factory',tower:'#i-tower',server:'#i-server',ev:'#i-ev'};
let curSite='farm',curProd=0;

function renderSite(k,scroll){
  const s=SITES[k];if(!s)return;curSite=k;
  $$('#sites .site').forEach(b=>b.setAttribute('aria-pressed',b.dataset.site===k));
  $$('#qsites .pill').forEach(b=>b.setAttribute('aria-pressed',b.dataset.site===k));
  ['sun','grid','gen'].forEach(n=>{const on=s.on.includes(n);$('#n-'+n).classList.toggle('off',!on);$('#w-'+n).classList.toggle('on',on)});
  $('#w-load').classList.add('on','blue');$('#w-bat').classList.add('on');
  $('#t-sun').textContent=s.on.includes('sun')?(k==='telecom'||k==='datacenter'?'':(s.secondU==='kWp'?I(s.second+' kWp'):(L==='ar'?'اختياري':'optional'))):(L==='ar'?'غير مطلوب':'not needed');
  $('#t-grid').textContent=s.on.includes('grid')?s.grid[L]:(L==='ar'?'غير متاحة':'not available');
  $('#t-gen').textContent=s.gen[L];
  $('#t-inv').textContent=s.inv[L];
  $('#t-load').textContent=s.load[L];
  $('#t-bat').textContent=I(s.store+' kWh');
  $('#ic-load use').setAttribute('href',ICON[s.icon]);
  const r=$('#result');r.classList.remove('fade');void r.offsetWidth;r.classList.add('fade');
  $('#r-title').textContent=s.title[L];
  $('#r-store').innerHTML=s.store+'<small>'+s.storeU+'</small>';
  $('#r-solar').innerHTML=s.second+(s.secondU?'<small>'+s.secondU+'</small>':'');
  $('#r-solar-l').textContent=s.secondL[L];
  $('#r-points').innerHTML=s.pts.map(p=>'<li>'+p[L]+'</li>').join('');
  const p=PRODS[s.prod];$('#r-prod').dataset.prod=s.prod;$('#r-prod-img').src='img/'+p.imgs[0];$('#r-prod-name').textContent=p.name[L];
  $('#r-cta').innerHTML=s.cta[L]+'<svg><use href="#i-arrow"/></svg>';
  if(scroll)setTimeout(()=>$('#configurator').scrollIntoView({behavior:'smooth'}),10);
}
$$('#sites .site').forEach(b=>b.addEventListener('click',()=>renderSite(b.dataset.site,false)));
$$('#qsites .pill').forEach(b=>b.addEventListener('click',()=>{curSite=b.dataset.site;$$('#qsites .pill').forEach(x=>x.setAttribute('aria-pressed',x===b))}));

/* ---------- products ---------- */
function renderProd(i,scroll){
  const p=PRODS[i];if(!p)return;curProd=i;
  $$('#plist .pbtn').forEach(b=>b.setAttribute('aria-selected',+b.dataset.i===i));
  const pics=p.imgs.map((s,j)=>'<img src="img/'+s+'" alt="'+(j?'':p.name[L])+'" class="'+(p.wide?'wide':'')+'" style="'+(p.imgs.length>1?(j?'max-height:230px;margin-inline-start:-4px':'max-height:330px'):'')+'">').join('');
  $('#pstage').innerHTML='<div class="pic fade" style="'+(p.imgs.length>1?'display:flex;align-items:flex-end;justify-content:center;gap:10px':'')+'">'+pics+'</div>'+
   '<div class="fade"><span class="eyebrow">SAYA · '+p.id.toUpperCase()+'</span><h3>'+p.name[L]+'</h3><p style="color:var(--ink-2)">'+p.tag[L]+'</p>'+
   '<div class="big">'+p.big+'<small>'+p.u+(L==='ar'?' كحد أقصى':' max')+'</small></div>'+
   '<ul class="specs">'+p.specs.map(s=>'<li><span>'+s[0][L]+'</span><span>'+s[1][L]+'</span></li>').join('')+'</ul>'+
   '<a href="#quote" class="btn btn-primary" data-pq="'+i+'">'+(L==='ar'?'اطلب عرض سعر لـ '+p.name.ar:'Get a quote for '+p.name.en)+'</a></div>';
  if(scroll)setTimeout(()=>$('#products').scrollIntoView({behavior:'smooth'}),10);
}
$$('#plist .pbtn').forEach(b=>b.addEventListener('click',()=>renderProd(+b.dataset.i,false)));
let quoteProd=null;
document.addEventListener('click',e=>{const a=e.target.closest('[data-pq]');if(a){quoteProd=+a.dataset.pq;const m=$('#qm');if(!m.value)m.value=(L==='ar'?'أرغب في ':'Interested in ')+PRODS[quoteProd].name[L]}});

/* ---------- form to WhatsApp ---------- */
$('#qform').addEventListener('submit',e=>{
  e.preventDefault();
  const n=$('#qn').value.trim(),ph=$('#qp').value.trim(),c=$('#qc').value.trim(),src=$('#qb'),m=$('#qm').value.trim(),err=$('#qerr');
  if(!n||ph.replace(/\D/g,'').length<9){err.textContent=L==='ar'?'اكتب اسمك ورقم جوال صحيح لنتواصل معك.':'Please add your name and a valid mobile number.';return}
  err.textContent='';
  const s=SITES[curSite];
  const lines=L==='ar'?['السلام عليكم، أبغى دراسة وعرض سعر لنظام تخزين طاقة.','الاسم: '+n,'الجوال: '+ph,'المدينة: '+(c||'-'),'نوع الموقع: '+s.title.ar,'مصدر الكهرباء: '+src.options[src.selectedIndex].dataset.ar,m?'تفاصيل: '+m:'']
   :['Hello, I would like a study and quote for an energy storage system.','Name: '+n,'Mobile: '+ph,'City: '+(c||'-'),'Site: '+s.title.en,'Power source: '+src.options[src.selectedIndex].dataset.en,m?'Details: '+m:''];
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(lines.filter(Boolean).join('\n')),'_blank','noopener');
});
$('#r-cta').addEventListener('click',()=>{$$('#qsites .pill').forEach(x=>x.setAttribute('aria-pressed',x.dataset.site===curSite))});

/* ---------- reveal ---------- */
/* reveal fallback */
setTimeout(()=>$$('.reveal').forEach(el=>el.classList.add('in')),4000);
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
const io2=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){$$('.pt').forEach((p,i)=>setTimeout(()=>p.classList.add('in'),i*90));io2.disconnect()}}),{threshold:.2});
io2.observe($('.anat'));

/* init */
let start='ar';try{start=new URLSearchParams(location.search).get('lang')||localStorage.getItem('saya-lang')||'ar'}catch(e){}
setLang(start==='en'?'en':'ar');
})();
