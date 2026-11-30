import type { Locale } from "@/lib/i18n";

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  sections: { heading: string; paragraphs: string[] }[];
};

type ArticleEntry = {
  slug: string;
  locales: Record<Locale, Omit<Article, "slug">>;
};

// Practical notes, rather than unverified personal anecdotes or client stories.
const articleEntries: ArticleEntry[] = [
  {
    slug: "planning-a-website-project",
    locales: {
      en: {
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
      de: {
        title: "Was man zum ersten Projektgespräch mitbringen sollte",
        description:
          "Eine kompakte Checkliste für Website-Projekte: Zielgruppe, Inhalte, Umfang, Zeitplan und Budget.",
        category: "Für Kundschaft",
        sections: [
          {
            heading: "Mit der konkreten Aufgabe der Website beginnen",
            paragraphs: [
              "Eine Website soll vielleicht eine Leistung erklären, Anfragen sammeln, einen Katalog präsentieren oder einen wiederkehrenden Arbeitsablauf unterstützen. Wer diesen Zweck benennt, erkennt schnell, was auf die Seite gehört und was warten kann.",
              "Ebenso hilft es zu beschreiben, wer die Seite nutzt. Interessentinnen und Interessenten am Smartphone brauchen oft eine klare Leistungsbeschreibung und einen Kontaktweg; wiederkehrende Nutzerinnen und Nutzer wollen direkt in ihr Dashboard.",
            ],
          },
          {
            heading: "Inhalte und Beispiele zusammentragen",
            paragraphs: [
              "Eine bestehende Website, einige Referenzseiten und eine grobe Seitenliste sind gute Ausgangspunkte. Referenzen helfen besonders, wenn klar ist, was daran gefällt: die Navigation, die Lesbarkeit, die Bildsprache oder eine bestimmte Interaktion.",
              "Klären Sie früh, wer Texte, Fotos, Logo und weitere Medien bereitstellt. Die Vorbereitung der Inhalte gehört zum Zeitplan – und zu wissen, was bereits vorliegt, erleichtert die realistische Einschätzung des Aufwands.",
            ],
          },
          {
            heading: "Unverzichtbares von späteren Ideen trennen",
            paragraphs: [
              "Notieren Sie die Funktionen, die zum Start zwingend nötig sind, getrennt von möglichen Erweiterungen. Eine kleine Unternehmenswebsite braucht zunächst klare Leistungsseiten und ein zuverlässiges Kontaktformular. Benutzerkonten, Zahlungsabwicklung oder ein CMS bringen eigene Anforderungen mit und sollten getrennt besprochen werden.",
            ],
          },
          {
            heading: "Über Übergabe genauso sprechen wie über den Launch",
            paragraphs: [
              "Teilen Sie Termine, einen ungefähren Budgetrahmen und wer die Website später pflegt. Vor Projektstart sollten Lieferumfang, Feedbackschleifen, Deployment-Verantwortung und enthaltener Support geklärt sein. Ein gutes Erstgespräch endet mit einem klareren Umfang und den nächsten offenen Fragen.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "showing-a-web-project",
    locales: {
      en: {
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
      de: {
        title: "Zeigen, was ein Webprojekt wirklich leistet",
        description:
          "Warum eine Projektseite sinnvolle Ansichten, Kontext und ehrliche Hinweise zum Zugang braucht.",
        category: "Projektnotizen",
        sections: [
          {
            heading: "Dem Screenshot Kontext geben",
            paragraphs: [
              "Ein Screenshot zeigt eine Oberfläche, erklärt aber noch nicht die Aufgabe dahinter. Eine gute Projektübersicht beschreibt, für wen das Produkt gedacht ist, was Nutzende damit tun können und welcher Ausschnitt gezeigt wird.",
              "Unternehmenswebsites und Anwendungen mit Login brauchen unterschiedliche Erklärungen. Ein Katalog zeigt Produktsuche und Detailseiten; ein persönliches Finanztool braucht Kontext zu Buchungen und Abrechnungen.",
            ],
          },
          {
            heading: "Den nächsten Schritt eindeutig machen",
            paragraphs: [
              "Ein Projektlink sollte klar benennen, ob er zur Live-Website, zum Quellcode oder zu einer weiteren Ansicht führt. Wenn eine Anwendung ein Konto voraussetzt, sollte das erklärt werden, bevor Besucherinnen und Besucher vor einer Anmeldemaske stehen.",
              "Khata beispielsweise erfordert eine Anmeldung für das private Kassenbuch. Die Portfolio-Vorschau zeigt daher bewusst den öffentlichen Login-Bereich statt persönlicher Finanzdaten.",
            ],
          },
          {
            heading: "Aussagen im Verhältnis zu den Belegen halten",
            paragraphs: [
              "Eine Funktionsliste, technische Details und ein öffentliches Repository erklären ein Projekt nachvollziehbar, ohne Nutzungszahlen oder Geschäftsergebnisse zu erfinden. Wo Resultate belegbar sind, sollten sie konkret benannt werden; andernfalls ist eine klare Beschreibung der Funktionalität deutlich wertvoller als pauschale Wirkungsbehauptungen.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "when-a-gallery-is-unavailable",
    locales: {
      en: {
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
      de: {
        title: "Eine Seite nutzbar halten, wenn eine Galerie ausfällt",
        description:
          "Ein fehlender Bilddienst sollte nicht den Rest einer persönlichen Website lahmlegen.",
        category: "Entwicklung",
        sections: [
          {
            heading: "Die Galerie als einen Teil der Seite behandeln",
            paragraphs: [
              "Eine Fotografie-Seite hat auch ohne externen Bilddienst eine Überschrift, eine Einleitung, eine Navigation und Verweise auf weitere Aufnahmen. Diese Bestandteile sollten selbst dann verfügbar bleiben, wenn der Bildanbieter keine Fotos liefern kann.",
              "In diesem Portfolio prüft der Server vor der Anfrage, ob der Bilddienst konfiguriert ist. Steht er nicht zur Verfügung, greift ein lokaler Fallback beziehungsweise ein direkter Verweis auf Instagram statt eines Laufzeitfehlers.",
            ],
          },
          {
            heading: "Das Standardlayout geradlinig halten",
            paragraphs: [
              "Die Galerie nutzt ein responsives Raster statt fragiler Scroll-Versätze. Beim Auswählen eines Bildes öffnet sich ein nativer Dialog. Pfeiltasten wechseln zwischen Aufnahmen, Escape schließt die Ansicht, und der Fokus kehrt zum ausgewählten Vorschaubild zurück.",
            ],
          },
          {
            heading: "Den Fallback nicht hinter einem Ladeindikator verstecken",
            paragraphs: [
              "Laden und Fehlschlagen sind unterschiedliche Zustände. Eine Ladeanzeige ist sinnvoll, solange eine Anfrage läuft; ein Nicht-verfügbar-Zustand braucht eine klare nächste Option. Diese Trennung hält die Seite verständlich, wenn ein Dienst langsam, nicht konfiguriert oder vorübergehend offline ist.",
            ],
          },
        ],
      },
    },
  },
];

export function getArticles(locale: Locale = "en"): Article[] {
  return articleEntries.map((entry) => ({
    slug: entry.slug,
    ...(entry.locales[locale] ?? entry.locales.en),
  }));
}

export const articles: Article[] = getArticles("en");

export function readingTime(article: Article, locale: Locale = "en") {
  const count = article.sections
    .flatMap((section) => [section.heading, ...section.paragraphs])
    .join(" ")
    .split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(count / 200));
  return locale === "de" ? `${minutes} Min. Lesezeit` : `${minutes} min read`;
}
