import type { Per100g } from './food.types'

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

export interface FoodLog {
  _id: string
  userId: string
  foodId: string
  foodName: string
  grams: number
  mealType: MealType
  loggedAt: string
  nutrients: Per100g
}

export interface DailyLogResponse {
  date: string
  logs: FoodLog[]
  totals: Per100g
}

export interface LogFoodPayload {
  foodId: string
  grams: number
  mealType: MealType
  loggedAt?: string
}
