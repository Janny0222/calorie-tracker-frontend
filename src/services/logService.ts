import { api } from './api'
import type { DailyLogResponse, FoodLog, LogFoodPayload } from '../types/log.types'

export const logService = {
  getDaily: (date: string): Promise<DailyLogResponse> =>
    api.get('/logs/daily', { params: { date } }).then((r) => r.data),

  logFood: (payload: LogFoodPayload): Promise<FoodLog> =>
    api.post('/logs', payload).then((r) => r.data),

  deleteLog: (id: string): Promise<void> =>
    api.delete(`/logs/${id}`).then(() => undefined),
}
