import { describe, it, expect, vi, beforeEach } from 'vitest'
import { api } from './api'
import { meService } from './meService'

vi.mock('./api', () => ({
  api: { get: vi.fn(), put: vi.fn() },
}))

const mockGet = vi.mocked(api.get)
const mockPut = vi.mocked(api.put)

beforeEach(() => vi.clearAllMocks())

describe('meService.getMe', () => {
  it('calls GET /me and returns data', async () => {
    const user = { id: 'u1', name: 'Jan', email: 'jan@example.com', profile: { sex: 'male' as const, age: 30 } }
    mockGet.mockResolvedValueOnce({ data: user })
    const result = await meService.getMe()
    expect(mockGet).toHaveBeenCalledWith('/me')
    expect(result.id).toBe('u1')
  })

  it('rejects when api.get rejects', async () => {
    mockGet.mockRejectedValueOnce(new Error('Unauthorized'))
    await expect(meService.getMe()).rejects.toThrow('Unauthorized')
  })
})

describe('meService.updateProfile', () => {
  it('calls PUT /me/profile and returns updated user', async () => {
    const payload = { age: 31, heightCm: 175 }
    const updated = { id: 'u1', name: 'Jan', email: 'jan@example.com', profile: { age: 31, heightCm: 175 } }
    mockPut.mockResolvedValueOnce({ data: updated })
    const result = await meService.updateProfile(payload)
    expect(mockPut).toHaveBeenCalledWith('/me/profile', payload)
    expect(result.profile?.age).toBe(31)
  })
})
