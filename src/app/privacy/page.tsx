import type { Metadata } from "next";
import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-16 text-[16px] leading-relaxed text-muted">
      <h1 className="text-4xl font-semibold tracking-tight text-ink">Privacy Policy</h1>
      <p className="mt-2 text-sm">Last updated November 30, 2026</p>
      <p className="mt-8">
        This page covers jicsaw.com, Jicsaw LLC&apos;s company site. It has no accounts, forms, cookies or analytics, and collects nothing about you. Our hosting provider, Cloudflare, processes standard request data (such as IP address and the page asked for) to serve and protect the site.
      </p>
      <p className="mt-4">Each product has its own policy:</p>
      <ul className="mt-3 list-disc space-y-1.5 pl-5">
        <li>
          <a href="https://morgrid.com/privacy" className="text-ink underline underline-offset-4">Morgrid</a>
        </li>
        <li>
          <a href="https://talleaves.jicsaw.workers.dev/privacy" className="text-ink underline underline-offset-4">Talleaves</a>
        </li>
        <li>
          <a href="https://twistwise.pages.dev/privacy" className="text-ink underline underline-offset-4">Twistwise</a>
        </li>
        <li>
          <Link href="/moltambo/privacy" className="text-ink underline underline-offset-4">Moltambo</Link>
        </li>
        <li>
          <Link href="/langli/privacy" className="text-ink underline underline-offset-4">Langli</Link>
        </li>
      </ul>
      <p className="mt-8">
        Questions: <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-ink underline underline-offset-4">{SUPPORT_EMAIL}</a>.
      </p>
    </article>
  );
}
