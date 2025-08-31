import { z } from "zod"

// Section types for the blog post builder
export const SectionTypeSchema = z.enum(["title", "subtitle", "paragraph", "image"])
export type SectionType = z.infer<typeof SectionTypeSchema>

export const BaseSectionSchema = z.object({
  id: z.string(),
  type: SectionTypeSchema,
  order: z.number(),
})

export const TitleSectionSchema = BaseSectionSchema.extend({
  type: z.literal("title"),
  content: z.string().min(1, "Title is required"),
  level: z.enum(["h1", "h2", "h3"]).default("h2"),
})

export const SubtitleSectionSchema = BaseSectionSchema.extend({
  type: z.literal("subtitle"),
  content: z.string().min(1, "Subtitle is required"),
})

export const ParagraphSectionSchema = BaseSectionSchema.extend({
  type: z.literal("paragraph"),
  content: z.string().min(1, "Paragraph content is required"),
})

export const ImageSectionSchema = BaseSectionSchema.extend({
  type: z.literal("image"),
  url: z.string().url("Invalid image URL"),
  alt: z.string().min(1, "Alt text is required"),
  caption: z.string().optional(),
})

export const SectionSchema = z.discriminatedUnion("type", [
  TitleSectionSchema,
  SubtitleSectionSchema,
  ParagraphSectionSchema,
  ImageSectionSchema,
])

export type Section = z.infer<typeof SectionSchema>
export type TitleSection = z.infer<typeof TitleSectionSchema>
export type SubtitleSection = z.infer<typeof SubtitleSectionSchema>
export type ParagraphSection = z.infer<typeof ParagraphSectionSchema>
export type ImageSection = z.infer<typeof ImageSectionSchema>

// Blog post schema
export const PostStatusSchema = z.enum(["draft", "published"])
export type PostStatus = z.infer<typeof PostStatusSchema>

export const PostSchema = z.object({
  id: z.string(),
  slug: z.string().min(1, "Slug is required"),
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().optional(),
  excerpt: z.string().min(1, "Excerpt is required"),
  tags: z.array(z.string()).min(1, "At least one tag is required"),
  coverImage: z.string().url("Invalid cover image URL"),
  author: z.string().min(1, "Author is required"),
  publishedAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime(),
  status: PostStatusSchema,
  sections: z.array(SectionSchema),
  readingTime: z.number().optional(), // Auto-calculated
})

export type Post = z.infer<typeof PostSchema>

// API response types
export const PaginationSchema = z.object({
  page: z.number().min(1),
  limit: z.number().min(1).max(100),
  total: z.number(),
  totalPages: z.number(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const PostListResponseSchema = z.object({
  posts: z.array(PostSchema),
  pagination: PaginationSchema,
})

export type PostListResponse = z.infer<typeof PostListResponseSchema>

// Search and filter types
export const PostFiltersSchema = z.object({
  tag: z.string().optional(),
  status: PostStatusSchema.optional(),
  author: z.string().optional(),
  search: z.string().optional(),
})

export type PostFilters = z.infer<typeof PostFiltersSchema>

// Create/Update post schemas (without auto-generated fields)
export const CreatePostSchema = PostSchema.omit({
  id: true,
  updatedAt: true,
  readingTime: true,
})

export const UpdatePostSchema = CreatePostSchema.partial().extend({
  id: z.string(),
})

export type CreatePost = z.infer<typeof CreatePostSchema>
export type UpdatePost = z.infer<typeof UpdatePostSchema>
