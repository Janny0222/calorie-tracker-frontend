import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { foodService } from '../services/foodService'
import type { CreateCustomFoodPayload } from '../types/food.types'

export function useFoodSearch(query: string) {
  return useQuery({
    queryKey: ['foods', 'search', query],
    queryFn: () => foodService.search(query),
    enabled: query.trim().length >= 2,
    staleTime: 1000 * 60 * 5,
  })
}

export function useCreateCustomFood() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateCustomFoodPayload) => foodService.createCustom(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['foods', 'search'] })
    },
  })
}
