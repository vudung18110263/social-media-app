"use client"

import { useQuery } from "@tanstack/react-query"
import { fetchCommentsByPostId } from "api/comment"


export const commentKeys = {
  all: ["comments"] as const,
  byPost: (postId: number) => [...commentKeys.all, "post", postId] as const,
}

export function useComments(postId: number) {
  return useQuery({
    queryKey: commentKeys.byPost(postId),
    queryFn: () => fetchCommentsByPostId(postId),
    staleTime: 5 * 60 * 1000,
  })
}
