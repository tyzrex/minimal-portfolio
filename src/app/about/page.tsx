import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/globals/footer";
import ExperienceSection from "@/components/sections/experience-section";
import EducationSection from "@/components/sections/education-section";
import SkillSection from "@/components/sections/skills-section";
import MaxWidthWrapper from "@/components/wrappers/max-width-wrapper";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sulav Baral is a software engineer from Kathmandu, now based in Ilmenau, Germany, pursuing a Master's in Data Science at TU Ilmenau.",
  alternates: { canonical: "/about" },
};
export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <MaxWidthWrapper>
        <header className="page-heading">
          <p className="eyebrow">Ilmenau, Germany · Kathmandu, Nepal</p>
          <h1 className="hero-typography">
            About Sulav<span className="text-accent-red">.</span>
          </h1>
          <div className="mt-6 max-w-2xl space-y-5 section-p-typography">
            <p>
              I&apos;m a software engineer from Kathmandu, Nepal, now based in
              Ilmenau, Germany. I build web applications and products across
              the stack, including business websites, dashboards, and personal
              tools.
            </p>
            <p>
              I&apos;m pursuing a Master&apos;s in Data Science at TU Ilmenau,
              building on my computer science degree from Prime College. I&apos;ve
              worked in software development since 2023 and most recently was
              an Associate Software Engineer at Hamro Patro, where I worked
              until November 4, 2026. I also take on freelance projects.
            </p>
            <p>
              Outside development, I take photographs on my phone and camera.
              You can find those on my{" "}
              <Link
                href="/photography"
                className="underline underline-offset-4 hover:text-accent-red"
              >
                photography page
              </Link>
              , and practical notes about web projects in{" "}
              <Link
                href="/stories"
                className="underline underline-offset-4 hover:text-accent-red"
              >
                writing
              </Link>
              .
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/#contact">Contact me</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="/Sulav_Baral_Resume.pdf" download>
                Download résumé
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
