import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedProjects } from "@/content/projects";
import WorkCard from "@/components/reusables/work-card";
import MaxWidthWrapper from "@/components/wrappers/max-width-wrapper";
import Footer from "@/components/globals/footer";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

export function generateMetadata(): Metadata {
  const t = getDictionary(getServerLocale());
  return {
    title: t.workPage.metaTitle,
    description: t.workPage.metaDescription,
    alternates: { canonical: "/work" },
  };
}

export default function WorkPage() {
  const locale = getServerLocale();
  const t = getDictionary(locale);
  const { clientFeaturedProjects, personalFeaturedProjects } =
    getFeaturedProjects(locale);

  return (
    <main id="main-content" tabIndex={-1}>
      <MaxWidthWrapper>
        <header className="page-heading">
          <p className="eyebrow">{t.workPage.eyebrow}</p>
          <h1 className="hero-typography">
            {t.workPage.heading}
            <span className="text-accent-red">.</span>
          </h1>
          <p className="section-p-typography max-w-2xl mt-5">
            {t.workPage.lead}
          </p>
        </header>
        <nav aria-label={t.workPage.categoriesAria} className="flex flex-wrap gap-6 border-b pb-6 text-sm">
          <a href="#client-work" className="hover:text-accent-red">{t.workPage.clientJump}</a>
          <a href="#personal-work" className="hover:text-accent-red">{t.workPage.personalJump}</a>
        </nav>
        <section id="client-work" className="py-12 md:py-16 border-b scroll-mt-28">
          <h2 className="section-title-typography">{t.workPage.clientHeading}<span className="text-accent-red">.</span></h2>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {clientFeaturedProjects.map(project => <WorkCard key={project.slug} project={project} />)}
          </div>
        </section>
        <section id="personal-work" className="py-12 md:py-16 border-b scroll-mt-28">
          <h2 className="section-title-typography">{t.workPage.personalHeading}<span className="text-accent-red">.</span></h2>
          <p className="text-muted-foreground mt-3 mb-8">{t.workPage.personalLead}</p>
          <div className="grid items-stretch gap-8 sm:auto-rows-fr sm:grid-cols-2 xl:grid-cols-3">
            {personalFeaturedProjects.map(project => <WorkCard key={project.slug} project={project} />)}
          </div>
        </section>
        <section className="border-t py-10 md:py-14 flex flex-wrap gap-4 justify-between items-center">
          <p className="section-p-typography">
            {t.workPage.ctaQuestion}
          </p>
          <Link
            href="/#contact"
            className="inline-flex gap-2 items-center hover:text-accent-red"
          >
            {t.workPage.ctaLink}{" "}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </section>
      </MaxWidthWrapper>
      <Footer />
    </main>
  );
}
