import { defineStore } from 'pinia'
import { ref } from 'vue'

export type NavigationMode = 'collapsible' | 'vercel'

export const useSidebarConfigStore = defineStore(
  'sidebar-config',
  () => {
    const navigationMode = ref<NavigationMode>('collapsible')
    const isOpen = ref(true)
    const navigationPath = ref<string[]>([])

    function setNavigationMode(mode: NavigationMode) {
      navigationMode.value = mode
    }

    function setOpen(value: boolean) {
      isOpen.value = value
    }

    function setNavigationPath(path: string[]) {
      navigationPath.value = path
    }

    return {
      navigationMode,
      isOpen,
      navigationPath,
      setNavigationMode,
      setOpen,
      setNavigationPath,
    }
  },
  {
    persist: true,
  },
)
