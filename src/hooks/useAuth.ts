import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '../store/authStore'
import { authService } from '../services/authService'
import type { LoginPayload, SignupPayload } from '../types/auth.types'

export function useAuth() {
  const { token, user, setAuth, logout: storeLogout } = useAuthStore()
  const queryClient = useQueryClient()

  const loginMutation = useMutation({
    mutationFn: (payload: LoginPayload) => authService.login(payload),
    onSuccess: (data) => setAuth(data.token, data.user),
  })

  const signupMutation = useMutation({
    mutationFn: (payload: SignupPayload) => authService.signup(payload),
    onSuccess: (data) => setAuth(data.token, data.user),
  })

  const logout = () => {
    storeLogout()
    queryClient.clear()
  }

  return {
    token,
    user,
    isAuthenticated: !!token,
    login: loginMutation,
    signup: signupMutation,
    logout,
  }
}
