import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/data";

/**
 * 桌機版右下角常駐 LINE 訂餐按鈕。
 * 手機版隱藏：手機已有底部「電話／LINE」轉換列，不重複顯示。
 */
export default function FloatingLine() {
  const base = "inline-flex items-center gap-2 rounded px-5 py-3 font-bold text-white";
  return (
    <div className="floating-line fixed right-6 z-[60] hidden flex-col items-end gap-2 md:flex">
      <a href={SITE.lineUrl} data-line="corporate" target="_blank" rel="noopener noreferrer" className={`${base} bg-brand hover:opacity-90`}>
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        LINE 企業團訂諮詢
      </a>
      <a href={SITE.lineUrl} data-line="personal" target="_blank" rel="noopener noreferrer" className={`${base} bg-accent hover:bg-accent-dark`}>
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        LINE 個人快取預約
      </a>
    </div>
  );
}
