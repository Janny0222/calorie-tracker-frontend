import { describe, it, expect, vi, beforeEach } from 'vitest'
import { api } from './api'
import { weightService } from './weightService'

vi.mock('./api', () => ({
  api: { get: vi.fn(), post: vi.fn(), delete: vi.fn() },
}))

const mockGet = vi.mocked(api.get)
const mockPost = vi.mocked(api.post)
const mockDelete = vi.mocked(api.delete)

beforeEach(() => vi.clearAllMocks())

describe('weightService.getHistory', () => {
  it('calls GET /weight and returns data', async () => {
    const entries = [{ _id: 'w1', userId: 'u1', weightKg: 70.5, loggedAt: '2024-01-15', note: '' }]
    mockGet.mockResolvedValueOnce({ data: { entries } })
    const result = await weightService.getHistory()
    expect(mockGet).toHaveBeenCalledWith('/weight')
    expect(result.entries).toHaveLength(1)
  })

  it('rejects when api.get rejects', async () => {
    mockGet.mockRejectedValueOnce(new Error('Network error'))
    await expect(weightService.getHistory()).rejects.toThrow('Network error')
  })
})

describe('weightService.logWeight', () => {
  it('calls POST /weight and returns created entry', async () => {
    const payload = { weightKg: 70.5, note: 'Morning' }
    const created = { _id: 'w1', userId: 'u1', weightKg: 70.5, loggedAt: '2024-01-15', note: 'Morning' }
    mockPost.mockResolvedValueOnce({ data: created })
    const result = await weightService.logWeight(payload)
    expect(mockPost).toHaveBeenCalledWith('/weight', payload)
    expect(result._id).toBe('w1')
  })
})

describe('weightService.deleteEntry', () => {
  it('calls DELETE /weight/:id and returns undefined', async () => {
    mockDelete.mockResolvedValueOnce({})
    const result = await weightService.deleteEntry('w1')
    expect(mockDelete).toHaveBeenCalledWith('/weight/w1')
    expect(result).toBeUndefined()
  })
})
