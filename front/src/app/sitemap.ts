import type { MetadataRoute } from "next"
import { blogAPI } from "@/lib/api"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { posts } = await blogAPI.listPosts({ status: "published" }, { limit: 1000 })

  const postUrls = posts.map((post) => ({
    url: `https://momblog.com/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  const tags = await blogAPI.listTags()
  const tagUrls = tags.map((tag) => ({
    url: `https://momblog.com/?tag=${tag}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }))

  return [
    {
      url: "https://momblog.com",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: "https://momblog.com/search",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    },
    ...postUrls,
    ...tagUrls,
  ]
}
