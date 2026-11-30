import { Building, GraduationCap } from "lucide-react";
import SectionHeader from "../reusables/section-header";
import SectionSubHeader from "../reusables/section-sub-header";
import SectionWrapper from "../wrappers/section-wrapper";
import { BorderBeam } from "../molecules/border-bean";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

const icons = [GraduationCap, Building];

export default function EducationSection() {
  const t = getDictionary(getServerLocale());

  return (
    <>
      <SectionWrapper>
        <SectionHeader title={t.education.title} />

        <div className="grid gap-5 dark:text-black lg:grid-cols-2">
          {t.education.items.map((item, idx) => {
            const Icon = icons[idx] ?? Building;
            return (
              <div
                key={item.institution}
                className="bg-white border dark:bg-transparent dark:text-white dark:border rounded-2xl p-5 md:p-6 relative overflow-hidden"
              >
                <BorderBeam
                  size={250}
                  duration={12}
                  delay={idx === 1 ? 3 : 9}
                />
                <SectionSubHeader
                  title={item.institution}
                  className="!mb-0 text-base md:text-lg"
                  icon={<Icon className="size-5 text-accent-red md:size-6" />}
                />
                <div className="mt-3 space-y-2">
                  <p className="text-base font-medium leading-snug">
                    {item.degree}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {item.period}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>
    </>
  );
}
