import type { Locale } from "@/lib/i18n";

export type Project = {
  slug: string;
  kind: "client" | "personal";
  name: string;
  category: string;
  summary: string;
  image: string;
  imagePosition?: string;
  images: string[];
  imageCaptions?: string[];
  stack: string[];
  live?: string;
  source?: string;
  access?: string;
  overview: string;
  features: string[];
};

type LocalizedProjectText = {
  category: string;
  summary: string;
  imageCaptions?: string[];
  access?: string;
  overview: string;
  features: string[];
};

type ProjectEntry = Omit<Project, keyof LocalizedProjectText> & {
  locales: Record<Locale, LocalizedProjectText>;
};

const projectEntries: ProjectEntry[] = [
  {
    slug: "poison-jeans",
    kind: "client",
    name: "Poison Jeans",
    image: "/images/featured/poison-jeans-current.webp",
    imagePosition: "left top",
    images: [
      "/images/featured/poison-jeans-current.webp",
      "/images/featured/poison-jeans-product.webp",
      "/images/featured/poison-jeans-catalogue.webp",
    ],
    stack: [],
    live: "https://poisonjeans.com.np",
    locales: {
      en: {
        category: "Fashion catalogue & store locator",
        summary:
          "A clothing catalogue that connects product discovery with finding a nearby Poison Jeans store.",
        imageCaptions: [
          "Current Poison Jeans homepage screenshot from DITSA’s updated project showcase.",
          "Product detail — photography, sizes, and colour options.",
          "Catalogue — category, colour, and size filters for browsing the collection.",
        ],
        overview:
          "Poison Jeans brings its clothing range and physical stores into one browsing experience. Visitors can explore categories, inspect individual products and their available sizes and colours, save items to a wishlist, and locate an outlet. Large campaign imagery introduces the brand, while the catalogue and store directory give visitors clear next steps.",
        features: [
          "Category browsing, product search, and detailed product pages.",
          "Product photography with size and colour information.",
          "A wishlist for keeping track of products.",
          "A map and province-based directory for finding stores.",
        ],
      },
      de: {
        category: "Modekatalog & Filialfinder",
        summary:
          "Ein Bekleidungskatalog, der die Produktsuche direkt mit dem Finden einer nahegelegenen Poison-Jeans-Filiale verbindet.",
        imageCaptions: [
          "Aktueller Screenshot der Poison-Jeans-Startseite aus der aktualisierten Projektpräsentation von DITSA.",
          "Produktdetailseite — Produktfotos, Größen und Farbvarianten.",
          "Katalog — Filter nach Kategorie, Farbe und Größe zum Durchstöbern der Kollektion.",
        ],
        overview:
          "Poison Jeans vereint sein Bekleidungssortiment und seine stationären Geschäfte in einem gemeinsamen Online-Erlebnis. Besucher können Kategorien entdecken, einzelne Artikel mit verfügbaren Größen und Farben prüfen, Favoriten auf einer Wunschliste speichern und eine Filiale in der Nähe finden. Großformatige Kampagnenbilder stellen die Marke vor, während Katalog und Filialverzeichnis klare nächste Schritte bieten.",
        features: [
          "Kategorie-Navigation, Produktsuche und detaillierte Produktseiten.",
          "Produktfotografie mit Angaben zu Größen und Farben.",
          "Eine Wunschliste zum Merken ausgewählter Artikel.",
          "Eine Karte sowie ein nach Provinzen gegliedertes Filialverzeichnis.",
        ],
      },
    },
  },
  {
    slug: "docs-foundation-nepal",
    kind: "client",
    name: "DOCS Foundation Nepal",
    image: "/images/featured/docs-foundation-current.webp",
    imagePosition: "left top",
    images: [
      "/images/featured/docs-foundation-current.webp",
      "/images/featured/docs-foundation-about.webp",
      "/images/featured/docs-foundation-mission.webp",
    ],
    stack: [],
    live: "https://docsfnepal.org",
    locales: {
      en: {
        category: "Nonprofit website",
        summary:
          "A public-facing website explaining the foundation’s work with children and ways to get involved.",
        imageCaptions: [
          "Current DOCS Foundation homepage screenshot from DITSA’s updated project showcase.",
          "About — the organisation’s background and areas of work.",
          "Mission — explaining guardianship, healthcare, education, and rehabilitation.",
        ],
        overview:
          "DOCS Foundation Nepal’s website introduces its work in child protection, education, healthcare, and care. The page structure connects the organisation’s background with information for potential supporters. Visitors can learn about its mission, read common questions, and find donation, volunteering, and contact routes.",
        features: [
          "An organisation overview and explanation of its mission.",
          "Dedicated routes for donations and volunteering.",
          "Sections for projects, news, and a photo gallery.",
          "Frequently asked questions and contact information.",
        ],
      },
      de: {
        category: "Website einer gemeinnützigen Stiftung",
        summary:
          "Eine öffentliche Website, die die Arbeit der Stiftung für Kinder vorstellt und Wege zur Unterstützung aufzeigt.",
        imageCaptions: [
          "Aktueller Screenshot der Startseite der DOCS Foundation aus der Projektpräsentation von DITSA.",
          "Über die Stiftung — Hintergrund und Arbeitsbereiche der Organisation.",
          "Mission — Einblick in Betreuung, Gesundheitsversorgung, Bildung und Rehabilitation.",
        ],
        overview:
          "Die Website der DOCS Foundation Nepal stellt deren Arbeit in den Bereichen Kinderschutz, Bildung, Gesundheitsversorgung und Betreuung vor. Die Seitenstruktur verbindet den Hintergrund der Organisation mit klaren Informationen für Unterstützerinnen und Unterstützer sowie Möglichkeiten zum Spenden, für Ehrenamt und zur Kontaktaufnahme.",
        features: [
          "Übersicht über die Organisation und ihre Mission.",
          "Eigene Bereiche für Spenden und ehrenamtliches Engagement.",
          "Bereiche für Projekte, Neuigkeiten und eine Fotogalerie.",
          "Häufig gestellte Fragen (FAQ) und Kontaktinformationen.",
        ],
      },
    },
  },
  {
    slug: "merouniversitat",
    kind: "personal",
    name: "MeroUniversität",
    image: "/images/featured/merouniversitat.webp",
    images: ["/images/featured/merouniversitat.webp"],
    stack: ["Next.js", "shadcn/ui", "PostgreSQL"],
    live: "https://merouniversitat.sulavbaral.com.np",
    locales: {
      en: {
        category: "Education platform",
        summary:
          "University discovery and application tracking for Nepali students applying to Germany.",
        overview:
          "Applying to universities involves comparing programmes, gathering documents, and following different application timelines. MeroUniversität brings discovery, community information, and application organisation into one place for Nepali students planning to study in Germany.",
        features: [
          "A university and programme explorer for comparing study options.",
          "Community information and anonymised student profiles.",
          "An application tracker organised around the stages of an application.",
          "Timeline information, document resources, and checklists.",
        ],
        access:
          "University discovery is public. Personal application tracking requires an account.",
      },
      de: {
        category: "Bildungsplattform",
        summary:
          "Hochschulsuche und Bewerbungstracking für nepalesische Studierende, die sich in Deutschland bewerben.",
        overview:
          "Die Bewerbung an deutschen Hochschulen erfordert den Vergleich von Studiengängen, das Zusammenstellen von Unterlagen und den Überblick über verschiedene Fristen. MeroUniversität bündelt Orientierung, Community-Wissen und Bewerbungsorganisation an einem Ort für Studierende aus Nepal.",
        features: [
          "Ein Hochschul- und Studiengang-Explorer zum Vergleichen von Studienoptionen.",
          "Community-Informationen und anonymisierte Studierendenprofile.",
          "Ein Bewerbungstracker entlang der einzelnen Phasen einer Bewerbung.",
          "Fristenübersichten, Dokumentenleitfäden und Checklisten.",
        ],
        access:
          "Die Hochschulsuche ist öffentlich zugänglich. Das persönliche Bewerbungstracking erfordert ein Konto.",
      },
    },
  },
  {
    slug: "khata",
    kind: "personal",
    name: "Khata",
    image: "/images/featured/khata.webp",
    images: ["/images/featured/khata.webp"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Better Auth"],
    live: "https://khata.sulavbaral.com.np",
    source: "https://github.com/tyzrex/khata",
    locales: {
      en: {
        category: "Personal finance application",
        summary:
          "A personal NPR ledger with shared expenses, splits, and settlements.",
        access:
          "Khata requires sign-in. The preview shows its public sign-in screen; personal financial records are not displayed here.",
        overview:
          "Khata keeps a personal ledger in Nepalese rupees and provides a share book for expenses and settlements. The project combines account-based access, a PostgreSQL data model, and an installable web application. Its public repository documents the ledger calculations, import behaviour, and account boundaries.",
        features: [
          "Personal entries for expenses, income, and transfers, with amounts stored in NPR.",
          "Shared expenses, groups, splits, and settlement records.",
          "Account-scoped access with email/password and optional Google sign-in.",
          "JSON import and export, with stable external IDs to avoid duplicate imported entries.",
          "An installable PWA that does not cache financial API responses offline.",
        ],
      },
      de: {
        category: "Persönliche Finanzanwendung",
        summary:
          "Ein persönliches Kassenbuch in NPR mit geteilten Ausgaben, Aufteilungen und Ausgleichszahlungen.",
        access:
          "Für Khata ist eine Anmeldung erforderlich. Die Vorschau zeigt die öffentliche Anmeldeseite; persönliche Finanzdaten werden hier nicht dargestellt.",
        overview:
          "Khata führt ein persönliches Haushaltsbuch in nepalesischen Rupien und bietet ein gemeinsames Ausgabenbuch für geteilte Kosten und Abrechnungen. Das Projekt verbindet kontobasierten Zugriff, ein PostgreSQL-Datenmodell und eine installierbare Webanwendung (PWA). Das öffentliche Repository dokumentiert die Berechnungen des Kassenbuchs, das Importverhalten sowie die Kontogrenzen.",
        features: [
          "Persönliche Buchungen für Ausgaben, Einnahmen und Umbuchungen mit Beträgen in NPR.",
          "Geteilte Ausgaben, Gruppen, Aufteilungen und Ausgleichsbuchungen.",
          "Kontogebundener Zugriff mit E-Mail/Passwort sowie optionalem Google-Login.",
          "JSON-Import und -Export mit stabilen externen IDs zur Vermeidung von Duplikaten.",
          "Eine installierbare PWA, die sensible Finanz-API-Antworten bewusst nicht offline zwischenspeichert.",
        ],
      },
    },
  },
  {
    slug: "smile-impress-dental",
    kind: "client",
    name: "Smile Impress Dental",
    image: "/images/featured/smile-1.jpg",
    images: [
      "/images/featured/smile-1.jpg",
      "/images/featured/smile-2.jpg",
      "/images/featured/smile-3.jpg",
      "/images/featured/smile-4.jpg",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Static generation"],
    live: "https://smileimpressdental.com",
    locales: {
      en: {
        category: "Business website",
        summary:
          "A dental clinic website that puts services and contact information within easy reach.",
        overview:
          "A clinic website needs to explain its services and give visitors a clear way to enquire. This project presents the clinic, its services, and its contact information in a responsive website built with Next.js.",
        features: [
          "Service listings with a consistent page structure.",
          "Clinic and contact information for prospective patients.",
          "Responsive layouts for phone and desktop browsing.",
          "Statically generated pages using Next.js and Tailwind CSS.",
        ],
      },
      de: {
        category: "Unternehmenswebsite",
        summary:
          "Eine Zahnarztpraxis-Website, die Leistungen und Kontaktmöglichkeiten direkt zugänglich macht.",
        overview:
          "Eine Praxiswebsite muss Behandlungen klar erläutern und Patientinnen sowie Patienten einen schnellen Weg zur Terminanfrage bieten. Dieses Projekt präsentiert Praxis, Leistungsangebot und Kontaktdaten in einer responsiven Next.js-Website.",
        features: [
          "Übersichtliche Leistungsbeschreibungen mit einheitlicher Seitenstruktur.",
          "Praxis- und Kontaktinformationen für neue Patientinnen und Patienten.",
          "Responsives Layout für Smartphone und Desktop.",
          "Statisch generierte Seiten auf Basis von Next.js und Tailwind CSS.",
        ],
      },
    },
  },
  {
    slug: "ditsa-technologies",
    kind: "client",
    name: "DITSA Technologies",
    image: "/images/featured/ditsa-current.webp",
    images: ["/images/featured/ditsa-current.webp"],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    live: "https://ditsa.com.np",
    locales: {
      en: {
        category: "Company website",
        summary:
          "An updated company website presenting DITSA’s digital services, selected work, and enquiry options.",
        imageCaptions: ["Current DITSA homepage screenshot."],
        overview:
          "DITSA Technology’s updated website presents the company as a digital growth partner. It brings together its digital marketing, website development, app and software development, and AI and data analytics services, alongside selected client projects and clear enquiry routes.",
        features: [
          "An updated company introduction and digital services overview.",
          "Selected client work, including DOCS Foundation Nepal and Poison Jeans.",
          "Dedicated service information for websites, apps, software, marketing, and data analytics.",
          "Contact and quote routes for prospective clients.",
        ],
      },
      de: {
        category: "Unternehmenswebsite",
        summary:
          "Eine modernisierte Unternehmenswebsite für DITSAs digitale Leistungen, ausgewählte Referenzen und Projektanfragen.",
        imageCaptions: ["Aktueller Screenshot der DITSA-Startseite."],
        overview:
          "Die überarbeitete Website von DITSA Technologies positioniert das Unternehmen als digitalen Wachstumspartner. Sie bündelt Leistungen aus Digital Marketing, Web-, App- und Softwareentwicklung sowie KI & Datenanalyse zusammen mit ausgewählten Kundenprojekten und klaren Kontaktwegen.",
        features: [
          "Aktualisierte Unternehmensvorstellung und Leistungsübersicht.",
          "Ausgewählte Kundenprojekte wie DOCS Foundation Nepal und Poison Jeans.",
          "Eigene Leistungsbereiche für Websites, Apps, Software, Marketing und Datenanalyse.",
          "Direkte Kontakt- und Angebotsanfragen für potenzielle Kundschaft.",
        ],
      },
    },
  },
  {
    slug: "electrowizard-nepal",
    kind: "client",
    name: "Electrowizard Nepal",
    image: "/images/featured/electro-1.jpg",
    images: [
      "/images/featured/electro-1.jpg",
      "/images/featured/electro-2.jpg",
      "/images/featured/electro-3.jpg",
      "/images/featured/electro-4.jpg",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Static generation"],
    live: "https://electrowizard.com.np",
    locales: {
      en: {
        category: "Product website",
        summary:
          "An electric-charger catalogue with product detail pages and an enquiry route.",
        overview:
          "This website presents an electric-charger company in Nepal. The structure separates product discovery from detailed product information, with a contact route for customers who need more information.",
        features: [
          "Product listings and individual product pages.",
          "A contact form for enquiries.",
          "Static generation for the product and company pages.",
          "A shared responsive layout across the catalogue.",
        ],
      },
      de: {
        category: "Produktwebsite",
        summary:
          "Ein Produktkatalog für Ladegeräte und Ladeinfrastruktur mit Detailseiten und Anfrageformular.",
        overview:
          "Diese Website präsentiert einen Anbieter von Ladegeräten in Nepal. Die Struktur trennt die Produktübersicht von detaillierten Produktseiten und bietet interessierten Kundinnen und Kunden eine direkte Anfragemöglichkeit.",
        features: [
          "Produktübersicht und individuelle Produktdetailseiten.",
          "Ein Kontaktformular für Kundenanfragen.",
          "Statische Generierung für Produkt- und Unternehmensseiten.",
          "Ein durchgängiges responsives Layout für den gesamten Katalog.",
        ],
      },
    },
  },
  {
    slug: "mockstox",
    kind: "personal",
    name: "MockStox",
    image: "/images/mockstox.png",
    images: [
      "/images/mockstox.png",
      "/images/mockstox1.png",
      "/images/mockstox2.png",
    ],
    stack: ["Next.js", "Django REST", "TensorFlow", "PostgreSQL"],
    source: "https://github.com/tyzrex/MockStox-Web",
    locales: {
      en: {
        category: "Paper trading application",
        summary:
          "A virtual-currency stock trading project with charts and LSTM-based price predictions.",
        overview:
          "MockStox is a paper trading project for exploring stocks using virtual currency. It combines a trading interface, market charts, and predictions generated with LSTM models. The project is a simulation rather than a service for trading real money.",
        features: [
          "A virtual-currency trading interface.",
          "Charts and data visualisation for exploring market information.",
          "LSTM-based predictions presented alongside the trading experience.",
          "A Next.js frontend with a Django REST backend.",
        ],
      },
      de: {
        category: "Paper-Trading-Anwendung",
        summary:
          "Eine Aktien-Simulationsplattform mit virtueller Währung, Kurscharts und LSTM-basierten Preisprognosen.",
        overview:
          "MockStox ist eine Simulationsanwendung zum Ausprobieren des Aktienhandels mit virtuellem Kapital. Die Plattform verbindet eine Handelsoberfläche, Marktcharts und Prognosen auf Basis von LSTM-Modellen. Das Projekt ist eine reine Simulation und kein Dienst für den Handel mit echtem Geld.",
        features: [
          "Eine Handelsoberfläche für virtuelles Kapital.",
          "Diagramme und Datenvisualisierungen zur Marktanalyse.",
          "Integration LSTM-basierter Preisprognosen direkt im Handelskontext.",
          "Next.js-Frontend gekoppelt mit einem Django-REST-Backend.",
        ],
      },
    },
  },
  {
    slug: "better-bikes",
    kind: "personal",
    name: "Better Bikes",
    image: "/images/bb.png",
    images: ["/images/bb.png", "/images/bb1.png", "/images/bb3.png"],
    stack: ["Next.js", "Express", "Socket.io", "PostgreSQL", "Prisma"],
    source: "https://github.com/tyzrex/BetterBikes",
    locales: {
      en: {
        category: "Rental application",
        summary:
          "A bike-rental platform connecting owners and renters, with real-time chat.",
        overview:
          "Better Bikes is a full-stack project for listing bikes and finding rentals. It brings the listing experience and communication between owners and renters into one application.",
        features: [
          "Bike listings for owners and discovery for renters.",
          "Real-time conversations using Socket.io.",
          "A Next.js interface backed by Express and PostgreSQL.",
          "Database access through Prisma.",
        ],
      },
      de: {
        category: "Vermietungsplattform",
        summary:
          "Eine Fahrradverleih-Plattform mit Echtzeit-Chat zwischen Eigentümern und Mietenden.",
        overview:
          "Better Bikes ist ein Full-Stack-Projekt zum Inserieren und Mieten von Fahrrädern und Motorrädern. Es bündelt Inserate, Suche und die direkte Kommunikation zwischen Anbietenden und Mietenden in einer Anwendung.",
        features: [
          "Inserate für Anbietende und Suchfunktionen für Mietende.",
          "Echtzeit-Chat auf Basis von Socket.io.",
          "Next.js-Oberfläche mit Express-Backend und PostgreSQL-Datenbank.",
          "Datenbankzugriff über Prisma.",
        ],
      },
    },
  },
  {
    slug: "smatch",
    kind: "personal",
    name: "Smatch",
    image: "/images/smatch.jpeg",
    images: [
      "/images/smatch.jpeg",
      "/images/smatch2.jpeg",
      "/images/smatch3.jpeg",
    ],
    stack: ["Next.js", "NestJS", "LangChain", "FastAPI"],
    source: "https://github.com/tyzrex/Smatch-Frontend-Deerhack",
    locales: {
      en: {
        category: "Job discovery application",
        summary:
          "Job search and filtering with skill matching and a conversational assistant.",
        overview:
          "Smatch explores how job seekers can find relevant postings using search, filters, and a match percentage based on skills. A chatbot provides another way to interact with the application.",
        features: [
          "Search and filters for job postings.",
          "Skill-based match percentages to help compare opportunities.",
          "A conversational assistant using language-model tooling.",
          "A Next.js frontend alongside NestJS and Python services.",
        ],
      },
      de: {
        category: "Job-Discovery-Anwendung",
        summary:
          "Jobsuche und Filterung mit Skill-Matching und dialogbasiertem Assistenten.",
        overview:
          "Smatch untersucht, wie Jobsuchende über Suche, Filter und einen auf Fähigkeiten basierenden Match-Wert passende Stellenangebote finden können. Ein integrierter Assistent ermöglicht zudem die Suche im Dialog.",
        features: [
          "Suche und Filterfunktionen für Stellenanzeigen.",
          "Skill-basierte Übereinstimmungsquoten zum Vergleichen von Stellen.",
          "Ein dialogbasierter Assistent auf Basis von Sprachmodellen.",
          "Next.js-Frontend kombiniert mit NestJS- und Python-Services.",
        ],
      },
    },
  },
  {
    slug: "digital-scavenger-hunt",
    kind: "personal",
    name: "Digital Scavenger Hunt",
    image: "/images/scanvenger.png",
    images: ["/images/scanvenger.png"],
    stack: ["Next.js", "Tailwind CSS", "PostgreSQL", "Vercel"],
    locales: {
      en: {
        category: "Interactive event game",
        summary:
          "A QR-based campus scavenger hunt for TEDx Maitighar, built around clues and competitive rounds.",
        overview:
          "A digital scavenger hunt created for TEDx Maitighar in collaboration with Prime IT Club. Participants scanned QR codes placed around the college, used each clue to progress, and competed through three rounds to finish first.",
        features: [
          "QR-based clues placed around the college premises.",
          "Three competitive rounds with a clear progression.",
          "A digital event activity designed to make participation playful.",
        ],
      },
      de: {
        category: "Interaktives Event-Spiel",
        summary:
          "Eine QR-Code-basierte Campus-Schnitzeljagd für TEDx Maitighar mit Rätseln und Wettbewerbsrunden.",
        overview:
          "Eine digitale Schnitzeljagd, entwickelt für TEDx Maitighar in Zusammenarbeit mit dem Prime IT Club. Teilnehmende scannten auf dem Campus verteilte QR-Codes, lösten Hinweise und traten über drei Runden gegeneinander an.",
        features: [
          "QR-basierte Hinweise verteilt über das gesamte Campusgelände.",
          "Drei Wettbewerbsrunden mit klarem Spielfortschritt.",
          "Eine spielerische digitale Event-Aktivität zur Einbindung der Teilnehmenden.",
        ],
      },
    },
  },
  {
    slug: "hackaverse-genesis-landing",
    kind: "personal",
    name: "Hackaverse Genesis Landing",
    image: "/images/hackaverse.png",
    images: ["/images/hackaverse.png"],
    stack: ["React", "TypeScript", "Next.js", "Vercel"],
    locales: {
      en: {
        category: "Event landing page",
        summary:
          "A branded landing page introducing Hackaverse Genesis and guiding visitors to event registration.",
        overview:
          "The Hackaverse Genesis landing page introduced the event through its visual identity, theme, and registration links. It gave visitors a direct path to learn about the event and join its Discord community.",
        features: [
          "A bold event hero and visual identity.",
          "Registration and Discord calls to action.",
          "A responsive event introduction page.",
        ],
      },
      de: {
        category: "Event-Landingpage",
        summary:
          "Eine markenorientierte Landingpage zur Vorstellung von Hackaverse Genesis und zur Event-Registrierung.",
        overview:
          "Die Landingpage von Hackaverse Genesis präsentierte das Event mit eigener visueller Identität, Leitthema und Registrierungslinks und bot Besucherinnen und Besuchern einen direkten Einstieg in die Discord-Community.",
        features: [
          "Markanter Event-Hero-Bereich mit klarer visueller Identität.",
          "Direkte Handlungsaufforderungen für Anmeldung und Discord.",
          "Eine responsive Event-Einstiegsseite.",
        ],
      },
    },
  },
  {
    slug: "hackaverse-2025",
    kind: "personal",
    name: "Hackaverse 2025",
    image: "/images/hackaverse-v2.webp",
    images: ["/images/hackaverse-v2.webp"],
    stack: ["React", "Vite", "Tailwind CSS", "Motion"],
    live: "https://hackaversev2.primeitclub.com/",
    locales: {
      en: {
        category: "Hackathon website",
        summary:
          "The Hackaverse 2025 event site, bringing its theme, domains, highlights, FAQs, and registration together.",
        imageCaptions: ["Hackaverse 2025 website homepage."],
        overview:
          "The Hackaverse 2025 website presents the event theme, programme highlights, challenge domains, and frequently asked questions, with registration routes available throughout the page.",
        features: [
          "Event information for the “Hack the Hassle” theme.",
          "Highlights for the presentation bootcamp, IT job fair, and mentorship.",
          "Ten challenge domains and an event FAQ.",
          "Registration links in the navigation and event sections.",
        ],
      },
      de: {
        category: "Hackathon-Website",
        summary:
          "Die Event-Website zu Hackaverse 2025 mit Leitthema, Themenfeldern, Programm-Highlights, FAQ und Anmeldung.",
        imageCaptions: ["Startseite der Hackaverse-2025-Website."],
        overview:
          "Die Website von Hackaverse 2025 bündelt das Veranstaltungsmotto, Programm-Highlights, Challenge-Bereiche und häufig gestellte Fragen mit durchgängigen Anmeldemöglichkeiten auf der gesamten Seite.",
        features: [
          "Event-Informationen rund um das Motto „Hack the Hassle“.",
          "Highlights wie Presentation Bootcamp, IT-Jobmesse und Mentoring.",
          "Zehn Challenge-Domänen sowie ein Event-FAQ.",
          "Anmeldelinks in der Navigation und in den Event-Abschnitten.",
        ],
      },
    },
  },
];

function materializeProject(entry: ProjectEntry, locale: Locale): Project {
  const localized = entry.locales[locale] ?? entry.locales.en;
  return {
    slug: entry.slug,
    kind: entry.kind,
    name: entry.name,
    image: entry.image,
    imagePosition: entry.imagePosition,
    images: entry.images,
    stack: entry.stack,
    live: entry.live,
    source: entry.source,
    ...localized,
  };
}

export function getProjects(locale: Locale = "en"): Project[] {
  return projectEntries.map((entry) => materializeProject(entry, locale));
}

export function getFeaturedProjects(locale: Locale = "en") {
  const list = getProjects(locale);
  const bySlug = new Map(list.map((project) => [project.slug, project]));
  return {
    clientFeaturedProjects: [
      bySlug.get("ditsa-technologies")!,
      bySlug.get("docs-foundation-nepal")!,
      bySlug.get("poison-jeans")!,
    ],
    personalFeaturedProjects: [
      bySlug.get("mockstox")!,
      bySlug.get("khata")!,
      bySlug.get("merouniversitat")!,
      bySlug.get("digital-scavenger-hunt")!,
      bySlug.get("hackaverse-genesis-landing")!,
      bySlug.get("hackaverse-2025")!,
    ],
  };
}

export const projects: Project[] = getProjects("en");

export const { clientFeaturedProjects, personalFeaturedProjects } =
  getFeaturedProjects("en");
