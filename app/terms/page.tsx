import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = { title: "使用條款｜摳門製研所", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-3xl px-4 py-8 leading-relaxed [&_h2]:mt-8 [&_h2]:font-serif [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand [&_a]:underline [&_li]:ml-5 [&_li]:list-disc">
        <h1 className="font-serif text-3xl font-bold text-brand">使用條款</h1>
        <p className="mt-2 text-sm text-ink-soft">最後更新：2026 年 12 月 13 日</p>
        <h2>訂單成立</h2><p>送出訂單不代表本店已接受，本店確認後訂單才成立。</p>
        <h2>預訂時間與營業日</h2><p>週一至週五受理外送，週六、日公休。外送須於前一天 21:00 前預訂，不接受當天訂單。可選送達時間為 10:00 至 17:00。</p>
        <h2>外送門檻</h2><p>依摳門製研所到送餐地址的 Google 地圖路線距離：1 公里內滿 $1,000、1–3 公里滿 $1,500、3–5 公里滿 $2,000、5–5.5 公里滿 $2,500；北投區滿 $3,000（僅外送台北市，北投區以外最遠 5.5 公里）。達門檻免運費。</p>
        <h2>可送時段與車程</h2><p>可送時段依估算車程與當日訂單安排，實際送達時間可能受交通、天候等影響。無法自動確認時由店家人工確認。</p>
        <h2>修改訂單</h2><p>最晚於外送當天上午 9:30 前來電 02-2799-0735 提出。本店若需調整送達時間，會與您聯繫並取得同意。</p>
        <h2>取消訂單</h2><p>取消訂單者，本店得列入黑名單，日後可能不再受理訂購。</p>
        <h2>付款與收據</h2><p>現場付款。本店提供收據。</p>
        <h2>過敏與飲食需求</h2><p>有過敏或飲食禁忌，請於訂購前來電或以 LINE 向本店確認。</p>
        <h2>Google Maps 功能</h2><p>本網站的車程計算使用 Google Maps。使用此功能即表示您同意受 <a href="https://maps.google.com/help/terms_maps/">Google 地圖／Google 地球附加服務條款</a>及<a href="https://policies.google.com/privacy">Google 隱私權政策</a>約束。</p>
        <h2>條款變更與適用法律</h2><p>本店得修訂本條款並公布於本頁，已成立的訂單依下單時的條款。本條款適用中華民國法律。</p>
      </main>
    </PageShell>
  );
}
