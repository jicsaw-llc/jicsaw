/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";
import { SUPPORT_EMAIL } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="bg-sage">
        <div className="mx-auto max-w-6xl px-5 pb-20 pt-20 sm:pb-28 sm:pt-28">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">Learning software and tools</p>
          <h1 className="mt-4 max-w-3xl text-balance text-5xl font-semibold leading-[1.04] tracking-[-0.03em] sm:text-7xl">Learn by doing.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Jicsaw makes apps that teach through practice and tools that explain what they show. Master the times tables with Moltambo, speak a new language with Langli, solve the cube with Twistwise, and read the energy grid with Morgrid.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/products" className="rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-black">
              See our products
            </Link>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="rounded-full border border-ink/20 bg-white px-6 py-3.5 text-[15px] font-semibold hover:border-ink/40">
              Get in touch
            </a>
          </div>
          <div className="mt-14 flex flex-wrap gap-3">
            {PRODUCTS.map((p) => (
              <a key={p.id} href={p.href} className="flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[15px] font-medium shadow-sm ring-1 ring-black/5 hover:ring-black/15">
                <img src={p.icon} alt="" width={32} height={32} className="h-8 w-8 rounded-[9px]" />
                {p.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Products</h2>
          <Link href="/products" className="text-[15px] font-semibold underline underline-offset-4">
            All products
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-24">
        <div className="grid gap-10 rounded-[32px] bg-[#15211b] px-7 py-14 text-white sm:px-14 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-leaf">About</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">Practice, not lectures.</h2>
          </div>
          <div className="space-y-4 text-[17px] leading-relaxed text-white/80">
            <p>Every Jicsaw app teaches by having you do the thing. Moltambo&apos;s rounds come back to the facts you miss. Langli gives you one phrase a day to hear and say out loud. Twistwise walks you through a solve one move at a time.</p>
            <p>Our tools work the same way: Morgrid shows battery owners not just a plan but how it was worked out, from public grid data. Jicsaw LLC builds and runs each product itself, from the code to the support inbox, and also runs Talleaves, our store for the outdoors.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-24">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Contact</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          For help with any of our products, partnerships or press, email{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-ink underline underline-offset-4">
            {SUPPORT_EMAIL}
          </a>
          . We usually answer within two business days.
        </p>
      </section>
    </>
  );
}
