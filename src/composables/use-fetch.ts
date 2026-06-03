/**
 * ofetch: https://github.com/unjs/ofetch
 */
import { ofetch } from 'ofetch'
import { toast } from 'vue-sonner'

import { API_BASE_URL, API_TIMEOUT } from '@/constants/app-config'
import router from '@/router'
import { useAuthStore } from '@/stores/auth'

/**
 * Cooldown window after the first 401 is handled, during which subsequent 401s
 * are silenced to prevent duplicate toasts and redirects when multiple API calls
 * fail simultaneously. 1s is enough for the router navigation to complete and
 * for in-flight requests to settle.
 */
const HANDLE_401_COOLDOWN_MS = 1000

let isHandling401 = false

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
      if (!isHandling401) {
        isHandling401 = true
        authStore.clearToken()
        toast.error('Session expired. Please login again.')
        router.push({
          path: '/auth/sign-in',
          query: { redirect: router.currentRoute.value.fullPath },
        }).finally(() => {
          setTimeout(() => {
            isHandling401 = false
          }, HANDLE_401_COOLDOWN_MS)
        })
      }
      throw error
    }

    if (response?.status === 403) {
      toast.error('Access denied. You do not have permission to perform this action.')
      throw error
    }

    if (response?.status === 404) {
      toast.error('Resource not found.')
      throw error
    }

    if (response?.status && response.status >= 500) {
      toast.error('Server error. Please try again later.')
      throw error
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
