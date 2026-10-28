import SectionHeader from "../reusables/section-header";
import SectionWrapper from "../wrappers/section-wrapper";

const services = [
  {
    title: "Business websites",
    description:
      "A responsive site that explains what your business does, presents your services, and makes it easy for customers to contact you.",
  },
  {
    title: "Web applications",
    description:
      "React and Next.js interfaces for dashboards, account-based tools, and workflows, with API and CMS integrations where needed.",
  },
  {
    title: "Design to development",
    description:
      "An existing design turned into a working interface, with attention to smaller screens, keyboard navigation, and consistent components.",
  },
];
const process = [
  {
    title: "Discuss & scope",
    description:
      "We clarify the audience, required pages or features, content, budget, and timeline before agreeing on the work.",
  },
  {
    title: "Build & review",
    description:
      "I implement the agreed scope and share progress for feedback, checking layouts and interactions across screen sizes.",
  },
  {
    title: "Launch & handover",
    description:
      "We review the finished work, prepare it for deployment, and go through how to use or update it. Ongoing support can be scoped separately.",
  },
];
export default function ServicesSection() {
  return (
    <SectionWrapper>
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <SectionHeader title="what I do" />
          <p className="section-p-typography max-w-sm">Websites for your business. Interfaces for your product. Built with care from the first screen to launch.</p>
          <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4 hover:text-accent-red">Discuss your project <span aria-hidden="true">↗</span></a>
        </div>
        <div className="min-w-0 divide-y border-y">
          {services.map((service, i) => (
            <div key={service.title} className="grid grid-cols-[1.5rem_1fr] gap-x-4 py-6 first:pt-6 sm:grid-cols-[2rem_1fr] md:grid-cols-[2rem_1fr_1.5fr] md:gap-x-6">
              <span className="pt-1 text-xs tabular-nums text-accent-red">0{i + 1}</span>
              <h3 className="sub-section-title-typography !mb-0">{service.title}</h3>
              <p className="col-start-2 mt-3 text-base leading-relaxed text-muted-foreground md:col-start-auto md:mt-0">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10 border-t pt-8 md:mt-14 md:pt-10">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="sub-section-title-typography !mb-0">Working together</h3>
          <p className="text-sm text-muted-foreground">A clear scope. Regular feedback. A considered handover.</p>
        </div>
        <ol className="grid gap-0 md:grid-cols-3 md:gap-8">
          {process.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[1.75rem_1fr] gap-x-4 pb-7 last:pb-0 md:block md:pb-0">
              <div className="relative self-stretch md:mb-4 md:flex md:items-center md:gap-4">
                <span className="relative z-10 flex size-7 items-center justify-center rounded-full border bg-background text-xs tabular-nums">{i + 1}</span>
                {i < process.length - 1 && <span aria-hidden="true" className="absolute left-3.5 top-7 h-full border-l md:static md:h-px md:flex-1 md:border-l-0 md:border-t" />}
              </div>
              <div>
                <h4 className="text-base averta-semibold mb-2">{step.title}</h4>
                <p className="text-base text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  );
}
