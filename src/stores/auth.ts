import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('user', () => {
  const isLogin = ref(false)

  return {
    isLogin,
  }
}, {
  persist: true,
})
