import { Post } from "types/post";
import apiClient from "./api-client";

export async function fetchPosts(): Promise<Post[]> {
  try {
    return await apiClient.get("/posts");
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}

export async function fetchPostById(id: number): Promise<Post | null> {
  try {
    return await apiClient.get(`/posts/${id}`);
  } catch (error) {
    console.error("Error fetching post:", error);
    return null;
  }
}

export async function createPost(title: string, body: string, userId: number): Promise<Post | null> {
  try {
    return await apiClient.post("/posts", {
      title,
      body,
      userId,
    });
  } catch (error) {
    console.error("Error creating post:", error);
    return null;
  }
}
