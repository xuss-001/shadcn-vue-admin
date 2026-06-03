import { createApp } from 'vue'

import App from './App.vue'
import { setupPlugins } from './plugins'

import '@/assets/index.css'
import '@/assets/scrollbar.css'
import '@/assets/themes.css'
import '@/assets/chart-theme.css'
import 'vue-sonner/style.css' // vue sonner style

import '@/utils/env'

function setupGlobalErrorHandler() {
  window.addEventListener('unhandledrejection', (event) => {
    console.error('[Global] Unhandled Promise rejection:', event.reason)
    event.preventDefault()
  })

  window.addEventListener('error', (event) => {
    console.error('[Global] Uncaught error:', event.error)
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
  }

  app.mount('#app')
}

bootstrap()
