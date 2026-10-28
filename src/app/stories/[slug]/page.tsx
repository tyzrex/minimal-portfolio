import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { articles, readingTime } from "@/content/writing";
import Footer from "@/components/globals/footer";
import MaxWidthWrapper from "@/components/wrappers/max-width-wrapper";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const article = articles.find((a) => a.slug === params.slug);
  return article
    ? {
        title: article.title,
        description: article.description,
        alternates: { canonical: `/stories/${article.slug}` },
      }
    : {};
}
export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) notFound();
  return (
    <main id="main-content" tabIndex={-1}>
      <MaxWidthWrapper>
        <article className="mx-auto max-w-[68ch] py-10 md:py-16">
          <Link href="/stories" className="back-link">
            <ArrowLeft className="size-4" aria-hidden="true" /> All writing
          </Link>
          <header className="border-b pb-8">
            <p className="eyebrow">
              {article.category} · {readingTime(article)}
            </p>
            <h1 className="hero-typography">{article.title}</h1>
            <p className="section-p-typography mt-5">{article.description}</p>
          </header>
          <div className="space-y-10 py-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="sub-section-title-typography">
                  {section.heading}
                </h2>
                <div className="section-p-typography space-y-5 mt-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <p className="border-t pt-7 section-p-typography">
            Have a project to discuss?{" "}
            <Link
              href="/#contact"
              className="underline underline-offset-4 hover:text-accent-red"
            >
              Get in touch.
            </Link>
          </p>
        </article>
      </MaxWidthWrapper>
      <Footer />
    </main>
  );
}
