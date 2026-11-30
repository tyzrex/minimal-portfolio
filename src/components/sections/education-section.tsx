import { Building, GraduationCap } from "lucide-react";
import SectionHeader from "../reusables/section-header";
import SectionSubHeader from "../reusables/section-sub-header";
import SectionWrapper from "../wrappers/section-wrapper";
import { BorderBeam } from "../molecules/border-bean";

export default function EducationSection() {
  return (
    <>
      <SectionWrapper>
        <SectionHeader title="education" />

        <div className="grid gap-5 dark:text-black lg:grid-cols-2">
          <div className="bg-white border dark:bg-transparent dark:text-white dark:border rounded-2xl p-5 md:p-10 relative overflow-hidden">
            <BorderBeam size={250} duration={18} delay={0} />
            <SectionSubHeader
              title="TU Ilmenau"
              className="!mb-0 text-base md:text-lg"
              icon={<GraduationCap className="size-5 text-accent-red md:size-6" />}
            />
            <div className="mt-3 space-y-2">
              <p className="text-base font-medium leading-snug">
                Master&apos;s in Data Science
              </p>
              <p className="text-sm text-muted-foreground">
                In progress · Ilmenau, Germany
              </p>
            </div>
          </div>
          <div className="bg-white border dark:bg-transparent dark:text-white dark:border rounded-2xl p-5 md:p-10 relative overflow-hidden">
            <BorderBeam
              size={250}
              duration={18}
              delay={0}
              className="after:[animation-direction:reverse]"
            />
            <SectionSubHeader
              title="Prime College"
              className="!mb-0 text-base md:text-lg"
              icon={<Building className="size-5 text-accent-red md:size-6" />}
            />

            <div className="mt-3 space-y-2">
              <p className="text-base font-medium leading-snug">
                Bachelor in Computer Science &amp; Information Technology
                (BSc.CSIT)
              </p>
              <p className="text-sm text-muted-foreground">
                June 2021 - July 2025
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
