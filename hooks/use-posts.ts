"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { createPost, fetchPosts } from "api/post"
import { fetchUsers } from "api/user"
import { User } from "types/user"

export const postKeys = {
  all: ["posts"] as const,
  lists: () => [...postKeys.all, "list"] as const,
  list: (filters: string) => [...postKeys.lists(), { filters }] as const,
  details: () => [...postKeys.all, "detail"] as const,
  detail: (id: number) => [...postKeys.details(), id] as const,
}

export const userKeys = {
  all: ["users"] as const,
  lists: () => [...userKeys.all, "list"] as const,
  list: (filters: string) => [...userKeys.lists(), { filters }] as const,
}

export function usePosts() {
  return useQuery({
    queryKey: postKeys.lists(),
    queryFn: async () => {
      const [posts, users] = await Promise.all([fetchPosts(), fetchUsers()])
      const postsWithUsers = posts.map((post) => ({
        ...post,
        user: users.find((user) => user.id === post.userId),
      }))

      return { posts: postsWithUsers, users }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useUsers() {
  return useQuery({
    queryKey: userKeys.lists(),
    queryFn: fetchUsers,
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

export function useCreatePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ title, body, userId }: { title: string; body: string; userId: number }) =>
      createPost(title, body, userId),
    onSuccess: (newPost) => {
      if (newPost) {
        queryClient.invalidateQueries({ queryKey: postKeys.lists() })
        queryClient.setQueryData(postKeys.lists(), (old: any) => {
          if (!old) return old

          const optimisticPost = {
            ...newPost,
            user: old.users.find((user: User) => user.id === newPost.userId),
          }

          return {
            ...old,
            posts: [optimisticPost, ...old.posts],
          }
        })
      }
    },
  })
}
