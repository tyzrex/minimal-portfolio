import WordBadge from "../atoms/word-badge";
import SectionHeader from "../reusables/section-header";
import SectionSubHeader from "../reusables/section-sub-header";
import SectionWrapper from "../wrappers/section-wrapper";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

export default function SkillSection() {
  const t = getDictionary(getServerLocale());

  return (
    <>
      <SectionWrapper>
        <SectionHeader title={t.skills.title} />
        <div className="flex flex-col gap-10">
          <div className="flex flex-col">
            <SectionSubHeader title={t.skills.languagesTitle} />
            <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-x-8 xl:gap-x-12 mt-2 md:mt-3">
              <div className="flex  items-center justify-start flex-wrap gap-2 lg:max-w-2xl">
                <WordBadge variant={"light"} word="react" />
                <WordBadge variant={"light"} word="nextjs" />
                <WordBadge variant={"light"} word="tailwindcss" />
                <WordBadge variant={"light"} word="material-ui" />
                <WordBadge variant={"light"} word="bootstrap" />
                <WordBadge variant={"light"} word="redux" />
                <WordBadge variant={"light"} word="shadcn-ui" />
                <WordBadge variant={"light"} word="html" />
                <WordBadge variant={"light"} word="css" />
                <WordBadge variant={"light"} word="sass" />
                <WordBadge variant={"light"} word="javascript" />
                <WordBadge variant={"light"} word="typescript" />
                <WordBadge variant={"light"} word="flutter" />
                <WordBadge variant={"light"} word="dart" />
                <WordBadge variant={"light"} word="nodejs" />
                <WordBadge variant={"light"} word="express" />
                <WordBadge variant={"light"} word="mongodb" />
                <WordBadge variant={"light"} word="postgresql" />
                <WordBadge variant={"light"} word="strapi" />
              </div>
              <div className="mt-5 lg:mt-0">
                <p className="section-p-typography">
                  {t.skills.languagesDescription}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <SectionSubHeader title={t.skills.aiTitle} />
            <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-x-8 xl:gap-x-12 mt-2 md:mt-3">
              <div className="flex items-center justify-start flex-wrap gap-2 lg:max-w-2xl">
                {t.skills.aiSkills.map(skill => (
                  <WordBadge key={skill} variant="light" word={skill} />
                ))}
              </div>
              <div className="mt-5 lg:mt-0">
                <p className="section-p-typography">
                  {t.skills.aiDescription}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <SectionSubHeader title={t.skills.toolsTitle} />
            <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-x-8 xl:gap-x-12 mt-2 md:mt-3">
              <div className="flex items-center justify-start flex-wrap gap-2 lg:max-w-2xl">
                <WordBadge variant={"light"} word="git" />
                <WordBadge variant={"light"} word="github" />
                <WordBadge variant={"light"} word="gitlab" />
                <WordBadge variant={"light"} word="figma" />
                <WordBadge variant={"light"} word="vscode" />
                <WordBadge variant={"light"} word="postman" />
                <WordBadge variant={"light"} word="insomnia" />
                <WordBadge variant={"light"} word="vercel" />
                <WordBadge variant={"light"} word="docker" />
                <WordBadge variant={"light"} word="linux" />
              </div>
              <div className="mt-5 lg:mt-0">
                <p className="section-p-typography">
                  {t.skills.toolsDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
