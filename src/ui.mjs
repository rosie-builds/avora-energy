// Layout, header, footer, shared components.
import { brand, nav, ui, L } from './data.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const t = (v, lang) => (v && typeof v === 'object' ? v[lang] || v.en : v);
export const img = (name, ext = 'webp') => `/assets/img/${name}.${ext}`;

export const arrow = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
export const chev = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;

export const logo = `<svg class="brand__mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
  <path d="M20 3.5c6.2 6.4 11 13 11 19.4A11 11 0 0 1 20 34a11 11 0 0 1-11-11.1C9 16.5 13.8 9.9 20 3.5Z" stroke="currentColor" stroke-width="2"/>
  <path d="M20 14.5c2.6 2.9 4.6 5.9 4.6 8.7a4.6 4.6 0 1 1-9.2 0c0-2.8 2-5.8 4.6-8.7Z" fill="currentColor" opacity=".9"/>
</svg>`;

const themeIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/></svg>`;
const burgerIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`;
const closeIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`;

const pathFor = (href, lang) => (lang === 'ar' ? (href === '/' ? '/ar/' : '/ar' + href) : href);
const altFor = (href, lang) => (lang === 'ar' ? (href === '/' ? '/' : href) : (href === '/' ? '/ar/' : '/ar' + href));

export function header(lang, active, href) {
  const mega = nav.find((n) => n.children);
  const links = nav
    .filter((n) => n.key !== 'group')
    .map((n) => {
      if (n.children) {
        return `<div class="nav__item has-mega">
          <a class="nav__link" href="${pathFor(n.href, lang)}" aria-expanded="false"${active === n.key ? ' aria-current="page"' : ''}>${t(n.label, lang)}<span class="nav__caret">${chev}</span></a>
          <div class="mega">
            ${n.children.map((c) => `<a class="mega__card" href="${pathFor(c.href, lang)}">
              <span class="mega__thumb"><img src="${img(c.img)}" alt="" loading="lazy" width="320" height="200"></span>
              <span class="mega__label">${t(c.label, lang)}</span>
              <span class="mega__desc">${t(c.desc, lang)}</span>
            </a>`).join('')}
          </div>
        </div>`;
      }
      return `<a class="nav__link" href="${pathFor(n.href, lang)}"${active === n.key ? ' aria-current="page"' : ''}>${t(n.label, lang)}</a>`;
    })
    .join('');

  return `<header class="header">
  <div class="header__inner">
    <a class="brand" href="${pathFor('/', lang)}" aria-label="${t(brand.full, lang)}">
      ${logo}
      <span><span class="brand__name">${t(brand.name, lang)}</span><span class="brand__sub">${lang === 'ar' ? 'مجموعة الطاقة' : 'Energy Group'}</span></span>
    </a>
    <nav class="nav" aria-label="${lang === 'ar' ? 'التنقل الرئيسي' : 'Primary'}">${links}</nav>
    <div class="actions">
      <a class="btn btn--sm btn--primary hide-sm" href="${pathFor('/contact', lang)}">${t(ui.contact, lang)}</a>
      <button class="iconbtn" type="button" data-theme-toggle aria-label="${t(ui.theme, lang)}" aria-pressed="false">${themeIcon}</button>
      <a class="langtoggle" href="${altFor(href, lang)}" data-lang-toggle="${lang === 'ar' ? 'en' : 'ar'}" hreflang="${lang === 'ar' ? 'en' : 'ar'}">${lang === 'ar' ? 'EN' : 'ع'}</a>
      <button class="iconbtn burger" type="button" data-menu-open aria-label="${t(ui.menu, lang)}" aria-controls="drawer">${burgerIcon}</button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" aria-hidden="true">
  <button class="iconbtn drawer__close" type="button" data-menu-close aria-label="${t(ui.close, lang)}">${closeIcon}</button>
  ${nav.map((n) => `<a class="drawer__link" href="${pathFor(n.href, lang)}">${t(n.label, lang)}${arrow}</a>
    ${n.children ? `<div class="drawer__sub">${n.children.map((c) => `<a href="${pathFor(c.href, lang)}">${t(c.label, lang)}</a>`).join('')}</div>` : ''}`).join('')}
  <div class="drawer__foot">
    <a class="btn btn--primary" href="${pathFor('/contact', lang)}">${t(ui.contact, lang)}</a>
    <a class="btn btn--ghost" href="${altFor(href, lang)}" data-lang-toggle="${lang === 'ar' ? 'en' : 'ar'}">${lang === 'ar' ? 'English' : 'العربية'}</a>
  </div>
</div>`;
}

export function footer(lang) {
  const col = (title, items) => `<div class="footer__col"><h4>${title}</h4>${items
    .map(([href, label]) => `<a href="${pathFor(href, lang)}">${t(label, lang)}</a>`)
    .join('')}</div>`;
  const businesses = nav.find((n) => n.children).children;
  return `<footer class="footer">
  <div class="wrap">
    <div class="footer__grid">
      <div class="footer__brand">
        <a class="brand" href="${pathFor('/', lang)}">${logo}<span><span class="brand__name">${t(brand.name, lang)}</span><span class="brand__sub">${lang === 'ar' ? 'مجموعة الطاقة' : 'Energy Group'}</span></span></a>
        <p>${t(brand.tagline, lang)}</p>
        <div class="footer__social" aria-hidden="true">
          <a href="${pathFor('/newsroom', lang)}" aria-label="${t(ui.newsroom || L('Newsroom', 'الأخبار'), lang)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16v14H4zM8 9h8M8 13h8M8 17h5"/></svg></a>
          <a href="${pathFor('/careers', lang)}" aria-label="${t(L('Careers', 'الوظائف'), lang)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h16v11H4zM9 8V5h6v3"/></svg></a>
        </div>
      </div>
      ${col(t(L('Businesses', 'الأنشطة'), lang), businesses.map((b) => [b.href, b.label]))}
      ${col(t(L('Company', 'الشركة'), lang), [['/about', L('About us', 'من نحن')], ['/operations', L('Operations', 'العمليات')], ['/projects', L('Projects', 'المشاريع')], ['/newsroom', L('Newsroom', 'الأخبار')], ['/careers', L('Careers', 'الوظائف')]])}
      ${col(t(L('Performance', 'الأداء'), lang), [['/sustainability', L('Sustainability', 'الاستدامة')], ['/hse', L('Health & safety', 'الصحة والسلامة')], ['/investors', L('Investors', 'المستثمرون')], ['/suppliers', L('Suppliers', 'الموردون')]])}
      ${col(t(L('Contact', 'التواصل'), lang), [['/contact', L('Offices', 'المكاتب')], ['/contact#media', L('Media enquiries', 'استفسارات الإعلام')], ['/contact#investors', L('Investor relations', 'علاقات المستثمرين')], ['/contact#suppliers', L('Supplier enquiries', 'استفسارات الموردين')]])}
    </div>
    <div class="footer__bottom">
      <span>© <span data-year>2026</span> ${t(brand.full, lang)}. ${t(L('All rights reserved.', 'جميع الحقوق محفوظة.'), lang)}</span>
      <span class="mono">${t(L('Fictional brand · design demonstration', 'علامة خيالية · عرض تصميمي'), lang)}</span>
    </div>
    <p class="footer__legal">${t(ui.fictional, lang)}</p>
  </div>
</footer>`;
}

export function page({ lang, href, title, description, active, body, og = 'hero-home', jsonld = null }) {
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const full = `${t(title, lang)} · ${t(brand.full, lang)}`;
  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(t(description, lang))}">
<meta name="theme-color" content="#F6F4EF">
<link rel="canonical" href="https://avora-energy.vercel.app${pathFor(href, lang)}">
<link rel="alternate" hreflang="en" href="https://avora-energy.vercel.app${pathFor(href, 'en')}">
<link rel="alternate" hreflang="ar" href="https://avora-energy.vercel.app${pathFor(href, 'ar')}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${t(brand.full, lang)}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(t(description, lang))}">
<meta property="og:image" content="https://avora-energy.vercel.app${img(og, 'jpg')}">
<meta property="og:locale" content="${lang === 'ar' ? 'ar_AR' : 'en_GB'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/K2F0fZBRmr9vQ1pHEey6Mo2AAg.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<script>
  (function(){try{
    var t=localStorage.getItem('avora-theme');
    if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
    document.documentElement.setAttribute('data-theme',t);
    var p=localStorage.getItem('avora-lang');
    var cur=document.documentElement.lang;
    if(p&&p!==cur&&!sessionStorage.getItem('avora-lang-jump')){
      sessionStorage.setItem('avora-lang-jump','1');
      var path=location.pathname; if(path.length>1&&path.charAt(path.length-1)==='/'){path=path.slice(0,-1);} if(!path){path='/';}
      var target;
      if(p==='ar'){target=(path==='/'?'/ar':('/ar'+path));}
      else{target=path.indexOf('/ar')===0?path.slice(3):path; if(!target){target='/';}}
      if(target!==path){location.replace(target+location.search+location.hash);}
    }
  }catch(e){}})();
</script>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">${t(ui.skip, lang)}</a>
${header(lang, active, href)}
<main id="main">
${body}
</main>
${footer(lang)}
<script src="/assets/app.js" defer></script>
</body>
</html>`;
}

/* ---------------- shared blocks ---------------- */

export function phero({ lang, href, kicker, title, sub, image, stats = [], crumbs = [] }) {
  return `<section class="phero">
  <div class="phero__media"><img src="${img(image)}" alt="" width="1600" height="900" fetchpriority="high"></div>
  <div class="phero__scrim"></div>
  <div class="phero__inner">
    <nav class="breadcrumb" aria-label="${lang === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}">
      <a href="${pathFor('/', lang)}">${t(ui.home, lang)}</a>
      ${crumbs.map((c) => `<span>/</span><a href="${pathFor(c[0], lang)}">${t(c[1], lang)}</a>`).join('')}
    </nav>
    <span class="kicker">${t(kicker, lang)}</span>
    <h1 class="h1 phero__title">${t(title, lang)}</h1>
    <p class="phero__sub lede" style="color:rgba(255,255,255,.85)">${t(sub, lang)}</p>
    ${stats.length ? `<div class="phero__stats">${stats.map((s) => `<div><b>${t(s[1], lang)}</b><span>${t(s[0], lang)}</span></div>`).join('')}</div>` : ''}
  </div>
</section>`;
}

export function sectionHead(lang, kicker, title, lede, link) {
  return `<div class="section__head reveal">
    <div>
      ${kicker ? `<span class="kicker">${t(kicker, lang)}</span>` : ''}
      <h2 class="h2">${t(title, lang)}</h2>
      ${lede ? `<p class="lede" style="margin-top:.9rem">${t(lede, lang)}</p>` : ''}
    </div>
    ${link ? `<a class="section__link" href="${pathFor(link[0], lang)}">${t(link[1], lang)} ${arrow}</a>` : ''}
  </div>`;
}

export const statusBadge = (status, lang) => {
  const map = { operating: ui.operating, construction: ui.construction, development: ui.development };
  const cls = status === 'operating' ? '' : status === 'construction' ? ' badge--accent' : ' badge--muted';
  return `<span class="badge${cls}"><span class="badge__dot"></span>${t(map[status] || ui.operating, lang)}</span>`;
};

export function projectCard(lang, p, delay = 0) {
  return `<a class="card card--media reveal" data-delay="${delay}" href="${pathFor('/projects/' + p.slug, lang)}" data-tags="${p.segment}">
    <span class="card__media"><img src="${img(p.image)}" alt="${esc(t(p.name, lang))}" loading="lazy" width="800" height="500"></span>
    <span class="card__body">
      <span class="card__meta">${t(ui[p.segment], lang)} · ${t(p.location, lang)}</span>
      <span class="card__title h3">${t(p.name, lang)}</span>
      <span class="card__text">${t(p.summary, lang)}</span>
      <span class="card__link">${t(ui.readMore, lang)} ${arrow}</span>
    </span>
  </a>`;
}

export function newsCard(lang, n, delay = 0) {
  const d = new Date(n.date);
  const date = d.toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  return `<a class="card card--media reveal" data-delay="${delay}" href="${pathFor('/news/' + n.slug, lang)}">
    <span class="card__media"><img src="${img(n.image)}" alt="" loading="lazy" width="800" height="500"></span>
    <span class="card__body">
      <span class="card__meta"><time datetime="${n.date}">${date}</time> · ${t(n.category, lang)}</span>
      <span class="card__title h4">${t(n.title, lang)}</span>
      <span class="card__text">${t(n.excerpt, lang)}</span>
    </span>
  </a>`;
}

export function ctaBand(lang, title, text, primary, secondary, image = 'renewables-hero') {
  return `<section class="section"><div class="wrap"><div class="cta-band reveal">
    <img src="${img(image)}" alt="" loading="lazy">
    <h2 class="h2">${t(title, lang)}</h2>
    <p>${t(text, lang)}</p>
    <div class="cta-band__actions">
      <a class="btn btn--light" href="${pathFor(primary[0], lang)}">${t(primary[1], lang)} ${arrow}</a>
      ${secondary ? `<a class="btn btn--ghost" style="--btn-fg:#fff;border-color:rgba(255,255,255,.4)" href="${pathFor(secondary[0], lang)}">${t(secondary[1], lang)}</a>` : ''}
    </div>
  </div></div></section>`;
}
