(function(){
const B=window.BRAND,P=window.PRODUCTS,C=window.CATS,A=window.AREAS;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const img=id=>'img/p/'+id+'.webp',thm=id=>'img/t/'+id+'.webp';
const page=document.body.dataset.page||'home';
const I={
 down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m6 9 6 6 6-6"/></svg>',
 arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5m6-6-6 6 6 6"/></svg>',
 wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.4-1.5-.9-.8-1.5-1.8-1.6-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zM20.5 3.5C18.2 1.2 15.2 0 12 0 5.4 0 .1 5.3.1 11.9c0 2.1.6 4.1 1.6 5.9L0 24l6.3-1.7c1.7.9 3.7 1.4 5.7 1.4 6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.4-8.3z"/></svg>',
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-6.5 8-13a8 8 0 0 0-16 0c0 6.5 8 13 8 13z"/><circle cx="12" cy="9" r="3"/></svg>',
 snow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2v20M4.9 6.5l14.2 11M19.1 6.5 4.9 17.5M9 3.5l3 2 3-2M9 20.5l3-2 3 2"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
 truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 3h15v13H1zM16 8h4l3 3v5h-7"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
 tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/></svg>',
 factory:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 20h20V9l-6 4V9l-6 4V4H2z"/><path d="M6 16h2m4 0h2m4 0h2"/></svg>',
 list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="m5 12 5 5L20 7"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M18 6 6 18M6 6l12 12"/></svg>',
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 7h18M3 12h18M3 17h12"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
 hand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/></svg>',
 dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>'
};
window.ICONS=I;
const wa=(t)=>'https://wa.me/'+B.whatsapp+'?text='+encodeURIComponent(t);
window.waLink=wa;

/* ===== header / footer ===== */
const nav=[
 {t:'الرئيسية',h:'index.html',k:'home'},
 {t:'المنتجات',h:'products.html',k:'products',dd:C.map(c=>({t:c.ar,s:c.hint,h:'products.html#'+c.id,im:thm(P.find(p=>p.cat===c.id).id)})).concat([{t:'إيه مودك النهارده؟',s:'اختار طعمك ونرشّحلك',h:'index.html#mood',ic:'star'},{t:'فين تلاقي طيبة',s:'المناطق والمحلات',h:'index.html#where',ic:'pin'}])},
 {t:'المصنع',h:'factory.html',k:'factory',dd:[
   {t:'مين إحنا',s:'مصنع طيبة في أبو النمرس',h:'factory.html#about',ic:'factory'},
   {t:'الجودة والتعقيم',s:'معدات حديثة ونظافة كاملة',h:'factory.html#quality',ic:'shield'},
   {t:'مصنع أكتوبر الجديد',s:'توسع جديد قريب منك',h:'factory.html#october',ic:'gear'}]},
 {t:'للتجار',h:'traders.html',k:'traders',dd:[
   {t:'كتالوج الجملة',s:'اطلب بالكرتونة على واتساب',h:'products.html?mode=trader',ic:'list'},{t:'ليه تشتغل مع طيبة',s:'مميزات التاجر',h:'traders.html#why',ic:'star'},
   {t:'إزاي تطلب',s:'4 خطوات وتوصلك البضاعة',h:'traders.html#how',ic:'list'},
   {t:'مناطق التوزيع',s:'من الجيزة للصعيد',h:'traders.html#areas',ic:'truck'},
   {t:'سجّل كموزّع',s:'ابعت بياناتك على واتساب',h:'traders.html#join',ic:'hand'}]},
 {t:'تواصل معانا',h:'contact.html',k:'contact'}
];
const logoHTML='<a class="logo" href="index.html"><img src="img/logo-full.webp" alt="طيبة TEBA"><span><b>آيس كريم طيبة</b><small>TEBA</small></span></a>';
const hdr=document.createElement('header');hdr.className='hdr';
hdr.innerHTML='<div class="wrap bar">'+logoHTML+'<ul class="nav">'+nav.map(n=>'<li><a href="'+n.h+'" class="'+(n.k===page?'on':'')+'">'+n.t+(n.dd?I.down:'')+'</a>'+(n.dd?'<div class="dd">'+n.dd.map(d=>'<a href="'+d.h+'"><i>'+(d.im?'<img src="'+d.im+'" alt="">':I[d.ic])+'</i><div><b>'+d.t+'</b><span>'+d.s+'</span></div></a>').join('')+'</div>':'')+'</li>').join('')+'</ul><div class="hdr-cta"><a class="btn btn-gold" href="products.html?mode=trader">'+I.list+'اطلب بالجملة</a><button class="burger" aria-label="القائمة">'+I.menu+'</button></div></div>';
document.body.prepend(hdr);
const mn=document.createElement('nav');mn.className='mnav';
mn.innerHTML='<button class="x" aria-label="إغلاق">'+I.x+'</button>'+nav.map(n=>n.dd?'<details><summary>'+n.t+I.down.replace('<svg','<svg width="18"')+'</summary><a href="'+n.h+'">الصفحة كاملة</a>'+n.dd.map(d=>'<a href="'+d.h+'">'+d.t+'</a>').join('')+'</details>':'<a href="'+n.h+'">'+n.t+'</a>').join('')+'<a class="btn btn-gold" href="products.html?mode=trader">اطلب بالجملة</a><a class="btn btn-wa" href="'+wa('السلام عليكم، عايز أستفسر عن منتجات آيس كريم طيبة')+'" target="_blank">'+I.wa+'واتساب المبيعات</a>';
document.body.append(mn);
$('.burger').onclick=()=>mn.classList.add('open');
$('.x',mn).onclick=()=>mn.classList.remove('open');
$$('a',mn).forEach(a=>a.addEventListener('click',()=>mn.classList.remove('open')));
const onS=()=>hdr.classList.toggle('solid',scrollY>40);addEventListener('scroll',onS,{passive:true});onS();

const ft=document.createElement('footer');ft.className='ftr';
ft.innerHTML='<div class="wrap"><div class="cols"><div>'+logoHTML+'<p>مصنع آيس كريم في ميت شماس، أبو النمرس، الجيزة. بننتج ونوزّع بالجملة للتجار والمحلات من الجيزة للصعيد.</p></div><div><h4>المنتجات</h4>'+C.map(c=>'<a href="products.html#'+c.id+'">'+c.ar+'</a>').join('')+'<a href="products.html">الكتالوج كامل</a></div><div><h4>الموقع</h4><a href="factory.html">المصنع</a><a href="factory.html#quality">الجودة</a><a href="traders.html">للتجار</a><a href="traders.html#join">سجّل كموزّع</a><a href="contact.html">تواصل معانا</a></div><div><h4>كلّمنا</h4><a href="tel:'+B.sales+'">المبيعات: <span class="ltr">'+B.sales+'</span></a><a href="tel:'+B.admin+'">الإدارة: <span class="ltr">'+B.admin+'</span></a><a href="'+B.maps+'" target="_blank">'+B.address+'</a><a href="'+B.maps+'" target="_blank">Plus Code: '+B.plus+'</a></div></div><div class="copy"><span>© '+new Date().getFullYear()+' آيس كريم طيبة TEBA. كل الحقوق محفوظة.</span><span>تصميم وتنفيذ فريق واجهة</span></div></div>';
document.body.append(ft);
const fw=document.createElement('a');fw.className='fwa';fw.href=wa('السلام عليكم، عايز أستفسر عن منتجات آيس كريم طيبة');fw.target='_blank';fw.setAttribute('aria-label','واتساب');fw.innerHTML=I.wa;document.body.append(fw);
const toast=document.createElement('div');toast.className='toast';document.body.append(toast);
const say=t=>{toast.textContent=t;toast.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>toast.classList.remove('on'),2200)};

/* icon slots */
$$('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',I[e.dataset.i]||''));
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank'});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
window.observe=()=>$$('.rv:not(.in)').forEach(e=>io.observe(e));observe();

/* ===== snow particles ===== */
const sn=$('#snow');
if(sn&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const x=sn.getContext('2d');let W,H,fl=[],run=true,raf;
 const rs=()=>{W=sn.width=sn.offsetWidth;H=sn.height=sn.offsetHeight;const n=innerWidth<700?40:80;fl=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+.8,s:Math.random()*.5+.3,d:Math.random()*6.3,o:Math.random()*.5+.4,b:Math.random()<.4}))};rs();addEventListener('resize',rs);
 const f=()=>{x.clearRect(0,0,W,H);for(const p of fl){p.d+=.01;p.y+=p.s;p.x+=Math.sin(p.d)*.35;if(p.y>H){p.y=-5;p.x=Math.random()*W}x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fillStyle=p.b?'rgba(95,184,230,.55)':'rgba(255,255,255,.95)';x.fill()}if(run)raf=requestAnimationFrame(f)};
 new IntersectionObserver(e=>{run=e[0].isIntersecting&&!document.hidden;cancelAnimationFrame(raf);if(run)raf=requestAnimationFrame(f)}).observe(sn);
 document.addEventListener('visibilitychange',()=>{run=!document.hidden;cancelAnimationFrame(raf);if(run)raf=requestAnimationFrame(f)});}

/* ===== hero: factory photo slides (illustrative stock) ===== */
const sl=$('.slides');
if(sl){const w=innerWidth<700?800:1400;const ph=['https://images.pexels.com/photos/2889347/pexels-photo-2889347.jpeg?auto=compress&cs=tinysrgb&w='+w,
 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?auto=format&fit=crop&q=60&w='+w,
 'https://images.pexels.com/photos/5953684/pexels-photo-5953684.jpeg?auto=compress&cs=tinysrgb&w='+w,
 'https://images.unsplash.com/photo-1551884171-004163219904?auto=format&fit=crop&q=60&w='+w,
 'https://images.unsplash.com/photo-1774887810190-5de1cc9cb06e?auto=format&fit=crop&q=60&w='+w];
 sl.innerHTML=ph.map(()=>'<i></i>').join('');const L=$$('i',sl);let k=0;
 const load=(i,cb)=>{const im=new Image();im.onload=()=>{L[i].style.backgroundImage='url("'+ph[i]+'")';cb&&cb()};im.src=ph[i]};
 /* first photo only after the page itself has loaded, then each next one just before it shows */
 addEventListener('load',()=>setTimeout(()=>load(0,()=>{L[0].classList.add('on');load(1);setInterval(()=>{const n=(k+1)%L.length;const go=()=>{L[k].classList.remove('on');k=n;L[k].classList.add('on');load((k+1)%L.length)};L[n].style.backgroundImage?go():load(n,go)},6000)}),300));}

/* ===== hero: product showcase (fixed order, auto-advance) ===== */
const sh=$('.show');
if(sh){const tr=$('.show-track',sh),dots=$('.show-dots',sh),nm=$('.show-name',sh),N=P.length;let c=0,tm;
 tr.innerHTML=P.map(p=>'<a href="products.html#'+p.id+'"><img data-src="'+img(p.id)+'" alt="'+p.ar+'"></a>').join('');
 dots.innerHTML=P.map((p,i)=>'<button aria-label="'+p.ar+'" data-i="'+i+'"></button>').join('');
 const A=$$('a',tr),D=$$('button',dots);
 const go=n=>{c=(n+N)%N;A.forEach((a,i)=>{let d=i-c;if(d>N/2)d-=N;if(d<-N/2)d+=N;if(Math.abs(d)<=2){a.dataset.p=d;a.classList.remove('hide');const m=a.firstChild;if(!m.src)m.src=m.dataset.src}else{a.dataset.p='x';a.classList.add('hide')}});
  D.forEach((b,i)=>b.classList.toggle('on',i===c));$('small',nm).textContent=P[c].en;$('b',nm).textContent=P[c].ar;nm.href='products.html#'+P[c].id;clearTimeout(tm);tm=setTimeout(()=>go(c+1),3200)};
 dots.onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)};
 tr.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.dataset.p!=='0'){e.preventDefault();go(A.indexOf(a))}});
 let sx=null,moved=false;sh.addEventListener('pointerdown',e=>{sx=e.clientX;moved=false});sh.addEventListener('pointermove',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>12)moved=true});sh.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>35)go(c+(dx<0?-1:1))});sh.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
 $('.show-prev',sh).onclick=()=>go(c-1);$('.show-next',sh).onclick=()=>go(c+1);
 go(0);}

/* ===== spotlight stage ===== */
const spot=$('.spot');
if(spot){let i=0,tm;const im=$('img',spot),gl=$('.glow',spot),th=$('.thumbs');
 th.innerHTML=P.map((p,k)=>'<button data-k="'+k+'" aria-label="'+p.ar+'"><img src="'+thm(p.id)+'" alt="" loading="lazy"></button>').join('');
 const show=k=>{i=(k+P.length)%P.length;const p=P[i];im.classList.add('out');setTimeout(()=>{im.src=img(p.id);im.alt=p.ar;im.onload=()=>im.classList.remove('out')},300);gl.style.background='radial-gradient(circle,'+p.tint+',transparent 70%)';
  $('#sp-en').textContent=p.en;$('#sp-ar').textContent=p.ar;$('#sp-fl').textContent=p.flavor;$('#sp-d').textContent=p.desc;$('#sp-cat').textContent=C.find(c=>c.id===p.cat).ar;
  $('#sp-wa').href=wa('السلام عليكم، عايز أطلب '+p.ar+' بالجملة. ممكن الأسعار والكمية المتاحة؟');$('#sp-more').href='products.html#'+p.id;
  $$('button',th).forEach(b=>b.classList.toggle('on',+b.dataset.k===i));clearTimeout(tm);tm=setTimeout(()=>show(i+1),4500)};
 th.onclick=e=>{const b=e.target.closest('button');if(b)show(+b.dataset.k)};
 $('#sp-next').onclick=()=>show(i+1);$('#sp-prev').onclick=()=>show(i-1);show(0);}

/* ===== category tiles ===== */
const ct=$('#cats');
if(ct){ct.innerHTML=C.map((c,k)=>{const ps=P.filter(p=>p.cat===c.id);const pick=ps.length>=3?[ps[1],ps[0],ps[2]]:ps;return '<a class="cat rv" style="transition-delay:'+k*.08+'s" href="products.html#'+c.id+'"><span class="n">'+ps.length+' منتج</span><h3>'+c.ar+'</h3><small>'+c.hint+'</small><div class="imgs">'+pick.map(p=>'<img src="'+img(p.id)+'" alt="'+p.ar+'">').join('')+'</div><span class="go">'+I.arrow+'</span></a>'}).join('');observe()}

/* ===== distribution map ===== */
const mp=$('#map');
if(mp){
 const nile='M150 0 C 140 60, 170 100, 158 160 S 185 250, 172 310 S 190 380, 182 420';
 mp.innerHTML='<svg viewBox="0 0 300 420" style="direction:ltr" role="img" aria-label="خريطة التوزيع"><defs><linearGradient id="ng" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BD3F0"/><stop offset="1" stop-color="#5FB8E6"/></linearGradient><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#0A2240" opacity=".08"/></pattern></defs><rect width="300" height="420" fill="url(#dots)"/><path class="nile" d="'+nile+'"/><path class="nile2" d="'+nile+'"/>'+
 A.filter(a=>a.id!=='nomros').map(a=>'<path class="truck-path" d="M100 110 Q '+((118+a.x)/2+30)+' '+((92+a.y)/2-20)+' '+a.x+' '+a.y+'"/>').join('')+
 A.map(a=>'<g class="pin'+(a.id==='nomros'||a.id==='october'?' fac':'')+'" data-a="'+a.id+'" tabindex="0"><circle class="p" cx="'+a.x+'" cy="'+a.y+'" r="9"/><circle class="c" cx="'+a.x+'" cy="'+a.y+'" r="8"/><text x="'+(a.x+((a.x>150||a.x<60)?14:-14))+'" y="'+(a.y+5)+'" text-anchor="'+((a.x>150||a.x<60)?'start':'end')+'">'+a.ar+'</text></g>').join('')+
 '<text x="150" y="410" text-anchor="middle" font-size="11" fill="#5B7089" font-family="IBM Plex Sans Arabic">النيل · رسم توضيحي</text></svg>';
 const li=$('#arealist');li.innerHTML=A.map(a=>'<button data-a="'+a.id+'"><b>'+a.ar+'</b><span>'+a.note+'</span></button>').join('');
 const sel=id=>{$$('[data-a]').forEach(e=>e.classList.toggle('on',e.dataset.a===id))};
 mp.addEventListener('click',e=>{const g=e.target.closest('.pin');if(g){sel(g.dataset.a);const b=$('button[data-a="'+g.dataset.a+'"]',li);b&&b.scrollIntoView({block:'nearest',behavior:'smooth'})}});
 li.onclick=e=>{const b=e.target.closest('button');if(b)sel(b.dataset.a)};sel('nomros');
}

/* ===== band packs ===== */
const bp=$('.band .packs');
if(bp){[['lamor-vanilla',8,30,-10],['comanda',38,0,4],['twomix',66,34,12]].forEach(([id,l,t,r],k)=>bp.insertAdjacentHTML('beforeend','<img src="'+img(id)+'" alt="" style="left:'+l+'%;top:'+t+'px;rotate:'+r+'deg;animation-delay:-'+k*1.5+'s">'))}

/* ===== mood finder ===== */
const mo=$('#moods');
if(mo&&window.MOODS){const res=$('#moodRes');
 mo.innerHTML=MOODS.map(m=>'<button data-m="'+m.id+'" style="--c:'+m.c+'"><i></i>'+m.ar+'</button>').join('');
 const pick=id=>{$$('button',mo).forEach(b=>b.classList.toggle('on',b.dataset.m===id));const L=P.filter(p=>p.tags.includes(id));
  res.innerHTML=L.map((p,i)=>'<a href="products.html#'+p.id+'" style="animation-delay:'+i*.06+'s"><img src="'+img(p.id)+'" alt="'+p.ar+'" loading="lazy"><b>'+p.ar+'</b><small>'+p.flavor+'</small></a>').join('')};
 mo.onclick=e=>{const b=e.target.closest('button');if(b)pick(b.dataset.m)};pick('choco');}

/* ===== catalog + order list ===== */
const grid=$('#grid');
if(grid){
 let cart={};try{cart=JSON.parse(localStorage.getItem('teba-order')||'{}')}catch(e){}
 const save=()=>{try{localStorage.setItem('teba-order',JSON.stringify(cart))}catch(e){}};
 let cur='all',q='';
 const qs=new URLSearchParams(location.search);let mode=qs.get('mode')||(()=>{try{return localStorage.getItem('teba-mode')}catch(e){}})()||'fan';
 const setMode=m=>{mode=m;document.body.classList.toggle('trader',m==='trader');try{localStorage.setItem('teba-mode',m)}catch(e){}$$('.mode button').forEach(b=>b.classList.toggle('on',b.dataset.mode===m))};
 $$('.mode button').forEach(b=>b.onclick=()=>{setMode(b.dataset.mode);say(b.dataset.mode==='trader'?'وضع التاجر: حدد الكراتين وابعت طلبك واتساب':'بتتفرج على المنتجات')});setMode(mode);
 $('#chips').innerHTML='<button data-c="all" class="on">الكل<span>'+P.length+'</span></button>'+C.map(c=>'<button data-c="'+c.id+'">'+c.ar+'<span>'+P.filter(p=>p.cat===c.id).length+'</span></button>').join('');
 grid.innerHTML=P.map(p=>'<article class="card rv" data-id="'+p.id+'" data-c="'+p.cat+'" id="'+p.id+'"><div class="ph" style="--t:'+p.tint+'"><span class="k">'+C.find(c=>c.id===p.cat).ar+'</span><img src="'+img(p.id)+'" alt="'+p.ar+'" loading="lazy"></div><div class="bd"><span class="en">'+p.en+'</span><h3>'+p.ar+'</h3><span class="fl">'+p.flavor+'</span><div class="tags">'+p.tags.map(t=>'<span>'+MOODS.find(m=>m.id===t).ar+'</span>').join('')+'</div><div class="qty"><div class="st"><button data-d="-1" aria-label="أقل">−</button><input type="number" min="1" value="5" aria-label="عدد الكراتين"><button data-d="1" aria-label="أكتر">+</button></div><span>كرتونة</span><button class="add" aria-label="أضف للطلب">'+I.plus+'</button></div><div class="more c-only"><button data-open>اعرف أكتر</button><a href="index.html#where">فين ألاقيه؟</a></div></div></article>').join('');
 observe();
 const filt=()=>{let n=0;$$('.card',grid).forEach(c=>{const p=P.find(x=>x.id===c.dataset.id);const ok=(cur==='all'||p.cat===cur)&&(!q||(p.ar+p.en+p.flavor).toLowerCase().includes(q));c.style.display=ok?'':'none';if(ok){n++;c.classList.add('in')}});$('.empty').style.display=n?'none':'block';$$('#chips button').forEach(b=>b.classList.toggle('on',b.dataset.c===cur))};
 $('#chips').onclick=e=>{const b=e.target.closest('button');if(b){cur=b.dataset.c;filt();history.replaceState(null,'',cur==='all'?'#':'#'+cur)}};
 $('#q').oninput=e=>{q=e.target.value.trim().toLowerCase();filt()};
 const h=location.hash.slice(1);if(C.some(c=>c.id===h)){cur=h;filt()}else if(P.some(p=>p.id===h)){setTimeout(()=>openM(h),400)}
 const fab=$('.ofab'),dr=$('.drawer'),vl=$('.veil');
 const render=()=>{const ids=Object.keys(cart);$('.ofab .ct').textContent=ids.reduce((s,k)=>s+cart[k],0);
  $('.drawer .list').innerHTML=ids.length?ids.map(k=>{const p=P.find(x=>x.id===k);return '<div class="oi"><img src="'+thm(k)+'" alt=""><div><b>'+p.ar+'</b><small>'+cart[k]+' كرتونة</small></div><button data-rm="'+k+'">شيل</button></div>'}).join(''):'<div class="none">لسه ما ضفتش منتجات.<br>اختار الكمية من الكتالوج ودوس +</div>'};
 render();
 grid.addEventListener('click',e=>{const card=e.target.closest('.card');if(!card)return;const inp=$('input',card);
  const d=e.target.closest('[data-d]');if(d){inp.value=Math.max(1,(+inp.value||1)+ +d.dataset.d);return}
  const ad=e.target.closest('.add');if(ad){cart[card.dataset.id]=(cart[card.dataset.id]||0)+Math.max(1,+inp.value||1);save();render();ad.classList.add('ok');ad.innerHTML=I.check;setTimeout(()=>{ad.classList.remove('ok');ad.innerHTML=I.plus},1200);fab.classList.remove('bump');void fab.offsetWidth;fab.classList.add('bump');say('اتضاف '+P.find(p=>p.id===card.dataset.id).ar+' لطلبك');return}
  if(e.target.closest('.ph,[data-open]'))openM(card.dataset.id)});
 const op=v=>{dr.classList.toggle('open',v);vl.classList.toggle('on',v)};
 fab.onclick=()=>op(true);vl.onclick=()=>{op(false);closeM()};$('.drawer .xbtn').onclick=()=>op(false);
 $('.drawer .list').onclick=e=>{const r=e.target.closest('[data-rm]');if(r){delete cart[r.dataset.rm];save();render()}};
 $('#clear').onclick=()=>{cart={};save();render()};
 $('#send').onclick=()=>{const ids=Object.keys(cart);if(!ids.length){say('ضيف منتجات الأول');return}const nm=$('#o-name').value.trim(),ar=$('#o-area').value.trim();
  const t='السلام عليكم، طلب جملة من كتالوج آيس كريم طيبة:\n\n'+ids.map((k,n)=>(n+1)+'. '+P.find(p=>p.id===k).ar+' × '+cart[k]+' كرتونة').join('\n')+'\n\n'+(nm?'الاسم/المحل: '+nm+'\n':'')+(ar?'المنطقة: '+ar+'\n':'')+'برجاء تأكيد الأسعار وميعاد التوريد.';
  open(wa(t),'_blank')};
 /* modal */
 const m=$('.modal');
 function openM(id){const p=P.find(x=>x.id===id);if(!p)return;$('.pic',m).style.setProperty('--t',p.tint);$('.pic img',m).src=img(id);$('.pic img',m).alt=p.ar;$('#m-en').textContent=p.en;$('#m-ar').textContent=p.ar;$('#m-d').textContent=p.desc;$('#m-fl').textContent=p.flavor;$('#m-cat').textContent=C.find(c=>c.id===p.cat).ar;
  $('#m-wa').href=wa('السلام عليكم، عايز أطلب '+p.ar+' بالجملة. ممكن الأسعار والكمية المتاحة؟');$('#m-add').onclick=()=>{cart[id]=(cart[id]||0)+5;save();render();say('اتضاف 5 كراتين '+p.ar);closeM()};m.classList.add('on');vl.classList.add('on')}
 function closeM(){m.classList.remove('on');if(!dr.classList.contains('open'))vl.classList.remove('on')}
 $('.xbtn',m).onclick=closeM;m.onclick=e=>{if(e.target===m)closeM()};addEventListener('keydown',e=>{if(e.key==='Escape'){closeM();op(false)}});
 /* print catalog */
 const pr=$('.print-only');if(pr)pr.innerHTML='<h1 style="font-family:Readex Pro">كتالوج آيس كريم طيبة TEBA</h1><p>المبيعات وواتساب: '+B.sales+' · الإدارة: '+B.admin+'</p><div class="pcat">'+P.map(p=>'<div><img src="'+img(p.id)+'"><b>'+p.ar+'</b><br><small>'+p.en+' · '+p.flavor+'</small></div>').join('')+'</div>';
 $$('[data-print]').forEach(b=>b.onclick=()=>say('الكتالوج PDF هيتضاف بعد اعتماد قائمة المنتجات الفعلية من المصنع'));
}

/* ===== distributor form ===== */
const jf=$('#joinForm');
if(jf){jf.onsubmit=e=>{e.preventDefault();const f=new FormData(jf);const t='السلام عليكم، عايز أشتغل موزّع/تاجر لآيس كريم طيبة:\n\nالاسم: '+f.get('n')+'\nالنشاط: '+f.get('t')+'\nالمنطقة: '+f.get('a')+'\nالموبايل: '+f.get('p')+(f.get('m')?'\nملاحظات: '+f.get('m'):'');open(wa(t),'_blank')}}
const cf=$('#contactForm');
if(cf){cf.onsubmit=e=>{e.preventDefault();const f=new FormData(cf);open(wa('السلام عليكم، أنا '+f.get('n')+' ('+f.get('p')+')\n'+f.get('m')),'_blank')}}
$$('[data-print-go]').forEach(a=>a.onclick=e=>{e.preventDefault();location.href='products.html#print'});

})();
