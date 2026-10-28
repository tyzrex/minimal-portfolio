export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  sections: { heading: string; paragraphs: string[] }[];
};

// Practical notes, rather than unverified personal anecdotes or client stories.
export const articles: Article[] = [
  {
    slug: "planning-a-website-project",
    title: "What to bring to a first project conversation",
    description:
      "A short checklist for discussing a website: audience, content, scope, timeline, and budget.",
    category: "For clients",
    sections: [
      {
        heading: "Start with the job the website needs to do",
        paragraphs: [
          "A website might need to explain a service, collect enquiries, present a catalogue, or support a task people repeat every day. Naming that purpose helps decide what belongs on the page and what can wait.",
          "It also helps to describe who will use it. A prospective customer on a phone may need a service description and a contact link. A returning account holder may need to get straight to their dashboard.",
        ],
      },
      {
        heading: "Bring content and examples",
        paragraphs: [
          "An existing website, a few reference sites, and a rough list of pages are useful starting points. References work best when you can say what you like about them: the navigation, reading experience, photography, or a particular interaction.",
          "Identify who will provide the text, photographs, logo, and other assets. Content preparation is part of the schedule, and knowing what already exists makes the scope easier to estimate.",
        ],
      },
      {
        heading: "Separate essentials from later ideas",
        paragraphs: [
          "List the features needed for launch, then keep a separate list for possible additions. A small business site may need service pages and a reliable contact route first. Accounts, payments, and a CMS introduce different requirements and should be discussed explicitly.",
        ],
      },
      {
        heading: "Talk about handover as well as launch",
        paragraphs: [
          "Share any deadline, an approximate budget, and who will update the site afterwards. Before work starts, agree on deliverables, feedback rounds, deployment responsibilities, and what support is included. A useful first conversation should end with a clearer scope and the next questions to resolve.",
        ],
      },
    ],
  },
  {
    slug: "showing-a-web-project",
    title: "Showing what a web project actually does",
    description:
      "Why a project page needs useful screens, context, and honest access information.",
    category: "Project notes",
    sections: [
      {
        heading: "Give the screenshot some context",
        paragraphs: [
          "A screenshot shows an interface, but it does not explain the task behind it. A useful project overview says who the product serves, what the visitor can do, and which part of the product is being shown.",
          "Business websites and account-based applications need different explanations. A catalogue can show product discovery and detail pages; a personal ledger needs context around entries and settlements.",
        ],
      },
      {
        heading: "Make the next action unambiguous",
        paragraphs: [
          "A project link should say whether it opens a live site, source code, or another screen. If an application requires an account, explain that before sending someone to a sign-in page.",
          "Khata, for example, requires sign-in to access a private ledger. Its portfolio preview shows the public sign-in screen rather than exposing personal financial data.",
        ],
      },
      {
        heading: "Keep claims proportional to the evidence",
        paragraphs: [
          "A feature list, implementation details, and a public repository can help explain a project without inventing usage figures or business outcomes. Where results are available, they should be specific and attributable. Where they are not, a clear account of the functionality is more useful than a vague claim of impact.",
        ],
      },
    ],
  },
  {
    slug: "when-a-gallery-is-unavailable",
    title: "Keeping a page useful when a gallery is unavailable",
    description:
      "A missing photo service should not make the rest of a personal site disappear.",
    category: "Development",
    sections: [
      {
        heading: "Treat the gallery as one part of the page",
        paragraphs: [
          "A photography page still has a title, a short introduction, navigation, and somewhere to see more work. Those pieces should remain available even if the image provider cannot return photographs.",
          "In this portfolio, the server checks whether the gallery is configured before requesting images. If it is unavailable, the page offers a direct link to Instagram instead of displaying a runtime error.",
        ],
      },
      {
        heading: "Keep the default layout straightforward",
        paragraphs: [
          "The gallery uses a responsive image grid rather than positioning photographs with large scroll offsets. Selecting a photograph opens a native dialog. Arrow controls change images, Escape closes the viewer, and focus returns to the selected thumbnail.",
        ],
      },
      {
        heading: "Do not hide the fallback behind a spinner",
        paragraphs: [
          "Loading and failure are different states. A loading message is useful while a request is in progress; an unavailable state should offer a next action. That distinction keeps the page understandable when a service is slow, unconfigured, or temporarily offline.",
        ],
      },
    ],
  },
];
export function readingTime(article: Article) {
  const count = article.sections
    .flatMap((section) => [section.heading, ...section.paragraphs])
    .join(" ")
    .split(/\s+/).length;
  return `${Math.max(1, Math.ceil(count / 200))} min read`;
}
