import { describe, it, expect, vi, beforeEach } from 'vitest'
import { api } from './api'
import { foodService } from './foodService'

vi.mock('./api', () => ({
  api: { get: vi.fn(), post: vi.fn() },
}))

const mockGet = vi.mocked(api.get)
const mockPost = vi.mocked(api.post)

beforeEach(() => vi.clearAllMocks())

describe('foodService.search', () => {
  it('calls GET /foods/search with q param and returns data', async () => {
    const foods = [{ _id: '1', name: 'Apple', source: 'usda', per100g: { calories: 52, protein: 0.3, carbs: 14, fat: 0.2, sodium: 1, sugar: 10, fiber: 2.4 } }]
    mockGet.mockResolvedValueOnce({ data: { source: 'usda', foods } })
    const result = await foodService.search('apple')
    expect(mockGet).toHaveBeenCalledWith('/foods/search', { params: { q: 'apple' } })
    expect(result.foods).toHaveLength(1)
  })

  it('rejects when api.get rejects', async () => {
    mockGet.mockRejectedValueOnce(new Error('Network error'))
    await expect(foodService.search('fail')).rejects.toThrow('Network error')
  })
})

describe('foodService.getNutrition', () => {
  it('calls GET /foods/:id/nutrition with grams param and returns data', async () => {
    mockGet.mockResolvedValueOnce({ data: { foodId: '1', name: 'Apple', grams: 100, nutrients: { calories: 52, protein: 0.3, carbs: 14, fat: 0.2, sodium: 1, sugar: 10, fiber: 2.4 } } })
    const result = await foodService.getNutrition('1', 100)
    expect(mockGet).toHaveBeenCalledWith('/foods/1/nutrition', { params: { grams: 100 } })
    expect(result.grams).toBe(100)
  })
})

describe('foodService.createCustom', () => {
  it('calls POST /foods and returns created food', async () => {
    const payload = { name: 'MyFood', per100g: { calories: 200, protein: 10, carbs: 30, fat: 5, sodium: 50, sugar: 5, fiber: 1 } }
    const created = { _id: 'abc', source: 'custom', ...payload }
    mockPost.mockResolvedValueOnce({ data: created })
    const result = await foodService.createCustom(payload)
    expect(mockPost).toHaveBeenCalledWith('/foods', payload)
    expect(result._id).toBe('abc')
  })
})
