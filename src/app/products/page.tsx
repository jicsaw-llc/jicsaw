import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = { title: "Products", description: "Moltambo, Langli, Twistwise, Morgrid and Talleaves, from Jicsaw LLC." };

export default function ProductsPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-forest">Products</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">Everything Jicsaw makes</h1>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}
