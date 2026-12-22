// Page bodies: HSE, investors, suppliers, newsroom, careers, contact.
import { ui, L, news, roles, reports, offices } from './data.mjs';
import { t, esc, img, arrow, page, phero, sectionHead, newsCard, ctaBand, statusBadge } from './ui.mjs';
const P = (href, lang) => (lang === 'ar' ? (href === '/' ? '/ar/' : '/ar' + href) : href);
const fmtDate = (d, lang) => new Date(d).toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export function hse(lang) {
  const body = `
${phero({ lang, href: '/hse', kicker: L('Health, safety & environment', 'الصحة والسلامة والبيئة'), title: L('Nobody gets hurt, nothing gets spilled', 'لا أحد يُصاب، ولا شيء يُسكب'), sub: L('Safety is the first item on every agenda and the last question at every handover. We report the numbers that hurt, not only the ones that flatter.', 'السلامة أول بند في كل جدول أعمال وآخر سؤال في كل تسليم. ننشر الأرقام الصعبة، لا المُجمّلة فقط.'), image: 'hse', stats: [[L('TRIR', 'معدل الإصابات'), '0.21'], [L('Process safety events', 'أحداث سلامة العمليات'), '2'], [L('Life-saving rules', 'قواعد منقذة للحياة'), '9']], crumbs: [] })}

<section class="section"><div class="wrap">
  ${sectionHead(lang, L('Performance', 'الأداء'), L('The numbers we hold ourselves to', 'الأرقام التي نحاسب أنفسنا بها'))}
  <div class="grid grid--4">
    ${[
      [L('Total recordable injury rate', 'معدل الإصابات المسجلة'), '0.21', L('Per 200,000 hours worked', 'لكل 200,000 ساعة عمل')],
      [L('Lost time injuries', 'إصابات فقدان الوقت'), '7', L('Twelve months to date', 'خلال اثني عشر شهراً')],
      [L('Tier 1 process safety events', 'أحداث سلامة العمليات من المستوى 1'), '2', L('Both at refining sites', 'كلاهما في مواقع التكرير')],
      [L('Spills over one barrel', 'التسريبات فوق برميل واحد'), '4', L('All contained on site', 'جميعها محتواة داخل الموقع')],
    ].map((c, i) => `<div class="stat reveal" data-delay="${i}"><b class="mono">${c[1]}</b><span>${t(c[0], lang)}</span><small>${t(c[2], lang)}</small></div>`).join('')}
  </div>
  <p class="small" style="margin-top:1rem">${t(ui.illustrativeLong, lang)}</p>
</div></section>

<section class="section section--alt"><div class="wrap">
  ${sectionHead(lang, L('How we manage risk', 'كيف ندير المخاطر'), L('Three layers that have to work together', 'ثلاث طبقات يجب أن تعمل معاً'))}
  <div class="grid grid--3">
    ${[
      [L('Personal safety', 'السلامة الشخصية'), L('Nine life-saving rules, daily toolbox talks, and stop-work authority for every worker on every site.', 'تسع قواعد منقذة للحياة، ولقاءات سلامة يومية، وصلاحية إيقاف العمل لكل عامل في كل موقع.')],
      [L('Process safety', 'سلامة العمليات'), L('Barrier management, permit-to-work and independent verification of safety-critical equipment.', 'إدارة الحواجز، وتصاريح العمل، والتحقق المستقل من المعدات الحرجة للسلامة.')],
      [L('Contractor safety', 'سلامة المقاولين'), L('Contractors are held to the same rules and the same reporting, with joint audits on major projects.', 'المقاولون ملتزمون بالقواعد والتقارير نفسها، مع تدقيق مشترك في المشاريع الكبرى.')],
    ].map((c, i) => `<div class="card reveal" data-delay="${i}"><div class="card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v6c0 4.2-2.9 7.5-7 9-4.1-1.5-7-4.8-7-9V6l7-3Z"/></svg></div><div class="card__title h4">${t(c[0], lang)}</div><p class="card__text">${t(c[1], lang)}</p></div>`).join('')}
  </div>
</div></section>

<section class="section"><div class="wrap">
  <div class="split">
    <div class="reveal">
      <span class="kicker">${lang === 'ar' ? 'قواعدنا' : 'Our rules'}</span>
      <h2 class="h2" style="margin-top:.7rem">${lang === 'ar' ? 'القواعد التسع المنقذة للحياة' : 'The nine life-saving rules'}</h2>
      <div class="accordion" style="margin-top:1.4rem">
        ${[
          [L('Work with a valid permit', 'العمل بتصريح ساري'), L('No task starts without the right permit, isolation and gas test.', 'لا تبدأ أي مهمة دون تصريح صحيح وعزل واختبار غاز.')],
          [L('Protect yourself against a fall', 'الحماية من السقوط'), L('Fall protection is worn above two metres, every time.', 'تُستخدم معدات الحماية من السقوط فوق مترين، في كل مرة.')],
          [L('Obtain authorisation before overriding safety controls', 'الحصول على تصريح قبل تجاوز ضوابط السلامة'), L('Overrides are logged, time-limited and reviewed.', 'التجاوزات تُسجّل ومحدودة زمنياً وتُراجع.')],
          [L('No alcohol or drugs', 'لا كحول ولا مخدرات'), L('Random testing applies to everyone, including visitors.', 'الفحص العشوائي يشمل الجميع، بما في ذلك الزوار.')],
          [L('Use the right equipment', 'استخدام المعدات الصحيحة'), L('Inspect before use; defective equipment is removed from service.', 'الفحص قبل الاستخدام؛ المعدات المعيبة تُسحب من الخدمة.')],
        ].map((a, i) => `<div class="acc${i === 0 ? ' is-open' : ''}"><button class="acc__btn" type="button" aria-expanded="${i === 0}">${t(a[0], lang)}<i></i></button><div class="acc__panel"><div><p>${t(a[1], lang)}</p></div></div></div>`).join('')}
      </div>
    </div>
    <div class="reveal" data-delay="1"><div class="card" style="padding:0;overflow:hidden;border-radius:var(--r-xl)"><img src="${img('hse')}" alt="" loading="lazy" width="1200" height="800"></div></div>
  </div>
</div></section>

${ctaBand(lang, L('See something unsafe? Stop it.', 'رأيت شيئاً غير آمن؟ أوقفه.'), L('Every worker, contractor and visitor can stop a job. No one is penalised for stopping work.', 'كل عامل ومقاول وزائر يمكنه إيقاف العمل. لا يُعاقب أحد على إيقاف العمل.'), ['/careers', L('Work with us', 'اعمل معنا')], ['/contact', L('HSE enquiries', 'استفسارات السلامة')], 'hse')}
`;
  return page({ lang, href: '/hse', active: 'hse', title: L('Health, safety & environment', 'الصحة والسلامة والبيئة'), description: L('Avora safety performance, life-saving rules and how process and contractor safety are managed.', 'أداء السلامة في أفورا وقواعدها المنقذة للحياة وإدارة سلامة العمليات والمقاولين.'), body, og: 'hse' });
}

export function investors(lang) {
  const body = `
${phero({ lang, href: '/investors', kicker: L('Investors', 'المستثمرون'), title: L('Capital, returns and a plan you can read', 'رأس المال والعوائد وخطة يمكن قراءتها'), sub: L('Reports, results calendar and share information for a fictional company: the structure is real, the numbers are illustrative.', 'تقارير وتقويم نتائج ومعلومات سهم لشركة خيالية: الهيكل حقيقي والأرقام توضيحية.'), image: 'about-hero', stats: [[L('Ticker', 'الرمز'), 'AVR'], [L('Revenue', 'الإيرادات'), '$48.6 bn'], [L('Capex', 'الإنفاق الرأسمالي'), '$9.1 bn']], crumbs: [] })}

<section class="section"><div class="wrap">
  <div class="grid grid--3" style="align-items:start">
    <div class="card reveal" style="grid-column:span 2;gap:1rem">
      <span class="kicker">${t(ui.shareInfo, lang)}</span>
      <div style="display:flex;flex-wrap:wrap;gap:2rem;align-items:flex-end">
        <div><b class="mono" style="font-family:var(--font-display);font-size:2.6rem;letter-spacing:-.03em">AVR 148.60</b><div class="small">${lang === 'ar' ? 'سعر توضيحي · +1.2% اليوم' : 'Illustrative price · +1.2% today'}</div></div>
        <div class="grid grid--3" style="flex:1;min-width:280px;gap:12px">
          ${[[L('Market cap', 'القيمة السوقية'), '$62.4 bn'], [L('Shares in issue', 'الأسهم المصدرة'), '420 m'], [L('Dividend yield', 'عائد التوزيع'), '3.4%'], [L('Free float', 'الأسهم الحرة'), '88%'], [L('Listing', 'الإدراج'), 'AVRX'], [L('Year high / low', 'أعلى/أدنى سعر'), '156 / 121']].map((c) => `<div><div class="small">${t(c[0], lang)}</div><b class="mono">${c[1]}</b></div>`).join('')}
        </div>
      </div>
      <p class="small">${t(ui.illustrativeLong, lang)}</p>
    </div>
    <div class="card reveal" data-delay="1">
      <span class="kicker">${lang === 'ar' ? 'التقويم' : 'Calendar'}</span>
      <div class="timeline" style="margin-top:.6rem">
        ${[['12 Feb 2027', L('Full year results', 'نتائج العام الكامل')], ['30 Apr 2027', L('Q1 trading update', 'تحديث الربع الأول')], ['24 Jul 2027', L('Half year results', 'نتائج النصف الأول')], ['14 Nov 2027', L('Q3 trading update', 'تحديث الربع الثالث')]].map((c) => `<div class="timeline__item" style="grid-template-columns:1fr;padding:.7rem 0"><div class="timeline__body"><h4 style="font-size:.94rem">${t(c[1], lang)}</h4><p class="mono">${c[0]}</p></div></div>`).join('')}
      </div>
    </div>
  </div>
</div></section>

<section class="section section--alt"><div class="wrap">
  ${sectionHead(lang, L('Reports', 'التقارير'), L('Download the detail', 'نزّل التفاصيل'), L('Short, readable PDFs. Each one is generated for this demonstration and contains illustrative content only.', 'ملفات PDF مختصرة وسهلة القراءة. كل ملف أُنشئ لهذا العرض ويحتوي محتوى توضيحياً فقط.'))}
  <div class="grid grid--4">
    ${reports.map((r, i) => `<a class="card reveal" data-delay="${i}" href="${r.file}" download>
      <div class="card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h4M10 13h5M10 17h5"/></svg></div>
      <span class="badge badge--muted">${t(r.kind, lang)} · ${r.year}</span>
      <div class="card__title h4">${t(r.title, lang)}</div>
      <div class="card__link">${t(ui.download, lang)} PDF · ${r.size} ${arrow}</div>
    </a>`).join('')}
  </div>
</div></section>

<section class="section"><div class="wrap">
  <div class="split">
    <div class="reveal">
      <span class="kicker">${lang === 'ar' ? 'الاستثمار' : 'The case'}</span>
      <h2 class="h2" style="margin-top:.7rem">${lang === 'ar' ? 'لماذا يهم ترتيب المحفظة' : 'Why the portfolio order matters'}</h2>
      <p class="lede" style="margin-top:1rem">${lang === 'ar' ? 'نبني المتجددة بأرباح المنبع، ونخفض كربون التكرير بالاستثمار في أصوله القائمة. هذا التسلسل هو ما يجعل التحول قابلاً للتمويل دون بيع الأصول المنتجة.' : 'We build renewables with upstream cash flow, and cut refining carbon by investing in the assets we already own. That sequencing is what makes the transition fundable without selling producing assets.'}</p>
      <div class="grid grid--3" style="margin-top:1.4rem">
        ${[[L('Transition capex', 'إنفاق التحول'), '35%'], [L('Unit cost', 'تكلفة الوحدة'), '$8.4/boe'], [L('Net debt / EBITDA', 'الدين الصافي/EBITDA'), '1.1x']].map((c) => `<div class="stat"><b class="mono" style="font-size:1.5rem">${c[1]}</b><span>${t(c[0], lang)}</span></div>`).join('')}
      </div>
    </div>
    <div class="reveal" data-delay="1">
      <div class="card">
        <span class="kicker" id="investors">${lang === 'ar' ? 'علاقات المستثمرين' : 'Investor relations'}</span>
        <p class="card__text">${lang === 'ar' ? 'للاستفسارات المتعلقة بالتقارير والاجتماعات والبيانات المالية.' : 'For questions about reports, results presentations and financial calendar.'}</p>
        <a class="card__link" href="mailto:investors@avora-energy.example">investors@avora-energy.example ${arrow}</a>
        <a class="card__link" href="${P('/contact', lang)}#investors">${lang === 'ar' ? 'كل جهات الاتصال' : 'All contacts'} ${arrow}</a>
      </div>
      <div class="card" style="margin-top:16px">
        <span class="kicker">${lang === 'ar' ? 'تنبيه' : 'Note'}</span>
        <p class="card__text">${t(L('Avora is a fictional company. Nothing here is an offer of securities, investment advice or a real share price.', 'أفورا شركة خيالية. لا شيء هنا يُعد عرضاً لأوراق مالية أو نصيحة استثمارية أو سعر سهم حقيقي.'), lang)}</p>
      </div>
    </div>
  </div>
</div></section>

${ctaBand(lang, L('Questions from analysts and investors.', 'أسئلة المحللين والمستثمرين.'), L('The investor relations desk answers within two working days.', 'مكتب علاقات المستثمرين يجيب خلال يومي عمل.'), ['/contact', L('Contact IR', 'تواصل مع علاقات المستثمرين')], ['/sustainability', L('Sustainability', 'الاستدامة')], 'about-hero')}
`;
  return page({ lang, href: '/investors', active: 'investors', title: L('Investor centre', 'مركز المستثمرين'), description: L('Avora investor centre: reports, results calendar, share information and the investment case.', 'مركز مستثمري أفورا: التقارير وتقويم النتائج ومعلومات السهم وفرصة الاستثمار.'), body, og: 'about-hero' });
}

export function suppliers(lang) {
  const body = `
${phero({ lang, href: '/suppliers', kicker: L('Suppliers', 'الموردون'), title: L('We buy from companies that work like us', 'نشتري من شركات تعمل كما نعمل'), sub: L('Safety, labour standards, anti-bribery and carbon reporting are conditions of doing business, not preferences.', 'السلامة ومعايير العمل ومكافحة الرشوة والإبلاغ عن الكربون شروط للتعامل، لا تفضيلات.'), image: 'refining-hero', stats: [[L('Active suppliers', 'موردون نشطون'), '3,900'], [L('Spend', 'الإنفاق'), '$7.2 bn'], [L('Payment terms', 'شروط السداد'), '45 days']], crumbs: [] })}

<section class="section"><div class="wrap">
  ${sectionHead(lang, L('What we buy', 'ما نشتريه'), L('Four categories carry most of our spend', 'أربع فئات تحمل معظم إنفاقنا'))}
  <div class="grid grid--4">
    ${[
      [L('Engineering & construction', 'الهندسة والإنشاء'), L('Fabrication, installation, commissioning and maintenance across assets.', 'التصنيع والتركيب والتشغيل والصيانة في الأصول.')],
      [L('Drilling & wells', 'الحفر والآبار'), L('Rigs, services, tubulars and well intervention.', 'الحفارات والخدمات والأنابيب وتدخلات الآبار.')],
      [L('Logistics & marine', 'اللوجستيات والبحرية'), L('Vessels, aviation, freight forwarding and warehousing.', 'السفن والطيران والشحن والتخزين.')],
      [L('Digital & professional', 'الرقمنة والمهنية'), L('Software, data services, engineering consultancies and audit.', 'البرمجيات وخدمات البيانات والاستشارات الهندسية والتدقيق.')],
    ].map((c, i) => `<div class="card reveal" data-delay="${i}"><div class="card__title h4">${t(c[0], lang)}</div><p class="card__text">${t(c[1], lang)}</p></div>`).join('')}
  </div>
</div></section>

<section class="section section--alt"><div class="wrap">
  <div class="split">
    <div class="reveal">
      <span class="kicker">${lang === 'ar' ? 'التسجيل' : 'Registration'}</span>
      <h2 class="h2" style="margin-top:.7rem">${lang === 'ar' ? 'سجّل شركتك' : 'Register your company'}</h2>
      <p class="lede" style="margin-top:.9rem">${t(ui.formNote, lang)}</p>
      <form class="form" data-demo-form style="margin-top:1.4rem" novalidate>
        <div class="form__success" role="status">${t(ui.sentSupplier, lang)}</div>
        <div class="form__fields" style="display:grid;gap:1rem">
          <div class="form__row">
            <div class="field"><label for="s-company">${t(L('Company name', 'اسم الشركة'), lang)}</label><input class="input" id="s-company" name="company" required></div>
            <div class="field"><label for="s-country">${t(L('Country', 'الدولة'), lang)}</label><input class="input" id="s-country" name="country" required></div>
          </div>
          <div class="form__row">
            <div class="field"><label for="s-name">${t(L('Contact name', 'اسم المسؤول'), lang)}</label><input class="input" id="s-name" name="name" required></div>
            <div class="field"><label for="s-email">${t(L('Work email', 'البريد الإلكتروني للعمل'), lang)}</label><input class="input" id="s-email" type="email" name="email" required></div>
          </div>
          <div class="field"><label for="s-cat">${t(L('Category', 'الفئة'), lang)}</label>
            <select class="select" id="s-cat" name="category">
              <option>${t(L('Engineering & construction', 'الهندسة والإنشاء'), lang)}</option>
              <option>${t(L('Drilling & wells', 'الحفر والآبار'), lang)}</option>
              <option>${t(L('Logistics & marine', 'اللوجستيات والبحرية'), lang)}</option>
              <option>${t(L('Digital & professional', 'الرقمنة والمهنية'), lang)}</option>
            </select>
          </div>
          <div class="field"><label for="s-about">${t(L('What you supply', 'ما توفره شركتك'), lang)}</label><textarea class="textarea" id="s-about" name="about"></textarea></div>
          <label class="check"><input type="checkbox" required> ${t(L('We accept the supplier code of conduct.', 'نقبل مدونة سلوك الموردين.'), lang)}</label>
          <button class="btn btn--primary" type="submit">${t(ui.submit, lang)} ${arrow}</button>
        </div>
      </form>
    </div>
    <div class="reveal" data-delay="1">
      <div class="card">
        <span class="kicker">${lang === 'ar' ? 'ما نطلبه' : 'What we require'}</span>
        <ul style="display:grid;gap:.7rem;margin-top:.6rem">
          ${[
            L('HSE management system with leading indicators', 'نظام إدارة للسلامة والصحة مع مؤشرات استباقية'),
            L('Labour standards and right-to-work verification', 'معايير العمل والتحقق من حق العمل'),
            L('Anti-bribery policy and conflict-of-interest disclosure', 'سياسة مكافحة الرشوة والإفصاح عن تضارب المصالح'),
            L('Product carbon footprint for energy-intensive goods', 'بصمة كربونية للمنتجات كثيفة الطاقة'),
            L('Cyber security baseline for data-handling suppliers', 'حد أدنى للأمن السيبراني لموردي البيانات'),
          ].map((x) => `<li style="display:flex;gap:.6rem;align-items:flex-start;font-size:.92rem"><span style="color:var(--brand)">${arrow}</span>${t(x, lang)}</li>`).join('')}
        </ul>
      </div>
      <div class="card" style="margin-top:16px" id="suppliers">
        <span class="kicker">${lang === 'ar' ? 'التواصل' : 'Contact'}</span>
        <p class="card__text">${lang === 'ar' ? 'لفريق المشتريات والتأهيل.' : 'For the procurement and qualification team.'}</p>
        <a class="card__link" href="mailto:suppliers@avora-energy.example">suppliers@avora-energy.example ${arrow}</a>
      </div>
    </div>
  </div>
</div></section>

${ctaBand(lang, L('Payment terms and prompt payment.', 'شروط السداد والدفع في الموعد.'), L('We pay on 45-day terms and publish our payment performance twice a year.', 'ندفع خلال 45 يوماً وننشر أداء السداد مرتين سنوياً.'), ['/contact', L('Ask procurement', 'اسأل المشتريات')], null, 'refining-hero')}
`;
  return page({ lang, href: '/suppliers', active: 'suppliers', title: L('Suppliers', 'الموردون'), description: L('Supplier standards, categories and registration for Avora Energy Group.', 'معايير الموردين وفئات التوريد والتسجيل في مجموعة أفورا.'), body, og: 'refining-hero' });
}

export function newsroom(lang) {
  const body = `
${phero({ lang, href: '/newsroom', kicker: L('Newsroom', 'الأخبار'), title: L('What the group is saying', 'ما تقوله المجموعة'), sub: L('Announcements, project milestones and reporting updates. All content is fictional and illustrative.', 'إعلانات ومحطات مشاريع وتحديثات تقارير. كل المحتوى خيالي وتوضيحي.'), image: 'careers', stats: [], crumbs: [] })}
<section class="section"><div class="wrap">
  <div class="chips" data-filter-group="#news-grid" data-empty="#news-empty" role="group" aria-label="${t(ui.filterBy, lang)}" style="margin-bottom:1.4rem">
    <button class="chip" data-filter="all" aria-pressed="true">${t(ui.allSegments, lang)}</button>
    <button class="chip" data-filter="upstream" aria-pressed="false">${t(ui.upstream, lang)}</button>
    <button class="chip" data-filter="renewables" aria-pressed="false">${t(ui.renewables, lang)}</button>
    <button class="chip" data-filter="refining" aria-pressed="false">${t(ui.refining, lang)}</button>
    <button class="chip" data-filter="sustainability" aria-pressed="false">${t(L('Sustainability', 'الاستدامة'), lang)}</button>
    <button class="chip" data-filter="careers" aria-pressed="false">${t(L('Careers', 'الوظائف'), lang)}</button>
  </div>
  <div class="grid grid--3" id="news-grid">
    ${news.map((n, i) => newsCard(lang, n, i % 3).replace('class="card card--media reveal"', `class="card card--media reveal" data-tags="${(n.category.en || '').toLowerCase()}"`)).join('')}
  </div>
  <p class="small js-empty" id="news-empty" style="display:none;margin-top:1.4rem">${t(ui.noResults, lang)}</p>
</div></section>
${ctaBand(lang, L('Media enquiries', 'استفسارات الإعلام'), L('Our press office answers within one working day.', 'مكتبنا الصحفي يجيب خلال يوم عمل واحد.'), ['/contact', L('Press contacts', 'جهات اتصال الصحافة')], null, 'careers')}
`;
  return page({ lang, href: '/newsroom', active: 'newsroom', title: L('Newsroom', 'الأخبار'), description: L('Avora newsroom: announcements, project milestones and reporting updates.', 'أخبار أفورا: إعلانات ومحطات مشاريع وتحديثات تقارير.'), body, og: 'careers' });
}

export function newsArticle(lang, n) {
  const others = news.filter((x) => x.slug !== n.slug).slice(0, 3);
  const body = `
${phero({ lang, href: '/news/' + n.slug, kicker: n.category, title: n.title, sub: n.excerpt, image: n.image, stats: [], crumbs: [['/newsroom', L('Newsroom', 'الأخبار')]] })}
<section class="section"><div class="wrap" style="max-width:900px">
  <div class="breadcrumb" style="margin-bottom:1.4rem"><time datetime="${n.date}">${fmtDate(n.date, lang)}</time> <span>·</span> ${t(n.category, lang)}</div>
  ${n.body.map((p) => `<p class="lede" style="margin-bottom:1.1rem">${t(p, lang)}</p>`).join('')}
  <p class="small" style="margin-top:2rem">${t(ui.illustrativeLong, lang)}</p>
  <div style="margin-top:2rem"><a class="btn btn--ghost" href="${P('/newsroom', lang)}">${lang === 'ar' ? 'كل الأخبار' : 'All news'} ${arrow}</a></div>
</div></section>
<section class="section section--alt"><div class="wrap">${sectionHead(lang, L('More', 'المزيد'), L('Other announcements', 'إعلانات أخرى'))}<div class="grid grid--3">${others.map((x, i) => newsCard(lang, x, i)).join('')}</div></div></section>
`;
  return page({ lang, href: '/news/' + n.slug, active: 'newsroom', title: n.title, description: n.excerpt, body, og: n.image });
}

export function careers(lang) {
  const body = `
${phero({ lang, href: '/careers', kicker: L('Careers', 'الوظائف'), title: L('Real assets. Real responsibility.', 'أصول حقيقية ومسؤولية حقيقية.'), sub: L('You will not be a small part of a large machine. Our teams are small enough that your decisions reach the asset.', 'لن تكون جزءاً صغيراً في آلة كبيرة. فرقنا صغيرة بما يكفي لتصل قراراتك إلى الأصل.'), image: 'careers', stats: [[L('People', 'الموظفون'), '21,400'], [L('Countries', 'الدول'), '34'], [L('Graduate places', 'مقاعد الخريجين'), '40']], crumbs: [] })}
<section class="section"><div class="wrap">
  ${sectionHead(lang, L('Why here', 'لماذا هنا'), L('What we offer that is hard to find', 'ما نقدمه ويصعب إيجاده'))}
  <div class="grid grid--4">
    ${[
      [L('Ownership early', 'مسؤولية مبكرة'), L('Engineers run their own units within two years, not five.', 'المهندسون يديرون وحداتهم خلال عامين لا خمسة.')],
      [L('Two careers in one', 'مساران في شركة واحدة'), L('Move between oil and gas, refining and renewables without changing employer.', 'انتقل بين النفط والغاز والتكرير والمتجددة دون تغيير صاحب العمل.')],
      [L('Learning budget', 'ميزانية تعلم'), L('A personal budget for chartership, degrees and technical training.', 'ميزانية شخصية للاعتماد المهني والدرجات والتدريب التقني.')],
      [L('Rotation', 'التنقل'), L('Short-term assignments across sites and countries.', 'مهام قصيرة بين المواقع والدول.')],
    ].map((c, i) => `<div class="card reveal" data-delay="${i}"><div class="card__title h4">${t(c[0], lang)}</div><p class="card__text">${t(c[1], lang)}</p></div>`).join('')}
  </div>
</div></section>
<section class="section section--alt"><div class="wrap">
  ${sectionHead(lang, L('Open roles', 'الوظائف المتاحة'), L('Six roles open right now', 'ست وظائف متاحة الآن'), L('Demo listings: the apply links open an email draft and nothing is submitted.', 'إعلانات توضيحية: روابط التقديم تفتح رسالة بريد ولا يُرسل شيء.'))}
  <div class="accordion">
    ${roles.map((r, i) => `<div class="acc${i === 0 ? ' is-open' : ''}">
      <button class="acc__btn" type="button" aria-expanded="${i === 0}">
        <span style="display:flex;flex-direction:column;gap:.2rem;text-align:start"><span>${t(r.title, lang)}</span><span class="small" style="font-weight:500">${t(r.location, lang)} · ${t(r.team, lang)} · ${t(r.type, lang)}</span></span><i></i>
      </button>
      <div class="acc__panel"><div><p>${t(r.desc, lang)}</p>
        <p style="padding:0 1.2rem 1.15rem"><a class="btn btn--sm btn--primary" href="mailto:careers@avora-energy.example?subject=${encodeURIComponent(t(r.title, 'en'))}">${t(ui.apply, lang)} ${arrow}</a></p>
      </div></div>
    </div>`).join('')}
  </div>
</div></section>
<section class="section"><div class="wrap">
  ${sectionHead(lang, L('Hiring process', 'عملية التوظيف'), L('Four steps, about three weeks', 'أربع خطوات في نحو ثلاثة أسابيع'))}
  <div class="grid grid--4">
    ${[[L('Application', 'التقديم'), L('A CV and three short questions. No cover letter.', 'سيرة ذاتية وثلاثة أسئلة قصيرة. دون خطاب تعريفي.')], [L('Conversation', 'مقابلة'), L('Thirty minutes with the hiring manager.', 'ثلاثون دقيقة مع مدير التوظيف.')], [L('Assessment', 'التقييم'), L('A technical exercise based on a real asset problem.', 'تمرين تقني مبني على مشكلة أصل حقيقي.')], [L('Offer', 'العرض'), L('Decision within five working days.', 'قرار خلال خمسة أيام عمل.')]].map((c, i) => `<div class="card reveal" data-delay="${i}"><span class="card__num">0${i + 1}</span><div class="card__title h4">${t(c[0], lang)}</div><p class="card__text">${t(c[1], lang)}</p></div>`).join('')}
  </div>
</div></section>
${ctaBand(lang, L('Graduate programme 2027', 'برنامج الخريجين 2027'), L('Forty places across engineering, trading, digital and sustainability. Applications close 31 January 2027.', 'أربعون مقعداً في الهندسة والتداول والرقمنة والاستدامة. يُغلق التقديم 31 يناير 2027.'), ['/contact', L('Ask about the programme', 'اسأل عن البرنامج')], null, 'careers')}
`;
  return page({ lang, href: '/careers', active: 'careers', title: L('Careers', 'الوظائف'), description: L('Careers at Avora Energy Group: open roles, graduate programme and hiring process.', 'الوظائف في مجموعة أفورا: الوظائف المتاحة وبرنامج الخريجين وعملية التوظيف.'), body, og: 'careers' });
}

export function contact(lang) {
  const body = `
${phero({ lang, href: '/contact', kicker: L('Contact', 'التواصل'), title: L('Talk to the right team', 'تحدّث إلى الفريق المناسب'), sub: L('Pick the desk that fits your question, or send one message and we will route it.', 'اختر المكتب المناسب لسؤالك، أو أرسل رسالة واحدة وسنوجّهها.'), image: 'about-hero', stats: [], crumbs: [] })}
<section class="section"><div class="wrap">
  <div class="split" style="align-items:start">
    <div class="reveal">
      <span class="kicker">${lang === 'ar' ? 'أرسل رسالة' : 'Send a message'}</span>
      <h2 class="h2" style="margin-top:.7rem">${lang === 'ar' ? 'نقرأ كل رسالة' : 'We read every message'}</h2>
      <p class="lede" style="margin-top:.9rem">${t(ui.formNote, lang)}</p>
      <form class="form" data-demo-form style="margin-top:1.4rem" novalidate>
        <div class="form__success" role="status">${t(ui.sent, lang)}</div>
        <div class="form__fields" style="display:grid;gap:1rem">
          <div class="form__row">
            <div class="field"><label for="c-name">${t(L('Full name', 'الاسم الكامل'), lang)}</label><input class="input" id="c-name" required></div>
            <div class="field"><label for="c-email">${t(L('Email', 'البريد الإلكتروني'), lang)}</label><input class="input" id="c-email" type="email" required></div>
          </div>
          <div class="field"><label for="c-topic">${t(L('Topic', 'الموضوع'), lang)}</label>
            <select class="select" id="c-topic">
              <option>${t(L('General enquiry', 'استفسار عام'), lang)}</option>
              <option>${t(L('Investor relations', 'علاقات المستثمرين'), lang)}</option>
              <option>${t(L('Media', 'الإعلام'), lang)}</option>
              <option>${t(L('Suppliers', 'الموردون'), lang)}</option>
              <option>${t(L('Careers', 'الوظائف'), lang)}</option>
            </select>
          </div>
          <div class="field"><label for="c-msg">${t(L('Message', 'الرسالة'), lang)}</label><textarea class="textarea" id="c-msg" required></textarea></div>
          <button class="btn btn--primary" type="submit">${t(ui.submit, lang)} ${arrow}</button>
        </div>
      </form>
    </div>
    <div class="reveal" data-delay="1">
      <div class="grid" style="gap:12px">
        ${offices.map((o) => `<div class="card"><div style="display:flex;justify-content:space-between;gap:1rem"><div class="card__title h4">${t(o.city, lang)}</div><span class="badge badge--muted">${t(o.role, lang)}</span></div><p class="card__text">${t(o.address, lang)}</p><a class="card__link" href="tel:${o.phone.replace(/\s/g, '')}">${o.phone}</a></div>`).join('')}
      </div>
      <div class="card" style="margin-top:12px" id="media">
        <span class="kicker">${lang === 'ar' ? 'الإعلام' : 'Media'}</span>
        <a class="card__link" href="mailto:press@avora-energy.example">press@avora-energy.example ${arrow}</a>
      </div>
    </div>
  </div>
</div></section>
`;
  return page({ lang, href: '/contact', active: null, title: L('Contact', 'التواصل'), description: L('Contact Avora Energy Group offices, media, investor relations and suppliers.', 'تواصل مع مكاتب مجموعة أفورا والإعلام وعلاقات المستثمرين والموردين.'), body, og: 'about-hero' });
}
