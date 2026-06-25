import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { weightService } from '../services/weightService'
import type { LogWeightPayload } from '../types/weight.types'

export function useWeightHistory() {
  return useQuery({
    queryKey: ['weight', 'history'],
    queryFn: () => weightService.getHistory(),
  })
}

export function useLogWeight() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: LogWeightPayload) => weightService.logWeight(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['weight', 'history'] })
    },
  })
}

export function useDeleteWeight() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => weightService.deleteEntry(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['weight', 'history'] })
    },
  })
}
