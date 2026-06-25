import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getTodayString } from '../lib/formatters'

interface UiState {
  isDark: boolean
  selectedDate: string
  toggleDark: () => void
  setSelectedDate: (date: string) => void
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      isDark: false,
      selectedDate: getTodayString(),
      toggleDark: () => set((s) => ({ isDark: !s.isDark })),
      setSelectedDate: (date) => set({ selectedDate: date }),
    }),
    { name: 'calorie-ui' }
  )
)
