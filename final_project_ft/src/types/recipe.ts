export interface RecipeSource {
  author?: string
  site: string
  url?: string
}

export interface Recipe {
  id: number
  name: string
  emoji: string
  description: string
  time: number
  popularity: number
  category: string
  tastes: string[]
  ingredients: string[]
  allergens: string[]
  tags: string[]
  steps: string[]
  source?: RecipeSource
}