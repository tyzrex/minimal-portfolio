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
export default function ServicesSection() {
  return (
    <SectionWrapper>
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <SectionHeader title="what I do" />
          <p className="section-p-typography max-w-sm">Websites for your business. Interfaces for your product. Built with care from the first screen to launch.</p>
          <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4 hover:text-accent-red">Discuss your project <span aria-hidden="true">↗</span></a>
        </div>
        <div className="min-w-0 divide-y">
          {services.map((service, i) => (
            <div key={service.title} className="grid grid-cols-[1.5rem_1fr] gap-x-4 py-6 first:pt-6 sm:grid-cols-[2rem_1fr] md:grid-cols-[2rem_1fr_1.5fr] md:gap-x-6">
              <span className="pt-1 text-xs tabular-nums text-accent-red">0{i + 1}</span>
              <h3 className="sub-section-title-typography !mb-0">{service.title}</h3>
              <p className="col-start-2 mt-3 text-base leading-relaxed text-muted-foreground md:col-start-auto md:mt-0">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
