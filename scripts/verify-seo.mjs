// Build 守門：原始 HTML 必須有長尾標題、H1、正文、FAQ 8 題與 FAQPage schema 同源，og 圖存在、無 ** 外露。
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const seo = JSON.parse(fs.readFileSync(path.join(root, 'src/data/seo.json'), 'utf-8'));
const html = fs.readFileSync(path.join(root, 'dist/tool17/index.html'), 'utf-8');
const fail = (msg) => { console.error('verify-seo FAIL:', msg); process.exit(1); };

if (!html.includes(`<title>${seo.title}</title>`)) fail('title 與 seo.json 不一致');
if (!html.includes(`<h1>${seo.h1}</h1>`)) fail('prerender H1 缺失');
if (!html.includes(seo.description)) fail('description 缺失');
if (seo.faqs.length !== 8) fail('FAQ 不是 8 題');
for (const f of seo.faqs) {
  const visible = html.split(f.q).length - 1;
  if (visible < 2) fail(`FAQ 未同時出現在可見內容與 schema：${f.q}`);
  if (!html.includes(f.a)) fail(`FAQ 答案缺失：${f.q}`);
}
if (!html.includes('"@type":"FAQPage"')) fail('FAQPage schema 缺失');
if (!html.includes(seo.dateModified)) fail('dateModified 缺失');
if (!html.includes('/tool17/og-image.jpg')) fail('og:image 缺失');
if (!fs.existsSync(path.join(root, 'dist/tool17/og-image.jpg'))) fail('dist 缺 og-image.jpg');
if (html.includes('**')) fail('可見文字有 ** 外露');
if (!html.includes('/tool17/assets/')) fail('assets 子路徑錯誤');
console.log('verify-seo OK: title/H1/FAQ 8 同源/FAQPage/og-image');
