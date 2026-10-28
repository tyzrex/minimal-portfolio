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
    "Sulav Baral is a frontend developer in Kathmandu working with React and Next.js. Experience, education, and tools.",
  alternates: { canonical: "/about" },
};
export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <MaxWidthWrapper>
        <header className="page-heading">
          <p className="eyebrow">Kathmandu, Nepal</p>
          <h1 className="hero-typography">
            About Sulav<span className="text-accent-red">.</span>
          </h1>
          <div className="mt-6 max-w-2xl space-y-5 section-p-typography">
            <p>
              I&apos;m a frontend developer with experience building React and
              Next.js websites and applications. My work includes business
              websites, dashboards, and personal tools.
            </p>
            <p>
              I studied computer science at Prime College and have worked in
              frontend roles since 2023. I currently work as an Associate
              Software Engineer at Hamro Patro and take on freelance projects.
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
