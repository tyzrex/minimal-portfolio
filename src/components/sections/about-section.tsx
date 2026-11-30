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
            I&apos;m a software engineer from Kathmandu, Nepal, now based in
            Ilmenau, Germany, where I&apos;m pursuing a Master&apos;s in Data
            Science at TU Ilmenau. With a computer science background and
            experience building web applications and products, I work across
            the stack. I carry both places with me through photography and
            personal projects.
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
