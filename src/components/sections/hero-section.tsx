import Link from "next/link";
import { Button } from "../ui/button";
import { Briefcase, NotepadText } from "lucide-react";
import SpotifyWidget from "../widgets/spotify-widget";
import BrandWireframe from "../atoms/brand-wireframe";
import PlaceClocks from "./place-clocks";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

export default function HeroSection() {
  const t = getDictionary(getServerLocale());

  return (
    <>
      <section className="h-auto md:border-b">
        <div className="grid grid-cols-1 items-stretch xl:grid-cols-[0.9fr_1.1fr]">
          <div data-brand-panel className="relative min-w-0 xl:border-r-2 p-0 xl:p-6 flex flex-col items-center justify-center order-last xl:order-first min-h-[300px] sm:min-h-[400px] xl:min-h-[500px]">
            <BrandWireframe />
            <div className="hero-spotify absolute bottom-12 left-5 right-5 flex justify-center">
              <SpotifyWidget />
            </div>
          </div>
          <div className="flex flex-col justify-center gap-10 min-h-[300px] sm:min-h-[400px] xl:min-h-[500px] xl:pl-10 xl:pr-6 2xl:pl-16 2xl:pr-8 py-10 xl:py-12">
            <div className="flex flex-col w-full">
              <h1 className="hero-typography pt-[0.12em]">
                <span className="text-gradient">
                  {t.hero.headline}
                </span>
                <span className="text-accent-red">.</span>
              </h1>
              <p className="section-p-typography mt-5">
                {t.hero.description}
              </p>
              <PlaceClocks />
            </div>

            <div className="flex flex-col md:flex-row items-center justify-end gap-3 w-full">
              <Button
                asChild
                className="w-full text-lg dark:text-white dark:hover:bg-accent-red dark:bg-secondary dark:border transition-colors duration-300"
              >
                <Link prefetch={false} href="#contact">
                  <Briefcase className="size-4 mr-2" aria-hidden="true" />
                  {t.hero.startProject}
                </Link>
              </Button>
              <Button
                asChild
                className="w-full bg-accent-red text-lg text-white hover:bg-accent-red/70 transition-colors duration-300"
              >
                <a href="/Sulav_Baral_Resume.pdf" download>
                  <NotepadText className="size-4 mr-2" aria-hidden="true" />
                  {t.hero.downloadCv}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
