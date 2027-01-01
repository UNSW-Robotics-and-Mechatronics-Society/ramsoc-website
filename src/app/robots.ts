import { SITE_URL } from "@/lib/constants/urls";
import type { MetadataRoute } from "next";

// /api is deliberately left crawlable: pages such as /events load their content
// through /api/trpc, so blocking it would hide that content from search engines.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
