/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { APPS, getApp, priceText } from "@/lib/apps";
import { SUPPORT_EMAIL } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => APPS.map((a) => ({ app: a.id }));

export async function generateMetadata({ params }: { params: Promise<{ app: string }> }): Promise<Metadata> {
  const app = getApp((await params).app);
  return app ? { title: `${app.name}: support`, description: `${app.name}: ${app.tagline} Help, price and contact.` } : {};
}

export default async function AppPage({ params }: { params: Promise<{ app: string }> }) {
  const app = getApp((await params).app);
  if (!app) notFound();
  return (
    <div className="mx-auto max-w-3xl px-5 pt-16">
      <img src={app.icon} alt="" width={96} height={96} className="h-24 w-24 rounded-[26px] shadow-md" />
      <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">{app.name}</h1>
      <p className="mt-2 text-xl font-medium text-forest">{app.tagline}</p>
      <p className="mt-5 text-lg leading-relaxed text-muted">{app.intro}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="inline-block rounded-full bg-sage px-3 py-1.5 text-sm font-semibold text-forest">Coming soon to the App Store</span>
        <a href={app.web} className="inline-block rounded-full bg-ink px-4 py-1.5 text-sm font-semibold text-white">
          Try it in your browser
        </a>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {app.features.map(([title, text]) => (
          <div key={title} className="rounded-2xl border border-black/10 p-5">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">Support</h2>
      <div className="mt-4 space-y-6 text-[16px] leading-relaxed text-muted">
        <div>
          <h3 className="font-semibold text-ink">Contact</h3>
          <p className="mt-1">
            Email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(app.name)}`} className="font-semibold text-ink underline underline-offset-4">
              {SUPPORT_EMAIL}
            </a>{" "}
            with any question or problem. We answer within two business days.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-ink">Price</h3>
          <p className="mt-1">{priceText(app.name)}</p>
        </div>
        <div>
          <h3 className="font-semibold text-ink">A new iPhone</h3>
          <p className="mt-1">Download {app.name} again from the App Store with the same Apple ID; you won&apos;t be charged again. Your progress is kept on each iPhone, so it starts fresh on a new one.</p>
        </div>
        <div>
          <h3 className="font-semibold text-ink">Your progress</h3>
          <p className="mt-1">Tap the person button on {app.name}&apos;s home screen (or Your progress in Settings) to see your streak and scores, and Share my progress to send them through the share sheet.</p>
        </div>
        <div>
          <h3 className="font-semibold text-ink">On the web</h3>
          <p className="mt-1">
            Try {app.name} in a browser at{" "}
            <a href={app.web} className="font-semibold text-ink underline underline-offset-4">
              {app.web.replace("https://", "")}
            </a>
            . Progress there is kept in that browser.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-ink">Refunds</h3>
          <p className="mt-1">
            Apple handles refunds for App Store purchases: request one at{" "}
            <a href="https://reportaproblem.apple.com" className="font-semibold text-ink underline underline-offset-4">
              reportaproblem.apple.com
            </a>
            .
          </p>
        </div>
      </div>
      <p className="mt-10 text-[15px]">
        <Link href={`/${app.id}/privacy`} className="font-semibold underline underline-offset-4">
          {app.name} Privacy Policy
        </Link>
        <span className="mx-2 text-muted">·</span>
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" className="font-semibold underline underline-offset-4">
          Terms of Use (Apple&apos;s standard EULA)
        </a>
      </p>
    </div>
  );
}
