import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/visitors-board"],
    },
    sitemap: "https://www.sulavbaral.com.np/sitemap.xml",
  };
}
