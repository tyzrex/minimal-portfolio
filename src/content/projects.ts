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

export const projects: Project[] = [
  {
    slug: "poison-jeans",
    kind: "client",
    name: "Poison Jeans",
    category: "Fashion catalogue & store locator",
    summary: "A clothing catalogue that connects product discovery with finding a nearby Poison Jeans store.",
    image: "/images/featured/poison-jeans-current.webp",
    imagePosition: "left top",
    images: ["/images/featured/poison-jeans-current.webp", "/images/featured/poison-jeans-product.webp", "/images/featured/poison-jeans-catalogue.webp"],
    imageCaptions: ["Current Poison Jeans homepage screenshot from DITSA’s updated project showcase.", "Product detail — photography, sizes, and colour options.", "Catalogue — category, colour, and size filters for browsing the collection."],
    stack: [],
    live: "https://poisonjeans.com.np",
    overview: "Poison Jeans brings its clothing range and physical stores into one browsing experience. Visitors can explore categories, inspect individual products and their available sizes and colours, save items to a wishlist, and locate an outlet. Large campaign imagery introduces the brand, while the catalogue and store directory give visitors clear next steps.",
    features: ["Category browsing, product search, and detailed product pages.", "Product photography with size and colour information.", "A wishlist for keeping track of products.", "A map and province-based directory for finding stores."],
  },
  {
    slug: "docs-foundation-nepal",
    kind: "client",
    name: "DOCS Foundation Nepal",
    category: "Nonprofit website",
    summary: "A public-facing website explaining the foundation’s work with children and ways to get involved.",
    image: "/images/featured/docs-foundation-current.webp",
    imagePosition: "left top",
    images: ["/images/featured/docs-foundation-current.webp", "/images/featured/docs-foundation-about.webp", "/images/featured/docs-foundation-mission.webp"],
    imageCaptions: ["Current DOCS Foundation homepage screenshot from DITSA’s updated project showcase.", "About — the organisation’s background and areas of work.", "Mission — explaining guardianship, healthcare, education, and rehabilitation."],
    stack: [],
    live: "https://docsfnepal.org",
    overview: "DOCS Foundation Nepal’s website introduces its work in child protection, education, healthcare, and care. The page structure connects the organisation’s background with information for potential supporters. Visitors can learn about its mission, read common questions, and find donation, volunteering, and contact routes.",
    features: ["An organisation overview and explanation of its mission.", "Dedicated routes for donations and volunteering.", "Sections for projects, news, and a photo gallery.", "Frequently asked questions and contact information."],
  },

  {
    slug: "merouniversitat",
    kind: "personal",
    name: "MeroUniversität",
    category: "Education platform",
    summary:
      "University discovery and application tracking for Nepali students applying to Germany.",
    image: "/images/featured/merouniversitat.webp",
    images: ["/images/featured/merouniversitat.webp"],
    stack: ["Next.js", "shadcn/ui", "PostgreSQL"],
    live: "https://merouniversitat.sulavbaral.com.np",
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
  {
    slug: "khata",
    kind: "personal",
    name: "Khata",
    category: "Personal finance application",
    summary:
      "A personal NPR ledger with shared expenses, splits, and settlements.",
    image: "/images/featured/khata.webp",
    images: ["/images/featured/khata.webp"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Better Auth"],
    live: "https://khata.sulavbaral.com.np",
    source: "https://github.com/tyzrex/khata",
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
  {
    slug: "smile-impress-dental",
    kind: "client",
    name: "Smile Impress Dental",
    category: "Business website",
    summary:
      "A dental clinic website that puts services and contact information within easy reach.",
    image: "/images/featured/smile-1.jpg",
    images: [
      "/images/featured/smile-1.jpg",
      "/images/featured/smile-2.jpg",
      "/images/featured/smile-3.jpg",
      "/images/featured/smile-4.jpg",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Static generation"],
    live: "https://smileimpressdental.com",
    overview:
      "A clinic website needs to explain its services and give visitors a clear way to enquire. This project presents the clinic, its services, and its contact information in a responsive website built with Next.js.",
    features: [
      "Service listings with a consistent page structure.",
      "Clinic and contact information for prospective patients.",
      "Responsive layouts for phone and desktop browsing.",
      "Statically generated pages using Next.js and Tailwind CSS.",
    ],
  },
  {
    slug: "ditsa-technologies",
    kind: "client",
    name: "DITSA Technologies",
    category: "Company website",
    summary:
      "An updated company website presenting DITSA’s digital services, selected work, and enquiry options.",
    image: "/images/featured/ditsa-current.webp",
    images: ["/images/featured/ditsa-current.webp"],
    imageCaptions: ["Current DITSA homepage screenshot."],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    live: "https://ditsa.com.np",
    overview:
      "DITSA Technology’s updated website presents the company as a digital growth partner. It brings together its digital marketing, website development, app and software development, and AI and data analytics services, alongside selected client projects and clear enquiry routes.",
    features: [
      "An updated company introduction and digital services overview.",
      "Selected client work, including DOCS Foundation Nepal and Poison Jeans.",
      "Dedicated service information for websites, apps, software, marketing, and data analytics.",
      "Contact and quote routes for prospective clients.",
    ],
  },
  {
    slug: "electrowizard-nepal",
    kind: "client",
    name: "Electrowizard Nepal",
    category: "Product website",
    summary:
      "An electric-charger catalogue with product detail pages and an enquiry route.",
    image: "/images/featured/electro-1.jpg",
    images: [
      "/images/featured/electro-1.jpg",
      "/images/featured/electro-2.jpg",
      "/images/featured/electro-3.jpg",
      "/images/featured/electro-4.jpg",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Static generation"],
    live: "https://electrowizard.com.np",
    overview:
      "This website presents an electric-charger company in Nepal. The structure separates product discovery from detailed product information, with a contact route for customers who need more information.",
    features: [
      "Product listings and individual product pages.",
      "A contact form for enquiries.",
      "Static generation for the product and company pages.",
      "A shared responsive layout across the catalogue.",
    ],
  },
  {
    slug: "mockstox",
    kind: "personal",
    name: "MockStox",
    category: "Paper trading application",
    summary:
      "A virtual-currency stock trading project with charts and LSTM-based price predictions.",
    image: "/images/mockstox.png",
    images: [
      "/images/mockstox.png",
      "/images/mockstox1.png",
      "/images/mockstox2.png",
    ],
    stack: ["Next.js", "Django REST", "TensorFlow", "PostgreSQL"],
    source: "https://github.com/tyzrex/MockStox-Web",
    overview:
      "MockStox is a paper trading project for exploring stocks using virtual currency. It combines a trading interface, market charts, and predictions generated with LSTM models. The project is a simulation rather than a service for trading real money.",
    features: [
      "A virtual-currency trading interface.",
      "Charts and data visualisation for exploring market information.",
      "LSTM-based predictions presented alongside the trading experience.",
      "A Next.js frontend with a Django REST backend.",
    ],
  },
  {
    slug: "better-bikes",
    kind: "personal",
    name: "Better Bikes",
    category: "Rental application",
    summary:
      "A bike-rental platform connecting owners and renters, with real-time chat.",
    image: "/images/bb.png",
    images: ["/images/bb.png", "/images/bb1.png", "/images/bb3.png"],
    stack: ["Next.js", "Express", "Socket.io", "PostgreSQL", "Prisma"],
    source: "https://github.com/tyzrex/BetterBikes",
    overview:
      "Better Bikes is a full-stack project for listing bikes and finding rentals. It brings the listing experience and communication between owners and renters into one application.",
    features: [
      "Bike listings for owners and discovery for renters.",
      "Real-time conversations using Socket.io.",
      "A Next.js interface backed by Express and PostgreSQL.",
      "Database access through Prisma.",
    ],
  },
  {
    slug: "smatch",
    kind: "personal",
    name: "Smatch",
    category: "Job discovery application",
    summary:
      "Job search and filtering with skill matching and a conversational assistant.",
    image: "/images/smatch.jpeg",
    images: [
      "/images/smatch.jpeg",
      "/images/smatch2.jpeg",
      "/images/smatch3.jpeg",
    ],
    stack: ["Next.js", "NestJS", "LangChain", "FastAPI"],
    source: "https://github.com/tyzrex/Smatch-Frontend-Deerhack",
    overview:
      "Smatch explores how job seekers can find relevant postings using search, filters, and a match percentage based on skills. A chatbot provides another way to interact with the application.",
    features: [
      "Search and filters for job postings.",
      "Skill-based match percentages to help compare opportunities.",
      "A conversational assistant using language-model tooling.",
      "A Next.js frontend alongside NestJS and Python services.",
    ],
  },
  {
    slug: "digital-scavenger-hunt",
    kind: "personal",
    name: "Digital Scavenger Hunt",
    category: "Interactive event game",
    summary:
      "A QR-based campus scavenger hunt for TEDx Maitighar, built around clues and competitive rounds.",
    image: "/images/scanvenger.png",
    images: ["/images/scanvenger.png"],
    stack: ["Next.js", "Tailwind CSS", "PostgreSQL", "Vercel"],
    overview:
      "A digital scavenger hunt created for TEDx Maitighar in collaboration with Prime IT Club. Participants scanned QR codes placed around the college, used each clue to progress, and competed through three rounds to finish first.",
    features: [
      "QR-based clues placed around the college premises.",
      "Three competitive rounds with a clear progression.",
      "A digital event activity designed to make participation playful.",
    ],
  },
  {
    slug: "hackaverse-genesis-landing",
    kind: "personal",
    name: "Hackaverse Genesis Landing",
    category: "Event landing page",
    summary:
      "A branded landing page introducing Hackaverse Genesis and guiding visitors to event registration.",
    image: "/images/hackaverse.png",
    images: ["/images/hackaverse.png"],
    stack: ["React", "TypeScript", "Next.js", "Vercel"],
    overview:
      "The Hackaverse Genesis landing page introduced the event through its visual identity, theme, and registration links. It gave visitors a direct path to learn about the event and join its Discord community.",
    features: [
      "A bold event hero and visual identity.",
      "Registration and Discord calls to action.",
      "A responsive event introduction page.",
    ],
  },
  {
    slug: "hackaverse-2025",
    kind: "personal",
    name: "Hackaverse 2025",
    category: "Hackathon website",
    summary:
      "The Hackaverse 2025 event site, bringing its theme, domains, highlights, FAQs, and registration together.",
    image: "/images/hackaverse-v2.webp",
    images: ["/images/hackaverse-v2.webp"],
    imageCaptions: ["Hackaverse 2025 website homepage."],
    stack: ["React", "Vite", "Tailwind CSS", "Motion"],
    live: "https://hackaversev2.primeitclub.com/",
    overview:
      "The Hackaverse 2025 website presents the event theme, programme highlights, challenge domains, and frequently asked questions, with registration routes available throughout the page.",
    features: [
      "Event information for the “Hack the Hassle” theme.",
      "Highlights for the presentation bootcamp, IT job fair, and mentorship.",
      "Ten challenge domains and an event FAQ.",
      "Registration links in the navigation and event sections.",
    ],
  },
];

export const clientFeaturedProjects = [
  projects.find(project => project.slug === "ditsa-technologies")!,
  projects.find(project => project.slug === "docs-foundation-nepal")!,
  projects.find(project => project.slug === "poison-jeans")!,
];

export const personalFeaturedProjects = [
  projects.find(project => project.slug === "mockstox")!,
  projects.find(project => project.slug === "khata")!,
  projects.find(project => project.slug === "merouniversitat")!,
  projects.find(project => project.slug === "digital-scavenger-hunt")!,
  projects.find(project => project.slug === "hackaverse-genesis-landing")!,
  projects.find(project => project.slug === "hackaverse-2025")!,
];
