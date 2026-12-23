import type { Metadata } from "next";
import { CvContent } from "./cv-content";
import { getCertifications } from "@/lib/get-certifications";
import { siteConfig } from "@/lib/site";
import { defaultRobots, pageMetadata } from "@/lib/site/pages";

const locale = siteConfig.defaultLocale;

export const metadata: Metadata = {
  title: pageMetadata.cv.title[locale],
  description: pageMetadata.cv.description[locale],
  robots: defaultRobots,
};

export default function CvPage() {
  const certifications = getCertifications();
  return (
    <>
      <CvContent certifications={certifications} />
    </>
  );
}
