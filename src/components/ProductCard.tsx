/* eslint-disable @next/next/no-img-element */
import type { Product } from "@/lib/products";

export function ProductCard({ p }: { p: Product }) {
  return (
    <a href={p.href} className="group flex h-full flex-col rounded-3xl border border-black/10 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]">
      <img src={p.icon} alt="" width={64} height={64} className="h-16 w-16 rounded-[18px] shadow-sm" />
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-muted">{p.kind}</p>
      <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</h3>
      <p className="mt-1 text-[15px] font-medium text-forest">{p.line}</p>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{p.text}</p>
      {p.status ? <p className="mt-5 self-start rounded-full bg-sage px-2.5 py-1 text-xs font-semibold text-forest">{p.status}</p> : null}
      <p className={`${p.status ? "mt-3" : "mt-6"} inline-flex items-center gap-1.5 text-[15px] font-semibold`}>
        {p.cta}
        <span aria-hidden className="transition group-hover:translate-x-0.5">→</span>
      </p>
    </a>
  );
}
