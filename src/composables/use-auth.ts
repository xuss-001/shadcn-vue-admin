import { storeToRefs } from 'pinia'
import { toast } from 'vue-sonner'

import { useAuthStore } from '@/stores/auth'

const UNSAFE_REDIRECT_PATTERNS = [
  /^\/\//,
  /^https?:\/\//i,
  /^javascript:/i,
  /^data:/i,
  /^vbscript:/i,
]

function isSafeRedirect(url: string): boolean {
  if (!url) {
    return false
  }

  if (!url.startsWith('/')) {
    return false
  }

  for (const pattern of UNSAFE_REDIRECT_PATTERNS) {
    if (pattern.test(url)) {
      return false
    }
  }

  return true
}

export function useAuth() {
  const router = useRouter()

  const authStore = useAuthStore()
  const { isLogin, token } = storeToRefs(authStore)
  const loading = ref(false)

  function logout() {
    authStore.clearToken()

    router.push({ path: '/auth/sign-in' })
  }

  function toHome() {
    router.push({ path: '/dashboard' })
  }

  async function login() {
    loading.value = true
    try {
      await new Promise(resolve => setTimeout(resolve, 10))
      authStore.setToken('mock-token')

      const redirect = router.currentRoute.value.query.redirect as string
      if (redirect && isSafeRedirect(redirect)) {
        router.push(redirect)
      }
      else {
        toHome()
      }
    }
    catch (error) {
      console.error('[Login Error]', error)
      toast.error('Login failed. Please try again.', {
        description: error instanceof Error ? error.message : 'Unknown error',
      })
    }
    finally {
      loading.value = false
    }
  }

  return {
    loading,
    logout,
    login,
    token,
    isLogin,
  }
}
