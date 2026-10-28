import Link from "next/link";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Sparkles, Briefcase, NotepadText } from "lucide-react";
import SpotifyWidget from "../widgets/spotify-widget";
import BrandWireframe from "../atoms/brand-wireframe";

export default function HeroSection() {
  return (
    <>
      <section className="h-auto md:border-b">
        <div className="grid grid-cols-1 xl:grid-cols-2">
          <div data-brand-panel className="relative xl:border-r-2 p-0 xl:p-6 flex flex-col items-center justify-center order-last xl:order-first min-h-[300px] sm:min-h-[400px] xl:min-h-[500px]">
            <BrandWireframe />
            <div
              className="absolute inset-x-5 bottom-4 flex items-center justify-between gap-3 text-xs text-muted-foreground pointer-events-none"
              aria-hidden="true"
            >
              <span>sb. / studio</span>
              <span>Kathmandu, Nepal</span>
            </div>
            <div className="hero-spotify absolute bottom-12 left-5 right-5 flex justify-center">
              <SpotifyWidget />
            </div>
          </div>
          <div className="flex flex-col gap-10 xl:p-10 2xl:p-16 my-10 xl:my-0">
            <div className="flex flex-col xl:mx-auto">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-300 dark:border-green-700">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                  Available for Freelance
                </Badge>
                <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-blue-300 dark:border-blue-700">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Open to Work
                </Badge>
              </div>
              <h1 className="hero-typography">
                <span className="text-gradient">
                  hi i am sulav baral frontend developer from kathmandu, nepal
                </span>
                <span className="text-accent-red">.</span>
              </h1>
              <p className="section-p-typography mt-5">
                I create modern web experiences that users love. Currently
                working full-time while taking on exciting freelance projects.
                Let&apos;s build something amazing together!
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-end gap-3">
              <Button
                asChild
                className="w-full text-lg dark:text-white dark:hover:bg-accent-red dark:bg-secondary dark:border transition-colors duration-300"
              >
                <Link prefetch={false} href="#contact">
                  <Briefcase className="size-4 mr-2" aria-hidden="true" />
                  Start a project
                </Link>
              </Button>
              <Button
                asChild
                className="w-full bg-accent-red text-lg text-white hover:bg-accent-red/70 transition-colors duration-300"
              >
                <a href="/Sulav_Baral_Resume.pdf" download>
                  <NotepadText className="size-4 mr-2" aria-hidden="true" />
                  Download CV
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
