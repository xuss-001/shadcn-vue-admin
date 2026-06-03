/**
 * ofetch: https://github.com/unjs/ofetch
 */
import { ofetch } from 'ofetch'
import { toast } from 'vue-sonner'

import { API_BASE_URL, API_TIMEOUT } from '@/constants/app-config'
import router from '@/router'
import { useAuthStore } from '@/stores/auth'

const apiFetch = ofetch.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT ?? false,
  onRequest: ({ options }) => {
    const authStore = useAuthStore()
    if (authStore.token) {
      const headers = new Headers(options.headers)
      headers.set('Authorization', `Bearer ${authStore.token}`)
      options.headers = headers
    }
  },
  onRequestError: ({ error }) => {
    console.error('[Request Error]', error)
    toast.error('Request failed. Please check your network connection.', {
      description: error.message,
    })
    throw error
  },
  onResponse: (_context) => {},
  onResponseError: ({ response, error }) => {
    console.error('[Response Error]', response?.status, error)

    const authStore = useAuthStore()

    if (response?.status === 401) {
      authStore.clearToken()
      toast.error('Session expired. Please login again.')
      router.push({
        path: '/auth/sign-in',
        query: { redirect: router.currentRoute.value.fullPath },
      })
      return
    }

    if (response?.status === 403) {
      toast.error('Access denied. You do not have permission to perform this action.')
      return
    }

    if (response?.status === 404) {
      toast.error('Resource not found.')
      return
    }

    if (response?.status && response.status >= 500) {
      toast.error('Server error. Please try again later.')
      return
    }

    toast.error('An error occurred.', {
      description: error?.message ?? 'Unknown error',
    })

    throw error
  },
})

export function useApiFetch() {
  return {
    apiFetch,
  }
}
