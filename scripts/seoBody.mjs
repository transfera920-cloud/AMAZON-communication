// 建置時把「國家公園 → 步道」清單寫進首頁 HTML，讓爬蟲不用執行 JavaScript 就能看到內容。
// React 載入後 createRoot 會直接取代 #root 的內容，不影響畫面。
import fs from 'fs';
import path from 'path';

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function loadSeo(rootDir) {
  return JSON.parse(fs.readFileSync(path.resolve(rootDir, 'src/data/seo.json'), 'utf-8'));
}

export function buildFaqSchema(rootDir) {
  const seo = loadSeo(rootDir);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://amazon-hike.com/tool17/#faq',
    dateModified: seo.dateModified,
    mainEntity: seo.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

export function buildSeoBody(rootDir) {
  const seo = loadSeo(rootDir);
  const file = path.resolve(rootDir, 'src/data/communication_points.json');
  const raw = fs.readFileSync(file, 'utf-8').replace(/^\uFEFF/, '');
  const points = JSON.parse(raw);

  const parks = new Map(); // park -> Map(trail -> count)
  for (const p of points) {
    if (!p.park || !p.trail) continue;
    if (!parks.has(p.park)) parks.set(p.park, new Map());
    const trails = parks.get(p.park);
    trails.set(p.trail, (trails.get(p.trail) || 0) + 1);
  }

  const sections = [...parks.entries()]
    .map(([park, trails]) => {
      const total = [...trails.values()].reduce((a, b) => a + b, 0);
      const items = [...trails.entries()]
        .map(([trail, n]) => `<li>${esc(trail)}（${n} 筆點位）</li>`)
        .join('');
      return `<section><h2>${esc(park)}</h2><p>共 ${total} 筆手機通訊點位，涵蓋 ${trails.size} 條步道。</p><ul>${items}</ul></section>`;
    })
    .join('');

  const faqHtml =
    '<section><h2>常見問題</h2>' +
    seo.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('') +
    '</section>';
  const linksHtml =
    '<nav aria-label="延伸閱讀"><ul>' +
    '<li><a href="https://amazon-hike.com/chapter45/">無線電與 inReach：登山通訊責任在領隊</a></li>' +
    '<li><a href="https://amazon-hike.com/chapter23/">登山留守人怎麼約定回報與救援</a></li>' +
    '<li><a href="https://amazon-hike.com/chapter26/">登山迷路怎麼辦？迷路求生與定位</a></li>' +
    '<li><a href="https://amazon-hike.com/tool12/">登山沒訊號怎麼求救？通訊距離與求援能力評估</a></li>' +
    '</ul></nav>';

  return (
    '<main id="seo-fallback">' +
    '<nav aria-label="麵包屑"><a href="https://amazon-hike.com/">亞馬遜國家山岳協會</a> › <a href="https://amazon-hike.com/tools">登山工具</a> › 登山哪裡有手機訊號</nav>' +
    `<h1>${esc(seo.h1)}</h1>` +
    `<p>${esc(seo.description)}本工具彙整玉山、雪霸、太魯閣國家公園登山步道共 ${points.length} 筆手機通訊點位，提供 WGS84 與 TWD97 座標，供出發前通訊備查與行前安全規劃。通訊責任在領隊、不外包給隊員；全隊開飛航省電，斷的是聯絡，出發前先講好誰開機、誰回報。</p>` +
    sections +
    faqHtml +
    linksHtml +
    '<p>請開啟瀏覽器 JavaScript 功能，以使用互動式地圖、即時篩選與 CSV 匯出功能。</p>' +
    '</main>'
  );
}
