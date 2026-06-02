import { storeToRefs } from 'pinia'
import { watch } from 'vue'

import { FONT_FAMILIES, THEMES } from '@/constants/themes'
import { useThemeStore } from '@/stores/theme'

function applyColorMode(mode: string) {
  if (typeof document === 'undefined')
    return

  const el = document.documentElement
  if (mode === 'dark') {
    el.classList.add('dark')
  }
  else if (mode === 'light') {
    el.classList.remove('dark')
  }
  else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    el.classList.toggle('dark', prefersDark)
  }
}

export function useSystemTheme() {
  const themeStore = useThemeStore()
  const { setTheme, setRadius, setColorMode, setFont } = themeStore
  const { theme, radius, colorMode, font } = storeToRefs(themeStore)

  if (typeof document !== 'undefined') {
    watch(theme, (theme) => {
      document.documentElement.classList.remove(...THEMES.map(t => `theme-${t}`))
      document.documentElement.classList.add(`theme-${theme}`)
    }, { immediate: true })

    watch(radius, (radius) => {
      document.documentElement.style.setProperty('--radius', `${radius}rem`)
    }, { immediate: true })

    watch(colorMode, (mode) => {
      applyColorMode(mode)
    }, { immediate: true })

    watch(font, (font) => {
      document.documentElement.style.setProperty('font-family', FONT_FAMILIES[font])
    }, { immediate: true })

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (colorMode.value === 'auto') {
        applyColorMode('auto')
      }
    })
  }

  return {
    theme,
    radius,
    colorMode,
    font,
    setTheme,
    setRadius,
    setColorMode,
    setFont,
  }
}
