"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { toast } from "sonner"
import { useCreatePost } from "hooks/use-posts"
import { useAuthStore } from "@/store/authStore"

export function CreatePost() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const { user } = useAuthStore()

  const createPostMutation = useCreatePost()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim() || !content.trim()) {
      toast.error("Error", {
        description: "Please fill in both title and content",
      })
      return
    }

    if (!user) return

    createPostMutation.mutate(
      { title, body: content, userId: user.id },
      {
        onSuccess: () => {
          toast.success("Success", {
            description: "Post created successfully!",
          })
          setTitle("")
          setContent("")
        },
        onError: () => {
          toast.error("Error", {
            description: "Failed to create post. Please try again.",
          })
        },
      },
    )
  }

  if (!user) return null

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
            <AvatarFallback className="bg-primary/10 text-primary">{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-sm">{user.name}</p>
            <p className="text-xs text-muted-foreground">Share your thoughts...</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="What's the title of your post?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border-0 bg-muted/50 focus-visible:ring-1 focus-visible:ring-primary"
          />
          <Textarea
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[100px] border-0 bg-muted/50 focus-visible:ring-1 focus-visible:ring-primary resize-none"
          />
          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={createPostMutation.isPending || !title.trim() || !content.trim()}
              className="bg-primary hover:bg-primary/90"
            >
              {createPostMutation.isPending ? "Posting..." : "Post"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
