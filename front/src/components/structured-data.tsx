import type { Post } from "@/lib/api"

interface StructuredDataProps {
  post: Post
}

export function StructuredData({ post }: StructuredDataProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "MomBlog",
      logo: {
        "@type": "ImageObject",
        url: "https://momblog.com/logo.png",
      },
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://momblog.com/blog/${post.slug}`,
    },
    keywords: post.tags.join(", "),
    articleSection: "Motherhood",
    wordCount: post.sections.reduce((count, section) => {
      if (section.type === "paragraph" || section.type === "title" || section.type === "subtitle") {
        return count + section.content.split(/\s+/).length
      }
      return count
    }, 0),
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
}
