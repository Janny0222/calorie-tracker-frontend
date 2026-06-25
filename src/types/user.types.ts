import type { PublicUser } from './auth.types'

export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'veryActive'
export type Goal = 'lose' | 'maintain' | 'gain'
export type Sex = 'male' | 'female'

export interface UserProfile {
  sex?: Sex
  age?: number
  heightCm?: number
  weightKg?: number
  activityLevel?: ActivityLevel
  goal?: Goal
}

export interface UserTargets {
  calories?: number
  protein?: number
  carbs?: number
  fat?: number
}

export interface MeResponse extends PublicUser {
  profile?: UserProfile
  targets?: UserTargets
}

export interface UpdateProfilePayload extends Partial<UserProfile> {}
