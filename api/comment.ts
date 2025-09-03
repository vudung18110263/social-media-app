import apiClient from "./api-client";
import { Comment } from "types/comment";

export async function fetchCommentsByPostId(postId: number): Promise<Comment[]> {
  try {
    return await apiClient.get(`/posts/${postId}/comments`);
  } catch (error) {
    console.error("Error fetching comments:", error);
    return [];
  }
}

export async function createComment(postId: number, name: string, email: string, body: string): Promise<Comment | null> {
  try {
    return await apiClient.post(`/posts/${postId}/comments`, {
      postId,
      name,
      email,
      body,
    });
  } catch (error) {
    console.error("Error creating comment:", error);
    return null;
  }
}
