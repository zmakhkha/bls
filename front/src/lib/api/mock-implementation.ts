import type { BlogAPI, Post, PostListResponse, PostFilters, CreatePost, UpdatePost, Pagination } from "@/lib/types"
import { PostSchema } from "@/lib/types"
import { mockPosts } from "@/data/mock-posts"

// Mock implementation for development - will be replaced with Django REST API
class MockBlogAPI implements BlogAPI {
  private posts: Post[] = [...mockPosts]

  async listPosts(filters: PostFilters = {}, pagination: Partial<Pagination> = {}): Promise<PostListResponse> {
    let filteredPosts = [...this.posts]

    // Apply filters
    if (filters.tag) {
      filteredPosts = filteredPosts.filter((post) => post.tags.includes(filters.tag!))
    }

    if (filters.status) {
      filteredPosts = filteredPosts.filter((post) => post.status === filters.status)
    }

    if (filters.author) {
      filteredPosts = filteredPosts.filter((post) => post.author.toLowerCase().includes(filters.author!.toLowerCase()))
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      filteredPosts = filteredPosts.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm) ||
          post.excerpt.toLowerCase().includes(searchTerm) ||
          post.tags.some((tag) => tag.toLowerCase().includes(searchTerm)),
      )
    }

    // Sort by publishedAt (newest first)
    filteredPosts.sort((a, b) => {
      const dateA = a.publishedAt ? new Date(a.publishedAt) : new Date(0)
      const dateB = b.publishedAt ? new Date(b.publishedAt) : new Date(0)
      return dateB.getTime() - dateA.getTime()
    })

    // Apply pagination
    const page = pagination.page || 1
    const limit = pagination.limit || 10
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedPosts = filteredPosts.slice(startIndex, endIndex)

    return {
      posts: paginatedPosts,
      pagination: {
        page,
        limit,
        total: filteredPosts.length,
        totalPages: Math.ceil(filteredPosts.length / limit),
      },
    }
  }

  async getPostBySlug(slug: string): Promise<Post | null> {
    const post = this.posts.find((p) => p.slug === slug && p.status === "published")
    return post || null
  }

  async getPostById(id: string): Promise<Post | null> {
    const post = this.posts.find((p) => p.id === id)
    return post || null
  }

  async createPost(postData: CreatePost): Promise<Post> {
    const post: Post = {
      ...postData,
      id: `post-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      updatedAt: new Date().toISOString(),
      readingTime: this.calculateReadingTime(postData.sections),
    }

    // Validate the post
    const validatedPost = PostSchema.parse(post)
    this.posts.push(validatedPost)
    return validatedPost
  }

  async updatePost(postData: UpdatePost): Promise<Post> {
    const index = this.posts.findIndex((p) => p.id === postData.id)
    if (index === -1) {
      throw new Error("Post not found")
    }

    const existingPost = this.posts[index]
    const updatedPost: Post = {
      ...existingPost,
      ...postData,
      updatedAt: new Date().toISOString(),
      readingTime: postData.sections ? this.calculateReadingTime(postData.sections) : existingPost.readingTime,
    }

    // Validate the updated post
    const validatedPost = PostSchema.parse(updatedPost)
    this.posts[index] = validatedPost
    return validatedPost
  }

  async deletePost(id: string): Promise<void> {
    const index = this.posts.findIndex((p) => p.id === id)
    if (index === -1) {
      throw new Error("Post not found")
    }
    this.posts.splice(index, 1)
  }

  async searchPosts(query: string, pagination: Partial<Pagination> = {}): Promise<PostListResponse> {
    return this.listPosts({ search: query }, pagination)
  }

  async listSimilarPosts(postId: string, limit = 3): Promise<Post[]> {
    const post = await this.getPostById(postId)
    if (!post) return []

    // Find posts with similar tags
    const similarPosts = this.posts
      .filter((p) => p.id !== postId && p.status === "published")
      .map((p) => ({
        post: p,
        similarity: p.tags.filter((tag) => post.tags.includes(tag)).length,
      }))
      .filter((item) => item.similarity > 0)
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, limit)
      .map((item) => item.post)

    // If not enough similar posts, fill with latest posts
    if (similarPosts.length < limit) {
      const latestPosts = this.posts
        .filter((p) => p.id !== postId && p.status === "published" && !similarPosts.includes(p))
        .sort((a, b) => {
          const dateA = a.publishedAt ? new Date(a.publishedAt) : new Date(0)
          const dateB = b.publishedAt ? new Date(b.publishedAt) : new Date(0)
          return dateB.getTime() - dateA.getTime()
        })
        .slice(0, limit - similarPosts.length)

      similarPosts.push(...latestPosts)
    }

    return similarPosts
  }

  async listTags(): Promise<string[]> {
    const allTags = this.posts.flatMap((post) => post.tags)
    const uniqueTags = Array.from(new Set(allTags))
    return uniqueTags.sort()
  }

  async generateSlug(title: string): Promise<string> {
    const baseSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim()

    // Check for existing slugs and add number if needed
    let slug = baseSlug
    let counter = 1
    while (this.posts.some((p) => p.slug === slug)) {
      slug = `${baseSlug}-${counter}`
      counter++
    }

    return slug
  }

  calculateReadingTime(sections: Post["sections"]): number {
    const wordsPerMinute = 200
    let totalWords = 0

    sections.forEach((section) => {
      if (section.type === "paragraph" || section.type === "title" || section.type === "subtitle") {
        totalWords += section.content.split(/\s+/).length
      }
    })

    return Math.max(1, Math.ceil(totalWords / wordsPerMinute))
  }
}

export const mockBlogAPI = new MockBlogAPI()
