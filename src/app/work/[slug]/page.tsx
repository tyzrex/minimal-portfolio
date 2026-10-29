import PhotoGallery from "@/components/molecules/photo-gallery";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/content/projects";
import Footer from "@/components/globals/footer";
import MaxWidthWrapper from "@/components/wrappers/max-width-wrapper";
import { Button } from "@/components/ui/button";
import WordBadge from "@/components/atoms/word-badge";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  return project
    ? {
        title: project.name,
        description: project.summary,
        alternates: { canonical: `/work/${project.slug}` },
        openGraph: {
          title: `${project.name} — Sulav Baral`,
          description: project.summary,
          images: [{ url: project.image }],
        },
      }
    : {};
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <main id="main-content" tabIndex={-1}>
      <MaxWidthWrapper>
        <header className="page-heading">
          <Link href="/work" className="back-link">
            <ArrowLeft className="size-4" aria-hidden="true" /> All work
          </Link>
          <p className="eyebrow">{project.kind === "client" ? "Client project" : "Personal project"} / {project.category}</p>
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
          <div>
          <h1 className="hero-typography">
            {project.name}
            <span className="text-accent-red">.</span>
          </h1>
          <p className="section-p-typography mt-5 max-w-2xl">
            {project.summary}
          </p>
          <div className="flex flex-wrap gap-3 mt-7">
            {project.live && (
              <Button asChild>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit website{" "}
                  <ArrowUpRight className="ml-2 size-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
            )}
            {project.source && (
              <Button asChild variant="outline">
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-2 size-4" aria-hidden="true" /> View
                  source<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
            )}
          </div>
          {project.access && (
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
              {project.access}
            </p>
          )}
          </div>
          <figure className="project-preview-frame rounded-xl border overflow-hidden bg-muted p-3 md:p-5">
            <div className="flex gap-1.5 pb-3" aria-hidden="true"><span className="size-1.5 rounded-full bg-accent-red" /><span className="size-1.5 rounded-full bg-muted-foreground/30" /><span className="size-1.5 rounded-full bg-muted-foreground/30" /></div>
            <Image src={project.image} alt={`${project.name} preview`} width={1440} height={1000} priority sizes="(min-width: 1024px) 45vw, 90vw" className="w-full h-auto rounded border" />
          </figure>
          </div>
        </header>
        <div className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16 py-10 md:py-14 border-b">
          <h2 className="sub-section-title-typography">Project overview</h2>
          <div className="min-w-0 space-y-6">
            <p className="section-p-typography">{project.overview}</p>
            {project.stack.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <WordBadge key={tech} word={tech} variant="light" />
                ))}
              </div>
            )}
          </div>
        </div>
        <section className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16 py-10 md:py-14">
          <h2 className="sub-section-title-typography">What it includes</h2>
          <ul className="space-y-4 section-p-typography list-disc pl-5">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
        <section aria-label={`${project.name} screenshots`} className="pb-12 md:pb-16">
          <div className="flex flex-wrap justify-between gap-3 items-baseline mb-6">
            <h2 className="sub-section-title-typography">A closer look</h2>
            <p className="text-sm text-muted-foreground">Select a screen to explore it in full.</p>
          </div>
          <PhotoGallery screens photos={project.images.map((url, i) => ({ id: `${project.slug}-${i}`, url, alt: `${project.name}: ${i === 0 ? "website overview" : `screen ${i + 1}`}`, caption: project.imageCaptions?.[i] ?? `${String(i + 1).padStart(2, "0")} / ${project.name}` }))} />
        </section>
        <div className="border-t py-10 md:py-14 flex flex-wrap items-center justify-between gap-5">
          <Link href="/#contact" className="hover:text-accent-red">
            Discuss a similar project{" "}
            <ArrowUpRight className="inline size-4" aria-hidden="true" />
          </Link>
          <Link
            href={`/work/${next.slug}`}
            className="group flex items-center gap-5 text-muted-foreground hover:text-foreground"
          >
            <Image src={next.image} alt="" width={120} height={75} className="w-24 rounded border" />
            <span><span className="block text-xs mb-1">Next project</span><span className="text-foreground group-hover:text-accent-red">{next.name} →</span></span>
          </Link>
        </div>
      </MaxWidthWrapper>
      <Footer />
    </main>
  );
}
