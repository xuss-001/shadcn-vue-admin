import type { Router } from 'vue-router'

import nprogress from 'nprogress'

let isNavigating = false

export function setupCommonGuard(router: Router) {
  router.beforeEach(() => {
    if (!isNavigating) {
      isNavigating = true
      nprogress.start()
    }
  })

  router.afterEach((to, from, failure) => {
    if (isNavigating) {
      isNavigating = false
      nprogress.done()
      if (failure) {
        nprogress.remove()
      }
    }
  })

  router.onError(() => {
    if (isNavigating) {
      isNavigating = false
      nprogress.done()
      nprogress.remove()
    }
  })
}
