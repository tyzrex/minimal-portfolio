import { personalFeaturedProjects } from "@/content/projects";
import WorkCard from "../reusables/work-card";
import SectionHeader from "../reusables/section-header";
import SectionWrapper from "../wrappers/section-wrapper";
import GithubContributions from "./github-section";

export default function ProjectSection() {
  return (
    <>
      <SectionWrapper>
        <SectionHeader title="personal projects & experiments" />
        <p className="section-p-typography mb-8 max-w-2xl">Independent tools and application ideas, from everyday utilities to projects built to explore new technologies.</p>
        <div className="grid items-stretch gap-8 mb-12 sm:auto-rows-fr sm:grid-cols-2 xl:grid-cols-3 md:mb-16">
          {personalFeaturedProjects.map(project => <WorkCard key={project.slug} project={project} />)}
        </div>

        <GithubContributions />
      </SectionWrapper>
    </>
  );
}
