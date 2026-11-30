import Link from "next/link";
import SectionHeader from "../reusables/section-header";
import SectionWrapper from "../wrappers/section-wrapper";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

export default function AboutSection() {
  const t = getDictionary(getServerLocale());

  return (
    <SectionWrapper>
      <div className="grid md:grid-cols-[1fr_2fr] gap-6 md:gap-12">
        <SectionHeader title={t.homeAbout.title} />
        <div>
          <p className="section-p-typography">{t.homeAbout.body}</p>
          <Link
            href="/about"
            className="mt-5 inline-block text-sm underline underline-offset-4 hover:text-accent-red"
          >
            {t.homeAbout.cta}
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
