import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { logService } from '../services/logService'
import type { LogFoodPayload } from '../types/log.types'

export function useDailyLog(date: string) {
  return useQuery({
    queryKey: ['logs', 'daily', date],
    queryFn: () => logService.getDaily(date),
    enabled: !!date,
  })
}

export function useLogFood() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: LogFoodPayload) => logService.logFood(payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['logs', 'daily', data.loggedAt.slice(0, 10)] })
    },
  })
}

export function useDeleteLog(date: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => logService.deleteLog(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['logs', 'daily', date] })
    },
  })
}
