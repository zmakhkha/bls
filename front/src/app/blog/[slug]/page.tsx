import { notFound } from "next/navigation"
import type { Metadata } from "next/metadata"
import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, User, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SectionRenderer } from "@/components/section-renderer"
import { TableOfContents } from "@/components/table-of-contents"
import { PostCard } from "@/components/post-card"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { StructuredData } from "@/components/structured-data"
import { blogAPI } from "@/lib/api"

interface BlogPostPageProps {
  params: { slug: string }
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await blogAPI.getPostBySlug(params.slug)

  if (!post) {
    return {
      title: "Post Not Found",
    }
  }

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
    alternates: {
      canonical: `https://momblog.com/blog/${post.slug}`,
    },
  }
}

export async function generateStaticParams() {
  const { posts } = await blogAPI.listPosts({ status: "published" }, { limit: 100 })

  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await blogAPI.getPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  const similarPosts = await blogAPI.listSimilarPosts(post.id, 3)
  const publishedDate = post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : "Draft"

  const breadcrumbItems = [{ label: "Blog", href: "/" }, { label: post.title }]

  return (
    <>
      <StructuredData post={post} />
      <article className="max-w-4xl mx-auto">
        {/* Breadcrumbs */}
        <div className="mb-6">
          <Breadcrumbs items={breadcrumbItems} />
        </div>

        {/* Back button */}
        <div className="mb-6">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to posts
            </Link>
          </Button>
        </div>

        {/* Article header */}
        <header className="space-y-6 mb-8">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  <Link href={`/?tag=${tag}`} className="hover:underline">
                    {tag}
                  </Link>
                </Badge>
              ))}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-balance text-foreground">{post.title}</h1>

            {post.subtitle && <p className="text-xl text-muted-foreground text-pretty">{post.subtitle}</p>}

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <time dateTime={post.publishedAt}>{publishedDate}</time>
              </div>
              {post.readingTime && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{post.readingTime} min read</span>
                </div>
              )}
            </div>
          </div>

          <div className="relative aspect-video rounded-lg overflow-hidden">
            <Image
              src={post.coverImage || "/placeholder.svg"}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Table of contents - desktop sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents sections={post.sections} />
            </div>
          </aside>

          {/* Main content */}
          <main className="lg:col-span-3">
            {/* Table of contents - mobile */}
            <div className="lg:hidden mb-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Table of Contents</CardTitle>
                </CardHeader>
                <CardContent>
                  <TableOfContents sections={post.sections} />
                </CardContent>
              </Card>
            </div>

            {/* Article content */}
            <div className="prose prose-gray dark:prose-invert max-w-none">
              <SectionRenderer sections={post.sections} />
            </div>
          </main>
        </div>

        {/* Similar posts */}
        {similarPosts.length > 0 && (
          <section className="mt-16 pt-8 border-t">
            <h2 className="text-2xl font-bold mb-6">You might also like</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {similarPosts.map((similarPost) => (
                <PostCard key={similarPost.id} post={similarPost} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  )
}
