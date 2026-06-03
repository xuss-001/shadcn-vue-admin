import type { App } from 'vue'

import { createPinia } from 'pinia'
import { createPersistedState } from 'pinia-plugin-persistedstate'

import { useAuthStore } from '@/stores/auth'

const pinia = createPinia()

const persistedState = createPersistedState({
  storage: localStorage,
})
pinia.use(persistedState)

export function setupPinia(app: App) {
  app.use(pinia)

  const authStore = useAuthStore(pinia)
  authStore.markHydrated()
}

export default pinia
