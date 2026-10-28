import { personalProjects } from "@/content/projects";
import MinorProjectCards from "../reusables/minor-project-card";
import ProjectCard from "../reusables/project-card";
import SectionHeader from "../reusables/section-header";
import SectionSubHeader from "../reusables/section-sub-header";
import SectionWrapper from "../wrappers/section-wrapper";
import {
  SiNextdotjs,
  SiFlask,
  SiPython,
  SiJavascript,
  SiPostgresql,
  SiPrisma,
  SiVercel,
  SiTailwindcss,
  SiReact,
  SiShadcnui,
  SiTypescript,
} from "@icons-pack/react-simple-icons";
import GithubContributions from "./github-section";

export default function ProjectSection() {
  return (
    <>
      <SectionWrapper>
        <SectionHeader title="personal projects & experiments" />
        <p className="section-p-typography mb-8 max-w-2xl">Independent tools and application ideas, from everyday utilities to projects built to explore new technologies.</p>
        <div className="grid gap-10 mb-12 sm:gap-14 md:mb-16">
          {personalProjects.map((project, idx) => (
            <div key={project.slug} className="min-w-0 border-b pb-10 last:border-b-0 last:pb-0 sm:pb-14">
              <ProjectCard name={project.name} description={project.summary} techs={project.stack} image={project.images} className={idx % 2 ? "lg:order-last" : ""} slug={project.slug} source={project.source} live={project.live} />
            </div>
          ))}
        </div>

        <SectionSubHeader title="Experiments" />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 mt-10 gap-5">
          {minorProjects.map((project, idx) => (
            <MinorProjectCards
              key={idx}
              name={project.name}
              description={project.description}
              image={project.images}
              techs={project.techs}
              source={project.source}
            />
          ))}
        </div>

        <GithubContributions />
      </SectionWrapper>
    </>
  );
}

const minorProjects = [
  {
    name: "tyz-ui: my personal component library",
    source: "https://github.com/tyzrex/tyz-ui",
    description:
      "A collection of TailwindCSS components for my personal use for faster development",
    techs: [
      <SiNextdotjs size={18} key="SiNextdotjs" />,
      <SiReact size={18} key="SiReact" />,
      <SiTypescript size={18} key="SiTypescript" />,
      <SiTailwindcss size={18} key="SiTailwindcss" />,
    ],
    images: "tyz-ui.png",
  },

  {
    name: "Digital Scavenger Hunt",
    source: "https://github.com/tyzrex/ICT-Digital-Scavenger-Hunt",
    description:
      "Digital Version of Scavenger Hunt a QR based game which is a fun starter for events",
    techs: [
      <SiNextdotjs size={18} key="SiNextdotjs" />,
      <SiTailwindcss size={18} key="SiTailwindcss" />,
      <SiPostgresql size={18} key="SiPostgresql" />,
      <SiPrisma size={18} key="SiPrisma" />,
    ],
    images: "scanvenger.png",
  },
  {
    name: "Hackaverse Genesis Landing",
    source: "https://github.com/tyzrex/Hackaverse-Genesis",
    description:
      "Landing page for the Hackaverse Genesis event in 2024",
    techs: [
      <SiReact size={18} key="SiReact" />,
      <SiTypescript size={18} key="SiTypescript" />,
      <SiShadcnui size={18} key="SiShadcnui" />,
      <SiVercel size={18} key="SiVercel" />,
    ],
    images: "hackaverse.png",
  },
  {
    name: "Old Question Site CSIT ",
    source: "https://github.com/tyzrex/Old-Questions-Site",
    description:
      "Collection of old questions for CSIT with some features such as marking questions",
    techs: [
      <SiFlask size={18} key="SiFlask" />,
      <SiPython size={18} key="SiPython" />,
      <SiJavascript size={18} key="SiJavascript" />,
      <SiTailwindcss size={18} key="SiTailwindcss" />,
    ],
    images: "oldqsnsite.png",
  },
];
