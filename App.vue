<template>
  <view
    class="app"
    :class="['theme-light', { 'theme-dark': isDark }, fontClass]"
  >
    <slot></slot>
    <TabBar />
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { onLaunch, onShow } from '@dcloudio/uni-app'
import TabBar from './components/layout/TabBar.vue'
import { storeToRefs } from 'pinia'
import { useSettingsStore } from './stores/useSettingsStore'
import { useDynamicStore } from './stores/useDynamicStore'
import { useUserStore } from './stores/useUserStore'
import { useTagStore } from './stores/useTagStore'

function syncSystemPreferredDark() {
  const settings = useSettingsStore()
  try {
    const info = uni.getSystemInfoSync()
    const theme = (info as UniApp.GetSystemInfoSyncResult & { theme?: string }).theme
    if (theme === 'dark' || theme === 'light') {
      settings.setSystemPreferredDark(theme === 'dark')
      return
    }
  } catch {
    // ignore
  }
  if (typeof window !== 'undefined' && window.matchMedia) {
    settings.setSystemPreferredDark(window.matchMedia('(prefers-color-scheme: dark)').matches)
  }
}

onLaunch(() => {
  useDynamicStore().hydrate()
  useSettingsStore().hydrate()
  useUserStore().hydrate()
  useTagStore().hydrate()
  useTagStore().syncCountsFromDynamics(useDynamicStore().dynamics)
  syncSystemPreferredDark()
  if (typeof uni.onThemeChange === 'function') {
    uni.onThemeChange((res: { theme?: string }) => {
      useSettingsStore().setSystemPreferredDark(res.theme === 'dark')
    })
  }
})

onShow(() => {
  syncSystemPreferredDark()
})

const settingsStore = useSettingsStore()
const { settings, effectiveIsDark: isDark } = storeToRefs(settingsStore)

const fontClass = computed(() => {
  const s = settings.value.fontSize || 'medium'
  if (s === 'small') return 'app-font-small'
  if (s === 'large') return 'app-font-large'
  return 'app-font-medium'
})

let mediaQuery: MediaQueryList | null = null
const onOsThemeMediaChange = () => syncSystemPreferredDark()

onMounted(() => {
  if (typeof window === 'undefined' || !window.matchMedia) return
  mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaQuery.addEventListener('change', onOsThemeMediaChange)
})

onUnmounted(() => {
  mediaQuery?.removeEventListener('change', onOsThemeMediaChange)
})
</script>

<style lang="scss">
@import './styles/index.scss';

.app {
  min-height: 100vh;
  background-color: #F8F9FA;
}

.theme-dark {
  background-color: #121212;
}

.app-font-small {
  font-size: 14px;
}

.app-font-medium {
  font-size: 16px;
}

.app-font-large {
  font-size: 18px;
}
</style>
