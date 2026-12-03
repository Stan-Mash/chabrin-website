import { MetadataRoute } from "next";
import { getPublishedListings } from "@/db/queries/listings";
import { getAllPosts } from "@/sanity/queries/blog";
import { siteConfig } from "@/config/site";

/**
 * Dynamic sitemap generation for Next.js.
 * Includes all static routes + dynamic property detail pages.
 * Helps search engines discover and index all content.
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/sitemap
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  // Fetch dynamic content in parallel
  const [listings, blogPosts] = await Promise.all([
    getPublishedListings(undefined, undefined, 1000, 0).catch(() => []),
    getAllPosts().catch(() => []),
  ]);

  const CORRIDOR_SLUGS = [
    "cbd-kilimani",
    "thika-road-ruiru",
    "kasarani-ruaraka-belt",
    "eastlands-embakasi",
    "westlands-parklands",
    "south-b-south-c",
    "south-metro-airport",
  ];

  // Static routes - same in both English and Swahili
  const staticRoutes = [
    "",
    "/properties",
    "/services",
    "/about",
    "/blog",
    "/careers",
    "/contact",
    "/privacy-policy",
    "/diaspora",
    "/faq",
    "/complaints",
    ...CORRIDOR_SLUGS.map((s) => `/corridors/${s}`),
  ];

  // Generate sitemap entries for both locales with hreflang alternates
  const staticSitemapEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}/en${route}`,
    lastModified: new Date().toISOString().split("T")[0],
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
    alternates: {
      languages: {
        "en-KE":    `${baseUrl}/en${route}`,
        "sw-KE":    `${baseUrl}/sw${route}`,
        "x-default": `${baseUrl}/en${route}`,
      },
    },
  }));

  // Dynamic routes: property detail pages with hreflang alternates
  // Exclude CAL-NBO-2026-* references — these are seed listings that return HTTP 410
  // via middleware while Google deindexes them.
  const propertyRoutes: MetadataRoute.Sitemap = listings
    .filter((listing) => !/^CAL-NBO-2026-/i.test(listing.reference))
    .map((listing) => ({
    url: `${baseUrl}/en/properties/${listing.reference}`,
    lastModified: listing.updated_at,
    changeFrequency: "weekly" as const,
    priority: 0.7,
    alternates: {
      languages: {
        "en-KE":    `${baseUrl}/en/properties/${listing.reference}`,
        "sw-KE":    `${baseUrl}/sw/properties/${listing.reference}`,
        "x-default": `${baseUrl}/en/properties/${listing.reference}`,
      },
    },
  }));

  // Dynamic routes: blog posts from Sanity (only slugs that actually exist)
  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/en/blog/${post.slug}`,
    lastModified: post.publishedAt ?? new Date().toISOString().split("T")[0],
    changeFrequency: "monthly" as const,
    priority: 0.7,
    alternates: {
      languages: {
        "en-KE":     `${baseUrl}/en/blog/${post.slug}`,
        "sw-KE":     `${baseUrl}/sw/blog/${post.slug}`,
        "x-default": `${baseUrl}/en/blog/${post.slug}`,
      },
    },
  }));

  return [...staticSitemapEntries, ...blogRoutes, ...propertyRoutes];
}
