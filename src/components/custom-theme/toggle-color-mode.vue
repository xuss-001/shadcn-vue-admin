<script lang="ts" setup>
import type { Component } from 'vue'

import { MoonIcon, SunIcon, SunMoonIcon } from '@lucide/vue'

import type { ColorMode } from '@/constants/themes'

import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

const colorModeItems: {
  colorMode: ColorMode
  icon: Component
}[] = [
  { colorMode: 'light', icon: SunIcon },
  { colorMode: 'dark', icon: MoonIcon },
  { colorMode: 'auto', icon: SunMoonIcon },
]

function setColorMode(colorMode: ColorMode) {
  themeStore.setColorMode(colorMode)
}
</script>

<template>
  <div class="space-y-1.5 pt-6">
    <UiLabel for="radius" class="text-xs">
      Color Mode
    </UiLabel>
    <div class="grid grid-cols-3 gap-2 py-1.5">
      <UiButton
        v-for="item in colorModeItems" :key="item.colorMode"
        variant="outline"
        class="justify-center items-center h-8 px-3"
        :class="item.colorMode === themeStore.colorMode ? 'border-foreground border-2' : ''"
        @click="setColorMode(item.colorMode)"
      >
        <component :is="item.icon" />
        <span class="text-xs">{{ item.colorMode }}</span>
      </UiButton>
    </div>
  </div>
</template>
