import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { articles } from "@/content/writing";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/work",
    "/about",
    "/photography",
    "/stories",
    "/privacy",
    ...projects.map((p) => `/work/${p.slug}`),
    ...articles.map((a) => `/stories/${a.slug}`),
  ];
  return paths.map((path) => ({
    url: `https://www.sulavbaral.com.np${path}`,
    priority: path === "" ? 1 : path === "/work" ? 0.9 : 0.6,
  }));
}
