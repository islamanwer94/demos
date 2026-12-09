/* بيانات طيبة: عدّل هنا بس، والموقع كله بيتبني منها */
window.BRAND = {
  nameAr: 'طيبة', nameEn: 'TEBA',
  sales: '01117830039', admin: '01223108601',
  whatsapp: '201117830039',
  address: 'ميت شماس، أبو النمرس، الجيزة',
  plus: 'W7J7+FQ3',
  maps: 'https://www.google.com/maps/search/?api=1&query=W7J7%2BFQ3+Mit+Shammas+Abu+El+Nomros+Giza',
  embed: 'https://maps.google.com/maps?q=W7J7%2BFQ3%20Mit%20Shammas%20Abu%20El%20Nomros%20Giza&z=14&output=embed'
};

window.CATS = [
  { id: 'sticks', ar: 'أصابع', en: 'Sticks', hint: 'لامور، تيك توك، برونتو والمزيد' },
  { id: 'cones', ar: 'كونز', en: 'Cones', hint: 'باور، كومندا، دامصري' },
  { id: 'sandwich', ar: 'ساندوتش', en: 'Sandwiches', hint: 'ميكسيكو وبريمو' },
  { id: 'cups', ar: 'أكواب', en: 'Cups', hint: 'لامور كوب' }
];

/* tint = لون الإضاءة ورا العبوة، مأخوذ من ألوان العبوة نفسها */
window.PRODUCTS = [
  { id: 'lamor-choco', tags: ['choco','nuts'], ar: 'لامور شوكولاتة ومكسرات', en: 'Lamor Chocolate & Nuts', cat: 'sticks', tint: '#7a4a2a', flavor: 'شوكولاتة ومكسرات', desc: 'آيس كريم مغطى بطبقة شوكولاتة غنية وقطع مكسرات مقرمشة.' },
  { id: 'lamor-vanilla', tags: ['vanilla','nuts'], ar: 'لامور فانيليا ومكسرات', en: 'Lamor Vanilla & Nuts', cat: 'sticks', tint: '#8fd0ef', flavor: 'فانيليا ومكسرات', desc: 'قلب فانيليا كريمي جوه غلاف شوكولاتة بالمكسرات.' },
  { id: 'tiktok', tags: ['vanilla','caramel','nuts'], ar: 'تيك توك فانيليا', en: 'Tik Tok Vanilla', cat: 'sticks', tint: '#e0414d', flavor: 'فانيليا وكراميل ولوز', desc: 'فانيليا بدوامة كراميل، مغموسة في الشوكولاتة مع شرائح لوز.' },
  { id: 'chocobrand', tags: ['vanilla','choco','nuts'], ar: 'شوكو براند', en: 'Choco Brand', cat: 'sticks', tint: '#e8d3a6', flavor: 'فانيليا وشوكولاتة وبندق', desc: 'فانيليا مع قطع شوكولاتة وبندق، بغلاف أبيض مقرمش.' },
  { id: 'twomix', tags: ['choco','vanilla'], ar: 'توميكس', en: '2MIX', cat: 'sticks', tint: '#c9a57a', flavor: 'شوكولاتة وفانيليا', desc: 'مزيج الشوكولاتة والفانيليا في صباع واحد.' },
  { id: 'pronto', tags: ['choco'], ar: 'برونتو', en: 'Pronto', cat: 'sticks', tint: '#7a46c4', flavor: 'شوكولاتة', desc: 'طعم الشوكولاتة اللي ما يتقاومش، مع قرمشة على الوش.' },
  { id: 'comanda', tags: ['choco','nuts'], ar: 'كومندا', en: 'Comanda', cat: 'cones', tint: '#d9a84a', flavor: 'شوكولاتة ومكسرات', desc: 'كون مغطى شوكولاتة ومكسرات بقلب كريمي.' },
  { id: 'power', tags: ['choco','nuts'], ar: 'باور', en: 'Power', cat: 'cones', tint: '#c2372e', flavor: 'شوكولاتة ومكسرات', desc: 'كون شوكولاتة بالمكسرات في بسكوتة مقرمشة.' },
  { id: 'damasre', tags: ['biscuit'], ar: 'دامصري', en: 'Damasre', cat: 'cones', tint: '#2a54c4', flavor: 'بقطع البسكويت', desc: 'كون آيس كريم بقطع البسكويت.' },
  { id: 'mixico', tags: ['vanilla','biscuit'], ar: 'ميكسيكو', en: 'Mixico', cat: 'sandwich', tint: '#2a4fb8', flavor: 'فانيليا', desc: 'ساندوتش آيس كريم فانيليا بين قطعتين بسكويت شوكولاتة.' },
  { id: 'primo', tags: ['biscuit'], ar: 'بريمو', en: 'Primo', cat: 'sandwich', tint: '#2563d6', flavor: 'بسكويت كريمي', desc: 'ساندوتش آيس كريم بالبسكويت الكريمي.' },
  { id: 'lamor-cup', tags: ['vanilla'], ar: 'لامور كوب', en: 'Lamor Cup', cat: 'cups', tint: '#f08aa0', flavor: 'سوفت بالصوص', desc: 'كوب آيس كريم سوفت بصوص أحمر على الوش.' }
];

window.AREAS = [
  { id: 'nomros', ar: 'أبو النمرس', x: 100, y: 110, note: 'المصنع الرئيسي في ميت شماس. استلام مباشر من المصنع.' },
  { id: 'october', ar: 'أكتوبر', x: 40, y: 50, note: 'المصنع الجديد، عشان نغطي غرب الجيزة وأكتوبر أسرع.' },
  { id: 'badrashin', ar: 'البدرشين', x: 112, y: 215, note: 'تجار جملة ومحلات بيتعاملوا معانا بشكل ثابت.' },
  { id: 'tamouh', ar: 'طموه', x: 96, y: 160, note: 'تجار جملة ومحلات قريبين من المصنع.' },
  { id: 'saff', ar: 'الصف', x: 215, y: 250, note: 'تجار جملة ومحلات على الضفة الشرقية للنيل.' },
  { id: 'upper', ar: 'الصعيد', x: 125, y: 360, note: 'توزيع للصعيد عن طريق تجار الجملة.' }
];

window.MOODS = [
  { id: 'choco', ar: 'شوكولاتة', c: '#7a4a2a' },
  { id: 'vanilla', ar: 'فانيليا', c: '#e9c46a' },
  { id: 'nuts', ar: 'مكسرات', c: '#b5793a' },
  { id: 'biscuit', ar: 'بسكويت', c: '#2a54c4' },
  { id: 'caramel', ar: 'كراميل', c: '#d9822b' }
];
