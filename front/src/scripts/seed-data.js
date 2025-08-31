// Seed script to populate the mock data store
// This would be replaced with Django management commands later

import { mockBlogAPI } from "../lib/api/mock-implementation.js"

async function seedData() {
  console.log("🌱 Seeding blog data...")

  try {
    // The mock posts are already loaded in the mock implementation
    const { posts } = await mockBlogAPI.listPosts()
    console.log(`✅ Successfully loaded ${posts.length} blog posts`)

    const tags = await mockBlogAPI.listTags()
    console.log(`✅ Available tags: ${tags.join(", ")}`)

    console.log("🎉 Seed data loaded successfully!")
  } catch (error) {
    console.error("❌ Error seeding data:", error)
  }
}

// Run the seed function
seedData()
