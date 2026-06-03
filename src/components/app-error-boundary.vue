<script setup lang="ts">
import { onErrorCaptured, ref } from 'vue'

import CustomError from '@/components/custom-error.vue'
import { Button } from '@/components/ui/button'
import { markErrorHandled } from '@/utils/error-tracking'

const error = ref<Error | null>(null)
const errorInfo = ref<string>('')

onErrorCaptured((err, instance, info) => {
  console.error('[Error Boundary] Caught error:', err)
  console.error('[Error Boundary] Component:', instance)
  console.error('[Error Boundary] Info:', info)

  error.value = err instanceof Error ? err : new Error(String(err))
  errorInfo.value = info
  markErrorHandled(err)

  return false
})

function handleReset() {
  error.value = null
  errorInfo.value = ''
}
</script>

<template>
  <CustomError
    v-if="error"
    :code="500"
    subtitle="Something went wrong"
    :error="error.message"
  >
    <div class="flex justify-center gap-2">
      <Button variant="outline" @click="handleReset">
        Try Again
      </Button>
      <Button @click="$router.push('/')">
        Back to Home
      </Button>
    </div>
    <div
      v-if="errorInfo"
      class="mt-4 text-left text-xs text-muted-foreground bg-muted p-3 rounded-md overflow-auto max-h-32"
    >
      <p class="font-semibold mb-1">Error details:</p>
      <pre class="whitespace-pre-wrap">{{ errorInfo }}</pre>
    </div>
  </CustomError>
  <slot v-else />
</template>
