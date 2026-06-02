import { defineStore } from 'pinia'

import type { ColorMode, ContentLayout, Font, Radius, Theme } from '@/constants/themes'

export const useThemeStore = defineStore('system-config', () => {
  const radius = ref(0.5)
  function setRadius(newRadius: Radius) {
    radius.value = newRadius
  }

  const theme = ref<Theme>('zinc')
  function setTheme(newTheme: Theme) {
    theme.value = newTheme
  }

  const contentLayout = ref<ContentLayout>('centered')
  function setContentLayout(newContentLayout: ContentLayout) {
    contentLayout.value = newContentLayout
  }

  const colorMode = ref<ColorMode>('auto')
  function setColorMode(newColorMode: ColorMode) {
    colorMode.value = newColorMode
  }

  const font = ref<Font>('inter')
  function setFont(newFont: Font) {
    font.value = newFont
  }

  return {
    radius,
    setRadius,

    theme,
    setTheme,

    contentLayout,
    setContentLayout,

    colorMode,
    setColorMode,

    font,
    setFont,
  }
}, {
  persist: true,
})
