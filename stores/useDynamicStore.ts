// stores/useDynamicStore.ts

import { defineStore } from 'pinia'
import type { Dynamic } from '../types'

interface DynamicState {
  dynamics: Dynamic[]
  currentDynamic: Dynamic | null
  isLoading: boolean
}

export const useDynamicStore = defineStore('dynamic', {
  state: (): DynamicState => ({
    dynamics: [],
    currentDynamic: null,
    isLoading: false
  }),

  getters: {
    getDynamicsByDate: (state) => {
      return (date: Date) => {
        const startOfDay = new Date(date).setHours(0, 0, 0, 0)
        const endOfDay = new Date(date).setHours(23, 59, 59, 999)
        return state.dynamics.filter(
          d => d.createdAt >= startOfDay && d.createdAt <= endOfDay
        )
      }
    },

    sortedDynamics: (state) => {
      return [...state.dynamics].sort((a, b) => b.createdAt - a.createdAt)
    }
  },

  actions: {
    addDynamic(dynamic: Dynamic) {
      this.dynamics.unshift(dynamic)
    },

    updateDynamic(id: string, data: Partial<Dynamic>) {
      const index = this.dynamics.findIndex(d => d.id === id)
      if (index !== -1) {
        this.dynamics[index] = {
          ...this.dynamics[index],
          ...data,
          updatedAt: Date.now()
        }
      }
    },

    deleteDynamic(id: string) {
      const index = this.dynamics.findIndex(d => d.id === id)
      if (index !== -1) {
        this.dynamics.splice(index, 1)
      }
    },

    setCurrentDynamic(dynamic: Dynamic | null) {
      this.currentDynamic = dynamic
    }
  }
})
