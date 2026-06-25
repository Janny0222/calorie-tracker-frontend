import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { meService } from '../services/meService'
import type { UpdateProfilePayload } from '../types/user.types'

export function useProfile() {
  return useQuery({
    queryKey: ['me'],
    queryFn: () => meService.getMe(),
  })
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) => meService.updateProfile(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] })
    },
  })
}
