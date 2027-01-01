import { SITE_URL } from "@/lib/constants/urls";
import { getAvailableYears } from "@/server/api/routers/team/service";
import type { MetadataRoute } from "next";

export const revalidate = 86400; // 1 day

/**
 * /team only redirects, so list the latest year's page instead.
 * Leaves the team page out if Contentful is unavailable, rather than failing
 * the whole sitemap.
 */
const getLatestTeamPath = async (): Promise<string[]> => {
  try {
    const availableYears = await getAvailableYears();
    const latestYear = availableYears[availableYears.length - 1];
    return latestYear ? [`/team/${latestYear}`] : [];
  } catch (error: unknown) {
    console.error("Sitemap: could not load team years", error);
    return [];
  }
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    "",
    "/events",
    ...(await getLatestTeamPath()),
    "/sponsors",
    "/careers",
    "/rambo",
  ];

  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
