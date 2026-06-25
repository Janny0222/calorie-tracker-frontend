import { describe, it, expect, vi, beforeEach } from 'vitest'
import { api } from './api'
import { authService } from './authService'

vi.mock('./api', () => ({
  api: { post: vi.fn() },
}))

const mockPost = vi.mocked(api.post)

beforeEach(() => vi.clearAllMocks())

describe('authService.login', () => {
  it('posts to /auth/login and returns data', async () => {
    mockPost.mockResolvedValueOnce({ data: { token: 'tok', user: { id: '1', name: 'Jan', email: 'j@e.com' } } })
    const result = await authService.login({ email: 'j@e.com', password: 'secret' })
    expect(mockPost).toHaveBeenCalledWith('/auth/login', { email: 'j@e.com', password: 'secret' })
    expect(result.token).toBe('tok')
  })
})

describe('authService.signup', () => {
  it('posts to /auth/signup and returns data', async () => {
    mockPost.mockResolvedValueOnce({ data: { token: 'tok2', user: { id: '2', name: 'B', email: 'b@e.com' } } })
    const result = await authService.signup({ name: 'B', email: 'b@e.com', password: 'pass' })
    expect(mockPost).toHaveBeenCalledWith('/auth/signup', { name: 'B', email: 'b@e.com', password: 'pass' })
    expect(result.token).toBe('tok2')
  })
})
