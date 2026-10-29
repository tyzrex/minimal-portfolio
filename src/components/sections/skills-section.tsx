import WordBadge from "../atoms/word-badge";
import SectionHeader from "../reusables/section-header";
import SectionSubHeader from "../reusables/section-sub-header";
import SectionWrapper from "../wrappers/section-wrapper";

export default function SkillSection() {
  return (
    <>
      <SectionWrapper>
        <SectionHeader title="skills" />
        <div className="flex flex-col gap-10">
          <div className="flex flex-col">
            <SectionSubHeader title="Languages and Frameworks" />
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
                  I primarily work with React and Next.js and the libraries
                  surrounding it as my frontend tools for both personal and
                  professional projects. I also have some experience with
                  backend technologies like Node.js, Express, MongoDB, and
                  PostgreSQL with a sprinkle of Flutter and Dart for mobile app
                  development.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <SectionSubHeader title="AI tools & workflows" />
            <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-x-8 xl:gap-x-12 mt-2 md:mt-3">
              <div className="flex items-center justify-start flex-wrap gap-2 lg:max-w-2xl">
                {["Claude Code", "OpenAI Codex", "Context engineering", "Agent workflows", "Code review", "Browser testing"].map(skill => (
                  <WordBadge key={skill} variant="light" word={skill} />
                ))}
              </div>
              <div className="mt-5 lg:mt-0">
                <p className="section-p-typography">
                  AI coding tools for implementation, debugging, and refactoring,
                  supported by clear project context, code review, and checks in
                  the browser. The focus stays on understanding the changes and
                  verifying how the finished product works.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <SectionSubHeader title="Tools and Technologies" />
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
                  I use Git for version control and have experience with GitHub
                  and GitLab. I design my projects using Figma and code them in
                  VS Code. I test my APIs using Postman and Insomnia. I deploy my
                  projects on Vercel and have experience with Docker and Linux.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
