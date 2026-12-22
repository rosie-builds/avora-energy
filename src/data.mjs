// AVORA Energy Group - content model. Every user-facing string is a pair {en, ar}.
export const L = (en, ar) => ({ en, ar });

export const brand = {
  name: 'Avora',
  full: L('Avora Energy Group', 'مجموعة أفورا للطاقة'),
  short: L('Avora', 'أفورا'),
  tagline: L('Energy for a changing world', 'طاقة لعالمٍ يتغيّر'),
  ticker: 'AVR',
  founded: 1998,
};

export const nav = [
  { key: 'group', href: '/about', label: L('Group', 'المجموعة') },
  {
    key: 'businesses',
    href: '/upstream',
    label: L('Businesses', 'الأنشطة'),
    children: [
      { href: '/upstream', label: L('Upstream', 'المنبع'), desc: L('Oil and gas exploration and production', 'استكشاف وإنتاج النفط والغاز'), img: 'upstream-hero' },
      { href: '/refining', label: L('Refining & chemicals', 'التكرير والكيماويات'), desc: L('Refineries, fuels and petrochemicals', 'المصافي والوقود والبتروكيماويات'), img: 'refining-hero' },
      { href: '/renewables', label: L('Renewables', 'الطاقة المتجددة'), desc: L('Solar, wind, hydrogen and storage', 'الشمس والرياح والهيدروجين والتخزين'), img: 'renewables-hero' },
    ],
  },
  { key: 'operations', href: '/operations', label: L('Operations', 'العمليات') },
  { key: 'projects', href: '/projects', label: L('Projects', 'المشاريع') },
  { key: 'sustainability', href: '/sustainability', label: L('Sustainability', 'الاستدامة') },
  { key: 'hse', href: '/hse', label: L('HSE', 'الصحة والسلامة') },
  { key: 'investors', href: '/investors', label: L('Investors', 'المستثمرون') },
  { key: 'suppliers', href: '/suppliers', label: L('Suppliers', 'الموردون') },
  { key: 'newsroom', href: '/newsroom', label: L('Newsroom', 'الأخبار') },
  { key: 'careers', href: '/careers', label: L('Careers', 'الوظائف') },
];

export const ui = {
  contact: L('Contact us', 'اتصل بنا'),
  menu: L('Menu', 'القائمة'),
  close: L('Close', 'إغلاق'),
  readMore: L('Read more', 'اقرأ المزيد'),
  viewAll: L('View all', 'عرض الكل'),
  explore: L('Explore', 'استكشف'),
  learnMore: L('Learn more', 'اعرف المزيد'),
  allSegments: L('All', 'الكل'),
  upstream: L('Upstream', 'المنبع'),
  refining: L('Refining & chemicals', 'التكرير والكيماويات'),
  renewables: L('Renewables', 'الطاقة المتجددة'),
  lowcarbon: L('Low carbon', 'الطاقة منخفضة الكربون'),
  operating: L('Operating', 'قيد التشغيل'),
  construction: L('In construction', 'قيد الإنشاء'),
  development: L('In development', 'قيد التطوير'),
  illustrative: L('Illustrative figure', 'رقم توضيحي'),
  illustrativeLong: L(
    'All figures on this site are illustrative and describe a fictional company. They are not real-world data.',
    'جميع الأرقام في هذا الموقع توضيحية وتصف شركة خيالية، وليست بيانات حقيقية.'
  ),
  fictional: L(
    'Avora Energy Group is a fictional company created for a design demonstration. Sites, people, projects, reports and figures on this site are illustrative and do not describe any real company.',
    'مجموعة أفورا للطاقة شركة خيالية أُنشئت لعرض تصميمي. المواقع والأشخاص والمشاريع والتقارير والأرقام في هذا الموقع توضيحية ولا تصف أي شركة حقيقية.'
  ),
  language: L('العربية', 'English'),
  theme: L('Toggle colour theme', 'تبديل المظهر'),
  backTo: L('Back to', 'رجوع إلى'),
  shareInfo: L('Share information', 'معلومات السهم'),
  search: L('Search', 'بحث'),
  apply: L('Apply', 'تقدّم'),
  submit: L('Submit', 'إرسال'),
  required: L('Required', 'مطلوب'),
  home: L('Home', 'الرئيسية'),
  skip: L('Skip to content', 'تجاوز إلى المحتوى'),
  onThisPage: L('On this page', 'في هذه الصفحة'),
  relatedProjects: L('Related projects', 'مشاريع ذات صلة'),
  location: L('Location', 'الموقع'),
  status: L('Status', 'الحالة'),
  capacity: L('Capacity', 'الطاقة الإنتاجية'),
  segment: L('Segment', 'النشاط'),
  operator: L('Operator', 'المشغّل'),
  investment: L('Investment', 'الاستثمار'),
  download: L('Download', 'تنزيل'),
  pdf: L('PDF', 'PDF'),
  filterBy: L('Filter by', 'تصفية حسب'),
  noResults: L('No results match this filter.', 'لا توجد نتائج مطابقة.'),
  prev: L('Previous', 'السابق'),
  next: L('Next', 'التالي'),
  sent: L('Thank you. Your message has been recorded.', 'شكراً لك. تم تسجيل رسالتك.'),
  sentSupplier: L('Thank you. Your registration has been recorded.', 'شكراً لك. تم تسجيل بياناتك.'),
  formNote: L(
    'This is a demonstration form. Nothing is sent and no data leaves your browser.',
    'هذا نموذج توضيحي. لا يُرسل أي شيء ولا تغادر أي بيانات متصفحك.'
  ),
};

export const metrics = [
  { value: 1.8, suffix: ' mboe/d', label: L('Production', 'الإنتاج'), note: L('Oil and gas, 2025 average', 'نفط وغاز، متوسط 2025') },
  { value: 3, suffix: '', label: L('Refineries', 'مصافٍ'), note: L('710 kb/d combined capacity', 'طاقة تكرير مجمّعة 710 ألف برميل/يوم') },
  { value: 6.4, suffix: ' GW', label: L('Renewable capacity', 'طاقة متجددة'), note: L('Solar, wind and storage', 'شمس ورياح وتخزين') },
  { value: 34, suffix: '', label: L('Countries', 'دولة'), note: L('Where our people work', 'حيث يعمل فريقنا') },
];

export const segments = {
  upstream: {
    key: 'upstream',
    href: '/upstream',
    image: 'upstream-hero',
    kicker: L('Upstream', 'المنبع'),
    title: L('Oil and gas, produced with discipline', 'نفط وغاز يُنتج بانضباط'),
    summary: L(
      'Exploration, development and production across mature basins and new frontiers, with a relentless focus on cost, carbon and safety.',
      'استكشاف وتطوير وإنتاج في أحواض ناضجة وآفاق جديدة، بتركيز دائم على التكلفة والكربون والسلامة.'
    ),
    stats: [
      { k: L('Production', 'الإنتاج'), v: L('1.8 mboe/d', '1.8 مليون برميل مكافئ/يوم') },
      { k: L('2P reserves', 'الاحتياطي المؤكد'), v: L('3.1 bn boe', '3.1 مليار برميل مكافئ') },
      { k: L('Unit cost', 'تكلفة الوحدة'), v: L('$8.4 / boe', '8.4 دولار/برميل') },
    ],
  },
  refining: {
    key: 'refining',
    href: '/refining',
    image: 'refining-hero',
    kicker: L('Refining & chemicals', 'التكرير والكيماويات'),
    title: L('Molecules that keep economies moving', 'جزيئات تُبقي الاقتصادات في حركة'),
    summary: L(
      'Three integrated refineries and a petrochemical complex supplying transport fuels, lubricants and the building blocks of everyday products.',
      'ثلاث مصافٍ متكاملة ومجمع بتروكيميائي يوفّر وقود النقل وزيوت التزييت ومواد أساسية لمنتجات الحياة اليومية.'
    ),
    stats: [
      { k: L('Capacity', 'الطاقة'), v: L('710 kb/d', '710 ألف برميل/يوم') },
      { k: L('Nelson complexity', 'مؤشر التعقيد'), v: L('9.8', '9.8') },
      { k: L('Availability', 'الجاهزية'), v: L('96.4%', '96.4%') },
    ],
  },
  renewables: {
    key: 'renewables',
    href: '/renewables',
    image: 'renewables-hero',
    kicker: L('Renewables', 'الطاقة المتجددة'),
    title: L('Building the other half of the mix', 'نبني النصف الآخر من المزيج'),
    summary: L(
      'Utility-scale solar, offshore wind, green hydrogen and storage, developed and operated by the same teams that run our conventional assets.',
      'طاقة شمسية على نطاق المرافق، ورياح بحرية، وهيدروجين أخضر، وتخزين، يطوّرها ويشغّلها الفريق نفسه الذي يدير أصولنا التقليدية.'
    ),
    stats: [
      { k: L('Operating capacity', 'الطاقة التشغيلية'), v: L('6.4 GW', '6.4 غيغاواط') },
      { k: L('Pipeline', 'قيد التطوير'), v: L('9.2 GW', '9.2 غيغاواط') },
      { k: L('Load factor', 'معامل الحمل'), v: L('31%', '31%') },
    ],
  },
};

export const sites = [
  { id: 'kestrel', name: L('Kestrel Field', 'حقل كيستريل'), country: L('United Kingdom', 'المملكة المتحدة'), sea: L('North Sea', 'بحر الشمال'), segment: 'upstream', type: L('Offshore oil and gas', 'نفط وغاز بحري'), capacity: L('90 kboe/d', '90 ألف برميل مكافئ/يوم'), status: 'operating', lat: 58.6, lon: 1.4, desc: L('A mature offshore hub producing through two bridge-linked platforms, now powered from shore.', 'مركز بحري ناضج ينتج عبر منصتين متصلتين بجسر، ويُغذّى بالكهرباء من الشاطئ.') },
  { id: 'marlin', name: L('Marlin Deep', 'مارلين ديب'), country: L('United States', 'الولايات المتحدة'), sea: L('Gulf of Mexico', 'خليج المكسيك'), segment: 'upstream', type: L('Deepwater production', 'إنتاج في المياه العميقة'), capacity: L('65 kboe/d', '65 ألف برميل مكافئ/يوم'), status: 'operating', lat: 27.6, lon: -90.2, desc: L('A deepwater facility in 1,400 metres of water, tied back to a regional hub.', 'منشأة في مياه بعمق 1400 متر، مرتبطة بمركز إقليمي.') },
  { id: 'rhourde', name: L('Rhourde Sud', 'رورد سود'), country: L('Algeria', 'الجزائر'), sea: L('Sahara', 'الصحراء'), segment: 'upstream', type: L('Onshore oil', 'نفط بري'), capacity: L('48 kboe/d', '48 ألف برميل مكافئ/يوم'), status: 'operating', lat: 31.4, lon: 5.6, desc: L('An onshore field with a solar-powered gathering system and a zero-routine-flaring target.', 'حقل بري بنظام تجميع يعمل بالطاقة الشمسية وهدف لتصفير الحرق الروتيني.') },
  { id: 'barracuda', name: L('Barracuda LNG', 'باراكودا للغاز المسال'), country: L('Trinidad and Tobago', 'ترينيداد وتوباغو'), sea: L('Atlantic', 'الأطلسي'), segment: 'upstream', type: L('Gas and LNG', 'غاز وغاز مسال'), capacity: L('4.2 mtpa', '4.2 مليون طن/سنة'), status: 'operating', lat: 10.4, lon: -61.3, desc: L('A gas processing and liquefaction train supplying Atlantic basin buyers.', 'وحدة معالجة وتسيل للغاز تخدم مشترين في حوض الأطلسي.') },
  { id: 'marlowe', name: L('Marlowe Refinery', 'مصفاة مارلو'), country: L('Netherlands', 'هولندا'), sea: L('Port of Rotterdam', 'ميناء روتردام'), segment: 'refining', type: L('Integrated refinery', 'مصفاة متكاملة'), capacity: L('320 kb/d', '320 ألف برميل/يوم'), status: 'operating', lat: 51.9, lon: 4.2, desc: L('Our largest refinery, undergoing electrification of its process heaters.', 'أكبر مصافينا، ويجري كهربة سخاناتها التشغيلية.') },
  { id: 'sohar', name: L('Sohar Refining', 'مصفاة صحار'), country: L('Oman', 'عُمان'), sea: L('Gulf of Oman', 'خليج عُمان'), segment: 'refining', type: L('Refinery and terminal', 'مصفاة ومحطة'), capacity: L('210 kb/d', '210 ألف برميل/يوم'), status: 'operating', lat: 24.4, lon: 56.7, desc: L('A export-oriented refinery feeding Asian fuels markets.', 'مصفاة موجّهة للتصدير تخدم أسواق الوقود الآسيوية.') },
  { id: 'delta', name: L('Delta Petrochemicals', 'دلتا للبتروكيماويات'), country: L('United States', 'الولايات المتحدة'), sea: L('Texas Gulf Coast', 'ساحل تكساس'), segment: 'refining', type: L('Petrochemicals', 'بتروكيماويات'), capacity: L('180 kb/d', '180 ألف برميل/يوم'), status: 'operating', lat: 29.7, lon: -95.0, desc: L('An integrated complex producing olefins and polymers from refinery feedstock.', 'مجمع متكامل ينتج الأوليفينات والبوليمرات من لقيم المصفاة.') },
  { id: 'alsiraj', name: L('Al Siraj Solar Park', 'حديقة السراج الشمسية'), country: L('Saudi Arabia', 'السعودية'), sea: L('Eastern Province', 'المنطقة الشرقية'), segment: 'renewables', type: L('Utility-scale solar', 'طاقة شمسية على نطاق المرافق'), capacity: L('1.6 GW', '1.6 غيغاواط'), status: 'operating', lat: 24.8, lon: 46.9, desc: L('Single-axis tracking PV across 2,800 hectares, one of our largest operating assets.', 'ألواح شمسية بتتبّع أحادي المحور على 2800 هكتار.') },
  { id: 'tamarind', name: L('Tamarind Wind', 'تاماريند للرياح'), country: L('Brazil', 'البرازيل'), sea: L('Rio Grande do Norte', 'ريو غراندي دو نورتي'), segment: 'renewables', type: L('Onshore wind', 'رياح برية'), capacity: L('900 MW', '900 ميغاواط'), status: 'operating', lat: -5.6, lon: -36.4, desc: L('A coastal wind cluster with a 20-year corporate power purchase agreement.', 'عنقود رياح ساحلي بعقد شراء طاقة لمدة 20 عاماً.') },
  { id: 'meridian', name: L('Meridian Wind', 'ميريديان للرياح'), country: L('United Kingdom', 'المملكة المتحدة'), sea: L('Firth of Forth', 'خليج فورث'), segment: 'renewables', type: L('Offshore wind', 'رياح بحرية'), capacity: L('1.1 GW', '1.1 غيغاواط'), status: 'operating', lat: 56.1, lon: -2.7, desc: L('Fifty-four offshore turbines supplying the equivalent of 800,000 homes.', '54 توربيناً بحرياً تخدم ما يعادل 800 ألف منزل.') },
  { id: 'h2auriga', name: L('H2 Auriga Hub', 'مركز H2 أوريغا'), country: L('Spain', 'إسبانيا'), sea: L('Andalusia', 'الأندلس'), segment: 'renewables', type: L('Green hydrogen', 'هيدروجين أخضر'), capacity: L('300 MW', '300 ميغاواط'), status: 'construction', lat: 37.4, lon: -5.9, desc: L('A 300 MW electrolyser paired with dedicated solar and storage.', 'محلل كهربائي بقدرة 300 ميغاواط مع طاقة شمسية وتخزين مخصصين.') },
  { id: 'petra', name: L('Petra CCUS', 'بترا لاحتجاز الكربون'), country: L('Norway', 'النرويج'), sea: L('North Sea', 'بحر الشمال'), segment: 'lowcarbon', type: L('Carbon capture and storage', 'احتجاز وتخزين الكربون'), capacity: L('2.5 mtpa', '2.5 مليون طن/سنة'), status: 'construction', lat: 59.6, lon: 5.1, desc: L('A CO2 receiving terminal and subsea storage complex serving industrial emitters.', 'محطة استقبال CO2 ومجمع تخزين بحري يخدم المنشآت الصناعية.') },
  { id: 'kalahari', name: L('Kalahari Solar', 'كالاهاري الشمسية'), country: L('South Africa', 'جنوب أفريقيا'), sea: L('Northern Cape', 'كيب الشمالية'), segment: 'renewables', type: L('Solar and storage', 'شمس وتخزين'), capacity: L('700 MW', '700 ميغاواط'), status: 'development', lat: -28.6, lon: 23.4, desc: L('A solar-plus-storage development supporting grid stability.', 'مشروع شمسي مع تخزين يدعم استقرار الشبكة.') },
  { id: 'sunda', name: L('Sunda Storage', 'سوندا للتخزين'), country: L('Singapore', 'سنغافورة'), sea: L('Jurong Island', 'جزيرة جورونغ'), segment: 'renewables', type: L('Battery storage', 'تخزين بالبطاريات'), capacity: L('400 MWh', '400 ميغاواط ساعة'), status: 'development', lat: 1.3, lon: 103.7, desc: L('Grid-scale battery storage on an industrial island.', 'تخزين بطاريات على نطاق الشبكة في جزيرة صناعية.') },
];

export const projects = [
  {
    slug: 'kestrel-phase-ii',
    name: L('Kestrel Phase II', 'كيستريل المرحلة الثانية'),
    segment: 'upstream',
    image: 'proj-kestrel',
    location: L('North Sea, United Kingdom', 'بحر الشمال، المملكة المتحدة'),
    status: 'construction',
    capacity: L('45 kboe/d', '45 ألف برميل مكافئ/يوم'),
    investment: L('$2.4 bn', '2.4 مليار دولار'),
    summary: L(
      'A brownfield tie-back to the Kestrel hub that adds production through existing infrastructure and cuts emissions per barrel.',
      'ربط بحري لحقل جديد بمركز كيستريل يضيف إنتاجاً عبر البنية القائمة ويقلل الانبعاثات لكل برميل.'
    ),
    body: [
      L('Kestrel Phase II ties a satellite discovery into the existing Kestrel platforms, using spare process capacity rather than a new standalone facility. The approach lowers unit cost and avoids around 60% of the emissions a greenfield development would carry.', 'تربط المرحلة الثانية اكتشافاً تابعاً بمنصات كيستريل القائمة، باستخدام الطاقة الفائضة بدلاً من منشأة مستقلة جديدة. يقلل ذلك تكلفة الوحدة ويتجنب نحو 60% من الانبعاثات التي كان سيرتبط بها التطوير الجديد.'),
      L('The project includes a 22-kilometre electrically trace-heated pipeline, a new unmanned wellhead platform and modifications to the host facility. First oil is targeted for 2028.', 'يشمل المشروع خط أنابيب بطول 22 كيلومتراً مع تدفئة كهربائية، ومنصة رؤوس آبار غير مأهولة، وتعديلات على المنشأة المستضيفة. الإنتاج الأول مستهدف في 2028.'),
    ],
    facts: [
      { k: L('Operator', 'المشغّل'), v: L('Avora Upstream (100%)', 'أفورا للمنبع (100%)') },
      { k: L('Water depth', 'عمق المياه'), v: L('112 m', '112 متراً') },
      { k: L('Peak production', 'ذروة الإنتاج'), v: L('45 kboe/d', '45 ألف برميل مكافئ/يوم') },
      { k: L('First oil', 'أول إنتاج'), v: L('2028', '2028') },
      { k: L('Emissions intensity', 'كثافة الانبعاثات'), v: L('8.9 kg CO2e/boe', '8.9 كغ مكافئ/برميل') },
    ],
    timeline: [
      { year: '2023', title: L('Discovery', 'الاكتشاف'), text: L('Appraisal well confirms 180 million boe recoverable.', 'بئر تقييم يؤكد 180 مليون برميل مكافئ قابلة للاستخراج.') },
      { year: '2026', title: L('Final investment decision', 'قرار الاستثمار النهائي'), text: L('Board approves the tie-back and pipeline route.', 'مجلس الإدارة يوافق على الربط ومسار الأنابيب.') },
      { year: '2027', title: L('Fabrication and installation', 'التصنيع والتركيب'), text: L('Platform topsides installed by heavy lift vessel.', 'تركيب سطح المنصة بسفينة رفع ثقيل.') },
      { year: '2028', title: L('First oil', 'أول إنتاج'), text: L('Production routed to the Kestrel host.', 'توجيه الإنتاج إلى منشأة كيستريل.') },
    ],
    highlights: [
      { title: L('Tie-back design', 'تصميم الربط'), text: L('Reuses 100% of host processing capacity.', 'يستخدم 100% من طاقة المعالجة القائمة.') },
      { title: L('Power from shore', 'كهرباء من الشاطئ'), text: L('No local diesel generation at the new platform.', 'لا توليد ديزل محلي في المنصة الجديدة.') },
      { title: L('Digital twin', 'التوأم الرقمي'), text: L('Full asset model delivered before first oil.', 'نموذج رقمي كامل للأصل قبل أول إنتاج.') },
    ],
  },
  {
    slug: 'al-siraj-expansion',
    name: L('Al Siraj Expansion', 'توسعة السراج'),
    segment: 'renewables',
    image: 'proj-solar',
    location: L('Eastern Province, Saudi Arabia', 'المنطقة الشرقية، السعودية'),
    status: 'construction',
    capacity: L('+1.2 GW', '+1.2 غيغاواط'),
    investment: L('$0.9 bn', '0.9 مليار دولار'),
    summary: L(
      'Doubling one of our largest solar parks with single-axis tracking and a co-located battery.',
      'مضاعفة واحدة من أكبر حدائقنا الشمسية بتتبّع أحادي المحور وبطارية مشتركة الموقع.'
    ),
    body: [
      L('The expansion adds 1.2 GW of photovoltaic capacity to the existing 1.6 GW Al Siraj park, using the same grid connection and operations base. A 300 MWh battery shifts generation into the evening peak.', 'تضيف التوسعة 1.2 غيغاواط من القدرة الشمسية إلى حديقة السراج القائمة (1.6 غيغاواط)، باستخدام نفس الاتصال بالشبكة وقاعدة العمليات. تنقل بطارية بسعة 300 ميغاواط ساعة الإنتاج إلى ذروة المساء.'),
      L('Construction uses a dry-cooled design and robotic panel cleaning to keep water use close to zero in a water-stressed region.', 'يستخدم التنفيذ تصميماً بالتبريد الجاف وتنظيفاً آلياً للألواح ليبقى استهلاك المياه قريباً من الصفر في منطقة تعاني شح المياه.'),
    ],
    facts: [
      { k: L('Operator', 'المشغّل'), v: L('Avora Renewables (100%)', 'أفورا للطاقة المتجددة (100%)') },
      { k: L('Technology', 'التقنية'), v: L('Bifacial PV, single-axis', 'ألواح ثنائية الوجه، تتبّع أحادي') },
      { k: L('Storage', 'التخزين'), v: L('300 MWh', '300 ميغاواط ساعة') },
      { k: L('COD', 'التشغيل التجاري'), v: L('2027', '2027') },
      { k: L('Annual yield', 'الإنتاج السنوي'), v: L('3.1 TWh', '3.1 تيراواط ساعة') },
    ],
    timeline: [
      { year: '2025', title: L('Permit', 'الترخيص'), text: L('Environmental permit granted after baseline surveys.', 'منح التصريح البيئي بعد دراسات الأساس.') },
      { year: '2026', title: L('Construction start', 'بدء التنفيذ'), text: L('Piling and tracker installation begins.', 'بدء أعمال الخوازيق وتركيب المتتبعات.') },
      { year: '2027', title: L('Energisation', 'التشغيل'), text: L('Grid connection and commercial operation.', 'الاتصال بالشبكة والتشغيل التجاري.') },
    ],
    highlights: [
      { title: L('Shared grid', 'شبكة مشتركة'), text: L('Uses the existing interconnection.', 'يستخدم نقطة الاتصال القائمة.') },
      { title: L('Near-zero water', 'مياه شبه صفرية'), text: L('Dry cooling and robotic cleaning.', 'تبريد جاف وتنظيف آلي.') },
      { title: L('Local jobs', 'وظائف محلية'), text: L('1,100 construction roles at peak.', '1100 وظيفة في ذروة التنفيذ.') },
    ],
  },
  {
    slug: 'marlowe-decarbonisation',
    name: L('Marlowe Decarbonisation', 'إزالة كربون مارلو'),
    segment: 'refining',
    image: 'refining-hero',
    location: L('Rotterdam, Netherlands', 'روتردام، هولندا'),
    status: 'construction',
    capacity: L('-1.1 Mt CO2e/yr', '-1.1 مليون طن مكافئ/سنة'),
    investment: L('$1.6 bn', '1.6 مليار دولار'),
    summary: L(
      'Electrifying process heaters and capturing flue gas at our largest refinery.',
      'كهربة سخانات العمليات واحتجاز غاز المداخن في أكبر مصافينا.'
    ),
    body: [
      L('The project replaces natural-gas fired process heaters with electric alternatives powered by contracted renewable electricity, and adds a post-combustion capture unit on the fluid catalytic cracker.', 'يستبدل المشروع سخانات العمليات العاملة بالغاز بنظائر كهربائية تعمل بطاقة متجددة متعاقد عليها، ويضيف وحدة احتجاز بعد الاحتراق على وحدة التكسير.'),
      L('Together the two workstreams remove about 1.1 million tonnes of CO2e a year from the refinery, with captured CO2 transported to the Petra storage complex.', 'يزيل المسارَان معاً نحو 1.1 مليون طن من مكافئ ثاني أكسيد الكربون سنوياً من المصفاة، مع نقل CO2 المحتجز إلى مجمع بترا للتخزين.'),
    ],
    facts: [
      { k: L('Operator', 'المشغّل'), v: L('Avora Refining (100%)', 'أفورا للتكرير (100%)') },
      { k: L('Capture capacity', 'سعة الاحتجاز'), v: L('0.8 Mt/yr', '0.8 مليون طن/سنة') },
      { k: L('Electrification', 'الكهربة'), v: L('120 MW', '120 ميغاواط') },
      { k: L('Completion', 'الاكتمال'), v: L('2028', '2028') },
      { k: L('CO2 destination', 'وجهة CO2'), v: L('Petra CCUS', 'بترا للاحتجاز') },
    ],
    timeline: [
      { year: '2025', title: L('Engineering', 'الهندسة'), text: L('FEED completed with two EPC bidders shortlisted.', 'إتمام التصميم الهندسي الأساسي مع مرشحَين للتنفيذ.') },
      { year: '2026', title: L('Construction', 'التنفيذ'), text: L('Electric heaters and capture unit erected.', 'تركيب السخانات الكهربائية ووحدة الاحتجاز.') },
      { year: '2028', title: L('Start-up', 'بدء التشغيل'), text: L('First CO2 delivered to Petra.', 'تسليم أول كميات CO2 إلى بترا.') },
    ],
    highlights: [
      { title: L('Scope 1 cut', 'خفض النطاق 1'), text: L('38% of refinery direct emissions.', '38% من الانبعاثات المباشرة للمصفاة.') },
      { title: L('Grid flexibility', 'مرونة الشبكة'), text: L('Demand response on 120 MW of load.', 'استجابة للطلب على حمل 120 ميغاواط.') },
      { title: L('Heat recovery', 'استعادة الحرارة'), text: L('Waste heat feeds the district network.', 'حرارة مهدرة تغذي شبكة التدفئة.') },
    ],
  },
  {
    slug: 'tamarind-phase-iii',
    name: L('Tamarind Phase III', 'تاماريند المرحلة الثالثة'),
    segment: 'renewables',
    image: 'proj-wind',
    location: L('Rio Grande do Norte, Brazil', 'ريو غراندي دو نورتي، البرازيل'),
    status: 'operating',
    capacity: L('600 MW', '600 ميغاواط'),
    investment: L('$0.7 bn', '0.7 مليار دولار'),
    summary: L(
      'The third phase of our coastal wind cluster, now delivering power under a 20-year agreement.',
      'المرحلة الثالثة من عنقود الرياح الساحلي، وتسلّم الطاقة بموجب اتفاقية لمدة 20 عاماً.'
    ),
    body: [
      L('Phase III adds 96 turbines to the Tamarind cluster, taking the total to 900 MW. Blades and towers were supplied regionally, and the site uses a shared operations base with the earlier phases.', 'تضيف المرحلة الثالثة 96 توربيناً إلى عنقود تاماريند ليصل الإجمالي إلى 900 ميغاواط. تم توريد الشفرات والأبراج إقليمياً، ويستخدم الموقع قاعدة عمليات مشتركة مع المراحل السابقة.'),
      L('The cluster operates with a 31% load factor and supplies a corporate offtaker under a 20-year power purchase agreement.', 'يعمل العنقود بمعامل حمل 31% ويخدم مشترياً مؤسسياً بموجب اتفاقية شراء طاقة لمدة 20 عاماً.'),
    ],
    facts: [
      { k: L('Operator', 'المشغّل'), v: L('Avora Renewables (80%)', 'أفورا للطاقة المتجددة (80%)') },
      { k: L('Turbines', 'التوربينات'), v: L('96', '96') },
      { k: L('Load factor', 'معامل الحمل'), v: L('31%', '31%') },
      { k: L('COD', 'التشغيل التجاري'), v: L('2024', '2024') },
      { k: L('Offtake', 'الشراء'), v: L('20-year PPA', 'اتفاقية شراء 20 عاماً') },
    ],
    timeline: [
      { year: '2022', title: L('Award', 'الترسية'), text: L('Cluster wins a 20-year corporate PPA.', 'فوز العنقود باتفاقية شراء لمدة 20 عاماً.') },
      { year: '2023', title: L('Build', 'التنفيذ'), text: L('96 turbines installed in 11 months.', 'تركيب 96 توربيناً في 11 شهراً.') },
      { year: '2024', title: L('Operation', 'التشغيل'), text: L('Full commercial operation.', 'تشغيل تجاري كامل.') },
    ],
    highlights: [
      { title: L('Local supply', 'توريد محلي'), text: L('70% of components sourced regionally.', '70% من المكونات من توريد إقليمي.') },
      { title: L('Shared base', 'قاعدة مشتركة'), text: L('One operations team for three phases.', 'فريق تشغيل واحد لثلاث مراحل.') },
      { title: L('Bird tracking', 'تتبع الطيور'), text: L('Radar curtailment protects migration routes.', 'نظام رادار يحمي مسارات الهجرة.') },
    ],
  },
  {
    slug: 'h2-auriga',
    name: L('H2 Auriga Hub', 'مركز H2 أوريغا'),
    segment: 'renewables',
    image: 'proj-hydrogen',
    location: L('Andalusia, Spain', 'الأندلس، إسبانيا'),
    status: 'construction',
    capacity: L('300 MW', '300 ميغاواط'),
    investment: L('$1.1 bn', '1.1 مليار دولار'),
    summary: L(
      'A green hydrogen hub pairing dedicated solar with electrolysis for industrial offtakers.',
      'مركز هيدروجين أخضر يجمع الطاقة الشمسية المخصصة مع التحليل الكهربائي لصناعات مستهلكة.'
    ),
    body: [
      L('H2 Auriga combines 700 MW of dedicated solar, a 300 MW electrolyser and 12 hours of storage to deliver firm hydrogen to a nearby industrial cluster.', 'يجمع H2 أوريغا 700 ميغاواط من الطاقة الشمسية المخصصة، ومحللاً كهربائياً بقدرة 300 ميغاواط، و12 ساعة تخزين، لتقديم هيدروجين ثابت لمجمع صناعي قريب.'),
      L('The hub is designed for phased expansion to 600 MW and connects to the regional hydrogen backbone.', 'صُمم المركز لتوسّع مرحلي إلى 600 ميغاواط، ويتصل بشبكة الهيدروجين الإقليمية.'),
    ],
    facts: [
      { k: L('Operator', 'المشغّل'), v: L('Avora Renewables (70%)', 'أفورا للطاقة المتجددة (70%)') },
      { k: L('Electrolyser', 'المحلل الكهربائي'), v: L('300 MW PEM', '300 ميغاواط PEM') },
      { k: L('Dedicated solar', 'شمس مخصصة'), v: L('700 MW', '700 ميغاواط') },
      { k: L('COD', 'التشغيل التجاري'), v: L('2027', '2027') },
      { k: L('Output', 'الإنتاج'), v: L('48 kt H2/yr', '48 ألف طن هيدروجين/سنة') },
    ],
    timeline: [
      { year: '2024', title: L('FID', 'قرار الاستثمار'), text: L('Final investment decision taken with an industrial offtaker.', 'اتخاذ قرار الاستثمار النهائي مع مشترٍ صناعي.') },
      { year: '2026', title: L('Build', 'التنفيذ'), text: L('Electrolyser modules delivered on site.', 'تسليم وحدات المحلل إلى الموقع.') },
      { year: '2027', title: L('Start-up', 'بدء التشغيل'), text: L('First hydrogen delivered to the cluster.', 'تسليم أول هيدروجين إلى المجمع.') },
    ],
    highlights: [
      { title: L('Firm output', 'إنتاج ثابت'), text: L('Storage smooths solar to 24/7 supply.', 'التخزين يحوّل الشمس إلى توريد مستمر.') },
      { title: L('Water recycling', 'إعادة استخدام المياه'), text: L('Closed-loop process water.', 'مياه عمليات في حلقة مغلقة.') },
      { title: L('Scalable', 'قابل للتوسع'), text: L('Designed for 600 MW in phase two.', 'مصمم لـ600 ميغاواط في المرحلة الثانية.') },
    ],
  },
  {
    slug: 'petra-ccus',
    name: L('Petra CCUS', 'بترا لاحتجاز الكربون'),
    segment: 'lowcarbon',
    image: 'proj-wind',
    location: L('North Sea, Norway', 'بحر الشمال، النرويج'),
    status: 'construction',
    capacity: L('2.5 Mt CO2/yr', '2.5 مليون طن CO2/سنة'),
    investment: L('$1.3 bn', '1.3 مليار دولار'),
    summary: L(
      'A CO2 receiving terminal and subsea storage complex for industrial emitters across the North Sea.',
      'محطة استقبال CO2 ومجمع تخزين بحري للمنشآت الصناعية في بحر الشمال.'
    ),
    body: [
      L('Petra receives captured CO2 by ship, buffers it onshore and injects it into a depleted gas reservoir 2,600 metres below the seabed.', 'تستقبل بترا CO2 المحتجز بالسفن، وتخزنه مؤقتاً على الشاطئ، ثم تحقنه في مكمن غاز مستنفد على عمق 2600 متر تحت قاع البحر.'),
      L('The complex is designed as shared infrastructure, with capacity reserved for third-party emitters including our own Marlowe refinery.', 'صُمم المجمع كبنية تحتية مشتركة، مع سعة محجوزة لمنشآت طرف ثالث بما فيها مصفاة مارلو التابعة لنا.'),
    ],
    facts: [
      { k: L('Operator', 'المشغّل'), v: L('Avora Low Carbon (60%)', 'أفورا للطاقة منخفضة الكربون (60%)') },
      { k: L('Storage', 'التخزين'), v: L('2.5 Mt/yr', '2.5 مليون طن/سنة') },
      { k: L('Reservoir', 'المكمن'), v: L('Depleted gas, 2,600 m', 'غاز مستنفد، 2600 م') },
      { k: L('Start-up', 'بدء التشغيل'), v: L('2028', '2028') },
      { k: L('Berth', 'الرصيف'), v: L('Ship-borne CO2', 'CO2 منقول بحراً') },
    ],
    timeline: [
      { year: '2023', title: L('Licence', 'الترخيص'), text: L('Storage licence awarded for 30 years.', 'منح ترخيص تخزين لمدة 30 عاماً.') },
      { year: '2026', title: L('Terminal build', 'بناء المحطة'), text: L('Tanks and injection wells completed.', 'إنجاز الخزانات وآبار الحقن.') },
      { year: '2028', title: L('First injection', 'أول حقن'), text: L('First commercial CO2 stored.', 'تخزين أول كميات CO2 تجارياً.') },
    ],
    highlights: [
      { title: L('Shared infrastructure', 'بنية مشتركة'), text: L('Open to third-party emitters.', 'متاح لمنشآت طرف ثالث.') },
      { title: L('Monitoring', 'المراقبة'), text: L('Seabed sensors and annual surveys.', 'حساسات قاع البحر ومسوحات سنوية.') },
      { title: L('Chain of custody', 'تتبع الكميات'), text: L('Every tonne tracked and certified.', 'تتبع وتوثيق كل طن.') },
    ],
  },
];

export const news = [
  {
    slug: 'kestrel-sanction',
    date: '2026-11-18',
    category: L('Upstream', 'المنبع'),
    image: 'proj-kestrel',
    title: L('Avora sanctions Kestrel Phase II tie-back', 'أفورا تعتمد المرحلة الثانية من ربط كيستريل'),
    excerpt: L('The board approves a $2.4 billion development that reuses existing North Sea infrastructure.', 'المجلس يوافق على تطوير بـ2.4 مليار دولار يعيد استخدام البنية القائمة في بحر الشمال.'),
    body: [
      L('Avora has taken a final investment decision on Kestrel Phase II, a subsea tie-back to the Kestrel hub in the central North Sea. The development adds 45 thousand barrels of oil equivalent per day at peak through existing processing capacity.', 'اتخذت أفورا قرار الاستثمار النهائي في المرحلة الثانية من كيستريل، وهو ربط بحري بمركز كيستريل في وسط بحر الشمال. يضيف التطوير 45 ألف برميل مكافئ يومياً في الذروة عبر طاقة المعالجة القائمة.'),
      L('The project is expected to carry an emissions intensity of 8.9 kilograms of CO2 equivalent per barrel, around a third of the basin average for new developments.', 'يُتوقع أن تكون كثافة الانبعاثات 8.9 كيلوغرام من مكافئ ثاني أكسيد الكربون لكل برميل، أي نحو ثلث متوسط الحوض للتطويرات الجديدة.'),
      L('First oil is targeted for 2028. Fabrication contracts have been placed, with installation campaigns scheduled for 2027.', 'الإنتاج الأول مستهدف في 2028. تم إرساء عقود التصنيع، مع حملات تركيب مجدولة في 2027.'),
    ],
  },
  {
    slug: 'al-siraj-milestone',
    date: '2026-10-02',
    category: L('Renewables', 'الطاقة المتجددة'),
    image: 'proj-solar',
    title: L('Al Siraj expansion passes 1.2 GW installation milestone', 'توسعة السراج تتجاوز 1.2 غيغاواط'),
    excerpt: L('More than two million panels are now installed at the expanded solar park.', 'أكثر من مليوني لوح شمسي تم تركيبها في الحديقة الموسعة.'),
    body: [
      L('Installation works at the Al Siraj expansion have passed the 1.2 gigawatt mark, with mechanical completion on track for the first quarter of 2027.', 'تجاوزت أعمال التركيب في توسعة السراج حاجز 1.2 غيغاواط، مع تقدم ميكانيكي في مساره للربع الأول من 2027.'),
      L('The site uses robotic cleaning and dry cooling to keep water consumption close to zero in a water-stressed region.', 'يستخدم الموقع تنظيفاً آلياً وتبريداً جافاً للحفاظ على استهلاك المياه قريباً من الصفر في منطقة تعاني شح المياه.'),
    ],
  },
  {
    slug: 'marlowe-electrification',
    date: '2026-09-14',
    category: L('Refining', 'التكرير'),
    image: 'refining-hero',
    title: L('Marlowe begins electrification of process heaters', 'مارلو تبدأ كهربة سخانات العمليات'),
    excerpt: L('The first of nine electric heaters enters service at our largest refinery.', 'أول تسعة سخانات كهربائية يدخل الخدمة في أكبر مصافينا.'),
    body: [
      L('The first electric process heater has been commissioned at the Marlowe refinery in Rotterdam, part of a programme that will remove 1.1 million tonnes of CO2 equivalent a year.', 'تم تشغيل أول سخان عمليات كهربائي في مصفاة مارلو بروتردام، ضمن برنامج سيزيل 1.1 مليون طن من مكافئ ثاني أكسيد الكربون سنوياً.'),
      L('The heaters run on contracted renewable electricity and provide demand flexibility to the regional grid.', 'تعمل السخانات بطاقة متجددة متعاقد عليها وتوفر مرونة في الطلب للشبكة الإقليمية.'),
    ],
  },
  {
    slug: 'transition-pathway-2026',
    date: '2026-08-21',
    category: L('Sustainability', 'الاستدامة'),
    image: 'renewables-hero',
    title: L('Avora publishes its 2026 transition pathway', 'أفورا تنشر مسار التحول 2026'),
    excerpt: L('A charted route to net zero operations by 2040, with annual milestones.', 'مسار موثّق لصافي صفر في العمليات بحلول 2040 مع محطات سنوية.'),
    body: [
      L('The 2026 transition pathway sets out how Avora intends to cut operational emissions from 42 million tonnes in 2019 to net zero by 2040.', 'يحدد مسار التحول 2026 كيف تعتزم أفورا خفض انبعاثات العمليات من 42 مليون طن في 2019 إلى صافي صفر بحلول 2040.'),
      L('Four levers carry the plan: electrification, carbon capture, methane abatement and portfolio change. Progress is reported twice a year.', 'أربع أدوات تحمل الخطة: الكهربة، واحتجاز الكربون، وخفض الميثان، وتغيير المحفظة. ويُبلغ عن التقدم مرتين سنوياً.'),
    ],
  },
  {
    slug: 'petra-licence',
    date: '2026-07-09',
    category: L('Low carbon', 'الطاقة منخفضة الكربون'),
    image: 'proj-wind',
    title: L('Petra CCUS secures 30-year storage licence', 'بترا تحصل على ترخيص تخزين لـ30 عاماً'),
    excerpt: L('The North Sea complex will store 2.5 million tonnes of CO2 a year from 2028.', 'المجمع في بحر الشمال سيخزن 2.5 مليون طن CO2 سنوياً من 2028.'),
    body: [
      L('Norwegian regulators have granted a 30-year storage licence for the Petra complex, clearing the way for first injection in 2028.', 'منحت الجهات التنظيمية النرويجية ترخيص تخزين لمدة 30 عاماً لمجمع بترا، مما يمهد لأول حقن في 2028.'),
      L('Capacity is being marketed to third-party emitters alongside Avora’s own refinery volumes.', 'تُسوَّق السعة لمنشآت طرف ثالث إلى جانب كميات مصافينا.'),
    ],
  },
  {
    slug: 'graduate-programme-2027',
    date: '2026-06-03',
    category: L('Careers', 'الوظائف'),
    image: 'careers',
    title: L('Applications open for the 2027 graduate programme', 'فتح باب التقديم لبرنامج الخريجين 2027'),
    excerpt: L('Forty places across engineering, trading, digital and sustainability.', 'أربعون مقعداً في الهندسة والتداول والرقمنة والاستدامة.'),
    body: [
      L('Avora is recruiting forty graduates for its 2027 programme, with rotations across upstream, refining, renewables and trading.', 'توظف أفورا أربعين خريجاً لبرنامج 2027، مع تنقلات بين المنبع والتكرير والطاقة المتجددة والتداول.'),
      L('Applications close on 31 January 2027. Assessment centres run through February and March.', 'يُغلق التقديم في 31 يناير 2027. وتُعقد مراكز التقييم خلال فبراير ومارس.'),
    ],
  },
];

export const roles = [
  { title: L('Senior Process Engineer', 'مهندس عمليات أول'), location: L('Rotterdam, Netherlands', 'روتردام، هولندا'), team: L('Refining', 'التكرير'), type: L('Full time', 'دوام كامل'), desc: L('Own process performance for the hydrocracker and lead debottlenecking studies.', 'مسؤولية أداء العمليات لوحدة التكسير الهيدروجيني وقيادة دراسات إزالة الاختناقات.') },
  { title: L('Offshore Production Technician', 'فني إنتاج بحري'), location: L('North Sea, United Kingdom', 'بحر الشمال، المملكة المتحدة'), team: L('Upstream', 'المنبع'), type: L('Rotational', 'نوبات متناوبة'), desc: L('Operate wellsite and separation systems on a two-on, three-off rotation.', 'تشغيل أنظمة الآبار والفصل بنظام نوبتين مقابل ثلاث.') },
  { title: L('Renewable Asset Manager', 'مدير أصول متجددة'), location: L('Madrid, Spain', 'مدريد، إسبانيا'), team: L('Renewables', 'الطاقة المتجددة'), type: L('Full time', 'دوام كامل'), desc: L('Drive availability and performance across a 1.9 GW solar and wind portfolio.', 'رفع الجاهزية والأداء في محفظة شمسية ورياحية بقدرة 1.9 غيغاواط.') },
  { title: L('HSE Advisor', 'مستشار صحة وسلامة'), location: L('Sohar, Oman', 'صحار، عُمان'), team: L('HSE', 'الصحة والسلامة'), type: L('Full time', 'دوام كامل'), desc: L('Support contractor safety and process safety management at the refinery.', 'دعم سلامة المقاولين وإدارة سلامة العمليات في المصفاة.') },
  { title: L('Trading Analyst', 'محلل تداول'), location: L('Singapore', 'سنغافورة'), team: L('Trading', 'التداول'), type: L('Full time', 'دوام كامل'), desc: L('Model refined product flows and support short-term trading decisions.', 'نمذجة تدفقات المنتجات المكررة ودعم قرارات التداول قصيرة الأجل.') },
  { title: L('Data Engineer', 'مهندس بيانات'), location: L('London, United Kingdom', 'لندن، المملكة المتحدة'), team: L('Digital', 'الرقمنة'), type: L('Hybrid', 'هجين'), desc: L('Build the pipelines behind our operations data platform and digital twins.', 'بناء خطوط البيانات خلف منصة بيانات العمليات والتوائم الرقمية.') },
];

export const reports = [
  { title: L('Annual Report 2025', 'التقرير السنوي 2025'), year: '2025', file: '/reports/avora-annual-report-2025.pdf', size: '184 KB', kind: L('Annual report', 'تقرير سنوي') },
  { title: L('Sustainability Report 2025', 'تقرير الاستدامة 2025'), year: '2025', file: '/reports/avora-sustainability-2025.pdf', size: '126 KB', kind: L('Sustainability', 'الاستدامة') },
  { title: L('Transition Pathway 2026', 'مسار التحول 2026'), year: '2026', file: '/reports/avora-transition-pathway-2026.pdf', size: '98 KB', kind: L('Climate', 'المناخ') },
  { title: L('Half-Year Results 2026', 'نتائج النصف الأول 2026'), year: '2026', file: '/reports/avora-half-year-2026.pdf', size: '112 KB', kind: L('Results', 'النتائج') },
];

export const emissions = [
  { year: 2019, value: 42.0 },
  { year: 2021, value: 40.1 },
  { year: 2023, value: 38.4 },
  { year: 2025, value: 36.2 },
  { year: 2027, value: 31.0 },
  { year: 2029, value: 26.4 },
  { year: 2031, value: 21.2 },
  { year: 2033, value: 15.8 },
  { year: 2035, value: 11.0 },
  { year: 2037, value: 6.1 },
  { year: 2040, value: 0 },
];

export const mix = [
  { key: 'oilgas', value: 62, color: 'var(--brand)' },
  { key: 'solar', value: 18, color: 'var(--accent)' },
  { key: 'wind', value: 14, color: 'var(--brand-2)' },
  { key: 'hydrogen', value: 4, color: 'var(--violet)' },
  { key: 'storage', value: 2, color: 'var(--muted)' },
];

export const mixLabels = {
  oilgas: L('Oil and gas', 'النفط والغاز'),
  solar: L('Solar', 'الشمس'),
  wind: L('Wind', 'الرياح'),
  hydrogen: L('Hydrogen', 'الهيدروجين'),
  storage: L('Storage', 'التخزين'),
};

export const offices = [
  { city: L('Rotterdam', 'روتردام'), role: L('Group headquarters', 'المقر الرئيسي'), address: L('Avora House, 12 Harbour Quay, 3011 Rotterdam, Netherlands', 'أفورا هاوس، 12 هاربر كواي، 3011 روتردام، هولندا'), phone: '+31 10 555 0100' },
  { city: L('London', 'لندن'), role: L('Upstream and trading', 'المنبع والتداول'), address: L('8 Meridian Court, London EC2N 4AY, United Kingdom', '8 ميريديان كورت، لندن EC2N 4AY، المملكة المتحدة'), phone: '+44 20 7946 0800' },
  { city: L('Singapore', 'سنغافورة'), role: L('Asia Pacific', 'آسيا والمحيط الهادئ'), address: L('Level 21, 6 Marina Boulevard, Singapore 018981', 'الطابق 21، 6 مارينا بوليفارد، سنغافورة 018981'), phone: '+65 6812 4400' },
  { city: L('Madrid', 'مدريد'), role: L('Renewables', 'الطاقة المتجددة'), address: L('Calle de la Energía 40, 28004 Madrid, Spain', 'شارع الطاقة 40، 28004 مدريد، إسبانيا'), phone: '+34 91 555 2200' },
];

export const values = [
  { title: L('Safety is the licence to operate', 'السلامة شرط العمل'), text: L('Every decision starts with the people who will carry it out.', 'كل قرار يبدأ بالأشخاص الذين سينفذونه.') },
  { title: L('Own the outcome', 'المسؤولية عن النتيجة'), text: L('We take responsibility end to end, not just for our part.', 'نتحمل المسؤولية من البداية إلى النهاية، لا لجزئنا فقط.') },
  { title: L('Move with discipline', 'التقدم بانضباط'), text: L('Capital, carbon and time are all constrained. We treat them that way.', 'رأس المال والكربون والوقت كلها محدودة، ونتعامل معها كذلك.') },
  { title: L('Stay curious', 'الفضول المستمر'), text: L('New basins, new molecules, new markets. Curiosity keeps us relevant.', 'أحواض جديدة وجزيئات جديدة وأسواق جديدة. الفضول يبقينا في الصدارة.') },
];

export const leadership = [
  { role: L('Chief Executive Officer', 'الرئيس التنفيذي'), area: L('Group', 'المجموعة'), note: L('Joined the industry in 1998; previously led upstream operations across three continents.', 'بدأ العمل في القطاع عام 1998 وقاد سابقاً عمليات المنبع في ثلاث قارات.') },
  { role: L('Chief Financial Officer', 'المدير المالي'), area: L('Finance', 'المالية'), note: L('Leads capital allocation, investor relations and the group funding plan.', 'يقود تخصيص رأس المال وعلاقات المستثمرين وخطة تمويل المجموعة.') },
  { role: L('Chief Operating Officer', 'مدير العمليات'), area: L('Operations', 'العمليات'), note: L('Accountable for production, refining and renewables delivery.', 'مسؤول عن الإنتاج والتكرير وتنفيذ مشاريع المتجددة.') },
  { role: L('Chief Sustainability Officer', 'مسؤول الاستدامة'), area: L('Sustainability', 'الاستدامة'), note: L('Owns the transition pathway, emissions reporting and climate risk.', 'مسؤول عن مسار التحول وتقارير الانبعاثات ومخاطر المناخ.') },
  { role: L('General Counsel', 'المستشار العام'), area: L('Legal', 'القانونية'), note: L('Oversees governance, compliance and contracting.', 'يشرف على الحوكمة والالتزام والعقود.') },
  { role: L('Chief People Officer', 'مسؤول الموارد البشرية'), area: L('People', 'الأشخاص'), note: L('Builds the workforce plan for the energy transition.', 'يبني خطة القوى العاملة لتحول الطاقة.') },
];
