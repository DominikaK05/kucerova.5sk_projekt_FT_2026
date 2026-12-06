import { defineStore } from 'pinia'
import { ref } from 'vue'

export type CommentTarget = 'recipe' | 'article'

export interface Comment {
  id: number
  type: CommentTarget
  targetId: number
  author: string
  avatar?: string | null
  text: string
  rating?: number
  date: string
}

export const useCommentsStore = defineStore(
  'comments',
  () => {
    // dva ukážkové komentáre, nech stránka nie je prázdna
    const items = ref<Comment[]>([
      {
        id: 1,
        type: 'recipe',
        targetId: 1,
        author: 'Katka',
        text: 'Robila som s bezlepkovými cestovinami a bolo to výborné.',
        rating: 5,
        date: '2026-12-01',
      },
      {
        id: 2,
        type: 'article',
        targetId: 1,
        author: 'Peter',
        text: 'Super článok, presne toto som hľadal.',
        rating: 4,
        date: '2026-12-02',
      },
    ])

    // komentáre k danému receptu/článku, najnovšie hore
    function forTarget(type: CommentTarget, targetId: number) {
      return items.value
        .filter((c) => c.type === type && c.targetId === targetId)
        .sort((a, b) => b.id - a.id)
    }

    function add(
      type: CommentTarget,
      targetId: number,
      author: string,
      text: string,
      rating: number,
      avatar: string | null = null,
    ) {
      const nextId = items.value.reduce((max, c) => Math.max(max, c.id), 0) + 1
      items.value.push({
        id: nextId,
        type,
        targetId,
        author,
        avatar,
        text,
        rating,
        date: new Date().toISOString().slice(0, 10),
      })
    }

    function remove(id: number) {
      items.value = items.value.filter((c) => c.id !== id)
    }

    // po zmene mena v profile prepíše autora aj pri starých komentároch
    function renameAuthor(oldName: string, newName: string) {
      items.value.forEach((c) => {
        if (c.author === oldName) c.author = newName
      })
    }

    return { items, forTarget, add, remove, renameAuthor }
  },
  { persist: true },
)