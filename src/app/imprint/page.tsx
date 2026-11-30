import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/globals/footer";
import MaxWidthWrapper from "@/components/wrappers/max-width-wrapper";
import { getDictionary } from "@/content/locales";
import { getServerLocale } from "@/lib/i18n-server";

export function generateMetadata(): Metadata {
  const t = getDictionary(getServerLocale());
  return {
    title: t.imprintPage.metaTitle,
    description: t.imprintPage.metaDescription,
    alternates: { canonical: "/imprint" },
    robots: { index: false, follow: true },
  };
}

export default function ImprintPage() {
  const t = getDictionary(getServerLocale());

  return (
    <main id="main-content" tabIndex={-1}>
      <MaxWidthWrapper>
        <header className="page-heading">
          <p className="eyebrow">{t.imprintPage.eyebrow}</p>
          <h1 className="hero-typography">
            {t.imprintPage.heading}
            <span className="text-accent-red">.</span>
          </h1>
          <p className="mt-5 max-w-2xl rounded-lg border bg-secondary/40 px-4 py-3 text-sm text-muted-foreground">
            {t.imprintPage.noticeBanner}
          </p>
        </header>

        <div className="divide-y">
          {t.imprintPage.sections.map((section) => (
            <section
              key={section.heading}
              className="grid gap-4 py-8 md:grid-cols-[1fr_2fr] md:gap-12 md:py-12"
            >
              <h2 className="sub-section-title-typography">{section.heading}</h2>
              <div className="section-p-typography space-y-1.5">
                {section.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="border-t py-8 text-sm text-muted-foreground">
          {t.imprintPage.privacyLinkPrompt}
          <Link
            href="/privacy"
            className="underline underline-offset-4 hover:text-accent-red"
          >
            {t.imprintPage.privacyLinkLabel}
          </Link>
          .
        </div>
      </MaxWidthWrapper>
      <Footer />
    </main>
  );
}
