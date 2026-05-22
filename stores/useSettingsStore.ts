// stores/useSettingsStore.ts

import { defineStore } from 'pinia'
import type { Settings } from '../types'

interface SettingsState {
  settings: Settings
}

export const useSettingsStore = defineStore('settings', {
  state: (): SettingsState => ({
    settings: {
      theme: 'light',
      followSystem: false,
      language: 'zh-cn'
    }
  }),

  getters: {
    isDarkMode: (state) => {
      if (state.settings.theme === 'system') {
        return false
      }
      return state.settings.theme === 'dark'
    }
  },

  actions: {
    setTheme(theme: 'light' | 'dark' | 'system') {
      this.settings.theme = theme
    },

    toggleTheme() {
      if (this.settings.theme === 'light') {
        this.settings.theme = 'dark'
      } else {
        this.settings.theme = 'light'
      }
    },

    setFollowSystem(value: boolean) {
      this.settings.followSystem = value
    },

    updateSettings(settings: Partial<Settings>) {
      this.settings = {
        ...this.settings,
        ...settings
      }
    }
  }
})
