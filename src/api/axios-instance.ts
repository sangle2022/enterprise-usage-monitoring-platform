import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { STORAGE_AUTH_PROFILE, STORAGE_AUTH_TOKEN } from '@/constants/storage-keys'

const baseURL =
  import.meta.env.VITE_API_BASE_URL?.trim().length > 0
    ? import.meta.env.VITE_API_BASE_URL
    : 'http://localhost:3001'

export const apiClient = axios.create({
  baseURL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 15000,
})

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = window.localStorage.getItem(STORAGE_AUTH_TOKEN)
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error: AxiosError) => Promise.reject(error),
)

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      window.localStorage.removeItem(STORAGE_AUTH_TOKEN)
      window.localStorage.removeItem(STORAGE_AUTH_PROFILE)
    }
    return Promise.reject(error)
  },
)
