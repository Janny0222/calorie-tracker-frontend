import { api } from './api'
import type { Food, FoodSearchResponse, NutritionResponse, CreateCustomFoodPayload } from '../types/food.types'

export const foodService = {
  search: (q: string): Promise<FoodSearchResponse> =>
    api.get('/foods/search', { params: { q } }).then((r) => r.data),

  getNutrition: (id: string, grams: number): Promise<NutritionResponse> =>
    api.get(`/foods/${id}/nutrition`, { params: { grams } }).then((r) => r.data),

  createCustom: (payload: CreateCustomFoodPayload): Promise<Food> =>
    api.post('/foods', payload).then((r) => r.data),
}
