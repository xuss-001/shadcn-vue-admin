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

  router.afterEach(() => {
    if (isNavigating) {
      isNavigating = false
      nprogress.done()
    }
  })

  router.onError(() => {
    if (isNavigating) {
      isNavigating = false
      nprogress.done()
    }
  })
}
