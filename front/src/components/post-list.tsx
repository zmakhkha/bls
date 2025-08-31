import { PostCard } from "./post-card"
import { PostCardSkeleton } from "./post-card-skeleton"
import type { Post } from "@/lib/api"

interface PostListProps {
  posts: Post[]
  loading?: boolean
}

export function PostList({ posts, loading = false }: PostListProps) {
  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <PostCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-semibold text-muted-foreground mb-2">No posts found</h3>
        <p className="text-sm text-muted-foreground">Try adjusting your search or browse our topics in the sidebar.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}
