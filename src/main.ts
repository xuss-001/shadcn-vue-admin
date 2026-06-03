import { createApp } from 'vue'
import { toast } from 'vue-sonner'

import App from './App.vue'
import { setupPlugins } from './plugins'

import '@/assets/index.css'
import '@/assets/scrollbar.css'
import '@/assets/themes.css'
import '@/assets/chart-theme.css'
import 'vue-sonner/style.css' // vue sonner style

import '@/utils/env'
import { isErrorHandled } from '@/utils/error-tracking'

function showErrorToast(err: unknown) {
  if (isErrorHandled(err)) {
    return
  }

  const message = err instanceof Error ? err.message : String(err)
  toast.error('An unexpected error occurred', {
    description: message,
    duration: 5000,
  })
}

function setupGlobalErrorHandler() {
  window.addEventListener('unhandledrejection', (event) => {
    console.error('[Global] Unhandled Promise rejection:', event.reason)
    showErrorToast(event.reason)
    event.preventDefault()
  })

  window.addEventListener('error', (event) => {
    console.error('[Global] Uncaught error:', event.error)
    showErrorToast(event.error)
  })
}

function bootstrap() {
  setupGlobalErrorHandler()

  const app = createApp(App)

  setupPlugins(app)

  app.config.errorHandler = (err, instance, info) => {
    console.error('[Vue Error Handler] Error:', err)
    console.error('[Vue Error Handler] Component:', instance)
    console.error('[Vue Error Handler] Info:', info)
    showErrorToast(err)
  }

  app.mount('#app')
}

bootstrap()
