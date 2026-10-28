import Link from "next/link";
import SectionHeader from "../reusables/section-header";
import SectionWrapper from "../wrappers/section-wrapper";

export default function AboutSection() {
  return (
    <SectionWrapper>
      <div className="grid md:grid-cols-[1fr_2fr] gap-6 md:gap-12">
        <SectionHeader title="about me" />
        <div>
          <p className="section-p-typography">
            I&apos;m a frontend developer based in Kathmandu, with a background
            in computer science and experience building React and Next.js
            applications. I also take photographs, explore personal projects,
            and work with businesses on their websites.
          </p>
          <Link
            href="/about"
            className="mt-5 inline-block text-sm underline underline-offset-4 hover:text-accent-red"
          >
            More about my background →
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
