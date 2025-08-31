import type { Post, PostListResponse, PostFilters, CreatePost, UpdatePost, Pagination } from "@/lib/types"

// Clean API interface that can be swapped for Django REST later
export interface BlogAPI {
  // Post management
  listPosts(filters?: PostFilters, pagination?: Partial<Pagination>): Promise<PostListResponse>
  getPostBySlug(slug: string): Promise<Post | null>
  getPostById(id: string): Promise<Post | null>
  createPost(post: CreatePost): Promise<Post>
  updatePost(post: UpdatePost): Promise<Post>
  deletePost(id: string): Promise<void>

  // Search and discovery
  searchPosts(query: string, pagination?: Partial<Pagination>): Promise<PostListResponse>
  listSimilarPosts(postId: string, limit?: number): Promise<Post[]>
  listTags(): Promise<string[]>

  // Utility
  generateSlug(title: string): Promise<string>
  calculateReadingTime(sections: Post["sections"]): number
}

// TODO: Replace with Django REST API implementation
// The interface above should remain the same, but the implementation
// will make HTTP requests to Django endpoints:
//
// GET /api/posts/ - listPosts
// GET /api/posts/{slug}/ - getPostBySlug
// POST /api/posts/ - createPost
// PUT /api/posts/{id}/ - updatePost
// DELETE /api/posts/{id}/ - deletePost
// GET /api/posts/search/?q={query} - searchPosts
// GET /api/posts/{id}/similar/ - listSimilarPosts
// GET /api/tags/ - listTags
//
// Authentication will be handled via Django session/JWT tokens
// File uploads will use Django's media handling
