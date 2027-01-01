import { SITE_OG_IMAGE, SITE_URL } from "@/lib/constants/urls";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meet Rambo | RAMSoc UNSW",
  description:
    "Meet Rambo, the robot-ram hybrid mascot of the UNSW Robotics and Mechatronics Society (RAMSoc).",
  alternates: { canonical: `${SITE_URL}/rambo` },
  openGraph: {
    title: "Meet Rambo | RAMSoc UNSW",
    description: "Meet Rambo, the robot-ram hybrid mascot of RAMSoc UNSW.",
    url: `${SITE_URL}/rambo`,
    siteName: "RAMSoc UNSW",
    images: `${SITE_URL}${SITE_OG_IMAGE}`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Meet Rambo | RAMSoc UNSW",
    description: "Meet Rambo, the robot-ram hybrid mascot of RAMSoc UNSW.",
  },
};

export default function RamboLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
