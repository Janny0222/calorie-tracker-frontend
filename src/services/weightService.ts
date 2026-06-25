import { api } from './api'
import type { WeightHistoryResponse, WeightEntry, LogWeightPayload } from '../types/weight.types'

export const weightService = {
  getHistory: (): Promise<WeightHistoryResponse> =>
    api.get('/weight').then((r) => r.data),

  logWeight: (payload: LogWeightPayload): Promise<WeightEntry> =>
    api.post('/weight', payload).then((r) => r.data),

  deleteEntry: (id: string): Promise<void> =>
    api.delete(`/weight/${id}`).then(() => undefined),
}
