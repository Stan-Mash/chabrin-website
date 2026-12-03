/**
 * Seed the 5 static blog posts into Sanity.
 *
 * Usage:
 *   node scripts/seed-blog-posts.mjs <SANITY_TOKEN>
 *
 * The token needs Editor (or higher) permissions on project drcyxdgy.
 * Get one from: https://www.sanity.io/manage/project/drcyxdgy/api#tokens
 */

import { createClient } from "@sanity/client";

const token = process.argv[2];
if (!token) {
  console.error("Usage: node scripts/seed-blog-posts.mjs <SANITY_TOKEN>");
  process.exit(1);
}

const client = createClient({
  projectId: "drcyxdgy",
  dataset: "production",
  apiVersion: "2024-01-01",
  token,
  useCdn: false,
});

const POSTS = [
  {
    _type: "post",
    title: "Understanding Lease Agreements in Kenya: What Every Landlord Needs to Know",
    slug: { _type: "slug", current: "understanding-lease-agreements-kenya" },
    category: "Landlord Guide",
    excerpt:
      "A lease agreement is more than a formality - it protects both landlord and tenant. We break down the key clauses every Kenyan landlord should include.",
    publishedAt: "2026-03-01T00:00:00Z",
    readTime: "6 min read",
    featured: true,
  },
  {
    _type: "post",
    title: "Nairobi Rental Market Update 2026: Zones to Watch",
    slug: { _type: "slug", current: "nairobi-rental-market-2026" },
    category: "Market Insights",
    excerpt:
      "From Westlands to Ruaka, demand patterns are shifting. Our analysis covers which zones are seeing the highest occupancy and what's driving tenant movement.",
    publishedAt: "2026-02-01T00:00:00Z",
    readTime: "8 min read",
    featured: false,
  },
  {
    _type: "post",
    title: "Know Your Rights as a Tenant in Kenya",
    slug: { _type: "slug", current: "tenant-rights-kenya" },
    category: "Tenant Guide",
    excerpt:
      "The Landlord and Tenant (Shops, Hotels and Catering Establishments) Act and the Rent Restriction Act both protect tenants. Here's what you need to know.",
    publishedAt: "2026-01-01T00:00:00Z",
    readTime: "5 min read",
    featured: false,
  },
  {
    _type: "post",
    title: "How Property Valuations Work in Kenya - and Why They Matter",
    slug: { _type: "slug", current: "property-valuation-guide" },
    category: "Valuation",
    excerpt:
      "Whether for sale, mortgage, or insurance, a professional valuation is critical. We explain the methodologies our registered valuers use and what to expect.",
    publishedAt: "2025-12-01T00:00:00Z",
    readTime: "7 min read",
    featured: false,
  },
  {
    _type: "post",
    title: "What Kenya's Data Protection Act Means for Landlords and Property Managers",
    slug: { _type: "slug", current: "kdpa-landlords-tenants" },
    category: "Legal",
    excerpt:
      "Collecting tenant IDs and financial data now comes with legal obligations under the KDPA 2019. Here's how to stay compliant.",
    publishedAt: "2025-10-01T00:00:00Z",
    readTime: "6 min read",
    featured: false,
  },
];

async function seedPosts() {
  console.log(`Seeding ${POSTS.length} blog posts into Sanity (project: drcyxdgy, dataset: production)...\n`);

  for (const post of POSTS) {
    // Check if a post with this slug already exists
    const existing = await client.fetch(
      `*[_type == "post" && slug.current == $slug][0]._id`,
      { slug: post.slug.current }
    );

    if (existing) {
      console.log(`  SKIP  ${post.slug.current}  (already exists: ${existing})`);
      continue;
    }

    const created = await client.create(post);
    console.log(`  OK    ${post.slug.current}  → ${created._id}`);
  }

  console.log("\nDone. Open https://www.sanity.io/manage/project/drcyxdgy to verify.");
}

seedPosts().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
