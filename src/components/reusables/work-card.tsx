import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  SiDjango,
  SiDrizzle,
  SiFramer,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiShadcnui,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
  SiVite,
  type IconType,
} from "@icons-pack/react-simple-icons";
import type { Project } from "@/content/projects";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

const stackIcons: Record<string, IconType> = {
  "Next.js": SiNextdotjs,
  "shadcn/ui": SiShadcnui,
  "Tailwind CSS": SiTailwindcss,
  PostgreSQL: SiPostgresql,
  Vercel: SiVercel,
  React: SiReact,
  TypeScript: SiTypescript,
  Django: SiDjango,
  "Django REST": SiDjango,
  TensorFlow: SiTensorflow,
  Drizzle: SiDrizzle,
  Vite: SiVite,
  Motion: SiFramer,
};

export default function WorkCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const t = getDictionary(getServerLocale());
  if (project.kind === "personal") {
    const technologies = project.stack
      .map((name) => ({ name, Icon: stackIcons[name] }))
      .filter((item): item is { name: string; Icon: IconType } => !!item.Icon)
      .slice(0, 4);

    return (
      <article className="group h-full min-w-0">
        <Link
          href={`/work/${project.slug}`}
          className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-red"
        >
          <div className="project-preview-surface relative aspect-[16/9] overflow-hidden bg-muted">
            <Image
              src={project.image}
              alt={`${project.name} — ${project.category}`}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
              style={{ objectPosition: project.imagePosition ?? "top" }}
              className="object-cover object-top transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
            />
          </div>
          <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-6">
            <h3 className="flex items-start justify-between gap-3 text-base leading-snug averta-semibold transition-colors group-hover:text-accent-red sm:text-lg">
              {project.name}
              <ArrowUpRight className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            </h3>
            {technologies.length > 0 ? (
              <ul
                aria-label={`${project.name} ${t.projectPage.stackAriaSuffix}`}
                className="mt-4 flex flex-wrap gap-2 sm:gap-3"
              >
                {technologies.map(({ name, Icon }) => (
                  <li
                    key={name}
                    role="img"
                    aria-label={name}
                    title={name}
                    className="flex size-10 items-center justify-center rounded-full border-2 border-border text-foreground sm:size-11 lg:size-9"
                  >
                    <Icon
                      size={22}
                      color="currentColor"
                      aria-hidden="true"
                      className="size-4 sm:size-5 lg:size-4"
                    />
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {project.summary}
            </p>
          </div>
        </Link>
      </article>
    );
  }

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
            style={{ objectPosition: project.imagePosition ?? "top" }}
            className="object-cover object-top transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
          />
        </div>
        <p className="mt-5 text-xs text-muted-foreground">{project.category}</p>
        <h3 className="mt-1 flex items-center justify-between gap-3 text-lg leading-snug averta-semibold group-hover:text-accent-red transition-colors">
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
