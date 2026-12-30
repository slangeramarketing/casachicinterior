import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/buildPageMetadata";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import FilterableProjectsGrid from "@/components/public/portfolio/FilterableProjectsGrid";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    route: "/portfolio/grid",
    siteUrl: await getSiteUrl(),
    defaults: {
      title: "Projects Gallery | CasaChic Interior Design",
      description:
        "Browse CasaChic's full portfolio of interior design and architectural projects. Filter by Residential, Commercial, Kitchen, Bedroom, and Renovation.",
    },
  });
}

export default function PortfolioGridPage() {
  return (
    <main className="bg-[#050505]">
      <FilterableProjectsGrid />
    </main>
  );
}
