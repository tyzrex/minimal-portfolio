import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProjects } from "@/content/projects";
import WorkCard from "../reusables/work-card";
import SectionHeader from "../reusables/section-header";
import SectionWrapper from "../wrappers/section-wrapper";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

export default function FeaturedWorkSection() {
  const locale = getServerLocale();
  const t = getDictionary(locale);
  const { clientFeaturedProjects } = getFeaturedProjects(locale);

  return (
    <SectionWrapper>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <SectionHeader title={t.featuredWork.title} />
        <Link
          href="/work"
          className="mb-6 inline-flex items-center gap-2 text-sm hover:text-accent-red"
        >
          {t.featuredWork.selectedWork} <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {clientFeaturedProjects.map(project => <WorkCard key={project.slug} project={project} />)}
      </div>
    </SectionWrapper>
  );
}
