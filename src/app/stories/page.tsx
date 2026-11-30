import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/globals/footer";
import MaxWidthWrapper from "@/components/wrappers/max-width-wrapper";
import { getArticles, readingTime } from "@/content/writing";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

export function generateMetadata(): Metadata {
  const t = getDictionary(getServerLocale());
  return {
    title: t.writingPage.metaTitle,
    description: t.writingPage.metaDescription,
    alternates: { canonical: "/stories" },
  };
}
export default function WritingPage() {
  const locale = getServerLocale();
  const t = getDictionary(locale);
  const localizedArticles = getArticles(locale);

  return (
    <main id="main-content" tabIndex={-1}>
      <MaxWidthWrapper>
        <header className="page-heading">
          <p className="eyebrow">{t.writingPage.eyebrow}</p>
          <h1 className="hero-typography">
            {t.writingPage.heading}<span className="text-accent-red">.</span>
          </h1>
          <p className="section-p-typography max-w-2xl mt-5">
            {t.writingPage.lead}
          </p>
        </header>
        <div className="divide-y">
          {localizedArticles.map((article) => (
            <article
              key={article.slug}
              className="py-8 md:py-12 grid md:grid-cols-[1fr_3fr] gap-4 md:gap-12"
            >
              <p className="text-sm text-muted-foreground">
                {article.category} · {readingTime(article, locale)}
              </p>
              <div className="max-w-2xl">
                <h2 className="sub-section-title-typography">
                  <Link
                    href={`/stories/${article.slug}`}
                    className="hover:text-accent-red"
                  >
                    {article.title}{" "}
                    <ArrowUpRight
                      className="inline size-4"
                      aria-hidden="true"
                    />
                  </Link>
                </h2>
                <p className="section-p-typography mt-3">
                  {article.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </MaxWidthWrapper>
      <Footer />
    </main>
  );
}
