import type { Locale } from "@/lib/i18n";

type PhotoEntry = {
  id: string;
  url: string;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
};

// Optimized copies of photographs already published on Sulav’s live portfolio.
const photoEntries: PhotoEntry[] = [
  {
    id: "local-01",
    url: "/photography/01.webp",
    alt: {
      en: "A plated meal on a patterned ceramic plate",
      de: "Ein angerichtetes Gericht auf einem gemusterten Keramikteller",
    },
    caption: { en: "", de: "" },
  },
  {
    id: "local-02",
    url: "/photography/02.webp",
    alt: {
      en: "Prayer flags above a white stupa beneath a blue sky",
      de: "Gebetsfahnen über einer weißen Stupa unter blauem Himmel",
    },
    caption: { en: "", de: "" },
  },
  {
    id: "local-03",
    url: "/photography/03.webp",
    alt: {
      en: "A meal with vegetables, fries, and bread on a white plate",
      de: "Eine Mahlzeit mit Gemüse, Pommes und Brot auf einem weißen Teller",
    },
    caption: { en: "", de: "" },
  },
  {
    id: "local-04",
    url: "/photography/04.webp",
    alt: {
      en: "A quiet dirt road lined with tall trees",
      de: "Ein ruhiger Feldweg, gesäumt von hohen Bäumen",
    },
    caption: { en: "", de: "" },
  },
  {
    id: "local-05",
    url: "/photography/05.webp",
    alt: {
      en: "A multi-tiered temple above stone steps under a cloudy sky",
      de: "Ein mehrstufiger Tempel oberhalb von Steinstufen unter bewölktem Himmel",
    },
    caption: { en: "", de: "" },
  },
  {
    id: "local-06",
    url: "/photography/06.webp",
    alt: {
      en: "Evening clouds above a silhouetted building",
      de: "Abendwolken über der Silhouette eines Gebäudes",
    },
    caption: { en: "", de: "" },
  },
  {
    id: "local-07",
    url: "/photography/07.webp",
    alt: {
      en: "A close-up of pale branches with a softly blurred background",
      de: "Nahaufnahme heller Zweige vor einem weich verschwommenen Hintergrund",
    },
    caption: { en: "", de: "" },
  },
  {
    id: "local-08",
    url: "/photography/08.webp",
    alt: {
      en: "An illuminated stupa and prayer flags at night",
      de: "Eine beleuchtete Stupa mit Gebetsfahnen bei Nacht",
    },
    caption: { en: "", de: "" },
  },
  {
    id: "local-09",
    url: "/photography/09.webp",
    alt: {
      en: "Warm light on a snow-covered mountain above darker foothills",
      de: "Warmes Licht auf einem schneebedeckten Berg über dunkleren Ausläufern",
    },
    caption: { en: "", de: "" },
  },
  {
    id: "local-10",
    url: "/photography/10.webp",
    alt: {
      en: "Stone steps descending through a green forest",
      de: "Steinstufen, die durch einen grünen Wald hinabführen",
    },
    caption: { en: "", de: "" },
  },
  {
    id: "local-11",
    url: "/photography/11.webp",
    alt: {
      en: "Buildings across a green valley beneath low clouds",
      de: "Gebäude in einem grünen Tal unter tief hängenden Wolken",
    },
    caption: { en: "", de: "" },
  },
  {
    id: "local-12",
    url: "/photography/12.webp",
    alt: {
      en: "The last light of sunset above a dark mountain ridge",
      de: "Das letzte Abendlicht über einem dunklen Bergkamm",
    },
    caption: { en: "", de: "" },
  },
];

export function getPhotographs(locale: Locale = "en") {
  return photoEntries.map((entry) => ({
    id: entry.id,
    url: entry.url,
    alt: entry.alt[locale] ?? entry.alt.en,
    caption: entry.caption[locale] ?? entry.caption.en,
  }));
}

export const photographs = getPhotographs("en");
