<script setup lang="ts">
import { MoonIcon, SunIcon, SunMoonIcon } from '@lucide/vue'

import CommandItemHasIcon from './command-item-has-icon.vue'

import { useThemeStore } from '@/stores/theme'

defineEmits<{
  (e: 'click'): void
}>()

const themeStore = useThemeStore()
</script>

<template>
  <UiCommandGroup heading="Theme">
    <UiCommandItem value="light" @click="themeStore.setColorMode('light'), $emit('click')">
      <CommandItemHasIcon name="Light" :icon="SunIcon" />
    </UiCommandItem>
    <UiCommandItem value="dark" @click="themeStore.setColorMode('dark'), $emit('click')">
      <CommandItemHasIcon name="Dark" :icon="MoonIcon" />
    </UiCommandItem>
    <UiCommandItem value="system" @click="themeStore.setColorMode('auto'), $emit('click')">
      <CommandItemHasIcon name="System" :icon="SunMoonIcon" />
    </UiCommandItem>
  </UiCommandGroup>
</template>
