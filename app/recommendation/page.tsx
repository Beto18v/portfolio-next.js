import type { Metadata } from "next";
import { RecommendContent } from "./recommend-content";

export const metadata: Metadata = {
  title: "Leave a recommendation | Nicolás Valenzuela",
  description:
    "Share your experience working with Nicolás Valenzuela. Recommendations are reviewed and published in the testimonials section.",
  robots: "index, follow",
};

export default function RecommendPage() {
  return <RecommendContent />;
}
