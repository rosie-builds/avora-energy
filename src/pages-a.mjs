// Page bodies: home, about, upstream, refining, renewables.
import { brand, ui, L, segments, metrics, projects, news, sites, values, leadership, emissions, mix, mixLabels } from './data.mjs';
import { t, esc, img, arrow, page, phero, sectionHead, projectCard, newsCard, ctaBand, statusBadge } from './ui.mjs';
import { emissionsChart, mixBars } from './viz.mjs';
const P = (href, lang) => (lang === 'ar' ? (href === '/' ? '/ar/' : '/ar' + href) : href);

const statStrip = (lang) => `<section class="section--tight"><div class="wrap"><div class="grid grid--4">
  ${metrics
    .map(
      (m, i) => `<div class="stat reveal" data-delay="${i}">
      <b><span data-count="${m.value}" data-decimals="${String(m.value).includes('.') ? 1 : 0}">0</span>${m.suffix}</b>
      <span>${t(m.label, lang)}</span>
      <small>${t(m.note, lang)}</small>
    </div>`
    )
    .join('')}
</div></div></section>`;

export function home(lang) {
  const body = `
<section class="hero">
  <div class="hero__media"><img src="${img('hero-home')}" alt="" width="1600" height="900" fetchpriority="high"></div>
  <div class="hero__scrim"></div>
  <div class="hero__inner">
    <span class="hero__eyebrow"><i></i>${lang === 'ar' ? 'مجموعة طاقة عالمية · منذ 1998' : 'Global energy group · since 1998'}</span>
    <h1 class="display hero__title">${lang === 'ar' ? 'طاقة تُحرّك العالم إلى الأمام.' : 'Energy that moves the world forward.'}</h1>
    <p class="hero__sub">${lang === 'ar' ? 'نستكشف ونكرّر ونبني مصادر الطاقة التي يحتاجها العالم اليوم، ونستثمر في التي سيحتاجها غداً.' : 'We explore, refine and build the energy the world needs today — and invest in the energy it will need tomorrow.'}</p>
    <div class="hero__cta">
      <a class="btn btn--primary" href="${P('/operations', lang)}">${lang === 'ar' ? 'استكشف عملياتنا' : 'Explore our operations'} ${arrow}</a>
      <a class="btn btn--ghost" style="--btn-fg:#fff;border-color:rgba(255,255,255,.45)" href="${P('/sustainability', lang)}">${lang === 'ar' ? 'مسار التحول' : 'Our transition pathway'}</a>
    </div>
    <div class="hero__meta">
      <div><b class="mono">1.8</b><span>${lang === 'ar' ? 'مليون برميل مكافئ/يوم' : 'mboe/d production'}</span></div>
      <div><b class="mono">6.4 GW</b><span>${lang === 'ar' ? 'طاقة متجددة تشغيلية' : 'renewables operating'}</span></div>
      <div><b class="mono">34</b><span>${lang === 'ar' ? 'دولة حول العالم' : 'countries'}</span></div>
      <div><b class="mono">2040</b><span>${lang === 'ar' ? 'هدف صافي الصفر' : 'net zero target'}</span></div>
    </div>
  </div>
  <div class="hero__scroll" aria-hidden="true"><span>${lang === 'ar' ? 'مرّر' : 'Scroll'}</span><i></i></div>
</section>

<div class="marquee" aria-hidden="true"><div class="marquee__track">
  ${[...Array(2)]
    .map(
      () =>
        `<span class="marquee__item">${lang === 'ar' ? 'المنبع' : 'Upstream'}<i></i></span><span class="marquee__item">${lang === 'ar' ? 'التكرير والكيماويات' : 'Refining & chemicals'}<i></i></span><span class="marquee__item">${lang === 'ar' ? 'الطاقة المتجددة' : 'Renewables'}<i></i></span><span class="marquee__item">${lang === 'ar' ? 'الهيدروجين' : 'Hydrogen'}<i></i></span><span class="marquee__item">${lang === 'ar' ? 'احتجاز الكربون' : 'Carbon capture'}<i></i></span><span class="marquee__item">${lang === 'ar' ? 'التداول' : 'Trading'}<i></i></span>`
    )
    .join('')}
</div></div>

${statStrip(lang)}

<section class="section">
  <div class="wrap">
    ${sectionHead(lang, L('What we do', 'ما نفعله'), L('Three businesses, one operating standard', 'ثلاثة أنشطة ومعيار تشغيل واحد'), L('Each business runs its own assets, and all of them share the same expectations on safety, cost and carbon.', 'كل نشاط يدير أصوله، وكلها تتشارك التوقعات نفسها في السلامة والتكلفة والكربون.'), ['/about', L('About the group', 'عن المجموعة')])}
    <div class="pillars">
      ${Object.values(segments)
        .map(
          (s, i) => `<a class="pillar reveal" data-delay="${i}" href="${P(s.href, lang)}">
        <img src="${img(s.image)}" alt="" loading="lazy" width="900" height="1100">
        <span class="pillar__body">
          <span class="kicker" style="color:rgba(255,255,255,.85)">${t(s.kicker, lang)}</span>
          <span class="h3">${t(s.title, lang)}</span>
          <p>${t(s.summary, lang)}</p>
          <span class="pillar__go">${t(ui.explore, lang)} ${arrow}</span>
        </span>
      </a>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <div class="split">
      <div class="reveal">
        <span class="kicker">${lang === 'ar' ? 'الحضور العالمي' : 'Global footprint'}</span>
        <h2 class="h2" style="margin-top:.7rem">${lang === 'ar' ? 'أصول في 34 دولة، يديرها فريق واحد.' : 'Assets in 34 countries, run by one team.'}</h2>
        <p class="lede" style="margin-top:1rem">${lang === 'ar' ? 'من بحر الشمال إلى خليج المكسيك، ومن صحارى السعودية إلى سواحل البرازيل — مواقع تُدار بمعيار واحد وتقارير موحدة.' : 'From the North Sea to the Gulf of Mexico, from the Saudi desert to the Brazilian coast — sites run to one standard and one set of reports.'}</p>
        <div class="grid grid--2" style="margin-top:1.6rem">
          ${[
            [L('Operating sites', 'مواقع تشغيلية'), '14'],
            [L('Employees', 'موظف'), '21,400'],
            [L('Refinery capacity', 'طاقة التكرير'), '710 kb/d'],
            [L('Renewables pipeline', 'مشاريع متجددة'), '9.2 GW'],
          ]
            .map((s) => `<div class="stat"><b class="mono">${s[1]}</b><span>${t(s[0], lang)}</span></div>`)
            .join('')}
        </div>
        <a class="btn btn--primary" style="margin-top:1.6rem" href="${P('/operations', lang)}">${lang === 'ar' ? 'افتح خريطة العمليات' : 'Open the operations map'} ${arrow}</a>
      </div>
      <div class="reveal" data-delay="1">
        <div class="card" style="padding:clamp(20px,2.4vw,32px);gap:1rem">
          <span class="kicker">${lang === 'ar' ? 'لمحة عن العمليات' : 'Operations at a glance'}</span>
          ${sites
            .slice(0, 6)
            .map(
              (s) => `<div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.7rem 0;border-bottom:1px solid var(--line)">
            <span><b style="font-weight:600">${t(s.name, lang)}</b><br><span class="small">${t(s.country, lang)} · ${t(s.type, lang)}</span></span>
            <span class="small mono" style="white-space:nowrap">${t(s.capacity, lang)}</span>
          </div>`
            )
            .join('')}
          <a class="card__link" href="${P('/operations', lang)}">${lang === 'ar' ? 'كل المواقع' : 'All sites'} ${arrow}</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead(lang, L('Sustainability', 'الاستدامة'), L('A charted route to net zero operations by 2040', 'مسار موثّق لصافي صفر في العمليات بحلول 2040'), L('Four levers carry the plan: electrification, carbon capture, methane abatement and portfolio change.', 'أربع أدوات تحمل الخطة: الكهربة، واحتجاز الكربون، وخفض الميثان، وتغيير المحفظة.'), ['/sustainability', L('The pathway', 'المسار')])}
    <div class="grid grid--2" style="align-items:start">
      <div class="reveal">${emissionsChart(lang, { id: 'home', height: 280, compact: true })}</div>
      <div class="grid" style="gap:12px">
        ${[
          [L('Electrification', 'الكهربة'), L('Powering process heat from renewable electricity instead of gas.', 'تشغيل حرارة العمليات بالكهرباء المتجددة بدل الغاز.'), '38%'],
          [L('Carbon capture', 'احتجاز الكربون'), L('Capturing and storing CO₂ from our largest point sources.', 'احتجاز وتخزين CO₂ من أكبر مصادرنا.'), '31%'],
          [L('Methane', 'الميثان'), L('Zero routine flaring and continuous leak detection.', 'تصفير الحرق الروتيني والكشف المستمر عن التسريبات.'), '19%'],
          [L('Portfolio', 'المحفظة'), L('Growing renewables and retiring the highest-cost barrels.', 'تنمية المتجددة وسحب أعلى البراميل تكلفة.'), '12%'],
        ]
          .map(
            (c, i) => `<div class="card reveal" data-delay="${i}" style="flex-direction:row;align-items:center;gap:1rem">
          <div style="flex:1"><div class="card__title h4">${t(c[0], lang)}</div><p class="card__text">${t(c[1], lang)}</p></div>
          <b class="mono" style="font-family:var(--font-display);font-size:1.2rem">${c[2]}</b>
        </div>`
          )
          .join('')}
      </div>
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    ${sectionHead(lang, L('Projects', 'المشاريع'), L('What we are building now', 'ما نبنيه الآن'), null, ['/projects', L('All projects', 'كل المشاريع')])}
    <div class="grid grid--3">${projects.slice(0, 3).map((p, i) => projectCard(lang, p, i)).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead(lang, L('Newsroom', 'الأخبار'), L('Latest from the group', 'أحدث أخبار المجموعة'), null, ['/newsroom', L('All news', 'كل الأخبار')])}
    <div class="grid grid--3">${news.slice(0, 3).map((n, i) => newsCard(lang, n, i)).join('')}</div>
  </div>
</section>

${ctaBand(lang, L('Energy careers, built on real assets.', 'وظائف في الطاقة قائمة على أصول حقيقية.'), L('Engineers, traders, geoscientists and digital teams working across 34 countries.', 'مهندسون وتجار وجيولوجيون وفرق رقمية يعملون في 34 دولة.'), ['/careers', L('See open roles', 'الوظائف المتاحة')], ['/contact', L('Talk to us', 'تواصل معنا')], 'careers')}
`;
  return page({
    lang,
    href: '/',
    active: null,
    title: L('Energy that moves the world forward', 'طاقة تُحرّك العالم إلى الأمام'),
    description: L('Avora Energy Group: upstream oil and gas, refining and renewables, with a charted pathway to net zero operations by 2040.', 'مجموعة أفورا للطاقة: المنبع والتكرير والطاقة المتجددة، مع مسار موثّق لصافي صفر في العمليات بحلول 2040.'),
    body,
    og: 'hero-home',
    jsonld: { '@context': 'https://schema.org', '@type': 'Organization', name: 'Avora Energy Group', url: 'https://avora-energy.vercel.app', description: 'Fictional energy group used for a design demonstration.' },
  });
}

export function about(lang) {
  const body = `
${phero({ lang, href: '/about', kicker: L('Group', 'المجموعة'), title: L('One group, three businesses, one standard', 'مجموعة واحدة، ثلاثة أنشطة، معيار واحد'), sub: L('Avora was formed in 1998 to run oil and gas assets with a longer view. Today the same teams run refineries and renewable projects across 34 countries.', 'تأسست أفورا عام 1998 لإدارة أصول النفط والغاز بنظرة أطول. اليوم تدير الفرق نفسها مصافٍ ومشاريع متجددة في 34 دولة.'), image: 'about-hero', stats: [[L('Founded', 'التأسيس'), '1998'], [L('Countries', 'الدول'), '34'], [L('People', 'الموظفون'), '21,400'], [L('Sites', 'المواقع'), '14']], crumbs: [] })}

<section class="section">
  <div class="wrap">
    <div class="split">
      <div class="reveal">
        <span class="kicker">${lang === 'ar' ? 'غرضنا' : 'Our purpose'}</span>
        <h2 class="h2" style="margin-top:.7rem">${lang === 'ar' ? 'نوفّر الطاقة التي يعتمد عليها الناس، بطريقة يمكن الدفاع عنها.' : 'We supply energy people depend on, in a way we can defend.'}</h2>
        <p class="lede" style="margin-top:1rem">${lang === 'ar' ? 'هذا يعني إنتاجاً آمناً، وتكلفة منضبطة، وانبعاثات أقل كل عام. لا ندّعي أن التحول سهل، لكننا نفضّل الأرقام القابلة للقياس على الشعارات.' : 'That means safe production, disciplined cost and lower emissions every year. We do not claim the transition is easy, but we prefer measurable numbers to slogans.'}</p>
        <p class="lede" style="margin-top:1rem">${lang === 'ar' ? 'نعمل كشركة واحدة: نفس معايير السلامة في المنصة البحرية والمصفاة ومزرعة الرياح، ونفس الشفافية في التقارير.' : 'We operate as one company: the same safety standards on an offshore platform, in a refinery and at a wind farm, and the same transparency in reporting.'}</p>
      </div>
      <div class="reveal" data-delay="1"><div class="card" style="padding:0;overflow:hidden;border-radius:var(--r-xl)"><img src="${img('upstream-hero')}" alt="" loading="lazy" width="1200" height="800"></div></div>
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    ${sectionHead(lang, L('How we work', 'كيف نعمل'), L('Four things we do not compromise on', 'أربعة أمور لا نساوم عليها'))}
    <div class="grid grid--4">
      ${values.map((v, i) => `<div class="card reveal" data-delay="${i}"><span class="card__num">0${i + 1}</span><div class="card__title h4">${t(v.title, lang)}</div><p class="card__text">${t(v.text, lang)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead(lang, L('Leadership', 'القيادة'), L('The team accountable for delivery', 'الفريق المسؤول عن التنفيذ'), L('Roles and responsibilities, not personalities: this is a demonstration site, so we describe the seats rather than invent named executives.', 'أدوار ومسؤوليات، لا أشخاص: هذا موقع توضيحي، لذا نصف المناصب بدلاً من اختراع أسماء تنفيذيين.'))}
    <div class="grid grid--3">
      ${leadership.map((l, i) => `<div class="card reveal" data-delay="${i % 3}">
        <span class="badge">${t(l.area, lang)}</span>
        <div class="card__title h4">${t(l.role, lang)}</div>
        <p class="card__text">${t(l.note, lang)}</p>
      </div>`).join('')}
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    <div class="split">
      <div class="reveal">
        <span class="kicker">${lang === 'ar' ? 'التاريخ' : 'History'}</span>
        <h2 class="h2" style="margin-top:.7rem">${lang === 'ar' ? 'من أصل واحد إلى ثلاثة أنشطة.' : 'From one asset to three businesses.'}</h2>
        <div class="timeline" style="margin-top:1.4rem">
          ${[
            ['1998', L('Founded', 'التأسيس'), L('Avora is created to operate two mature North Sea fields.', 'تأسست أفورا لتشغيل حقلين ناضجين في بحر الشمال.')],
            ['2006', L('First refinery', 'أول مصفاة'), L('Marlowe refinery joins the group in Rotterdam.', 'انضمت مصفاة مارلو إلى المجموعة في روتردام.')],
            ['2014', L('Deepwater', 'المياه العميقة'), L('Marlin Deep starts production in the Gulf of Mexico.', 'بدء الإنتاج في مارلين ديب بخليج المكسيك.')],
            ['2019', L('Baseline year', 'سنة الأساس'), L('Group emissions baseline set at 42 Mt CO₂e.', 'تحديد خط أساس الانبعاثات عند 42 مليون طن.')],
            ['2022', L('Renewables at scale', 'متجددة على نطاق واسع'), L('Al Siraj solar park and Tamarind wind enter operation.', 'دخول حديقة السراج الشمسية ورياح تاماريند الخدمة.')],
            ['2026', L('Transition pathway', 'مسار التحول'), L('Net zero by 2040 pathway published with annual milestones.', 'نشر مسار صافي الصفر 2040 مع محطات سنوية.')],
          ]
            .map((r) => `<div class="timeline__item"><div class="timeline__year">${r[0]}</div><div class="timeline__body"><h4>${t(r[1], lang)}</h4><p>${t(r[2], lang)}</p></div></div>`)
            .join('')}
        </div>
      </div>
      <div class="reveal" data-delay="1">
        ${mixBars(lang)}
        <div class="card" style="margin-top:16px">
          <span class="kicker">${lang === 'ar' ? 'الحوكمة' : 'Governance'}</span>
          <p class="card__text">${lang === 'ar' ? 'مجلس إدارة من ستة أعضاء، ولجان للتدقيق والمخاطر والاستدامة والمكافآت. تُراجع المخاطر المناخية مرتين سنوياً.' : 'A six-member board with audit, risk, sustainability and remuneration committees. Climate risk is reviewed twice a year.'}</p>
        </div>
      </div>
    </div>
  </div>
</section>

${ctaBand(lang, L('Read the detail behind the numbers.', 'اقرأ التفاصيل خلف الأرقام.'), L('Our reports set out performance, targets and the assumptions behind them.', 'تقاريرنا توضح الأداء والأهداف والافتراضات خلفها.'), ['/investors', L('Investor centre', 'مركز المستثمرين')], ['/sustainability', L('Sustainability', 'الاستدامة')], 'about-hero')}
`;
  return page({ lang, href: '/about', active: 'group', title: L('About the group', 'عن المجموعة'), description: L('How Avora Energy Group is organised, governed and run.', 'كيف تُنظَّم مجموعة أفورا وتُدار.'), body, og: 'about-hero' });
}

function businessPage(lang, key, extra) {
  const s = segments[key];
  const related = projects.filter((p) => p.segment === key || (key === 'upstream' && p.segment === 'upstream'));
  const body = `
${phero({ lang, href: s.href, kicker: s.kicker, title: s.title, sub: s.summary, image: s.image, stats: s.stats.map((x) => [x.k, x.v]), crumbs: [[s.href, s.kicker]] })}
${statStrip(lang)}
${extra(lang)}
${related.length ? `<section class="section section--alt"><div class="wrap">${sectionHead(lang, L('Projects', 'المشاريع'), L('Building in this business', 'ما نبنيه في هذا النشاط'), null, ['/projects', L('All projects', 'كل المشاريع')])}<div class="grid grid--3">${related.slice(0, 3).map((p, i) => projectCard(lang, p, i)).join('')}</div></div></section>` : ''}
${ctaBand(lang, L('Talk to the team that runs these assets.', 'تحدّث إلى الفريق الذي يدير هذه الأصول.'), L('Technical, commercial and supplier enquiries all reach the same operating teams.', 'الاستفسارات الفنية والتجارية واستفسارات الموردين تصل إلى فرق التشغيل نفسها.'), ['/contact', L('Contact us', 'اتصل بنا')], ['/suppliers', L('Work with us', 'اعمل معنا')], s.image)}
`;
  return page({ lang, href: s.href, active: s.key, title: s.kicker, description: s.summary, body, og: s.image });
}

export const upstream = (lang) =>
  businessPage(lang, 'upstream', (l) => `
<section class="section"><div class="wrap">
  ${sectionHead(l, L('Capabilities', 'القدرات'), L('What we do across the value chain', 'ما نفعله عبر سلسلة القيمة'))}
  <div class="grid grid--4">
    ${[
      [L('Exploration', 'الاستكشاف'), L('Basin screening, seismic interpretation and appraisal drilling focused on low-cost, low-carbon barrels.', 'تقييم الأحواض وتفسير السيزميك وحفر التقييم مع التركيز على براميل منخفضة التكلفة والكربون.')],
      [L('Development', 'التطوير'), L('Tie-backs and brownfield projects that reuse existing infrastructure wherever possible.', 'مشاريع ربط وتطوير حقول قائمة تعيد استخدام البنية القائمة حيثما أمكن.')],
      [L('Production', 'الإنتاج'), L('Operated and non-operated assets with real-time surveillance and digital twins.', 'أصول مُدارة وغير مُدارة مع مراقبة فورية وتوائم رقمية.')],
      [L('Decommissioning', 'الإخراج من الخدمة'), L('Late-life planning that starts at first oil, not at shutdown.', 'تخطيط نهاية العمر يبدأ مع أول إنتاج، لا عند الإغلاق.')],
    ]
      .map((c, i) => `<div class="card reveal" data-delay="${i}"><div class="card__title h4">${t(c[0], l)}</div><p class="card__text">${t(c[1], l)}</p></div>`)
      .join('')}
  </div>
</div></section>

<section class="section section--alt"><div class="wrap">
  ${sectionHead(l, L('Operating assets', 'الأصول التشغيلية'), L('Where the barrels come from', 'من أين تأتي البراميل'))}
  <div class="tablewrap reveal"><table>
    <thead><tr><th>${t(L('Asset', 'الأصل'), l)}</th><th>${t(L('Country', 'الدولة'), l)}</th><th>${t(L('Type', 'النوع'), l)}</th><th>${t(ui.capacity, l)}</th><th>${t(ui.status, l)}</th></tr></thead>
    <tbody>
      ${sites.filter((x) => x.segment === 'upstream').map((x) => `<tr><td><b>${t(x.name, l)}</b></td><td>${t(x.country, l)}</td><td>${t(x.type, l)}</td><td class="mono">${t(x.capacity, l)}</td><td>${statusBadge(x.status, l)}</td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="small" style="margin-top:.8rem">${t(ui.illustrativeLong, l)}</p>
</div></section>

<section class="section"><div class="wrap">
  <div class="split">
    <div class="reveal">
      <span class="kicker">${l === 'ar' ? 'الكربون' : 'Carbon'}</span>
      <h2 class="h2" style="margin-top:.7rem">${l === 'ar' ? 'كل برميل يجب أن يحمل كربوناً أقل.' : 'Every barrel has to carry less carbon.'}</h2>
      <p class="lede" style="margin-top:1rem">${l === 'ar' ? 'نقيس كثافة الانبعاثات لكل برميل، ونربط مكافآت التشغيل بها. المشاريع الجديدة لا تُعتمد إذا تجاوزت 12 كغ مكافئ CO₂ للبرميل.' : 'We measure emissions intensity per barrel and link operating incentives to it. New projects are not sanctioned above 12 kg CO₂e per barrel.'}</p>
      <div class="grid grid--2" style="margin-top:1.4rem">
        ${[[L('Emissions intensity', 'كثافة الانبعاثات'), '8.9 kg/boe'], [L('Routine flaring', 'الحرق الروتيني'), '0 by 2030'], [L('Methane intensity', 'كثافة الميثان'), '0.12%'], [L('Power from shore', 'كهرباء من الشاطئ'), '64%']].map((c) => `<div class="stat"><b class="mono" style="font-size:1.5rem">${c[1]}</b><span>${t(c[0], l)}</span></div>`).join('')}
      </div>
    </div>
    <div class="reveal" data-delay="1"><div class="card" style="padding:0;overflow:hidden;border-radius:var(--r-xl)"><img src="${img('proj-kestrel')}" alt="" loading="lazy" width="1200" height="800"></div></div>
  </div>
</div></section>`);

export const refining = (lang) =>
  businessPage(lang, 'refining', (l) => `
<section class="section"><div class="wrap">
  ${sectionHead(l, L('The system', 'المنظومة'), L('From crude to the products people buy', 'من الخام إلى المنتجات التي يشتريها الناس'))}
  <div class="grid grid--4">
    ${[
      [L('Crude selection', 'اختيار الخام'), L('A flexible slate of medium and heavy grades, optimised weekly against product cracks.', 'مزيج مرن من الدرجات المتوسطة والثقيلة يُحسّن أسبوعياً مقابل هوامش المنتجات.')],
      [L('Conversion', 'التحويل'), L('Hydrocracking and FCC units that push more of every barrel into high-value products.', 'وحدات تكسير هيدروجيني وFCC تدفع مزيداً من كل برميل إلى منتجات عالية القيمة.')],
      [L('Petrochemicals', 'البتروكيماويات'), L('Olefins and polymers integrated with refinery feedstock at Delta.', 'أوليفينات وبوليمرات متكاملة مع لقيم المصفاة في دلتا.')],
      [L('Logistics', 'اللوجستيات'), L('Marine terminals, pipelines and rail that reach inland and export markets.', 'محطات بحرية وأنابيب وسكك تصل إلى الأسواق الداخلية والتصديرية.')],
    ]
      .map((c, i) => `<div class="card reveal" data-delay="${i}"><div class="card__title h4">${t(c[0], l)}</div><p class="card__text">${t(c[1], l)}</p></div>`)
      .join('')}
  </div>
</div></section>

<section class="section section--alt"><div class="wrap">
  ${sectionHead(l, L('Refineries', 'المصافي'), L('Three sites, one operating model', 'ثلاثة مواقع ونموذج تشغيل واحد'))}
  <div class="grid grid--3">
    ${sites.filter((x) => x.segment === 'refining').map((x, i) => `<div class="card card--media reveal" data-delay="${i}">
      <span class="card__media"><img src="${img('refining-hero')}" alt="" loading="lazy" width="800" height="500"></span>
      <span class="card__body"><span class="card__meta">${t(x.country, l)}</span><span class="card__title h4">${t(x.name, l)}</span><span class="card__text">${t(x.desc, l)}</span><span class="badge">${t(x.capacity, l)}</span></span>
    </div>`).join('')}
  </div>
</div></section>

<section class="section"><div class="wrap">
  <div class="split split--reverse">
    <div class="reveal">
      <span class="kicker">${l === 'ar' ? 'المنتجات' : 'Products'}</span>
      <h2 class="h2" style="margin-top:.7rem">${l === 'ar' ? 'وقود أنظف، ومواد أساسية، وتوقعات أعلى.' : 'Cleaner fuels, essential materials, higher expectations.'}</h2>
      <p class="lede" style="margin-top:1rem">${l === 'ar' ? 'نستثمر في إزالة الكربون من التكرير نفسه: كهربة السخانات، واحتجاز CO₂، وتحسين كفاءة الطاقة. الهدف خفض 1.1 مليون طن سنوياً من مصفاة واحدة.' : 'We invest in decarbonising refining itself: heater electrification, CO₂ capture and energy efficiency. The target is 1.1 million tonnes a year from a single refinery.'}</p>
      <ul style="display:grid;gap:.6rem;margin-top:1.2rem">
        ${[L('Transport fuels: gasoline, diesel, jet', 'وقود النقل: بنزين وديزل ووقود طائرات'), L('Lubricants and base oils', 'زيوت التزييت والزيوت الأساسية'), L('Olefins and polymers', 'الأوليفينات والبوليمرات'), L('Bitumen and specialty products', 'البيتومين والمنتجات المتخصصة')].map((x) => `<li style="display:flex;gap:.6rem;align-items:flex-start"><span style="color:var(--brand);margin-top:.2rem">${arrow}</span>${t(x, l)}</li>`).join('')}
      </ul>
    </div>
    <div class="reveal" data-delay="1">${mixBars(l)}</div>
  </div>
</div></section>`);

export const renewables = (lang) =>
  businessPage(lang, 'renewables', (l) => `
<section class="section"><div class="wrap">
  ${sectionHead(l, L('Portfolio', 'المحفظة'), L('Four technologies, one grid', 'أربع تقنيات وشبكة واحدة'))}
  <div class="grid grid--4">
    ${[
      [L('Solar', 'الشمس'), L('Utility-scale PV with trackers and storage, built where the resource is strongest.', 'طاقة شمسية على نطاق المرافق بمتتبعات وتخزين، حيث يكون المورد أقوى.')],
      [L('Wind', 'الرياح'), L('Onshore clusters and offshore farms with long-term corporate offtake.', 'عناقيد برية ومزارع بحرية مع شراء مؤسسي طويل الأجل.')],
      [L('Hydrogen', 'الهيدروجين'), L('Green hydrogen for industrial clusters, paired with dedicated renewables.', 'هيدروجين أخضر للمجمعات الصناعية مع طاقة متجددة مخصصة.')],
      [L('Storage', 'التخزين'), L('Grid-scale batteries that firm up output and stabilise local networks.', 'بطاريات على نطاق الشبكة تثبّت الإنتاج وتدعم الشبكات المحلية.')],
    ]
      .map((c, i) => `<div class="card reveal" data-delay="${i}"><div class="card__title h4">${t(c[0], l)}</div><p class="card__text">${t(c[1], l)}</p></div>`)
      .join('')}
  </div>
</div></section>

<section class="section section--alt"><div class="wrap">
  ${sectionHead(l, L('Operating assets', 'الأصول التشغيلية'), L('Where the megawatts come from', 'من أين تأتي الميغاواط'))}
  <div class="tablewrap reveal"><table>
    <thead><tr><th>${t(L('Asset', 'الأصل'), l)}</th><th>${t(L('Country', 'الدولة'), l)}</th><th>${t(L('Technology', 'التقنية'), l)}</th><th>${t(ui.capacity, l)}</th><th>${t(ui.status, l)}</th></tr></thead>
    <tbody>${sites.filter((x) => x.segment === 'renewables' || x.segment === 'lowcarbon').map((x) => `<tr><td><b>${t(x.name, l)}</b></td><td>${t(x.country, l)}</td><td>${t(x.type, l)}</td><td class="mono">${t(x.capacity, l)}</td><td>${statusBadge(x.status, l)}</td></tr>`).join('')}</tbody>
  </table></div>
</div></section>

<section class="section"><div class="wrap">
  <div class="split">
    <div class="reveal"><div class="card" style="padding:0;overflow:hidden;border-radius:var(--r-xl)"><img src="${img('proj-solar')}" alt="" loading="lazy" width="1200" height="800"></div></div>
    <div class="reveal" data-delay="1">
      <span class="kicker">${l === 'ar' ? 'التنفيذ' : 'Delivery'}</span>
      <h2 class="h2" style="margin-top:.7rem">${l === 'ar' ? 'نبني بسرعة، ونشغّل بصرامة.' : 'We build quickly, and operate strictly.'}</h2>
      <p class="lede" style="margin-top:1rem">${l === 'ar' ? 'نستخدم نفس فرق المشاريع التي تبني المنشآت البحرية: مراجعات تصميم صارمة، وإدارة مخاطر، وتسليم على مراحل. ثم ندير الأصول بمؤشرات أداء واضحة.' : 'We use the same project teams that build offshore facilities: hard design reviews, risk management and staged handover. Then we run the assets against clear performance indicators.'}</p>
      <div class="grid grid--2" style="margin-top:1.4rem">
        ${[[L('Operating capacity', 'الطاقة التشغيلية'), '6.4 GW'], [L('Under construction', 'تحت الإنشاء'), '2.3 GW'], [L('Pipeline', 'قيد التطوير'), '9.2 GW'], [L('Availability', 'الجاهزية'), '97.1%']].map((c) => `<div class="stat"><b class="mono" style="font-size:1.5rem">${c[1]}</b><span>${t(c[0], l)}</span></div>`).join('')}
      </div>
    </div>
  </div>
</div></section>`);
