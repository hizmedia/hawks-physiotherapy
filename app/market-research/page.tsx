import type { Metadata } from "next";
import Report from "./Report";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Market Research & Audit | Hawkes Physiotherapy",
  description:
    "Live competitor, review and technical SEO research for Hawkes Physiotherapy in Talke and Stoke-on-Trent, with the proposed website, booking and YouTube-powered blog. Prepared by Hizmedia.",
  path: "/market-research",
});

export default function MarketResearchPage() {
  return <Report />;
}
