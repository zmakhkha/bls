import type { BlogAPI } from "./interface"
import { mockBlogAPI } from "./mock-implementation"

// Export the API instance - swap this for Django implementation later
export const blogAPI: BlogAPI = mockBlogAPI

// Re-export types for convenience
export type { BlogAPI } from "./interface"
export * from "@/lib/types"
