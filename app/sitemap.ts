import type { MetadataRoute } from "next"
import { getAllPosts } from "@/lib/posts"
import { CATEGORIES } from "@/lib/categories"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()
  return [
    { url: SITE_URL, lastModified: posts[0]?.date, changeFrequency: "weekly", priority: 1 },
    ...CATEGORIES.map(({ slug }) => ({
      url: `${SITE_URL}/category/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/post/${p.id}`,
      lastModified: p.date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]
}
