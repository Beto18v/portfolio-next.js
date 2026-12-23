import type { Metadata } from "next";
import { RecommendContent } from "./recommend-content";
import { siteConfig } from "@/lib/site";
import { defaultRobots, pageMetadata } from "@/lib/site/pages";

const locale = siteConfig.defaultLocale;

export const metadata: Metadata = {
  title: pageMetadata.recommendation.title[locale],
  description: pageMetadata.recommendation.description[locale],
  robots: defaultRobots,
};

export default function RecommendPage() {
  return <RecommendContent />;
}
