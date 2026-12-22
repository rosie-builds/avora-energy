import fs from 'node:fs';
import path from 'node:path';
import { home, about, upstream, refining, renewables } from './src/pages-a.mjs';
import { operations, projectsPage, projectDetail, sustainability } from './src/pages-b.mjs';
import { hse, investors, suppliers, newsroom, newsArticle, careers, contact } from './src/pages-c.mjs';
import { projects, news, reports } from './src/data.mjs';

const OUT = 'dist';
const rm = (p) => fs.rmSync(p, { recursive: true, force: true });
rm(OUT);
fs.mkdirSync(path.join(OUT, 'assets/img'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'assets/fonts'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'reports'), { recursive: true });

/* ---------- assets ---------- */
const fonts = fs.readFileSync('src-fonts.css', 'utf8');
const styles = fs.readFileSync('src/styles.css', 'utf8');
fs.writeFileSync(path.join(OUT, 'assets/site.css'), fonts + '\n' + styles);
fs.writeFileSync(path.join(OUT, 'assets/app.js'), fs.readFileSync('src/app.js', 'utf8'));
for (const f of fs.readdirSync('assets/fonts')) {
  fs.copyFileSync(path.join('assets/fonts', f), path.join(OUT, 'assets/fonts', f));
}

/* favicon */
fs.writeFileSync(
  path.join(OUT, 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#0C6B58"/><path d="M20 7c5 5.2 8.8 10.5 8.8 15.6A8.8 8.8 0 0 1 20 31.4a8.8 8.8 0 0 1-8.8-8.8C11.2 17.5 15 12.2 20 7Z" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M20 16c2 2.3 3.6 4.7 3.6 6.9a3.6 3.6 0 1 1-7.2 0c0-2.2 1.6-4.6 3.6-6.9Z" fill="#fff"/></svg>`
);

/* vercel config */
fs.writeFileSync(
  path.join(OUT, 'vercel.json'),
  JSON.stringify(
    {
      cleanUrls: true,
      trailingSlash: false,
      headers: [
        { source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      ],
    },
    null,
    2
  )
);
fs.writeFileSync(path.join(OUT, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://avora-energy.vercel.app/sitemap.xml\n');

/* ---------- pages ---------- */
const pages = [
  ['/', home],
  ['/about', about],
  ['/upstream', upstream],
  ['/refining', refining],
  ['/renewables', renewables],
  ['/operations', operations],
  ['/projects', projectsPage],
  ...projects.map((p) => [`/projects/${p.slug}`, (lang) => projectDetail(lang, p)]),
  ['/sustainability', sustainability],
  ['/hse', hse],
  ['/investors', investors],
  ['/suppliers', suppliers],
  ['/newsroom', newsroom],
  ...news.map((n) => [`/news/${n.slug}`, (lang) => newsArticle(lang, n)]),
  ['/careers', careers],
  ['/contact', contact],
];

let count = 0;
const urls = [];
for (const lang of ['en', 'ar']) {
  for (const [href, fn] of pages) {
    const html = fn(lang);
    let rel = href === '/' ? 'index.html' : href.replace(/^\//, '') + '.html';
    if (lang === 'ar') rel = path.join('ar', href === '/' ? 'index.html' : href.replace(/^\//, '') + '.html');
    const dest = path.join(OUT, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, html);
    count++;
    urls.push(`https://avora-energy.vercel.app${lang === 'ar' ? (href === '/' ? '/ar/' : '/ar' + href) : href === '/' ? '/' : href}`);
  }
}

fs.writeFileSync(
  path.join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);

/* ---------- PDFs (minimal, text-only) ---------- */
function esc(s) {
  return s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}
function wrap(text, width = 88) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > width) {
      lines.push(line.trim());
      line = w;
    } else line += ' ' + w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}
function makePdf(title, intro, sections) {
  const lines = [];
  lines.push({ t: title, size: 22, gap: 18 });
  lines.push({ t: intro, size: 11, gap: 16 });
  for (const [h, body] of sections) {
    lines.push({ t: h, size: 14, gap: 8 });
    for (const l of wrap(body)) lines.push({ t: l, size: 10.5, gap: 4 });
    lines.push({ t: '', size: 10, gap: 10 });
  }
  let y = 790;
  let stream = '';
  for (const l of lines) {
    if (y < 70) break;
    if (l.t) stream += `BT /F1 ${l.size} Tf 56 ${y} Td (${esc(l.t)}) Tj ET\n`;
    y -= l.gap;
  }
  const objs = [];
  objs.push('<< /Type /Catalog /Pages 2 0 R >>');
  objs.push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>');
  objs.push(`<< /Length ${stream.length} >>\nstream\n${stream}endstream`);
  objs.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  let pdf = '%PDF-1.4\n';
  const offsets = [];
  objs.forEach((o, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((o) => (pdf += `${String(o).padStart(10, '0')} 00000 n \n`));
  pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(pdf, 'latin1');
}

const pdfSpecs = [
  ['avora-annual-report-2025.pdf', 'Avora Energy Group — Annual Report 2025', 'Illustrative document produced for a design demonstration. Avora is a fictional company; the figures below do not describe any real business.'],
  ['avora-sustainability-2025.pdf', 'Avora Energy Group — Sustainability Report 2025', 'Illustrative document produced for a design demonstration. All performance data are fictional and provided for layout purposes only.'],
  ['avora-transition-pathway-2026.pdf', 'Avora Energy Group — Transition Pathway 2026', 'Illustrative document. The pathway, milestones and capital figures are invented for this demonstration site.'],
  ['avora-half-year-2026.pdf', 'Avora Energy Group — Half-Year Results 2026', 'Illustrative document. Financial information is fictional and must not be relied upon.'],
];
const bodySections = [
  ['Group performance', 'Production averaged 1.8 million barrels of oil equivalent per day, with unit operating cost of 8.4 dollars per barrel. Refinery availability held at 96.4 per cent across the three sites. Renewable capacity reached 6.4 gigawatts following the Tamarind and Meridian completions.'],
  ['Capital allocation', 'Transition investment represented 35 per cent of group capital expenditure. Four projects reached final investment decision, including the Kestrel Phase II tie-back and the Marlowe electrification programme.'],
  ['Outlook', 'The group expects 2027 production in a range of 1.75 to 1.85 million barrels of oil equivalent per day, subject to asset performance and planned maintenance. Emissions intensity is expected to fall to 8.4 kilograms of CO2 equivalent per barrel.'],
];
for (const [file, title, intro] of pdfSpecs) {
  fs.writeFileSync(path.join(OUT, 'reports', file), makePdf(title, intro, bodySections));
}

/* cache-bust asset links with a content hash */
import crypto from 'node:crypto';
const cssHash = crypto.createHash('sha1').update(fs.readFileSync(path.join(OUT, 'assets/site.css'))).digest('hex').slice(0, 8);
const jsHash = crypto.createHash('sha1').update(fs.readFileSync(path.join(OUT, 'assets/app.js'))).digest('hex').slice(0, 8);
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
  const full = path.join(dir, e.name);
  if (e.isDirectory()) return walk(full);
  if (!e.name.endsWith('.html')) return;
  let html = fs.readFileSync(full, 'utf8');
  html = html.replace('/assets/site.css', '/assets/site.css?v=' + cssHash).replace('/assets/app.js', '/assets/app.js?v=' + jsHash);
  fs.writeFileSync(full, html);
});
walk(OUT);

console.log(`rendered ${count} pages`);
