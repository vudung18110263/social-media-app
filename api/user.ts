import { User } from "types/user"
import apiClient from "./api-client"

export async function fetchUsers(): Promise<User[]> {
  try {
    return await apiClient.get('/users')
  } catch (error) {
    console.error("Error fetching users:", error)
    return []
  }
}
