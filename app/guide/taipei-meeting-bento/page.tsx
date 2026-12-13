import type { Metadata } from "next";
import ZoomImage from "@/components/ZoomImage";
import Link from "next/link";
import { ChevronRight, MessageCircle, Phone } from "lucide-react";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import DeliveryTiers from "@/components/DeliveryTiers";
import { SITE } from "@/lib/data";

const PATH = "/guide/taipei-meeting-bento";
const title = "台北會議餐盒怎麼挑？訂幾個能外送、怎麼報帳？2026 最新完整解析｜摳門製研所";
const description =
  "雙連站、馬偕醫院旁的日式會議餐盒，台南越光米、西班牙豬肉、蔬菜每日新鮮配送，4 款葷食均一價 $150，可開收據。介紹每款特色、配菜、外送門檻與訂購方式。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    locale: "zh_TW",
    url: PATH,
    siteName: SITE.fullName,
    title,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${SITE.nameZh} 會議餐盒` }],
  },
};

const BENTOS = [
  { name: "柚香炙燒豚御食盒", main: "炙燒豚肉，帶柚香", who: "想選口味單純、不踩雷的人", photo: "/menu/bento-yuzu-pork.jpg" },
  { name: "味噌照燒雞御食盒", main: "照燒雞肉，味噌香", who: "喜歡甘鹹、下飯口味的人", photo: "/menu/bento-miso-teriyaki-chicken.jpg" },
  { name: "檸檬蜜汁豚御食盒", main: "蜜汁豚肉，帶檸檬香氣", who: "怕膩、想要清爽感的人", photo: "/menu/bento-lemon-honey-pork.jpg" },
  { name: "七味照燒雞御食盒", main: "照燒雞肉，撒七味粉", who: "想要一點辣香、很開胃的人", photo: "/menu/bento-shichimi-chicken.jpg" },
];

const FAQ = [
  { q: "公司開會便當到底要訂幾個才能外送？", a: "只訂 $150 餐盒的話，1 公里內約 7 盒（$1,050）即可外送，距離越遠門檻越高，達門檻免運費。" },
  { q: "臨時要開會，今天訂今天送可以嗎？", a: "外送不接受當天預約，請前一天 21:00 前預約。" },
  { q: "會議餐盒的食材是哪裡來的？", a: "米用台南越光米，豬肉是西班牙豬肉，蔬菜每日新鮮配送，醬料店內自製。" },
  { q: "同事有人吃素，可以葷素混著訂嗎？", a: "可以，訂購時告知人數與葷素數量，蛋奶素可選日式烤素排御食盒（不含肉類，非全素）。" },
  { q: "行政要報帳，可以開收據嗎？", a: "可以，本店提供收據（不開發票），請訂購時告知收據抬頭。" },
  { q: "想自己去拿，店在哪、幾點開？", a: `${SITE.address}，${SITE.openDaysLabel} ${SITE.opens}–${SITE.closes}。` },
];

export default function Page() {
  const url = `${SITE.siteUrl}${PATH}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: title,
        description,
        inLanguage: "zh-TW",
        mainEntityOfPage: url,
        image: `${SITE.siteUrl}/og.jpg`,
        author: { "@type": "Organization", name: SITE.nameZh, url: SITE.siteUrl },
        publisher: { "@type": "Organization", name: SITE.fullName },
        datePublished: "2026-11-25",
        dateModified: "2026-12-03",
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "首頁", item: SITE.siteUrl },
          { "@type": "ListItem", position: 2, name: "會議餐盒", item: `${SITE.siteUrl}/meeting-bento` },
          { "@type": "ListItem", position: 3, name: "會議餐盒怎麼選", item: url },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <main className="mx-auto max-w-3xl px-4 py-8 md:py-12">
        <nav aria-label="麵包屑" className="text-sm text-ink-soft">
          <ol className="flex items-center gap-1">
            <li><Link href="/" className="hover:text-brand">首頁</Link></li>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <li><Link href="/meeting-bento" className="hover:text-brand">會議餐盒</Link></li>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <li aria-current="page" className="font-bold text-ink">怎麼選</li>
          </ol>
        </nav>

        <h1 className="mt-6 font-serif text-3xl font-bold leading-snug text-brand md:text-4xl">
          台北會議餐盒怎麼挑？訂幾個能外送、怎麼報帳？2026 最新完整解析
        </h1>
        <p className="mt-4">
          負責訂會議便當的人，最常卡在三件事：<strong>要訂幾個才送得到</strong>、<strong>口味怎麼分才不踩雷</strong>、<strong>報帳會不會麻煩</strong>。這篇由雙連站、馬偕醫院旁的摳門製研所，直接拆解會議餐盒的價格、外送門檻、葷素分配與訂購流程，看完就能下單。
        </p>
        <nav aria-label="文章目錄" className="mt-6 rounded border border-brand/15 bg-paper p-4 text-sm">
          <p className="font-bold">文章目錄</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li><a href="#answer" className="hover:text-brand">先看答案</a></li>
            <li><a href="#what" className="hover:text-brand">會議餐盒跟一般便當有什麼不同</a></li>
            <li><a href="#four" className="hover:text-brand">4 款葷食餐盒比較</a></li>
            <li><a href="#inside" className="hover:text-brand">一盒裡有什麼</a></li>
            <li><a href="#steps" className="hover:text-brand">訂購 3 步驟與外送門檻</a></li>
            <li><a href="#faq" className="hover:text-brand">網友常見問題</a></li>
            <li><a href="#summary" className="hover:text-brand">總結</a></li>
          </ol>
        </nav>

        <section id="answer" className="mt-8 scroll-mt-24 rounded border border-brand/15 bg-white/60 p-5">
          <h2 className="font-serif text-xl font-bold text-brand">先看答案</h2>
          <p className="mt-2"><strong>會議餐盒每盒 $150 均一價，葷食 4 款加蛋奶素 1 款，可開收據，前一天 21:00 前預約，1 公里內滿 $1,000 免運外送。</strong></p>
        </section>

        <h2 id="what" className="mt-10 scroll-mt-24 font-serif text-2xl font-bold text-brand">會議餐盒跟一般便當有什麼不同？</h2>
        <p className="mt-2"><strong>會議餐盒重點是好分配、好報帳、送得準時</strong>，不只是吃飽。</p>
        <p className="mt-2">一般便當店多半依菜色定價，人一多就要算價差；會議餐盒則是同價、分格裝、配菜固定，適合一次訂十幾盒。</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] text-sm">
            <caption className="sr-only">會議餐盒與一般便當比較</caption>
            <thead><tr className="border-b border-brand/15 text-left text-ink-soft"><th className="py-2">比較項目</th><th className="py-2">摳門會議餐盒</th><th className="py-2">一般便當</th></tr></thead>
            <tbody>
              <tr className="border-b border-brand/10"><td className="py-2">價格</td><td className="py-2">5 款均一價 $150</td><td className="py-2">依菜色不同</td></tr>
              <tr className="border-b border-brand/10"><td className="py-2">報帳</td><td className="py-2">可開收據</td><td className="py-2">視店家而定</td></tr>
              <tr className="border-b border-brand/10"><td className="py-2">葷素</td><td className="py-2">豚肉、雞肉、蛋奶素可混訂</td><td className="py-2">視店家而定</td></tr>
              <tr><td className="py-2">外送</td><td className="py-2">前一天 21:00 前預約，達門檻免運</td><td className="py-2">視店家而定</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="four" className="mt-10 scroll-mt-24 font-serif text-2xl font-bold text-brand">4 款葷食餐盒比較：怎麼分配不踩雷？</h2>
        <p className="mt-2"><strong>四款都是 $150，差在主菜與風味；豚肉、雞肉各兩款，各訂一些最保險。</strong></p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] text-sm">
            <caption className="sr-only">四款葷食餐盒比較</caption>
            <thead><tr className="border-b border-brand/15 text-left text-ink-soft"><th className="py-2">餐盒</th><th className="py-2">主菜</th><th className="py-2">風味</th><th className="py-2">適合</th></tr></thead>
            <tbody>
              {BENTOS.map((b) => (
                <tr key={b.name} className="border-b border-brand/10 last:border-0"><td className="py-2 font-bold">{b.name}</td><td className="py-2">{b.name.includes("雞") ? "雞肉" : "豚肉"}</td><td className="py-2">{b.main}</td><td className="py-2">{b.who}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3">分配小技巧：</p>
        <ol className="mt-1 list-decimal space-y-1 pl-5">
          <li><strong>先問有沒有人吃素</strong>，蛋奶素另外訂。</li>
          <li><strong>豚肉、雞肉各半</strong>，照顧不吃豬肉的同事。</li>
          <li><strong>辣味少訂一點</strong>，七味照燒雞給敢吃辣的人。</li>
        </ol>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {BENTOS.map((b) => (
            <li key={b.name} className="overflow-hidden rounded border border-brand/15 bg-paper">
              <ZoomImage
                src={b.photo}
                alt={`${b.name}實拍`}
                sizes="(min-width: 640px) 24rem, 100vw"
                className="aspect-[4/3] bg-oat"
              />
              <div className="p-4">
                <h3 className="font-serif text-lg font-bold text-brand">{b.name}</h3>
                <p className="mt-1 text-sm">{b.main}</p>
                <p className="text-sm text-ink-soft">適合：{b.who}</p>
                <p className="mt-1 font-num font-bold text-accent">$150</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm">蛋奶素的同仁可另選日式烤素排御食盒（蛋奶素），同樣 $150。</p>

        <h2 id="inside" className="mt-10 scroll-mt-24 font-serif text-2xl font-bold text-brand">一盒裡有什麼？</h2>
        <p className="mt-2"><strong>一份主菜、一份飯，加上多樣分格配菜。</strong></p>
        <p className="mt-2">
          御食盒用分格盒裝，主菜和飯放在一區，配菜分格擺放。照片中可看到玉子燒、烤櫛瓜、高麗菜紅蘿蔔絲、玉米、白蘿蔔、豆腐、竹輪、牛蒡絲等配菜，實際以當日供應為準。
        </p>

        <h3 className="mt-6 font-serif text-lg font-bold text-brand">食材從哪裡來？</h3>
        <p className="mt-2"><strong>米用台南越光米、豬肉用西班牙豬肉、蔬菜每日新鮮配送，醬料自己做。</strong></p>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li><strong>台南越光米</strong>：米粒Q彈、冷了也不容易變硬，會議時間拖長也好吃。</li>
          <li><strong>西班牙豬肉</strong>：柚香炙燒豚、檸檬蜜汁豚等豚肉餐盒，都使用西班牙豬肉。</li>
          <li><strong>自製醬料</strong>：柚香、味噌、檸檬蜜汁、照燒等醬料都由店內自己調，不是買現成的醬包。</li>
          <li><strong>蔬菜每日新鮮配送</strong>：配菜用的蔬菜每天新鮮配送進店，不囤貨。</li>
        </ol>
        <p className="mt-2">「對自己摳門，對客人大方」：能省的是店裡的開銷，不是食材。</p>

        <h2 id="steps" className="mt-10 scroll-mt-24 font-serif text-2xl font-bold text-brand">怎麼訂？3 步驟與外送門檻</h2>
        <p className="mt-2"><strong>前一天 21:00 前用 LINE 或電話預約，達距離門檻就免運送到。</strong></p>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li><strong>前一天 21:00 前預約</strong>：告知日期、送達時間、地址、人數與葷素數量。</li>
          <li><strong>店家確認</strong>：回覆距離、金額是否達門檻，以及口味分配。</li>
          <li><strong>準時送達或到店取</strong>：雙連捷運站 2 號出口步行約 4 分鐘。</li>
        </ol>
        <p className="mt-4 mb-4">一盒均一價 $150，不用依口味算價差，金額一眼就能算；企業行號可開收據。可加購桂花烏龍 $40、復刻紅茶 $30。</p>
        <DeliveryTiers />

        <h2 id="faq" className="mt-10 scroll-mt-24 font-serif text-2xl font-bold text-brand">網友常見問題 Q&amp;A</h2>
        <div className="mt-3 space-y-4">
          {FAQ.map((f) => (
            <div key={f.q}>
              <h3 className="font-bold">{f.q}</h3>
              <p className="text-sm">{f.a}</p>
            </div>
          ))}
        </div>

        <h2 id="summary" className="mt-10 scroll-mt-24 font-serif text-2xl font-bold text-brand">總結：會議餐交給摳門製研所</h2>
        <p className="mt-2"><strong>同價好算、可開收據、葷素都有，前一天 21:00 前預約就能免運送到。</strong></p>
        <p className="mt-2">訂會議餐最怕當天才發現送不到、口味分不均、報帳卡關。提早一天跟我們說人數和葷素，其他交給我們。</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={SITE.lineUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded bg-brand px-5 py-3 font-bold text-white">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />官方 LINE 團訂
          </a>
          <a href={SITE.phoneHref} className="inline-flex items-center justify-center gap-2 rounded border border-brand px-5 py-3 font-bold text-brand">
            <Phone className="h-5 w-5" aria-hidden="true" />{SITE.phoneDisplay}
          </a>
          <Link href="/meeting-bento" className="inline-flex items-center justify-center rounded border border-brand/30 px-5 py-3 text-brand">看完整會議餐盒頁</Link>
        </div>
        <aside className="mt-10 rounded border border-brand/15 bg-paper p-5" aria-label="作者">
          <p className="text-xs text-ink-soft">作者</p>
          <p className="mt-1 font-serif text-lg font-bold text-brand">{SITE.nameZh}</p>
          <p className="mt-1 text-sm">位於{SITE.address}，雙連捷運站、馬偕醫院旁的日式職人手作餐盒店，提供三角御結、日式炒麵與會議餐盒。</p>
        </aside>
      </main>
    </PageShell>
  );
}
