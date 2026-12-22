// Charts and map renderers (pure SVG, no external libraries).
import { emissions, mix, mixLabels, sites } from './data.mjs';
import { t, esc } from './ui.mjs';
import { ui } from './data.mjs';
import { WORLD_PATH, WORLD_W, WORLD_H } from './world.mjs';

export function emissionsChart(lang, { id = 'emissions', height = 300, compact = false } = {}) {
  const W = 760, H = height, padL = compact ? 8 : 44, padR = compact ? 8 : 16, padT = 18, padB = compact ? 22 : 34;
  const maxY = 45;
  const x = (year) => padL + ((year - 2019) / (2040 - 2019)) * (W - padL - padR);
  const y = (v) => padT + (1 - v / maxY) * (H - padT - padB);
  const pts = emissions.map((d) => [x(d.year), y(d.value)]);

  // smooth path (monotone-ish cubic)
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const cx = (x0 + x1) / 2;
    d += ` C${cx.toFixed(1)} ${y0.toFixed(1)} ${cx.toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  const area = `${d} L${pts[pts.length - 1][0].toFixed(1)} ${(H - padB).toFixed(1)} L${pts[0][0].toFixed(1)} ${(H - padB).toFixed(1)} Z`;

  const gridLines = [];
  const yTicks = compact ? [0, 20, 40] : [0, 10, 20, 30, 40];
  yTicks.forEach((v) => {
    gridLines.push(`<line class="chart__grid" x1="${padL}" x2="${W - padR}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}"/>`);
    if (!compact) gridLines.push(`<text class="chart__tick" x="${padL - 10}" y="${(y(v) + 3).toFixed(1)}" text-anchor="end">${v}</text>`);
  });
  const xTicks = [2019, 2025, 2030, 2035, 2040];
  const xLabels = xTicks
    .map((yr) => `<text class="chart__tick" x="${x(yr).toFixed(1)}" y="${H - (compact ? 4 : 12)}" text-anchor="middle">${yr}</text>`)
    .join('');

  const dots = emissions
    .map((p, i) => `<circle class="chart__dot" cx="${pts[i][0].toFixed(1)}" cy="${pts[i][1].toFixed(1)}" r="4.5"/>`)
    .join('');
  const hits = emissions
    .map((p, i) => {
      const w = (W - padL - padR) / (emissions.length - 1);
      return `<rect class="chart__hit" x="${(pts[i][0] - w / 2).toFixed(1)}" y="${padT}" width="${w.toFixed(1)}" height="${H - padT - padB}" data-year="${p.year}" data-value="${p.value.toFixed(1)}" tabindex="0" role="img" aria-label="${p.year}: ${p.value.toFixed(1)} Mt CO2e"/>`;
    })
    .join('');

  return `<div class="chartcard" data-chart="emissions"${compact ? ' data-compact="1"' : ''}>
    <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1rem">
      <div>
        <span class="kicker">${t(ui.emissionsKicker || { en: 'Emissions pathway', ar: 'مسار الانبعاثات' }, lang)}</span>
        <div class="chart__readout" style="margin-top:.5rem"><b data-readout>${emissions[emissions.length - 1].value.toFixed(1)}</b><span>${lang === 'ar' ? 'مليون طن مكافئ CO₂ · <span data-readout-year>2040</span>' : 'Mt CO₂e · <span data-readout-year>2040</span>'}</span></div>
      </div>
      <div class="small">${lang === 'ar' ? 'الانبعاثات التشغيلية (النطاق 1 و2)' : 'Operational emissions (scope 1 & 2)'}</div>
    </div>
    <svg class="chart__svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${lang === 'ar' ? 'مخطط انخفاض الانبعاثات من 2019 إلى 2040' : 'Emissions reduction pathway from 2019 to 2040'}">
      <defs>
        <linearGradient id="areaGrad-${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--brand)" stop-opacity=".26"/>
          <stop offset="100%" stop-color="var(--brand)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${gridLines.join('')}
      <path class="chart__area" fill="url(#areaGrad-${id})" d="${area}"/>
      <path class="chart__line" d="${d}"/>
      ${dots}${xLabels}${hits}
    </svg>
    ${compact ? '' : `<div class="map__legend"><span><i style="background:var(--brand)"></i>${lang === 'ar' ? 'صافي الانبعاثات التشغيلية' : 'Net operational emissions'}</span><span>${t(ui.illustrativeLong, lang)}</span></div>`}
  </div>`;
}

export function mixBars(lang) {
  return `<div class="chartcard" data-bars>
    <div>
      <span class="kicker">${lang === 'ar' ? 'مزيج الاستثمار' : 'Investment mix'}</span>
      <h3 class="h3" style="margin-top:.6rem">${lang === 'ar' ? 'أين يذهب رأس المال' : 'Where capital goes'}</h3>
    </div>
    <div class="chart__bars">
      ${mix
        .map(
          (m) => `<div class="chart__bar">
        <span style="min-width:96px">${t(mixLabels[m.key], lang)}</span>
        <span class="track"><span class="fill" data-w="${m.value}" style="background:${m.color}"></span></span>
        <b>${m.value}%</b>
      </div>`
        )
        .join('')}
    </div>
    <p class="small">${t(ui.illustrativeLong, lang)}</p>
  </div>`;
}

export function worldMap(lang, { filterChips = false } = {}) {
  const px = (lon) => ((lon + 180) / 360) * WORLD_W;
  const py = (lat) => ((90 - lat) / 180) * WORLD_H;
  const markers = sites
    .map((s) => {
      const x = px(s.lon).toFixed(1), y = py(s.lat).toFixed(1);
      return `<g class="map__marker" data-site="${s.id}" tabindex="0" role="button" aria-label="${esc(t(s.name, lang))}">
        <circle class="halo" cx="${x}" cy="${y}" r="11"/>
        <circle class="core" cx="${x}" cy="${y}" r="4"/>
      </g>`;
    })
    .join('');
  const graticule = [-120, -60, 0, 60, 120]
    .map((lon) => `<line class="map__grid" x1="${px(lon)}" y1="0" x2="${px(lon)}" y2="${WORLD_H}"/>`)
    .join('') +
    [-60, -30, 0, 30, 60].map((lat) => `<line class="map__grid" x1="0" y1="${py(lat)}" x2="${WORLD_W}" y2="${py(lat)}"/>`).join('');

  const chips = filterChips
    ? `<div class="chips" role="group" aria-label="${t(ui.filterBy, lang)}">
        <button class="chip" data-map-filter="all" aria-pressed="true">${t(ui.allSegments, lang)}</button>
        <button class="chip" data-map-filter="upstream" aria-pressed="false">${t(ui.upstream, lang)}</button>
        <button class="chip" data-map-filter="refining" aria-pressed="false">${t(ui.refining, lang)}</button>
        <button class="chip" data-map-filter="renewables" aria-pressed="false">${t(ui.renewables, lang)}</button>
        <button class="chip" data-map-filter="lowcarbon" aria-pressed="false">${t(ui.lowcarbon, lang)}</button>
      </div>`
    : '';

  return `<div data-map>
    ${chips}
    <div class="mapwrap" style="margin-top:${filterChips ? '1rem' : '0'}">
      <div class="mapcard">
        <svg class="map__svg" viewBox="0 0 ${WORLD_W} ${WORLD_H}" role="img" aria-label="${lang === 'ar' ? 'خريطة مواقع العمليات' : 'Map of operating sites'}">
          ${graticule}
          <path class="map__land" d="${WORLD_PATH}"/>
          ${markers}
        </svg>
      </div>
      <aside class="map__panel" data-map-panel
        data-l-location="${esc(t(ui.location, lang))}"
        data-l-type="${esc(t({ en: 'Facility', ar: 'المنشأة' }, lang))}"
        data-l-capacity="${esc(t(ui.capacity, lang))}"
        data-l-status="${esc(t(ui.status, lang))}"
        data-l-more="${esc(t(ui.readMore, lang))}"></aside>
    </div>
    <div class="map__list" data-map-list style="margin-top:1rem"></div>
  </div>`;
}
