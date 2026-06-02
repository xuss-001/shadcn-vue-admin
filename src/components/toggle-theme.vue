<script setup lang="ts">
import { MoonIcon, SunIcon, SunMoonIcon } from '@lucide/vue'

import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
</script>

<template>
  <UiDropdownMenu>
    <UiDropdownMenuTrigger as-child>
      <UiButton
        variant="outline"
        size="icon"
        aria-label="Toggle theme"
        title="Toggle theme"
      >
        <SunIcon class="rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <MoonIcon class="absolute rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        <span class="sr-only">Toggle theme</span>
      </UiButton>
    </UiDropdownMenuTrigger>
    <UiDropdownMenuContent align="end">
      <UiDropdownMenuItem @click="themeStore.setColorMode('light')">
        <SunIcon />
        Light
      </UiDropdownMenuItem>
      <UiDropdownMenuItem @click="themeStore.setColorMode('dark')">
        <MoonIcon />
        Dark
      </UiDropdownMenuItem>
      <UiDropdownMenuItem @click="themeStore.setColorMode('auto')">
        <SunMoonIcon />
        System
      </UiDropdownMenuItem>
    </UiDropdownMenuContent>
  </UiDropdownMenu>
</template>
