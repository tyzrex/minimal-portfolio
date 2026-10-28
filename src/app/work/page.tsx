import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { clientProjects, personalProjects } from "@/content/projects";
import WorkCard from "@/components/reusables/work-card";
import MaxWidthWrapper from "@/components/wrappers/max-width-wrapper";
import Footer from "@/components/globals/footer";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Web applications and business websites by Sulav Baral, including Khata, MeroUniversität, and Smile Impress Dental.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <MaxWidthWrapper>
        <header className="page-heading">
          <p className="eyebrow">Applications & websites</p>
          <h1 className="hero-typography">
            Selected work<span className="text-accent-red">.</span>
          </h1>
          <p className="section-p-typography max-w-2xl mt-5">
            Business websites, personal tools, and full-stack projects. Open a
            project to see what it does, browse the screens, and find its live
            site or source.
          </p>
        </header>
        <nav aria-label="Project categories" className="flex flex-wrap gap-6 border-b pb-6 text-sm">
          <a href="#client-work" className="hover:text-accent-red">Client projects ↓</a>
          <a href="#personal-work" className="hover:text-accent-red">Personal projects & experiments ↓</a>
        </nav>
        {[{ id: "client-work", title: "Client projects", description: "Websites built for businesses and their customers.", items: clientProjects }, { id: "personal-work", title: "Personal projects & experiments", description: "Independent tools, application ideas, and projects built to explore.", items: personalProjects }].map(group => (
          <section key={group.id} id={group.id} className="py-12 md:py-16 border-b scroll-mt-28">
            <h2 className="section-title-typography">{group.title}<span className="text-accent-red">.</span></h2>
            <p className="text-muted-foreground mt-3 mb-8">{group.description}</p>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map(project => <WorkCard key={project.slug} project={project} />)}
            </div>
          </section>
        ))}
        <section className="border-t py-10 md:py-14 flex flex-wrap gap-4 justify-between items-center">
          <p className="section-p-typography">
            Have a website or application to build?
          </p>
          <Link
            href="/#contact"
            className="inline-flex gap-2 items-center hover:text-accent-red"
          >
            Tell me about it{" "}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </section>
      </MaxWidthWrapper>
      <Footer />
    </main>
  );
}
