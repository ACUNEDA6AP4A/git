// stores/useUserStore.ts

import { defineStore } from 'pinia'
import type { User } from '../types'

interface UserState {
  user: User | null
  isLogin: boolean
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    user: null,
    isLogin: false
  }),

  actions: {
    setUser(user: User) {
      this.user = user
      this.isLogin = true
    },

    updateUser(data: Partial<User>) {
      if (this.user) {
        this.user = {
          ...this.user,
          ...data
        }
      }
    },

    clearUser() {
      this.user = null
      this.isLogin = false
    }
  }
})
