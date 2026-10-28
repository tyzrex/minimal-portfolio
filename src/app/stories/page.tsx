import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/globals/footer";
import MaxWidthWrapper from "@/components/wrappers/max-width-wrapper";
import { articles, readingTime } from "@/content/writing";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Practical notes on planning websites, presenting projects, and building dependable interfaces.",
  alternates: { canonical: "/stories" },
};
export default function WritingPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <MaxWidthWrapper>
        <header className="page-heading">
          <p className="eyebrow">Notes from the work</p>
          <h1 className="hero-typography">
            Writing<span className="text-accent-red">.</span>
          </h1>
          <p className="section-p-typography max-w-2xl mt-5">
            Short, practical notes about planning websites and building
            interfaces.
          </p>
        </header>
        <div className="divide-y">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="py-8 md:py-12 grid md:grid-cols-[1fr_3fr] gap-4 md:gap-12"
            >
              <p className="text-sm text-muted-foreground">
                {article.category} · {readingTime(article)}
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
