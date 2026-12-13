import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = { title: "隱私權政策｜摳門製研所", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-3xl px-4 py-8 leading-relaxed [&_h2]:mt-8 [&_h2]:font-serif [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand [&_a]:underline [&_li]:ml-5 [&_li]:list-disc">
        <h1 className="font-serif text-3xl font-bold text-brand">隱私權政策</h1>
        <p className="mt-2 text-sm text-ink-soft">最後更新：2026 年 12 月 13 日</p>
        <h2>蒐集者</h2><p>摳門製研所（comer food factory），台北市大同區雙連街55號，電話 02-2799-0735。</p>
        <h2>蒐集目的</h2><p>受理與管理訂單、安排配送、與您聯繫訂單事宜、開立收據、記錄取消訂單情形（黑名單管理）。</p>
        <h2>蒐集的資料</h2><p>聯絡人姓名、電話、外送地址（可能含公司名稱、樓層）、訂購日期與時間、餐點內容、收據與餐具需求、備註。</p>
        <h2>利用期間、地區、對象與方式</h2><p>自下單日起保存一年，法令另有要求者依法令。利用地區為台灣及所使用雲端服務的伺服器所在地。由本店處理訂單的人員及協助本店運作的服務商，以電子方式處理。本店不販售您的個人資料。</p>
        <h2>使用的第三方服務</h2>
        <ul><li>Google 試算表與 Apps Script：儲存訂單並通知店家。</li><li>Google Maps：查詢可送時段或送出外送訂單時，外送地址會傳給 Google 計算車程，詳見<a href="https://policies.google.com/privacy">Google 隱私權政策</a>。</li><li>Vercel：網站主機，提供服務時會處理連線紀錄。</li><li>LINE：透過 LINE 聯繫或下單時，另適用 LINE 的隱私權政策。</li></ul>
        <h2>存在您裝置上的資料</h2><p>為方便下次訂購，點餐頁會把聯絡人、電話、地址、收據與餐具選項及已選餐點存在您裝置的瀏覽器中，清除網站資料即可刪除。</p>
        <h2>您的權利</h2><p>您可以請求查詢或閱覽、提供複製本、補充或更正、停止蒐集、處理或利用，以及刪除您的個人資料。請來電 02-2799-0735。</p>
        <h2>不提供資料的影響</h2><p>您可以選擇不提供，但缺少聯絡人、電話或外送地址時，本店無法受理線上外送訂單。</p>
      </main>
    </PageShell>
  );
}
