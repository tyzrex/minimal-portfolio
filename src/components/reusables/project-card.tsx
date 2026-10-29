"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import WordBadge from "../atoms/word-badge";

export default function ProjectCard({ name, description, techs, image, className = "", slug, source, live }: {
  name: string; description: string; techs: string[]; image: (string | StaticImageData)[]; className?: string; slug: string; source?: string; live?: string;
}) {
  const [selected, setSelected] = useState(0);
  const article = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: article, offset: ["start end", "end start"] });
  const back = useTransform(scrollYProgress, [0, 1], [25, -25]);
  const left = useTransform(scrollYProgress, [0, 1], [95, -115]);
  const right = useTransform(scrollYProgress, [0, 1], [135, -85]);
  const offsets = [back, left, right];
  return (
    <article ref={article} className="grid min-w-0 items-center gap-6 lg:grid-cols-2 lg:gap-12">
      <div className={`min-w-0 ${className}`}>
        <h3 className="sub-section-title-typography">{name}</h3>
        <p className="section-p-typography">{description}</p>
        {techs.length > 0 && <div className="mt-4 flex flex-wrap gap-2">
          {techs.map(tech => <WordBadge key={tech} word={tech} variant="light" />)}
        </div>}
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <Link href={`/work/${slug}`} className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-accent-red">Explore project <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
          {source && <a href={source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"><Github className="size-4" aria-hidden="true" /> Source<span className="sr-only"> (opens in a new tab)</span></a>}
          {live && <a href={live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground">Live site <ArrowUpRight className="size-4" aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
        </div>
      </div>
      <div className="min-w-0">
        <Link href={`/work/${slug}`} aria-label={`Explore ${name}`} className="project-preview-frame relative hidden h-[clamp(320px,34vw,460px)] overflow-hidden rounded-xl border bg-gradient-to-br from-accent-blue/60 to-accent-purple/70 dark:from-muted/60 dark:to-muted/20 lg:block">
          {image.slice(0, 3).map((src, i) => (
            <motion.div key={i} data-project-layer={i} style={{ y: reducedMotion ? 0 : offsets[i] }} className={`project-preview-layer absolute overflow-hidden rounded-lg border bg-background shadow-lg ${image.length === 1 ? "inset-x-[7%] top-[12%]" : i === 0 ? "left-[7%] top-[8%] z-0 w-[86%]" : i === 1 ? "-left-[4%] top-[48%] z-10 w-[68%] -rotate-3" : "-right-[3%] top-[59%] z-20 w-[55%] rotate-3"}`}>
              <div className="relative aspect-[16/10]">
                <Image src={src} alt={`${name} — screen ${i + 1}`} fill sizes="(min-width: 1024px) 40vw, 1px" className="object-contain object-top" />
              </div>
            </motion.div>
          ))}
        </Link>
        <div className="lg:hidden">
        <div className="project-preview-frame rounded-xl border bg-gradient-to-br from-accent-blue/40 to-accent-purple/50 p-3 dark:from-muted/40 dark:to-muted/10 sm:p-5">
          <div className="mb-3 flex gap-1.5" aria-hidden="true"><span className="size-1.5 rounded-full bg-accent-red/70" /><span className="size-1.5 rounded-full bg-foreground/15" /><span className="size-1.5 rounded-full bg-foreground/15" /></div>
          <Link href={`/work/${slug}`} className="relative block aspect-[16/10] overflow-hidden rounded-md border bg-background" aria-label={`Explore ${name}`}>
            <Image src={image[selected]} alt={`${name} — screen ${selected + 1}`} fill sizes="(min-width: 1024px) 43vw, 85vw" className="object-contain object-top" />
          </Link>
        </div>
        {image.length > 1 && <div className="mt-3 flex gap-2" role="group" aria-label={`${name} preview screens`}>
          {image.map((src, i) => <button key={i} type="button" onClick={() => setSelected(i)} aria-pressed={selected === i} aria-label={`Show ${name} screen ${i + 1}`} className={`relative aspect-[16/10] w-16 overflow-hidden rounded border bg-muted sm:w-20 ${selected === i ? "border-accent-red ring-1 ring-accent-red" : "opacity-60 hover:opacity-100"}`}><Image src={src} alt="" fill sizes="80px" className="object-cover object-top" /></button>)}
        </div>}
        </div>
      </div>
    </article>
  );
}
