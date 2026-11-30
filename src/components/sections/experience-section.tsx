import { Briefcase, Building2, Calendar } from "lucide-react";
import SectionHeader from "../reusables/section-header";
import SectionSubHeader from "../reusables/section-sub-header";
import SectionWrapper from "../wrappers/section-wrapper";
import { BorderBeam } from "../molecules/border-bean";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

const icons = [Calendar, Building2, Briefcase];

export default function ExperienceSection() {
  const t = getDictionary(getServerLocale());

  return (
    <>
      <SectionWrapper>
        <SectionHeader title={t.experience.title} />

        <div className="grid gap-5 dark:text-black lg:grid-cols-3">
          {t.experience.items.map((item, idx) => {
            const Icon = icons[idx] ?? Briefcase;
            return (
              <div
                key={item.company}
                className="bg-white border dark:bg-transparent dark:text-white dark:border rounded-2xl p-5 md:p-6 relative overflow-hidden"
              >
                <BorderBeam size={250} duration={18} delay={0} />
                <SectionSubHeader
                  title={item.company}
                  className="!mb-0 text-base md:text-lg"
                  icon={<Icon className="size-5 text-accent-red md:size-6" />}
                />

                <div className="mt-3 space-y-2">
                  <p className="text-base font-medium leading-snug">
                    {item.role}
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
