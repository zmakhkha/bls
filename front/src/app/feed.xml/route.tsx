import { blogAPI } from "@/lib/api"

export async function GET() {
  const { posts } = await blogAPI.listPosts({ status: "published" }, { limit: 50 })

  const rssItems = posts
    .map((post) => {
      const pubDate = post.publishedAt ? new Date(post.publishedAt).toUTCString() : new Date().toUTCString()

      return `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <description><![CDATA[${post.excerpt}]]></description>
      <link>https://momblog.com/blog/${post.slug}</link>
      <guid>https://momblog.com/blog/${post.slug}</guid>
      <pubDate>${pubDate}</pubDate>
      <author>${post.author}</author>
      ${post.tags.map((tag) => `<category>${tag}</category>`).join("")}
    </item>`
    })
    .join("")

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>MomBlog - Supporting Mothers Through Every Journey</title>
    <description>Expert advice and community support for mothers at every stage of their journey</description>
    <link>https://momblog.com</link>
    <atom:link href="https://momblog.com/feed.xml" rel="self" type="application/rss+xml" />
    <language>en-US</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <managingEditor>hello@momblog.com (MomBlog Team)</managingEditor>
    <webMaster>hello@momblog.com (MomBlog Team)</webMaster>
    <ttl>60</ttl>
    <image>
      <url>https://momblog.com/logo.png</url>
      <title>MomBlog</title>
      <link>https://momblog.com</link>
      <width>144</width>
      <height>144</height>
    </image>
    ${rssItems}
  </channel>
</rss>`

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  })
}
