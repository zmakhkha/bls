import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Edit } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SectionRenderer } from "@/components/section-renderer"
import { blogAPI } from "@/lib/api"

interface PreviewPageProps {
  params: { id: string }
}

export default async function PreviewPage({ params }: PreviewPageProps) {
  const post = await blogAPI.getPostById(params.id)

  if (!post) {
    notFound()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/admin/posts">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Posts
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Preview Post</h1>
            <p className="text-muted-foreground">How your post will appear to readers</p>
          </div>
        </div>

        <Button asChild>
          <Link href={`/admin/posts/${post.id}`}>
            <Edit className="mr-2 h-4 w-4" />
            Edit Post
          </Link>
        </Button>
      </div>

      <div className="border rounded-lg p-8 bg-card">
        <article className="max-w-4xl mx-auto">
          <header className="space-y-6 mb-8">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-balance text-foreground">{post.title}</h1>

              {post.subtitle && <p className="text-xl text-muted-foreground text-pretty">{post.subtitle}</p>}

              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <span>By {post.author}</span>
                <span>{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : "Draft"}</span>
                {post.readingTime && <span>{post.readingTime} min read</span>}
              </div>
            </div>
          </header>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <SectionRenderer sections={post.sections} />
          </div>
        </article>
      </div>
    </div>
  )
}
