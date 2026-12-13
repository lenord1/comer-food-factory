"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

/**
 * 可點擊放大的圖片。外層維持原本的版面（由 className 決定尺寸與比例），
 * 點擊後以全螢幕視窗顯示大圖；按 Esc、點背景或關閉鈕即可關閉。
 */
export default function ZoomImage({
  src,
  alt,
  sizes,
  priority,
  className = "",
  imgClassName = "object-cover",
  children,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** 外層容器（需含比例，例如 aspect-[4/3]） */
  className?: string;
  imgClassName?: string;
  /** 疊在圖片上的內容（例如「示意圖」標籤） */
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <div className={`relative ${className}`}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`放大查看：${alt}`}
          className="absolute inset-0 block h-full w-full cursor-zoom-in"
        >
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={imgClassName} />
        </button>
        {children}
      </div>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3"
          style={{ backgroundColor: "rgba(0,0,0,0.88)" }}
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="關閉大圖"
            className="absolute right-3 top-3 rounded-full p-2 text-ink"
            style={{ backgroundColor: "#fff" }}
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className="max-h-[92vh] max-w-[96vw] rounded object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
