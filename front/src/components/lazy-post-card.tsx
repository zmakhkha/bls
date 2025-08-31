"use client"

import { lazy, Suspense } from "react"
import { PostCardSkeleton } from "./post-card-skeleton"
import type { Post } from "@/lib/api"

const PostCard = lazy(() => import("./post-card").then((module) => ({ default: module.PostCard })))

interface LazyPostCardProps {
  post: Post
}

export function LazyPostCard({ post }: LazyPostCardProps) {
  return (
    <Suspense fallback={<PostCardSkeleton />}>
      <PostCard post={post} />
    </Suspense>
  )
}
