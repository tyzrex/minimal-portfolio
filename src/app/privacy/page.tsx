import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/globals/footer";
import MaxWidthWrapper from "@/components/wrappers/max-width-wrapper";
import { getDictionary } from "@/content/locales";
import { getServerLocale } from "@/lib/i18n-server";

export function generateMetadata(): Metadata {
  const t = getDictionary(getServerLocale());
  return {
    title: t.privacyPage.metaTitle,
    description: t.privacyPage.metaDescription,
    alternates: { canonical: "/privacy" },
  };
}

export default function PrivacyPage() {
  const t = getDictionary(getServerLocale());

  return (
    <main id="main-content" tabIndex={-1}>
      <MaxWidthWrapper>
        <header className="page-heading">
          <p className="eyebrow">{t.privacyPage.eyebrow}</p>
          <h1 className="hero-typography">
            {t.privacyPage.heading}
            <span className="text-accent-red">.</span>
          </h1>
          <p className="section-p-typography mt-5 max-w-3xl">
            {t.privacyPage.lead}
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            {t.privacyPage.updated}
          </p>
        </header>

        <div className="divide-y">
          {t.privacyPage.sections.map((section) => (
            <section
              key={section.heading}
              className="grid gap-4 py-8 md:grid-cols-[1fr_2fr] md:gap-12 md:py-12"
            >
              <h2 className="sub-section-title-typography">{section.heading}</h2>
              <div className="section-p-typography space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="border-t py-8 text-sm text-muted-foreground">
          <Link
            href="/imprint"
            className="underline underline-offset-4 hover:text-accent-red"
          >
            {t.nav.imprint} →
          </Link>
        </div>
      </MaxWidthWrapper>
      <Footer />
    </main>
  );
}
