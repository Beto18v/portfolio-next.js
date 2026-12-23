import type { Metadata } from "next";
import { CertificationsContent } from "./certifications-content";
import { getCertificationGroups } from "@/lib/get-certifications";
import { siteConfig } from "@/lib/site";
import { defaultRobots, pageMetadata } from "@/lib/site/pages";

const locale = siteConfig.defaultLocale;

export const metadata: Metadata = {
  title: pageMetadata.certifications.title[locale],
  description: pageMetadata.certifications.description[locale],
  robots: defaultRobots,
};

export default function CertificationsPage() {
  const groups = getCertificationGroups();
  return (
    <>
      <CertificationsContent groups={groups} />
    </>
  );
}
