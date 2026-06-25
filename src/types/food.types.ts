export interface Per100g {
  calories: number
  protein: number
  carbs: number
  fat: number
  sodium: number
  sugar: number
  fiber: number
}

export interface Food {
  _id: string
  name: string
  source: 'usda' | 'off' | 'filipino' | 'custom'
  externalId?: string
  per100g: Per100g
  ownerId?: string | null
}

export interface FoodSearchResponse {
  source: 'cache' | 'usda'
  foods: Food[]
}

export interface NutritionResponse {
  foodId: string
  name: string
  grams: number
  nutrients: Per100g
}

export interface CreateCustomFoodPayload {
  name: string
  per100g: Per100g
}
