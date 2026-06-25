export interface WeightEntry {
  _id: string
  userId: string
  weightKg: number
  loggedAt: string
  note: string
}

export interface WeightHistoryResponse {
  entries: WeightEntry[]
}

export interface LogWeightPayload {
  weightKg: number
  note?: string
  loggedAt?: string
}
