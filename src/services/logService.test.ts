import { describe, it, expect, vi, beforeEach } from 'vitest'
import { api } from './api'
import { logService } from './logService'

vi.mock('./api', () => ({
  api: { get: vi.fn(), post: vi.fn(), delete: vi.fn() },
}))

const mockGet = vi.mocked(api.get)
const mockPost = vi.mocked(api.post)
const mockDelete = vi.mocked(api.delete)

beforeEach(() => vi.clearAllMocks())

describe('logService.getDaily', () => {
  it('calls GET /logs/daily with date param and returns data', async () => {
    const response = { date: '2024-01-15', logs: [], totals: { calories: 0, protein: 0, carbs: 0, fat: 0, sodium: 0, sugar: 0, fiber: 0 } }
    mockGet.mockResolvedValueOnce({ data: response })
    const result = await logService.getDaily('2024-01-15')
    expect(mockGet).toHaveBeenCalledWith('/logs/daily', { params: { date: '2024-01-15' } })
    expect(result.date).toBe('2024-01-15')
  })

  it('rejects when api.get rejects', async () => {
    mockGet.mockRejectedValueOnce(new Error('Network error'))
    await expect(logService.getDaily('2024-01-15')).rejects.toThrow('Network error')
  })
})

describe('logService.logFood', () => {
  it('calls POST /logs and returns created log entry', async () => {
    const payload = { foodId: 'f1', grams: 150, mealType: 'lunch' as const }
    const created = { _id: 'l1', userId: 'u1', foodId: 'f1', foodName: 'Apple', grams: 150, mealType: 'lunch', loggedAt: '2024-01-15', nutrients: { calories: 78, protein: 0.5, carbs: 21, fat: 0.3, sodium: 2, sugar: 15, fiber: 3.6 } }
    mockPost.mockResolvedValueOnce({ data: created })
    const result = await logService.logFood(payload)
    expect(mockPost).toHaveBeenCalledWith('/logs', payload)
    expect(result._id).toBe('l1')
  })
})

describe('logService.deleteLog', () => {
  it('calls DELETE /logs/:id and returns undefined', async () => {
    mockDelete.mockResolvedValueOnce({})
    const result = await logService.deleteLog('l1')
    expect(mockDelete).toHaveBeenCalledWith('/logs/l1')
    expect(result).toBeUndefined()
  })
})
