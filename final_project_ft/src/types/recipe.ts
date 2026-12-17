export interface RecipeSource {
  author?: string
  site: string
  url?: string
}

// suroviny: názov (základný tvar), množstvo a text, ktorý sa zobrazí v recepte
export interface Ingredient {
  name: string
  amount?: string
  text?: string
}

// v JSON môže byť surovina len text alebo objekt
export type RawIngredient = string | Ingredient

export interface Recipe {
  id: number
  name: string
  description: string
  time: number
  servings?: number
  difficulty?: 1 | 2 | 3
  popularity: number
  category: string
  tastes: string[]
  ingredients: Ingredient[]
  allergens: string[]
  tags: string[]
  steps: string[]
  source?: RecipeSource
}

// tvar receptu tak, ako je zapísaný v recipes.json
export type RawRecipe = Omit<Recipe, 'ingredients'> & { ingredients: RawIngredient[] }