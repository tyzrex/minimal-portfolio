import { Briefcase, Building2, Calendar } from "lucide-react";
import SectionHeader from "../reusables/section-header";
import SectionSubHeader from "../reusables/section-sub-header";
import SectionWrapper from "../wrappers/section-wrapper";
import { BorderBeam } from "../molecules/border-bean";

export default function ExperienceSection() {
  return (
    <>
      <SectionWrapper>
        <SectionHeader title="experience" />

        <div className="grid gap-5 dark:text-black lg:grid-cols-3">
          <div className="bg-white border dark:bg-transparent dark:text-white dark:border rounded-2xl p-5 md:p-10 relative overflow-hidden">
            <BorderBeam size={250} duration={18} delay={0} />
            <SectionSubHeader
              title="Hamro Patro"
              className="!mb-0 text-base md:text-lg"
              icon={<Calendar className="size-5 text-accent-red md:size-6" />}
            />

            <div className="mt-3 space-y-2">
              <p className="text-base font-medium leading-snug">
                Associate Software Engineer
              </p>
              <p className="text-sm text-muted-foreground">
                July 2025 - November 4, 2026
              </p>
            </div>
          </div>

          <div className="bg-white border dark:bg-transparent dark:text-white dark:border rounded-2xl p-5 md:p-10 relative overflow-hidden">
            <BorderBeam size={250} duration={18} delay={0} />
            <SectionSubHeader
              title="Web Experts Nepal"
              className="!mb-0 text-base md:text-lg"
              icon={<Building2 className="size-5 text-accent-red md:size-6" />}
            />

            <div className="mt-3 space-y-2">
              <p className="text-base font-medium leading-snug">
                Frontend Developer
              </p>
              <p className="text-sm text-muted-foreground">
                September 2024 - July 2025
              </p>
            </div>
          </div>
          <div className="bg-white border dark:bg-transparent dark:text-white dark:border rounded-2xl p-5 md:p-10 relative overflow-hidden">
            <BorderBeam size={250} duration={18} delay={0} />
            <SectionSubHeader
              title="eParamarsha Inc"
              className="!mb-0 text-base md:text-lg"
              icon={<Briefcase className="size-5 text-accent-red md:size-6" />}
            />

            <div className="mt-3 space-y-2">
              <p className="text-base font-medium leading-snug">
                Software Engineer Trainee
              </p>
              <p className="text-sm text-muted-foreground">
                June 2023 – July 2024
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
