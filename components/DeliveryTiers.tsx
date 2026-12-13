import { DELIVERY_MINIMUM, DELIVERY_RULE_SHORT } from "@/lib/data";

/** 外送門檻（首頁與會議餐盒頁共用） */
export default function DeliveryTiers() {
  return (
    <div className="rounded border border-brand/15 bg-white/60 p-5">
      <h3 className="font-serif text-lg font-bold text-brand">外送門檻</h3>
      <p className="mt-2 font-num text-2xl font-bold tabular-nums text-accent">
        滿 ${DELIVERY_MINIMUM.toLocaleString("en-US")} 免運費
      </p>
      <p className="mt-2 text-sm font-bold">{DELIVERY_RULE_SHORT}</p>
    </div>
  );
}
