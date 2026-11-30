import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { APPS, getApp } from "@/lib/apps";
import { SUPPORT_EMAIL } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => APPS.map((a) => ({ app: a.id }));

export async function generateMetadata({ params }: { params: Promise<{ app: string }> }): Promise<Metadata> {
  const app = getApp((await params).app);
  return app ? { title: `${app.name} Privacy Policy` } : {};
}

export default async function AppPrivacy({ params }: { params: Promise<{ app: string }> }) {
  const app = getApp((await params).app);
  if (!app) notFound();
  return (
    <article className="mx-auto max-w-3xl px-5 pt-16 text-[16px] leading-relaxed text-muted">
      <h1 className="text-4xl font-semibold tracking-tight text-ink">{app.name} Privacy Policy</h1>
      <p className="mt-2 text-sm">Last updated {app.updated}</p>
      <p className="mt-8">
        {app.name} is an iPhone app made by Jicsaw LLC (&ldquo;we&rdquo;). The short version: {app.name} doesn&apos;t collect personal information, has no accounts, ads or tracking, and keeps your progress on your iPhone.
      </p>
      {app.privacy.map((s) => (
        <section key={s.heading}>
          <h2 className="mt-10 text-lg font-semibold text-ink">{s.heading}</h2>
          <p className="mt-3">{s.text}</p>
        </section>
      ))}
      <h2 className="mt-10 text-lg font-semibold text-ink">Changes and contact</h2>
      <p className="mt-3">
        If {app.name} ever needs to collect more, this policy will change first, with the date above. Questions:{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-ink underline underline-offset-4">
          {SUPPORT_EMAIL}
        </a>
        .
      </p>
    </article>
  );
}
