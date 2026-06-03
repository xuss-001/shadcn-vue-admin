import { defineStore } from 'pinia'

export const useAuthStore = defineStore('user', () => {
  const isLogin = ref(false)
  const token = ref<string | null>(null)

  function setToken(newToken: string) {
    token.value = newToken
    isLogin.value = true
  }

  function clearToken() {
    token.value = null
    isLogin.value = false
  }

  return {
    isLogin,
    token,
    setToken,
    clearToken,
  }
}, {
  persist: {
    storage: localStorage,
    pick: ['token', 'isLogin'],
  },
})
