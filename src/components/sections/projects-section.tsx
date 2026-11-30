import { getFeaturedProjects } from "@/content/projects";
import WorkCard from "../reusables/work-card";
import SectionHeader from "../reusables/section-header";
import SectionWrapper from "../wrappers/section-wrapper";
import GithubContributions from "./github-section";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

export default function ProjectSection() {
  const locale = getServerLocale();
  const t = getDictionary(locale);
  const { personalFeaturedProjects } = getFeaturedProjects(locale);

  return (
    <>
      <SectionWrapper>
        <SectionHeader title={t.personalProjects.title} />
        <p className="section-p-typography mb-8 max-w-2xl">{t.personalProjects.description}</p>
        <div className="grid items-stretch gap-8 mb-12 sm:auto-rows-fr sm:grid-cols-2 xl:grid-cols-3 md:mb-16">
          {personalFeaturedProjects.map(project => <WorkCard key={project.slug} project={project} />)}
        </div>

        <GithubContributions />
      </SectionWrapper>
    </>
  );
}
