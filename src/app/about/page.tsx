import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/globals/footer";
import ExperienceSection from "@/components/sections/experience-section";
import EducationSection from "@/components/sections/education-section";
import SkillSection from "@/components/sections/skills-section";
import MaxWidthWrapper from "@/components/wrappers/max-width-wrapper";
import { Button } from "@/components/ui/button";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

export function generateMetadata(): Metadata {
  const t = getDictionary(getServerLocale());
  return {
    title: t.aboutPage.metaTitle,
    description: t.aboutPage.metaDescription,
    alternates: { canonical: "/about" },
  };
}

export default function AboutPage() {
  const t = getDictionary(getServerLocale());

  return (
    <main id="main-content" tabIndex={-1}>
      <MaxWidthWrapper>
        <header className="page-heading">
          <p className="eyebrow">{t.aboutPage.eyebrow}</p>
          <h1 className="hero-typography">
            {t.aboutPage.heading}
            <span className="text-accent-red">.</span>
          </h1>
          <div className="mt-6 max-w-2xl space-y-5 section-p-typography">
            <p>{t.aboutPage.p1}</p>
            <p>{t.aboutPage.p2}</p>
            <p>
              {t.aboutPage.p3BeforePhoto}
              <Link
                href="/photography"
                className="underline underline-offset-4 hover:text-accent-red"
              >
                {t.aboutPage.p3PhotoLink}
              </Link>
              {t.aboutPage.p3Between}
              <Link
                href="/stories"
                className="underline underline-offset-4 hover:text-accent-red"
              >
                {t.aboutPage.p3WritingLink}
              </Link>
              {t.aboutPage.p3After}
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/#contact">{t.aboutPage.contactMe}</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="/Sulav_Baral_Resume.pdf" download>
                {t.aboutPage.downloadResume}
              </a>
            </Button>
          </div>
        </header>
        <ExperienceSection />
        <SkillSection />
        <EducationSection />
      </MaxWidthWrapper>
      <Footer />
    </main>
  );
}
