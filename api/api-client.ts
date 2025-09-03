import { useAuthStore } from "@/store/authStore"
import axios, { type AxiosError, type AxiosInstance, type AxiosResponse } from "axios"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://jsonplaceholder.typicode.com"
const TIMEOUT = 30000

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: TIMEOUT,
  headers: {
    "Content-Type": "application/json",
  },
})

apiClient.interceptors.request.use(
  async (config: any): Promise<any> => {
    const token = useAuthStore.getState().token
    if (token) {
      config.headers = config.headers || {}
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

const tokenInvalidMessages = ["Permission Change", "Your session is unauthorized or has expired."]

apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data as any 
  },
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      try {
        const { logout } = useAuthStore.getState()
        const axiosError = error as AxiosError<{ message: string }>
        const message = axiosError.response?.data?.message ?? "Unknown error"
        
        if (tokenInvalidMessages.includes(message)) {
          logout()
          if (typeof window !== "undefined") {
            window.location.href = "/"
          }
        }
      } catch (refreshError) {
        console.error("Error during logout:", refreshError)
      }
    }

    if (error?.response?.status === 403) {
      console.error("Forbidden access")
    }
    
    return Promise.reject(error)
  },
)

export default apiClient
