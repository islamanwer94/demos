/* بيانات طيبة — عدّل هنا فقط: معلومات الشركة والمنتجات. الواجهة بتتبني منها تلقائي */
window.BRAND = {
  nameAr: 'طيبة', nameEn: 'TEBA',
  sales: '01117830039', admin: '01223108601', delivery: '01110784296',
  whatsapp: '201117830039',
  address: 'ميت شماس، أبو النمرس، محافظة الجيزة',
  plus: 'W7J7+FQ3',
  maps: 'https://www.google.com/maps/search/?api=1&query=W7J7%2BFQ3+Mit+Shammas+Abu+El+Nomros+Giza',
  hours: 'مفتوح على مدار الساعة (حسب جوجل مابس)'
};

window.CATS = [
  { id: 'sticks', ar: 'أصابع آيس كريم', en: 'Sticks' },
  { id: 'cones', ar: 'كونز', en: 'Cones' },
  { id: 'sandwich', ar: 'ساندوتش', en: 'Sandwiches' },
  { id: 'cups', ar: 'أكواب', en: 'Cups' }
];

/* flavor/desc = المكتوب على العبوة أو الظاهر في الصورة فقط. note = نص قابل للتعديل لما تتأكد التفاصيل */
window.PRODUCTS = [
  { id: 'lamor-choco', ar: 'لامور شوكولاتة ومكسرات', en: 'Lamor Chocolate & Nuts', cat: 'sticks', img: 'lamor-choco-big', bg: '#3b2418', fg: '#f6d38a', flavor: 'شوكولاتة ومكسرات', desc: 'آيس كريم مغطى بطبقة شوكولاتة غنية وقطع مكسرات مقرمشة.' },
  { id: 'lamor-vanilla', ar: 'لامور فانيليا ومكسرات', en: 'Lamor Vanilla & Nuts', cat: 'sticks', img: 'lamor-vanilla', bg: '#bfe3f3', fg: '#1d3a52', flavor: 'فانيليا ومكسرات', desc: 'قلب فانيليا كريمي جوه غلاف شوكولاتة بالمكسرات.' },
  { id: 'tiktok', ar: 'تيك توك فانيليا', en: 'Tik Tok Vanilla', cat: 'sticks', img: 'tiktok', bg: '#d32f3b', fg: '#fff3e6', flavor: 'فانيليا وكراميل', desc: 'فانيليا بدوامة كراميل، مغموسة في الشوكولاتة مع شرائح لوز (حسب المكتوب على العبوة).' },
  { id: 'chocobrand', ar: 'شوكو براند', en: 'Choco Brand', cat: 'sticks', img: 'chocobrand', bg: '#efe2c4', fg: '#4a2c17', flavor: 'فانيليا وشوكولاتة وبندق', desc: 'فانيليا مع قطع شوكولاتة وبندق، بغلاف أبيض مقرمش.' },
  { id: 'twomix', ar: 'توميكس', en: '2MIX', cat: 'sticks', img: 'twomix', bg: '#d8bf98', fg: '#2b1810', flavor: 'شوكولاتة وفانيليا', desc: 'مزيج من الشوكولاتة والفانيليا في صباع واحد.' },
  { id: 'pronto', ar: 'برونتو', en: 'Pronto', cat: 'sticks', img: 'pronto', bg: '#5a2d8c', fg: '#ffe9a8', flavor: 'شوكولاتة', desc: 'طعم الشوكولاتة اللي ما يتقاومش، مع قرمشة على الوش.' },
  { id: 'comanda', ar: 'كومندا', en: 'Comanda', cat: 'cones', img: 'comanda', bg: '#d8a748', fg: '#3a210f', flavor: null, desc: 'كون مغطى شوكولاتة ومكسرات.', note: 'تفاصيل النكهة تُضاف من المصنع' },
  { id: 'power', ar: 'باور', en: 'Power', cat: 'cones', img: 'power', bg: '#b3302a', fg: '#ffe6c9', flavor: 'شوكولاتة ومكسرات', desc: 'كون شوكولاتة بالمكسرات في بسكوتة مقرمشة.' },
  { id: 'extra', ar: 'إكسترا', en: 'Extra', cat: 'cones', img: 'extra', bg: '#7cc6dd', fg: '#0f2d3c', flavor: null, desc: 'كون كبير بقطع البسكويت على الوش.', note: 'تفاصيل النكهة تُضاف من المصنع' },
  { id: 'qq', ar: 'كيو كيو', en: 'QQ', cat: 'cones', img: 'qq', bg: '#2c5aa8', fg: '#e8f2ff', flavor: null, desc: 'كون بقطع البسكويت والشوكولاتة.', note: 'تفاصيل النكهة تُضاف من المصنع' },
  { id: 'damasre', ar: 'دامصري', en: 'Damasre', cat: 'cones', img: 'damasre', bg: '#1f3a8a', fg: '#e8efff', flavor: null, desc: 'كون آيس كريم في عبوة دامصري المعروفة.', note: 'تفاصيل النكهة تُضاف من المصنع' },
  { id: 'primo', ar: 'بريمو', en: 'Primo', cat: 'sandwich', img: 'primo', bg: '#1e4fa8', fg: '#eaf1ff', flavor: 'بسكويت كريمي', desc: 'ساندوتش آيس كريم بين قطعتين بسكويت.' },
  { id: 'mixico', ar: 'ميكسيكو', en: 'Mixico', cat: 'sandwich', img: 'mixico', bg: '#233f99', fg: '#ffe2a6', flavor: 'فانيليا', desc: 'ساندوتش آيس كريم فانيليا بالبسكويت.' },
  { id: 'lamor-cup', ar: 'لامور كوب', en: 'Lamor Cup', cat: 'cups', img: 'lamor-cup', bg: '#f4b9c4', fg: '#5a1424', flavor: null, desc: 'كوب آيس كريم بصوص على الوش.', note: 'الحجم والنكهة يُضافوا من المصنع' }
];
