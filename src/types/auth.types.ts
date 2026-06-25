export interface PublicUser {
  id: string
  name: string
  email: string
}

export interface AuthResponse {
  token: string
  user: PublicUser
}

export interface LoginPayload {
  email: string
  password: string
}

export interface SignupPayload {
  name: string
  email: string
  password: string
}
