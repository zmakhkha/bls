"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowLeft, Save, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SectionBuilder } from "@/components/admin/section-builder"
import { useToast } from "@/hooks/use-toast"
import { blogAPI, CreatePostSchema } from "@/lib/api"
import type { CreatePost, Section } from "@/lib/api"
import Link from "next/link"

export default function NewPostPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [sections, setSections] = useState<Section[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<CreatePost>({
    resolver: zodResolver(CreatePostSchema),
    defaultValues: {
      title: "",
      subtitle: "",
      excerpt: "",
      tags: [],
      coverImage: "",
      author: "Admin User",
      status: "draft",
      sections: [],
    },
  })

  const onSubmit = async (data: CreatePost) => {
    setIsSubmitting(true)
    try {
      const postData = {
        ...data,
        sections,
        tags: data.tags.filter(Boolean), // Remove empty tags
      }

      const post = await blogAPI.createPost(postData)

      toast({
        title: "Post created",
        description: `"${post.title}" has been created successfully.`,
      })

      router.push(`/admin/posts/${post.id}`)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create post. Please check your input and try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleTagsChange = (value: string) => {
    const tags = value
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean)
    form.setValue("tags", tags)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin/posts">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Posts
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Create New Post</h1>
          <p className="text-muted-foreground">Write and publish a new blog post</p>
        </div>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Post Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Title *</Label>
                  <Input id="title" {...form.register("title")} placeholder="Enter post title" />
                  {form.formState.errors.title && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.title.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="subtitle">Subtitle</Label>
                  <Input id="subtitle" {...form.register("subtitle")} placeholder="Optional subtitle" />
                </div>

                <div>
                  <Label htmlFor="excerpt">Excerpt *</Label>
                  <Textarea
                    id="excerpt"
                    {...form.register("excerpt")}
                    placeholder="Brief description of the post"
                    rows={3}
                  />
                  {form.formState.errors.excerpt && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.excerpt.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="coverImage">Cover Image URL *</Label>
                  <Input id="coverImage" {...form.register("coverImage")} placeholder="https://example.com/image.jpg" />
                  {form.formState.errors.coverImage && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.coverImage.message}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Content</CardTitle>
              </CardHeader>
              <CardContent>
                <SectionBuilder sections={sections} onChange={setSections} />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Publishing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={form.watch("status")}
                    onValueChange={(value) => form.setValue("status", value as "draft" | "published")}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="author">Author</Label>
                  <Input id="author" {...form.register("author")} placeholder="Author name" />
                </div>

                <div>
                  <Label htmlFor="tags">Tags *</Label>
                  <Input
                    id="tags"
                    placeholder="pregnancy, nutrition, health (comma-separated)"
                    onChange={(e) => handleTagsChange(e.target.value)}
                  />
                  {form.formState.errors.tags && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.tags.message}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-2">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>Saving...</>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Post
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" disabled>
                <Eye className="mr-2 h-4 w-4" />
                Preview
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
