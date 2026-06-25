import { api } from './api'
import type { AuthResponse, LoginPayload, SignupPayload } from '../types/auth.types'

export const authService = {
  login: (payload: LoginPayload): Promise<AuthResponse> =>
    api.post('/auth/login', payload).then((r) => r.data),

  signup: (payload: SignupPayload): Promise<AuthResponse> =>
    api.post('/auth/signup', payload).then((r) => r.data),
}
