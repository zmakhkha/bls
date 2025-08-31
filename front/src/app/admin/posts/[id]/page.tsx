"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowLeft, Save, Eye, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SectionBuilder } from "@/components/admin/section-builder"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"
import { useToast } from "@/hooks/use-toast"
import { blogAPI, UpdatePostSchema } from "@/lib/api"
import type { UpdatePost, Section, Post } from "@/lib/api"
import Link from "next/link"

interface EditPostPageProps {
  params: { id: string }
}

export default function EditPostPage({ params }: EditPostPageProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [post, setPost] = useState<Post | null>(null)
  const [sections, setSections] = useState<Section[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [loading, setLoading] = useState(true)

  const form = useForm<UpdatePost>({
    resolver: zodResolver(UpdatePostSchema),
  })

  useEffect(() => {
    const loadPost = async () => {
      try {
        const postData = await blogAPI.getPostById(params.id)
        if (!postData) {
          toast({
            title: "Error",
            description: "Post not found.",
            variant: "destructive",
          })
          router.push("/admin/posts")
          return
        }

        setPost(postData)
        setSections(postData.sections)

        // Set form values
        form.reset({
          id: postData.id,
          title: postData.title,
          subtitle: postData.subtitle,
          excerpt: postData.excerpt,
          tags: postData.tags,
          coverImage: postData.coverImage,
          author: postData.author,
          status: postData.status,
          publishedAt: postData.publishedAt,
        })
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load post.",
          variant: "destructive",
        })
        router.push("/admin/posts")
      } finally {
        setLoading(false)
      }
    }

    loadPost()
  }, [params.id, form, router, toast])

  const onSubmit = async (data: UpdatePost) => {
    setIsSubmitting(true)
    try {
      const postData = {
        ...data,
        sections,
        tags: data.tags?.filter(Boolean) || [], // Remove empty tags
      }

      const updatedPost = await blogAPI.updatePost(postData)

      toast({
        title: "Post updated",
        description: `"${updatedPost.title}" has been updated successfully.`,
      })

      setPost(updatedPost)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update post. Please check your input and try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!post) return

    setIsDeleting(true)
    try {
      await blogAPI.deletePost(post.id)
      toast({
        title: "Post deleted",
        description: `"${post.title}" has been deleted successfully.`,
      })
      router.push("/admin/posts")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete post. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsDeleting(false)
      setShowDeleteDialog(false)
    }
  }

  const handleTagsChange = (value: string) => {
    const tags = value
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean)
    form.setValue("tags", tags)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-muted-foreground">Loading post...</div>
      </div>
    )
  }

  if (!post) {
    return null
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/posts">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Posts
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Edit Post</h1>
              <p className="text-muted-foreground">Update your blog post</p>
            </div>
          </div>

          <Button variant="destructive" size="sm" onClick={() => setShowDeleteDialog(true)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Post
          </Button>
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
                    <Input
                      id="coverImage"
                      {...form.register("coverImage")}
                      placeholder="https://example.com/image.jpg"
                    />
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
                      defaultValue={post.tags.join(", ")}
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
                      Update Post
                    </>
                  )}
                </Button>
                <Button type="button" variant="outline" asChild>
                  <Link href={`/admin/posts/${post.id}/preview`}>
                    <Eye className="mr-2 h-4 w-4" />
                    Preview
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>

      <ConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        title="Delete Post"
        description={`Are you sure you want to delete "${post.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        loading={isDeleting}
        variant="destructive"
      />
    </>
  )
}
