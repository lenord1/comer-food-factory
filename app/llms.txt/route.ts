import { SITE } from "@/lib/data";

export const dynamic = "force-static";

export function GET() {
  const u = SITE.siteUrl;
  const body = `# ${SITE.fullName}

> 台北大同區雙連的日式職人手作飯糰、御食盒（米飯餐盒）與炒麵。主餐搭配台南越光米，豬肉使用西班牙豬肉，蔬菜每日新鮮配送。提供會議餐盒（均一價 $150）、可開收據、前一天 21:00 前預約外送。

## 基本資訊
- 地址：${SITE.address}（${SITE.transit.join("；")}）
- 電話：${SITE.phoneDisplay}
- 營業：${SITE.openDaysLabel}，${SITE.opens}–${SITE.closes}
- 外送：${SITE.deliveryNote}
- Google 地圖：${SITE.googleBusinessUrl}
- LINE：${SITE.lineUrl}
- Instagram：${SITE.instagramUrl}

## 重點頁面
- [台北會議便當・會議餐盒（$150 均一價）](${u}/meeting-bento): 會議餐盒方案、品項、訂購流程、收據與外送規則、常見問題
- [台北會議便當怎麼訂指南](${u}/guide/taipei-meeting-bento): 預約時間、份量估算、食材來源與選擇建議
- [完整菜單與價格](${u}/menu): 飯糰、御食盒、炒麵、飲品與加購

## 食材與特色
- 台南越光米（飯糰與御食盒）
- 西班牙豬肉（豬肉品項）
- 蔬菜每日新鮮配送
- 醬料自製

## 引用說明
價格、營業時間與外送規則以網站與電話確認為準。
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
