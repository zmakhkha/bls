import { Suspense } from "react"
import type { Metadata } from "next"
import { PostList } from "@/components/post-list"
import { blogAPI } from "@/lib/api"
import { Pagination } from "@/components/ui/pagination";

export const metadata: Metadata = {
  title: "Home - MomBlog",
  description: "Latest articles and insights for expecting mothers and new parents",
}

interface HomePageProps {
  searchParams: { [key: string]: string | string[] | undefined }
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const page = Number(searchParams.page) || 1
  const tag = typeof searchParams.tag === "string" ? searchParams.tag : undefined

  const { posts, pagination } = await blogAPI.listPosts({ tag, status: "published" }, { page, limit: 9 })

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-balance text-foreground">
          {tag ? `Posts about ${tag.replace("-", " ")}` : "Welcome to MomBlog"}
        </h1>
        <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
          {tag
            ? `Discover helpful articles and insights about ${tag.replace("-", " ")}.`
            : "Your trusted companion through pregnancy, motherhood, and beyond. Find expert advice, heartfelt stories, and a supportive community."}
        </p>
      </div>

      <Suspense fallback={<PostList posts={[]} loading />}>
        <PostList posts={posts} />
      </Suspense>

      {/* {pagination.totalPages > 1 && (
        <div className="flex justify-center pt-8">
          <Pagination pagination={pagination} baseUrl="/" searchParams={tag ? { tag } : {}} />
        </div>
      )} */}
    </div>
  )
}
