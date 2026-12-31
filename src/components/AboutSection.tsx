import React, { useMemo } from 'react';
import { CommunicationPoint } from '../types.ts';
import seo from '../data/seo.json';
import { Compass, BookOpen, HelpCircle, MapPin, CheckCircle2, WifiOff } from 'lucide-react';

interface AboutSectionProps {
  points: CommunicationPoint[];
}

export const AboutSection: React.FC<AboutSectionProps> = ({ points }) => {
  // Dynamically compute points and unique trails count for each national park
  const parkStats = useMemo(() => {
    const stats: Record<string, { pointsCount: number; trails: Set<string> }> = {};

    points.forEach((p) => {
      if (!stats[p.park]) {
        stats[p.park] = { pointsCount: 0, trails: new Set() };
      }
      stats[p.park].pointsCount += 1;
      if (p.trail) {
        stats[p.park].trails.add(p.trail);
      }
    });

    return Object.entries(stats).map(([name, data]) => ({
      name,
      pointsCount: data.pointsCount,
      trailsCount: data.trails.size,
    }));
  }, [points]);

  const totalPoints = points.length;
  const totalTrails = useMemo(() => {
    const allTrails = new Set<string>();
    points.forEach((p) => {
      if (p.trail) allTrails.add(`${p.park}__${p.trail}`);
    });
    return allTrails.size;
  }, [points]);

  return (
    <section
      aria-labelledby="about-tool-heading"
      className="mt-12 rounded-xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs space-y-8 text-stone-800"
    >
      {/* 1. 工具簡介 */}
      <div>
        <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-700 text-white">
            <Compass className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 id="about-tool-heading" className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
            工具簡介
          </h2>
        </div>
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-stone-700">
          登山哪裡有手機訊號？這張通訊點位地圖彙整玉山、雪霸、太魯閣國家公園494筆手機通訊點位，是行前通訊規劃輔助工具。通訊點不是求救保證，通訊責任在領隊、不外包給隊員；全隊開飛航省電，斷的是聯絡，出發前先講好誰開機、誰回報。登山者可在出發前依據目標國家公園、步道系統、步道名稱、清單類別、訊號強度（dBm）與地名關鍵字進行多維度篩選。系統不僅整合了 OpenStreetMap、臺灣通用電子地圖與衛星空照等多元圖資的互動地圖檢視，更清楚標註每一點位之 WGS84 經緯度與台灣常用 TWD97 二度分帶座標，並支援一鍵複製座標至剪貼簿與匯出標準 CSV 試算表，方便山友將關鍵通訊座標匯入 GPS 導航裝置或離線地圖中。
        </p>
      </div>

      {/* 2. 涵蓋範圍（動態計算） */}
      <div>
        <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-700 text-white">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
            涵蓋範圍
          </h2>
        </div>
        <p className="mt-3 text-sm text-stone-600">
          目前系統彙整之登山通訊資料共涵蓋全台三大高山型國家公園，合計收錄 {totalPoints} 處經實測或設有通訊標示牌之點位，涵蓋 {totalTrails} 條熱門與百岳縱走登山路線：
        </p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {parkStats.map((park) => (
            <div
              key={park.name}
              className="rounded-lg border border-stone-200 bg-stone-50 p-4 transition-colors hover:border-emerald-600/40"
            >
              <h3 className="text-base font-bold text-stone-900">{park.name}</h3>
              <div className="mt-2 space-y-1 text-sm text-stone-600">
                <p>
                  收錄點位：<strong className="text-emerald-800 font-semibold">{park.pointsCount}</strong> 處
                </p>
                <p>
                  涵蓋步道：<strong className="text-stone-800 font-semibold">{park.trailsCount}</strong> 條
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. 使用方式 */}
      <div>
        <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-700 text-white">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
            使用方式
          </h2>
        </div>
        <ol className="mt-4 space-y-3 text-sm sm:text-base text-stone-700 list-decimal list-inside pl-1">
          <li className="leading-relaxed">
            <strong className="text-stone-900">選取行程園區與步道：</strong>
            於頁面上方點選欲前往的國家公園（如玉山、雪霸或太魯閣），接著於下拉選單選取步道系統或特定路線，或直接輸入點位名稱（例如「排雲山莊」、「黑水塘」）即時檢索。
          </li>
          <li className="leading-relaxed">
            <strong className="text-stone-900">切換地圖或清單檢視：</strong>
            利用工具列切換「地圖檢視」了解點位在山脈稜線的地理分佈與通訊覆蓋帶，或切換至「清單檢視」查閱完整座標與路標里程資訊。
          </li>
          <li className="leading-relaxed">
            <strong className="text-stone-900">備份座標或匯入導航：</strong>
            點選卡片上的「複製座標」即可取得 WGS84 十進位度數（支援直接貼入 Google 地圖或 Garmin 裝置），亦可點擊「匯出 CSV」下載整條路線通訊點清單以供離線查閱。
          </li>
          <li className="leading-relaxed">
            <strong className="text-stone-900">行前通報與留守機制：</strong>
            登山前將預計行經的可通訊點位與預估抵達時間列入登山計畫書，並交付留守人，以便在指定點位向山下回報平安。
          </li>
        </ol>
      </div>

      {/* 4. 常見問題（與 FAQPage schema 同源：src/data/seo.json） */}
      <div>
        <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-700 text-white">
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
            常見問題
          </h2>
        </div>
        <div className="mt-4 space-y-3">
          {seo.faqs.map((f) => (
            <details key={f.q} className="group rounded-lg border border-stone-200 bg-stone-50 p-4 open:bg-white transition-colors">
              <summary className="cursor-pointer text-base font-semibold text-stone-900 flex items-center justify-between">
                <span>{f.q}</span>
                <span className="ml-2 text-stone-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-sm text-stone-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>

      {/* 5. 延伸閱讀（同分頁開啟） */}
      <div>
        <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-700 text-white">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
            延伸閱讀
          </h2>
        </div>
        <p className="mt-3 text-sm text-stone-600">
          深入了解安全登山技術與野外導航核心知識，推薦閱讀亞馬遜國家山岳協會專題指南：
        </p>
        <ul className="mt-4 space-y-2 text-sm sm:text-base">
          {[
            ['https://amazon-hike.com/chapter45/', '無線電與 inReach：登山通訊責任在領隊', '沒人要拿設備時領隊自己拿，飛航省電斷聯絡'],
            ['https://amazon-hike.com/chapter23/', '登山留守人怎麼約定回報與救援', '定時、有狀況或到營地時回報'],
            ['https://amazon-hike.com/chapter26/', '登山迷路怎麼辦？迷路求生與定位', '沒訊號時先停下來定位，不要亂走'],
            ['https://amazon-hike.com/tool12/', '登山沒訊號怎麼求救？通訊距離與求援能力評估', '無線電與 inReach 求援能力怎麼估'],
          ].map(([href, text, note]) => (
            <li key={href}>
              <a href={href} className="text-emerald-800 hover:text-emerald-950 font-medium underline underline-offset-4 decoration-emerald-500/50 hover:decoration-emerald-800 transition-colors">
                {text}
              </a>
              <span className="text-stone-500 text-xs sm:text-sm ml-2">（{note}）</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 6. 離線使用說明 */}
      <div>
        <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-700 text-white">
            <WifiOff className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
            離線使用說明
          </h2>
        </div>
        <div className="mt-4 rounded-lg border border-stone-200 bg-stone-50 p-4 sm:p-5 text-sm sm:text-base text-stone-700 space-y-3">
          <p className="leading-relaxed">
            本工具支援 PWA 離線應用技術，方便山友在深山無行動通訊網路環境下仍可隨時查閱通訊座標。<strong>出發前請先做好以下三件事：</strong>
          </p>
          <ol className="list-decimal list-inside space-y-2 pl-0.5 text-stone-800 leading-relaxed">
            <li>
              <strong>連網確認快取就緒：</strong>在有網路環境開啟本頁，等網頁上方狀態列顯示「<strong>✓ 已可離線使用</strong>」（程式與資料已存入裝置）。
            </li>
            <li>
              <strong>地圖放大預覽步道：</strong>在地圖檢視上放大、移動瀏覽預定前往的步道與周邊山區（<strong>只有事先看過的區域，離線時才會儲存底圖</strong>）。
            </li>
            <li>
              <strong>安裝至手機或電腦：</strong>利用瀏覽器「加入主畫面」或「安裝到此裝置」，日後登山無訊號時可一鍵快速開啟。
            </li>
          </ol>
          <div className="pt-2 border-t border-stone-200/80 space-y-1.5 text-stone-600 text-xs sm:text-sm leading-relaxed">
            <p>
              • <strong>離線可用功能：</strong>山區離線時，通訊點位彩色圓點、座標數據、清單瀏覽、篩選與 CSV 匯出皆可正常使用；未預先瀏覽過的地圖區域底圖將顯示為淺灰空白底色。
            </p>
            <p>
              • <strong>網站更新方式：</strong>若網站或點位資料更新，請重新連網開啟本頁兩次即可取得最新版本。
            </p>
            <p className="text-amber-800 font-medium">
              • <strong>安全叮嚀：</strong>離線功能僅作為出發前通訊點位備查，切勿依賴手機訊號作為唯一求救管道，入山務必備妥雙向衛星通訊設備（如 inReach）、傳統指北針與紙本地圖。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
