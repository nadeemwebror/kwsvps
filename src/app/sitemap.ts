import type { MetadataRoute } from "next";
import { getAllPublishedSlugs } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

const STATIC_ROUTES = [
  "/",
  "/about/who-we-are",
  "/academics",
  "/admissions",
  "/admissions/enquiry",
  "/admissions/online-registration",
  "/admissions/procedure",
  "/admissions/fee-structure",
  "/admissions/guidelines",
  "/about/faqs",
  "/gallery",
  "/campus-tour",
  "/contact",
  "/news",
  "/awards",
  "/achievements",
  "/board-results",
  "/spotlight",
  "/newsletters",
  "/enrichment-clubs",
  "/wellbeing",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPublishedSlugs();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: absoluteUrl(route),
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.7,
  }));

  const postEntries: MetadataRoute.Sitemap = posts.map((p) => ({
    url: absoluteUrl(`/news/${p.slug}`),
    lastModified: p.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...postEntries];
}
