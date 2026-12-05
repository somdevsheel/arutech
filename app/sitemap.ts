import { MetadataRoute } from "next";
import { products } from "@/lib/products";
import clientPromise from "@/lib/mongodb";

// Rebuild hourly so newly published blog posts appear without a redeploy.
export const revalidate = 3600;

const BASE_URL = "https://arutechconsultancy.com";

// Only real, public pages. Keep in sync with folders under app/.
const servicePages = [
  "ai-development",
  "automation-workflows",
  "business-analytics",
  "cloud-deployment",
  "digital-marketing",
  "digital-marketing-seo",
  "google-ads-ppc",
  "mobile-app-development",
  "seo",
  "social-media-marketing",
  "website-development",
];

async function getBlogEntries(): Promise<MetadataRoute.Sitemap> {
  try {
    const client = await clientPromise.get();
    const posts = await client
      .db(process.env.MONGODB_DB || "arutechdata")
      .collection("blog_posts")
      .find({ status: "published", slug: { $exists: true, $ne: "" } }, { projection: { slug: 1, updatedAt: 1, createdAt: 1 } })
      .sort({ createdAt: -1 })
      .toArray();
    return posts.map((p) => ({
      url: `${BASE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.updatedAt || p.createdAt || Date.now()),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  } catch {
    // Database unreachable: still serve the static part of the sitemap.
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const blogEntries = await getBlogEntries();
  const legalDate = new Date("2026-04-04");

  return [
    { url: BASE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/about-us`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/projects`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...blogEntries,
    ...servicePages.map((slug) => ({
      url: `${BASE_URL}/services/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${BASE_URL}/products`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...products.flatMap((p) => [
      {
        url: `${BASE_URL}/products/${p.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      },
      ...(p.privacyPolicy
        ? [{
            url: `${BASE_URL}/products/${p.slug}/privacy-policy`,
            lastModified: new Date(p.privacyPolicy.lastUpdated),
            changeFrequency: "yearly" as const,
            priority: 0.4,
          }]
        : []),
    ]),
    { url: `${BASE_URL}/privacy-policy`, lastModified: legalDate, changeFrequency: "yearly", priority: 0.4 },
    { url: `${BASE_URL}/terms-of-service`, lastModified: legalDate, changeFrequency: "yearly", priority: 0.4 },
    { url: `${BASE_URL}/cookie-policy`, lastModified: legalDate, changeFrequency: "yearly", priority: 0.3 },
  ];
}
