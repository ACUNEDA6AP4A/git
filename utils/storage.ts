// utils/storage.ts

const PREFIX = 'life_'

export const storage = {
  set<T>(key: string, value: T): void {
    try {
      const data = JSON.stringify(value)
      uni.setStorageSync(PREFIX + key, data)
    } catch (e) {
      console.error('Storage set error:', e)
    }
  },

  get<T>(key: string, defaultValue?: T): T | null {
    try {
      const data = uni.getStorageSync(PREFIX + key)
      if (data) {
        return JSON.parse(data) as T
      }
      return defaultValue ?? null
    } catch (e) {
      console.error('Storage get error:', e)
      return defaultValue ?? null
    }
  },

  remove(key: string): void {
    try {
      uni.removeStorageSync(PREFIX + key)
    } catch (e) {
      console.error('Storage remove error:', e)
    }
  },

  clear(): void {
    try {
      uni.clearStorageSync()
    } catch (e) {
      console.error('Storage clear error:', e)
    }
  }
}
