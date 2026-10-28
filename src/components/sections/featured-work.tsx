import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clientProjects } from "@/content/projects";
import WorkCard from "../reusables/work-card";
import SectionHeader from "../reusables/section-header";
import SectionWrapper from "../wrappers/section-wrapper";

export default function FeaturedWorkSection() {
  return (
    <SectionWrapper>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <SectionHeader title="client projects" />
        <Link
          href="/work"
          className="mb-6 inline-flex items-center gap-2 text-sm hover:text-accent-red"
        >
          All projects <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {clientProjects.map((project) => (
          <WorkCard key={project.slug} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
}
