import { Suspense } from "react"
import type { Metadata } from "next"
import { Search } from "lucide-react"
import { PostList } from "@/components/post-list"
import { Pagination } from "@/components/pagination"
import { blogAPI } from "@/lib/api"

export const metadata: Metadata = {
  title: "Search - MomBlog",
  description: "Search for articles and insights on MomBlog",
}

interface SearchPageProps {
  searchParams: { [key: string]: string | string[] | undefined }
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = typeof searchParams.q === "string" ? searchParams.q : ""
  const page = Number(searchParams.page) || 1

  if (!query) {
    return (
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Search className="h-16 w-16 text-muted-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Search Articles</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Use the search box in the header to find articles on topics that interest you.
          </p>
        </div>
      </div>
    )
  }

  const { posts, pagination } = await blogAPI.searchPosts(query, { page, limit: 9 })

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-foreground">Search Results for "{query}"</h1>
        <p className="text-muted-foreground">
          {pagination.total === 0
            ? "No articles found"
            : `Found ${pagination.total} article${pagination.total === 1 ? "" : "s"}`}
        </p>
      </div>

      <Suspense fallback={<PostList posts={[]} loading />}>
        <PostList posts={posts} />
      </Suspense>

      {pagination.totalPages > 1 && (
        <div className="flex justify-center pt-8">
          <Pagination pagination={pagination} baseUrl="/search" searchParams={{ q: query }} />
        </div>
      )}
    </div>
  )
}
