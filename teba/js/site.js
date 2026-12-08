/* مكونات مشتركة: الهيدر، الفوتر، كارت المنتج، نافذة تفاصيل المنتج، واتساب */
{
const B = window.BRAND, P = window.PRODUCTS, C = window.CATS;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICON = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M6 9l6 6 6-6"/></svg>',
  wa: '<svg viewBox="0 0 32 32"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.3-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.9 1 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5l-.8-.5z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-7.2 8-13a8 8 0 1 0-16 0c0 5.8 8 13 8 13z"/><circle cx="12" cy="9" r="3"/></svg>'
};
const CATCOL = { sticks: '#ec6a1f', cones: '#b3302a', sandwich: '#2c5aa8', cups: '#d4364b' };
const wa = (msg) => `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(msg)}`;
const page = document.body.dataset.page || '';

/* header */
const head = document.getElementById('top');
if (head) head.innerHTML = `<div class="wrap">
  <a class="brand" href="index.html" aria-label="طيبة - الرئيسية"><img src="img/logo.png" alt="شعار طيبة"><span><b>طيبة</b><small>TEBA ICE CREAM</small></span></a>
  <button class="burger" aria-label="فتح القائمة" aria-expanded="false"><span></span><span></span><span></span></button>
  <nav class="nav" aria-label="القائمة الرئيسية">
    <a href="index.html" ${page==='home'?'aria-current="page"':''}>الرئيسية</a>
    <div class="dd"><button aria-expanded="false" ${page==='products'?'aria-current="page"':''}>منتجاتنا ${ICON.chev}</button>
      <div class="dd-menu">
        <a href="products.html"><i>الكل</i><span>كل المنتجات<small>${P.length} منتج في الكتالوج</small></span></a>
        ${C.map(c => `<a href="products.html#${c.id}"><i><img src="img/${P.find(p=>p.cat===c.id).img}.webp" alt=""></i><span>${c.ar}<small class="en">${c.en}</small></span></a>`).join('')}
      </div></div>
    <div class="dd"><button aria-expanded="false" ${page==='factory'?'aria-current="page"':''}>عن طيبة ${ICON.chev}</button>
      <div class="dd-menu">
        <a href="factory.html#story"><i>١</i><span>قصتنا<small>مين طيبة وبتعمل إيه</small></span></a>
        <a href="factory.html#factory"><i>٢</i><span>المصنع<small>صناعة وخبرة ونظافة</small></span></a>
        <a href="factory.html#journey"><i>٣</i><span>رحلة المنتج<small>من خط الإنتاج لإيدك</small></span></a>
      </div></div>
    <a href="distributors.html" ${page==='dist'?'aria-current="page"':''}>للتجار والموزعين</a>
    <a href="contact.html" ${page==='contact'?'aria-current="page"':''}>تواصل معنا</a>
    <a class="btn btn-main cta" href="distributors.html#form">كن موزعاً لطيبة</a>
  </nav></div>`;
const nav = head?.querySelector('.nav'), burger = head?.querySelector('.burger');
burger?.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
head?.querySelectorAll('.dd>button').forEach(b => b.addEventListener('click', e => {
  const d = b.parentElement, o = !d.classList.contains('open');
  head.querySelectorAll('.dd').forEach(x => x.classList.remove('open'));
  d.classList.toggle('open', o); b.setAttribute('aria-expanded', o); e.stopPropagation();
}));
document.addEventListener('click', e => { if (!e.target.closest('.dd')) head?.querySelectorAll('.dd').forEach(x => x.classList.remove('open')); });
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
addEventListener('scroll', () => head?.classList.toggle('scrolled', scrollY > 10), { passive: true });

/* footer */
const foot = document.getElementById('foot');
if (foot) foot.innerHTML = `<div class="wrap">
  <div><div class="fb"><img src="img/logo.png" alt=""><div><b style="font:700 24px var(--f-h);color:var(--gold2)">آيس كريم طيبة</b><br><span class="en" style="font-size:13px">TEBA ICE CREAM</span></div></div>
    <p style="max-width:36ch;color:var(--soft)">مصنع آيس كريم مصري في الجيزة. تشكيلة واسعة من الأصابع والكونز والساندوتشات والأكواب، للتجار والموزعين وكل البيوت.</p></div>
  <div><h4>المنتجات</h4>${C.map(c=>`<a href="products.html#${c.id}">${c.ar}</a>`).join('')}<a href="products.html">الكتالوج كامل</a></div>
  <div><h4>طيبة</h4><a href="factory.html#story">قصتنا</a><a href="factory.html#factory">المصنع</a><a href="factory.html#journey">رحلة المنتج</a><a href="distributors.html">للتجار والموزعين</a></div>
  <div><h4>تواصل</h4><a href="tel:${B.sales}">المبيعات: <span class="en">${B.sales}</span></a><a href="tel:${B.admin}">الإدارة: <span class="en">${B.admin}</span></a><a href="${wa('السلام عليكم، عايز أستفسر عن منتجات طيبة')}" target="_blank" rel="noopener">واتساب المبيعات</a><a href="${B.maps}" target="_blank" rel="noopener">${B.address}</a></div>
  <div class="copy"><span>© ${new Date().getFullYear()} آيس كريم طيبة. جميع الحقوق محفوظة.</span><span>نموذج تصميم مقترح من فريق واجهة</span></div></div>`;
document.body.insertAdjacentHTML('beforeend', `<a class="wa-float" href="${wa('السلام عليكم، عايز أستفسر عن منتجات طيبة')}" target="_blank" rel="noopener" aria-label="تواصل واتساب">${ICON.wa}</a>`);

/* product card + modal */
const catName = id => C.find(c => c.id === id)?.ar || '';
window.cardHTML = p => `<button class="pcard reveal" data-id="${esc(p.id)}" data-cat="${esc(p.cat)}" style="--c:${esc(p.bg)}" aria-label="تفاصيل ${esc(p.ar)}">
  <span class="chip">${esc(catName(p.cat))}</span>
  <span class="ph"><img src="img/${esc(p.img)}.webp" alt="عبوة ${esc(p.ar)}" loading="lazy"></span>
  <span class="tx"><span><b class="nm">${esc(p.ar)}</b><small class="en">${esc(p.en)}</small></span><span class="go">${ICON.arrow}</span></span></button>`;
document.body.insertAdjacentHTML('beforeend', `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="mbox"></div></div>`);
const modal = document.querySelector('.modal'), mbox = modal.querySelector('.mbox');
let lastFocus = null;
window.openProduct = id => {
  const p = P.find(x => x.id === id); if (!p) return;
  lastFocus = document.activeElement;
  mbox.innerHTML = `<button class="mclose" aria-label="إغلاق">×</button>
   <div class="mimg" style="--c:${esc(p.bg)}"><img src="img/${esc(p.img)}.webp" alt="عبوة ${esc(p.ar)}"></div>
   <div class="mtx"><span class="kicker">${esc(catName(p.cat))}</span><h2 id="mt">${esc(p.ar)}</h2><div class="en" style="color:var(--soft);margin-top:-6px">${esc(p.en)}</div>
   <p class="lead" style="margin-top:16px">${esc(p.desc)}</p>
   <dl><dt>الفئة</dt><dd>${esc(catName(p.cat))}</dd>
     <dt>النكهة</dt><dd>${p.flavor ? esc(p.flavor) : `<span class="ed">${esc(p.note)}</span>`}</dd>
     <dt>الحجم/الوزن</dt><dd><span class="ed">يُضاف من بيانات المصنع</span></dd>
     <dt>الطلب</dt><dd>جملة للتجار والموزعين</dd></dl>
   <div class="mbtns"><a class="btn btn-wa" href="${wa(`السلام عليكم، عايز أطلب ${p.ar} (${p.en}) بالجملة. ممكن الأسعار والكميات؟`)}" target="_blank" rel="noopener">${ICON.wa} اطلب جملة على واتساب</a>
   <button class="btn btn-line" data-add="${esc(p.id)}">${LIST.includes(p.id)?'✓ في قائمة الطلب':'+ أضف لقائمة الطلب'}</button></div>
   <p class="demo-note" style="margin-top:14px">جمّع الأصناف اللي محتاجها في قائمة واحدة وابعتها للمبيعات مرة واحدة.</p></div>`;
  modal.classList.add('open'); document.body.style.overflow = 'hidden';
  mbox.querySelector('.mclose').focus();
};
const closeM = () => { modal.classList.remove('open'); document.body.style.overflow = ''; lastFocus?.focus(); };
modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.mclose')) closeM(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeM(); });
document.addEventListener('click', e => { const c = e.target.closest('.pcard,[data-open]'); if (c) { e.preventDefault(); openProduct(c.dataset.id || c.dataset.open); } });

/* card spotlight follows the cursor */
document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.pcard'); if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
}, { passive: true });
/* mobile sticky funnel CTA */
document.body.insertAdjacentHTML('beforeend', `<div class="mcta"><a class="btn btn-line" href="products.html">الكتالوج</a><a class="btn btn-main" href="distributors.html#form">كن موزعاً</a></div>`);
const mcta = document.querySelector('.mcta');
addEventListener('scroll', () => mcta.classList.toggle('show', scrollY > innerHeight * .7), { passive: true });

/* order list: trader collects items then sends one WhatsApp message */
var LIST = [];
try { LIST = JSON.parse(localStorage.getItem('teba-list') || '[]').filter(id => P.some(p => p.id === id)); } catch (e) {}
document.body.insertAdjacentHTML('beforeend', `<div class="obar" hidden><span><b class="oc"></b> صنف في قائمة طلبك</span><a class="btn btn-wa osend" target="_blank" rel="noopener" href="#">${ICON.wa} ابعت القائمة للمبيعات</a><button class="oclr" aria-label="مسح القائمة">مسح</button></div>`);
const obar = document.querySelector('.obar');
const saveL = () => { try { localStorage.setItem('teba-list', JSON.stringify(LIST)); } catch (e) {} renderL(); };
const renderL = () => {
  const lines = LIST.map((id, n) => { const p = P.find(x => x.id === id); return `${n + 1}- ${p.ar} (${p.en})`; }).join('\n');
  obar.querySelector('.osend').href = wa(`السلام عليكم، عايز أطلب الأصناف دي من طيبة بالجملة:\n${lines}\n\nالاسم:\nالمحل/المنطقة:`);
  obar.hidden = !LIST.length; obar.querySelector('.oc').textContent = LIST.length; document.dispatchEvent(new Event('listchange')); };
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (!a) return;
  const id = a.dataset.add, i = LIST.indexOf(id);
  i < 0 ? LIST.push(id) : LIST.splice(i, 1); saveL();
  a.textContent = LIST.includes(id) ? '✓ في قائمة الطلب' : '+ أضف لقائمة الطلب';
});
obar.querySelector('.oclr').addEventListener('click', () => { LIST = []; saveL(); });
window.inList = id => LIST.includes(id);
renderL();

/* fill [data-b] slots with brand info, reveal on scroll */
document.querySelectorAll('[data-b]').forEach(el => el.textContent = B[el.dataset.b] ?? '');
document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa || 'السلام عليكم، عايز أستفسر عن منتجات طيبة'); a.target = '_blank'; a.rel = 'noopener'; });
document.querySelectorAll('[data-tel]').forEach(a => a.href = 'tel:' + B[a.dataset.tel]);
document.querySelectorAll('[data-maps]').forEach(a => { a.href = B.maps; a.target = '_blank'; a.rel = 'noopener'; });
window.revealAll = () => {
  const io = window._io || (window._io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 }));
  document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
};
window.ICON = ICON; window.waLink = wa; window.esc = esc;
}
