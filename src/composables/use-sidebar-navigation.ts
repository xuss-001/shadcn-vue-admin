import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'

import type { NavGroup, NavItem } from '@/components/app-sidebar/types'
import { useSidebarConfigStore } from '@/stores/sidebar-config'

export function useSidebarNavigation(navMain: Readonly<NavGroup[]>) {
  const route = useRoute()
  const sidebarConfig = useSidebarConfigStore()

  const navigationPath = computed(() => sidebarConfig.navigationPath)

  function findItemByPath(path: string[]): NavItem | null {
    if (path.length === 0)
      return null

    const firstTitle = path[0]
    let current: any = null

    for (const group of navMain as NavGroup[]) {
      const found = group.items.find((item: NavItem) => item.title === firstTitle)
      if (found) {
        if (path.length === 1)
          return found
        current = found
        break
      }
    }

    if (!current)
      return null

    for (let i = 1; i < path.length; i++) {
      const title = path[i]
      if (!current.items)
        return null

      const found = current.items.find((item: NavItem) => item.title === title)
      if (!found)
        return null
      if (i === path.length - 1)
        return found

      current = found
    }

    return current
  }

  const currentMenuItems = computed<any[]>(() => {
    if (navigationPath.value.length === 0) {
      return navMain[0]?.items || []
    }

    const parent = findItemByPath(navigationPath.value)
    return parent?.items || []
  })

  const currentMenuTitle = computed(() => {
    if (navigationPath.value.length === 0) {
      return navMain[0]?.title || ''
    }
    return navigationPath.value.at(-1) || ''
  })

  function enterMenu(item: NavItem) {
    if (item.items && item.items.length > 0) {
      sidebarConfig.setNavigationPath([...navigationPath.value, item.title])
    }
  }

  function goBack() {
    if (navigationPath.value.length > 0) {
      sidebarConfig.setNavigationPath(navigationPath.value.slice(0, -1))
    }
  }

  function reset() {
    sidebarConfig.setNavigationPath([])
  }

  function getBreadcrumbs() {
    const breadcrumbs: Array<{ title: string, path: string[] }> = [
      { title: navMain[0]?.title || 'Home', path: [] },
    ]

    for (let i = 0; i < navigationPath.value.length; i++) {
      const path = navigationPath.value.slice(0, i + 1)
      breadcrumbs.push({
        title: path.at(-1) ?? '',
        path,
      })
    }

    return breadcrumbs
  }

  function isMenuItemActive(item: NavItem): boolean {
    const currentPath = route.path
    if (item.url) {
      return currentPath === item.url
    }
    if (item.items) {
      return item.items.some(subItem => isMenuItemActive(subItem as NavItem))
    }
    return false
  }

  function buildNavigationPathForUrl(url: string): string[] | null {
    function searchItems(items: NavItem[], path: string[]): string[] | null {
      for (const item of items) {
        if (item.url && item.url === url) {
          return path
        }
        if (item.items && item.items.length > 0) {
          const result = searchItems(item.items as NavItem[], [...path, item.title])
          if (result)
            return result
        }
      }
      return null
    }

    for (const group of navMain as NavGroup[]) {
      const result = searchItems(group.items, [])
      if (result)
        return result
    }
    return null
  }

  function syncNavigationPathToRoute() {
    const currentPath = route.path
    const expectedPath = buildNavigationPathForUrl(currentPath)

    if (expectedPath === null) {
      if (navigationPath.value.length > 0) {
        reset()
      }
      return
    }

    const currentNavPath = navigationPath.value
    const pathsMatch = currentNavPath.length === expectedPath.length
      && currentNavPath.every((v, i) => v === expectedPath[i])

    if (!pathsMatch) {
      sidebarConfig.setNavigationPath(expectedPath)
    }
  }

  watch(
    () => route.path,
    () => {
      syncNavigationPathToRoute()
    },
  )

  syncNavigationPathToRoute()

  return {
    navigationPath,
    currentMenuItems,
    currentMenuTitle,
    enterMenu,
    goBack,
    reset,
    getBreadcrumbs,
    isMenuItemActive,
  }
}
