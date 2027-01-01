import { SITE_OG_IMAGE, SITE_URL } from "@/lib/constants/urls";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers | RAMSoc UNSW",
  description:
    "Discover career opportunities in robotics and mechatronics. Browse internships, graduate positions, and job openings curated by RAMSoc UNSW.",
  alternates: { canonical: `${SITE_URL}/careers` },
  openGraph: {
    title: "Careers | RAMSoc UNSW",
    description:
      "Explore career opportunities in robotics and mechatronics - internships, graduate roles, and jobs.",
    url: `${SITE_URL}/careers`,
    siteName: "RAMSoc UNSW",
    images: `${SITE_URL}${SITE_OG_IMAGE}`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers | RAMSoc UNSW",
    description:
      "Explore career opportunities in robotics and mechatronics - internships, graduate roles, and jobs.",
  },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main className="min-h-screen bg-white">{children}</main>;
}
