import Link from "next/link";
import { Button } from "../ui/button";
import { Briefcase, NotepadText } from "lucide-react";
import SpotifyWidget from "../widgets/spotify-widget";
import BrandWireframe from "../atoms/brand-wireframe";
import PlaceClocks from "./place-clocks";

export default function HeroSection() {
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
          <div className="flex flex-col justify-center gap-10 min-h-[300px] sm:min-h-[400px] xl:min-h-[500px] xl:px-10 2xl:px-16 py-10 xl:py-12">
            <div className="flex flex-col xl:mx-auto xl:max-w-xl">
              <h1 className="hero-typography">
                <span className="text-gradient">
                  hi i am sulav baral, software engineer in ilmenau
                </span>
                <span className="text-accent-red">.</span>
              </h1>
              <p className="section-p-typography mt-5">
                I build web applications and software products across the stack.
                I&apos;m currently pursuing a Master&apos;s in Data Science at TU
                Ilmenau, after working as an Associate Software Engineer at
                Hamro Patro. Kathmandu is home, and Ilmenau is home for now.
              </p>
              <PlaceClocks />
            </div>

            <div className="flex flex-col md:flex-row items-center justify-end gap-3 xl:mx-auto xl:w-full xl:max-w-xl">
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
