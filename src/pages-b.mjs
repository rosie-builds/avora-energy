// Page bodies: operations, projects, sustainability.
import { ui, L, sites, projects, emissions, mix, mixLabels } from './data.mjs';
import { t, esc, img, arrow, page, phero, sectionHead, projectCard, ctaBand, statusBadge } from './ui.mjs';
import { emissionsChart, mixBars, worldMap } from './viz.mjs';
const P = (href, lang) => (lang === 'ar' ? (href === '/' ? '/ar/' : '/ar' + href) : href);

const segLabel = (seg, lang) => t(ui[seg] || ui.upstream, lang);

export function operations(lang) {
  const data = sites.map((s) => ({
    id: s.id,
    name: t(s.name, lang),
    country: t(s.country, lang),
    sea: t(s.sea, lang),
    type: t(s.type, lang),
    capacity: t(s.capacity, lang),
    desc: t(s.desc, lang),
    segment: s.segment,
    segmentLabel: segLabel(s.segment, lang),
    statusLabel: t(s.status === 'operating' ? ui.operating : s.status === 'construction' ? ui.construction : ui.development, lang),
    href: P('/projects', lang) + (projects.find((p) => p.segment === s.segment) ? '#' : ''),
  }));
  const body = `
${phero({ lang, href: '/operations', kicker: L('Operations', 'العمليات'), title: L('Fourteen sites, one operating system', 'أربعة عشر موقعاً ومنظومة تشغيل واحدة'), sub: L('Filter by business, then select a site to see what it produces, where it sits and what stage it is at.', 'صفِّ حسب النشاط، ثم اختر موقعاً لترى ما ينتجه وأين يقع وفي أي مرحلة.'), image: 'refining-hero', stats: [[L('Sites', 'المواقع'), '14'], [L('Countries', 'الدول'), '34'], [L('Refineries', 'المصافي'), '3'], [L('Renewables', 'متجددة'), '6.4 GW']], crumbs: [] })}

<section class="section">
  <div class="wrap">
    ${worldMap(lang, { filterChips: true })}
    <p class="small" style="margin-top:1rem">${t(ui.illustrativeLong, lang)}</p>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    ${sectionHead(lang, L('Site register', 'سجل المواقع'), L('Every operating site, in one table', 'كل موقع تشغيلي في جدول واحد'))}
    <div class="tablewrap reveal"><table>
      <thead><tr><th>${t(L('Site', 'الموقع'), lang)}</th><th>${t(L('Country', 'الدولة'), lang)}</th><th>${t(ui.segment, lang)}</th><th>${t(ui.capacity, lang)}</th><th>${t(ui.status, lang)}</th></tr></thead>
      <tbody>${sites.map((s) => `<tr><td><b>${t(s.name, lang)}</b></td><td>${t(s.country, lang)}</td><td>${segLabel(s.segment, lang)}</td><td class="mono">${t(s.capacity, lang)}</td><td>${statusBadge(s.status, lang)}</td></tr>`).join('')}</tbody>
    </table></div>
  </div>
</section>

${ctaBand(lang, L('Every site runs to the same safety rules.', 'كل موقع يعمل بقواعد السلامة نفسها.'), L('Life-saving rules, process safety barriers and contractor management apply everywhere we operate.', 'قواعد منقذة للحياة وحواجز سلامة العمليات وإدارة المقاولين تُطبَّق في كل مكان نعمل فيه.'), ['/hse', L('How we manage HSE', 'كيف ندير السلامة')], ['/projects', L('See projects', 'المشاريع')], 'hse')}
<script type="application/json" id="sites-data">${JSON.stringify(data)}</script>
`;
  return page({ lang, href: '/operations', active: 'operations', title: L('Operations map', 'خريطة العمليات'), description: L('Explore Avora operating sites across upstream, refining, renewables and low carbon.', 'استكشف مواقع أفورا في المنبع والتكرير والطاقة المتجددة والطاقة منخفضة الكربون.'), body, og: 'refining-hero' });
}

export function projectsPage(lang) {
  const body = `
${phero({ lang, href: '/projects', kicker: L('Projects', 'المشاريع'), title: L('What we are building', 'ما نبنيه'), sub: L('Six developments that carry the next phase of the group: tie-backs, solar, wind, hydrogen, refinery decarbonisation and carbon storage.', 'ستة مشاريع تحمل المرحلة التالية للمجموعة: ربط حقول، وشمس، ورياح، وهيدروجين، وإزالة كربون المصافي، وتخزين الكربون.'), image: 'proj-solar', stats: [[L('In construction', 'تحت الإنشاء'), '4'], [L('Investment', 'الاستثمار'), '$7.9 bn'], [L('Countries', 'الدول'), '6']], crumbs: [] })}

<section class="section">
  <div class="wrap">
    <div class="chips" data-filter-group="#projects-grid" data-empty="#projects-empty" role="group" aria-label="${t(ui.filterBy, lang)}" style="margin-bottom:1.4rem">
      <button class="chip" data-filter="all" aria-pressed="true">${t(ui.allSegments, lang)}</button>
      <button class="chip" data-filter="upstream" aria-pressed="false">${t(ui.upstream, lang)}</button>
      <button class="chip" data-filter="refining" aria-pressed="false">${t(ui.refining, lang)}</button>
      <button class="chip" data-filter="renewables" aria-pressed="false">${t(ui.renewables, lang)}</button>
      <button class="chip" data-filter="lowcarbon" aria-pressed="false">${t(ui.lowcarbon, lang)}</button>
    </div>
    <div class="grid grid--3" id="projects-grid">${projects.map((p, i) => projectCard(lang, p, i % 3)).join('')}</div>
    <p class="small js-empty" id="projects-empty" style="display:none;margin-top:1.4rem">${t(ui.noResults, lang)}</p>
  </div>
</section>

${ctaBand(lang, L('Suppliers: the projects run on your work too.', 'الموردون: مشاريعنا تعتمد على عملكم أيضاً.'), L('Register your company for upcoming tenders in construction, drilling, logistics and digital.', 'سجّل شركتك للمناقصات القادمة في الإنشاء والحفر واللوجستيات والرقمنة.'), ['/suppliers', L('Supplier registration', 'تسجيل الموردين')], null, 'refining-hero')}
`;
  return page({ lang, href: '/projects', active: 'projects', title: L('Projects', 'المشاريع'), description: L('Avora project portfolio: upstream tie-backs, solar and wind, hydrogen, refining decarbonisation and CCUS.', 'محفظة مشاريع أفورا: ربط الحقول، والشمس والرياح، والهيدروجين، وإزالة كربون التكرير، واحتجاز الكربون.'), body, og: 'proj-solar' });
}

export function projectDetail(lang, p) {
  const related = projects.filter((x) => x.slug !== p.slug).slice(0, 3);
  const body = `
${phero({ lang, href: '/projects/' + p.slug, kicker: t(ui[p.segment], lang), title: p.name, sub: p.summary, image: p.image, stats: [[t(ui.location, lang), t(p.location, lang)], [t(ui.capacity, lang), t(p.capacity, lang)], [t(ui.investment, lang), t(p.investment, lang)]], crumbs: [['/projects', L('Projects', 'المشاريع')]] })}

<section class="section">
  <div class="wrap">
    <div class="split" style="align-items:start">
      <div class="reveal">
        <span class="kicker">${lang === 'ar' ? 'نظرة عامة' : 'Overview'}</span>
        <h2 class="h2" style="margin-top:.7rem">${lang === 'ar' ? 'ما الذي يجعله مشروعاً نبنيه بهذه الطريقة' : 'Why we are building it this way'}</h2>
        ${p.body.map((par) => `<p class="lede" style="margin-top:1rem">${t(par, lang)}</p>`).join('')}
        <div class="grid grid--3" style="margin-top:1.8rem">
          ${p.highlights.map((h, i) => `<div class="card reveal" data-delay="${i}"><div class="card__title h4">${t(h.title, lang)}</div><p class="card__text">${t(h.text, lang)}</p></div>`).join('')}
        </div>
      </div>
      <aside class="reveal" data-delay="1">
        <div class="card" style="gap:.9rem">
          <span class="badge"><span class="badge__dot"></span>${t(p.status === 'operating' ? ui.operating : p.status === 'construction' ? ui.construction : ui.development, lang)}</span>
          <dl class="kv" style="display:grid;grid-template-columns:auto 1fr;gap:.6rem 1rem;font-size:.9rem;margin:0">
            ${p.facts.map((f) => `<dt style="color:var(--muted)">${t(f.k, lang)}</dt><dd style="margin:0;font-weight:600">${t(f.v, lang)}</dd>`).join('')}
          </dl>
          <a class="btn btn--primary btn--sm" href="${P('/contact', lang)}">${lang === 'ar' ? 'استفسار عن المشروع' : 'Enquire about this project'} ${arrow}</a>
        </div>
        <div class="card" style="margin-top:16px;padding:0;overflow:hidden">
          <img src="${img(p.image)}" alt="${esc(t(p.name, lang))}" loading="lazy" width="800" height="500">
        </div>
      </aside>
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    ${sectionHead(lang, L('Milestones', 'المحطات'), L('How the project gets delivered', 'كيف يُنفَّذ المشروع'))}
    <div class="timeline reveal">
      ${p.timeline.map((s) => `<div class="timeline__item"><div class="timeline__year">${s.year}</div><div class="timeline__body"><h4>${t(s.title, lang)}</h4><p>${t(s.text, lang)}</p></div></div>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead(lang, L('More projects', 'مشاريع أخرى'), L('Other things we are building', 'أشياء أخرى ننفّذها'), null, ['/projects', L('All projects', 'كل المشاريع')])}
    <div class="grid grid--3">${related.map((x, i) => projectCard(lang, x, i)).join('')}</div>
  </div>
</section>

${ctaBand(lang, L('Want the technical detail?', 'تريد التفاصيل الفنية؟'), L('Project teams publish a short information pack for each development on request.', 'فرق المشاريع توفّر حزمة معلومات مختصرة لكل مشروع عند الطلب.'), ['/contact', L('Request the pack', 'اطلب الحزمة')], ['/investors', L('Investor centre', 'مركز المستثمرين')], p.image)}
`;
  return page({ lang, href: '/projects/' + p.slug, active: 'projects', title: p.name, description: p.summary, body, og: p.image });
}

export function sustainability(lang) {
  const body = `
${phero({ lang, href: '/sustainability', kicker: L('Sustainability', 'الاستدامة'), title: L('Net zero operations by 2040, with the receipts', 'صافي صفر في العمليات بحلول 2040، مع الأدلة'), sub: L('Our pathway is measured, reported twice a year and tied to how the group allocates capital. Every number on this page is illustrative of a fictional company.', 'مسارنا مقيس ويُبلغ عنه مرتين سنوياً ومرتبط بكيفية تخصيص المجموعة لرأس المال. كل رقم في هذه الصفحة توضيحي لشركة خيالية.'), image: 'sustainability', stats: [[L('Baseline 2019', 'خط الأساس 2019'), '42 Mt'], [L('Today', 'اليوم'), '36.2 Mt'], [L('Target 2040', 'هدف 2040'), '0 Mt']], crumbs: [] })}

<section class="section">
  <div class="wrap">
    <div class="grid grid--2" style="align-items:start">
      <div class="reveal">${emissionsChart(lang, { id: 'page', height: 340 })}</div>
      <div class="reveal" data-delay="1">
        <span class="kicker">${lang === 'ar' ? 'المسار' : 'The pathway'}</span>
        <h2 class="h2" style="margin-top:.7rem">${lang === 'ar' ? 'أربع أدوات، وأرقام واضحة.' : 'Four levers, explicit numbers.'}</h2>
        <p class="lede" style="margin-top:1rem">${lang === 'ar' ? 'الانبعاثات التشغيلية هي ما نتحكم به مباشرة. هدفنا خفضها 100% بحلول 2040، مع محطات مرحلية ملزمة في 2030 و2035.' : 'Operational emissions are what we control directly. Our target is a 100% reduction by 2040, with binding interim milestones in 2030 and 2035.'}</p>
        <div class="grid grid--2" style="margin-top:1.4rem">
          ${[
            [L('Electrification', 'الكهربة'), '38%', L('Process heat moves from gas to renewable electricity.', 'حرارة العمليات تنتقل من الغاز إلى الكهرباء المتجددة.')],
            [L('Carbon capture', 'احتجاز الكربون'), '31%', L('Point-source capture at refineries and gas plants.', 'احتجاز من المصادر في المصافي ومعامل الغاز.')],
            [L('Methane', 'الميثان'), '19%', L('Zero routine flaring and leak detection across all sites.', 'تصفير الحرق الروتيني وكشف التسريبات في كل المواقع.')],
            [L('Portfolio', 'المحفظة'), '12%', L('Higher-cost, higher-carbon barrels leave the portfolio.', 'البراميل الأعلى تكلفة وكربوناً تخرج من المحفظة.')],
          ]
            .map((c) => `<div class="card"><b class="mono" style="font-family:var(--font-display);font-size:1.6rem">${c[1]}</b><div class="card__title h4">${t(c[0], lang)}</div><p class="card__text">${t(c[2], lang)}</p></div>`)
            .join('')}
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="wrap">
    ${sectionHead(lang, L('Targets', 'الأهداف'), L('What we have committed to', 'ما التزمنا به'))}
    <div class="tablewrap reveal"><table>
      <thead><tr><th>${t(L('Measure', 'المؤشر'), lang)}</th><th>${t(L('Baseline', 'خط الأساس'), lang)}</th><th>${t(L('2026', '2026'), lang)}</th><th>${t(L('Target', 'الهدف'), lang)}</th><th>${t(L('Date', 'التاريخ'), lang)}</th></tr></thead>
      <tbody>
        ${[
          [L('Scope 1 & 2 emissions', 'انبعاثات النطاق 1 و2'), '42.0 Mt', '36.2 Mt', 'Net zero', '2040'],
          [L('Methane intensity', 'كثافة الميثان'), '0.31%', '0.12%', '< 0.05%', '2030'],
          [L('Routine flaring', 'الحرق الروتيني'), '1.8 Mt', '0.4 Mt', 'Zero', '2030'],
          [L('Renewable capacity', 'الطاقة المتجددة'), '0.4 GW', '6.4 GW', '20 GW', '2035'],
          [L('Freshwater withdrawal', 'سحب المياه العذبة'), '100%', '68%', '-40%', '2030'],
        ]
          .map((r) => `<tr><td><b>${t(r[0], lang)}</b></td><td class="mono">${r[1]}</td><td class="mono">${r[2]}</td><td class="mono">${r[3]}</td><td class="mono">${r[4]}</td></tr>`)
          .join('')}
      </tbody>
    </table></div>
    <p class="small" style="margin-top:.8rem">${t(ui.illustrativeLong, lang)}</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="split">
      <div class="reveal">
        <span class="kicker">${lang === 'ar' ? 'الحوكمة' : 'Governance'}</span>
        <h2 class="h2" style="margin-top:.7rem">${lang === 'ar' ? 'من يتابع هذا فعلاً' : 'Who actually tracks this'}</h2>
        <p class="lede" style="margin-top:1rem">${lang === 'ar' ? 'لجنة الاستدامة في المجلس تراجع الأداء كل ربع. المخاطر المناخية مُدمجة في إطار المخاطر المؤسسية، وترتبط مكافآت الإدارة التنفيذية بأهداف الانبعاثات.' : 'The board sustainability committee reviews performance quarterly. Climate risk sits inside the enterprise risk framework, and executive incentives are tied to emissions targets.'}</p>
        <div class="accordion" style="margin-top:1.4rem">
          ${[
            [L('How we count emissions', 'كيف نحسب الانبعاثات'), L('We report scope 1 and 2 using the operational control approach, with third-party assurance of the group inventory.', 'نبلغ عن النطاقين 1 و2 بمنهج التحكم التشغيلي، مع تحقق طرف ثالث على جرد المجموعة.')],
            [L('What is excluded', 'ما هو مستبعد'), L('Scope 3 categories are reported separately and are not part of the 2040 operational target.', 'تُبلغ فئات النطاق 3 بشكل منفصل وليست جزءاً من هدف العمليات 2040.')],
            [L('How the pathway is funded', 'كيف يُموَّل المسار'), L('Transition capital is ring-fenced at 35% of group capex, reviewed annually by the board.', 'رأس مال التحول مخصص بنسبة 35% من إنفاق المجموعة، ويُراجع سنوياً من المجلس.')],
          ]
            .map((a) => `<div class="acc"><button class="acc__btn" type="button" aria-expanded="false">${t(a[0], lang)}<i></i></button><div class="acc__panel"><div><p>${t(a[1], lang)}</p></div></div></div>`)
            .join('')}
        </div>
      </div>
      <div class="reveal" data-delay="1">${mixBars(lang)}</div>
    </div>
  </div>
</section>

${ctaBand(lang, L('Read the full pathway document.', 'اقرأ وثيقة المسار كاملة.'), L('The transition pathway sets out assumptions, milestones and the capital plan behind them.', 'مسار التحول يوضح الافتراضات والمحطات وخطة رأس المال.'), ['/investors', L('Download reports', 'تنزيل التقارير')], ['/hse', L('Health & safety', 'الصحة والسلامة')], 'sustainability')}
`;
  return page({ lang, href: '/sustainability', active: 'sustainability', title: L('Sustainability', 'الاستدامة'), description: L('Avora emissions pathway, targets and governance on the route to net zero operations by 2040.', 'مسار انبعاثات أفورا وأهدافها وحوكمتها في الطريق إلى صافي صفر بحلول 2040.'), body, og: 'sustainability' });
}
