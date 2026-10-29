import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";

export default function WorkCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <article className="group min-w-0">
      <Link
        href={`/work/${project.slug}`}
        className="block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-red"
      >
        <div className="project-preview-surface relative aspect-[16/10] overflow-hidden rounded-xl border bg-muted">
          <Image
            src={project.image}
            alt={`${project.name} — ${project.category}`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover object-top transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
          />
        </div>
        <p className="mt-5 text-xs text-muted-foreground">{project.category}</p>
        <h3 className="mt-1 flex items-center justify-between gap-3 text-xl averta-semibold group-hover:text-accent-red transition-colors">
          {project.name}
          <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
        </h3>
      </Link>
      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
        {project.summary}
      </p>
    </article>
  );
}
