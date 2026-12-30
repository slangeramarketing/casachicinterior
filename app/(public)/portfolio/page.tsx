/**
 * File: app/(public)/portfolio/page.tsx
 * Layer: Page (Server Component)
 *
 * Purpose:
 * - Serves as the Entry point for the Portfolio Route.
 * - Retains SEO metadata for optimization.
 * - Renders the Client Component PortfolioCinematic for scroll-based luxury entrance experience.
 */

import type { Metadata } from "next";
import PortfolioCinematic from "./PortfolioCinematic";
import { reviewServer } from '@/modules/review/review.server';
import { seoServer } from "@/modules/seo/seo.server";
import { buildPageMetadata } from "@/lib/seo/buildPageMetadata";
import { getSiteUrl } from "@/lib/seo/siteUrl";

const ROUTE = "/portfolio";

export async function generateMetadata(): Promise<Metadata> {
  const [siteUrl, seo] = await Promise.all([getSiteUrl(), seoServer.getPublishedForRoute(ROUTE)]);

  return buildPageMetadata({
    route: ROUTE,
    siteUrl,
    seo,
    defaults: {
      title: "Portfolio | CasaChic Interior Design — Delhi NCR",
      description:
        "Explore CasaChic's luxury architectural design portfolio. Experience our interactive walkthrough of modern, high-end homes and premium renovations.",
      keywords: [
        "interior design portfolio",
        "home renovation Delhi NCR",
        "luxury villa design",
        "premium architecture",
        "modern home interior",
      ],
    },
  });
}

export default async function PortfolioPage() {
  const reviewData = await reviewServer.getPublicFeaturedReviews();

  return (
    <main className="relative bg-[#050505] min-h-screen">
      <PortfolioCinematic reviews={reviewData} />
    </main>
  );
}
