import { api } from './api'
import type { MeResponse, UpdateProfilePayload } from '../types/user.types'

export const meService = {
  getMe: (): Promise<MeResponse> =>
    api.get('/me').then((r) => r.data),

  updateProfile: (payload: UpdateProfilePayload): Promise<MeResponse> =>
    api.put('/me/profile', payload).then((r) => r.data),
}
