import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // Keep the finite filter facets crawlable so the server noindex header can be seen.
      // Free-text and sort permutations remain blocked to limit low-value crawl paths.
      allow: [
        "/",
        "/catalogue/*?supplier=",
        "/catalogue/*?material=",
        "/catalogue/*?pattern=",
        "/catalogue/*?surface=",
      ],
      disallow: [
        "/api/",
        "/admin/",
        "/_vercel/",
        "/preview/",
        "/cms-preview/",
        "/*?preview=",
        "/*?search=",
        "/*?filter=",
        "/*?q=",
        "/*?query=",
        "/*?category=",
        "/*?sort=",
        "/*?supplier=",
        "/*?material=",
        "/*?pattern=",
        "/*?surface=",
      ]
    },
    sitemap: `${SITE_URL}/sitemap.xml`
  };
}
