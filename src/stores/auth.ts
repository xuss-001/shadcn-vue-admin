import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('user', () => {
  const isLogin = ref(false)
  const hydrated = ref(false)

  function markHydrated() {
    hydrated.value = true
  }

  return {
    isLogin,
    hydrated,
    markHydrated,
  }
}, {
  persist: true,
})
