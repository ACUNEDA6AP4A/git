// stores/useTagStore.ts

import { defineStore } from 'pinia'
import type { Tag } from '../types'

interface TagState {
  tags: Tag[]
}

export const useTagStore = defineStore('tag', {
  state: (): TagState => ({
    tags: []
  }),

  getters: {
    getTagById: (state) => {
      return (id: string) => state.tags.find(t => t.id === id)
    }
  },

  actions: {
    addTag(tag: Tag) {
      this.tags.push(tag)
    },

    deleteTag(id: string) {
      const index = this.tags.findIndex(t => t.id === id)
      if (index !== -1) {
        this.tags.splice(index, 1)
      }
    },

    updateTag(id: string, data: Partial<Tag>) {
      const index = this.tags.findIndex(t => t.id === id)
      if (index !== -1) {
        this.tags[index] = {
          ...this.tags[index],
          ...data
        }
      }
    }
  }
})
