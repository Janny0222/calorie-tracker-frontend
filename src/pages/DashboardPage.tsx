import { useState } from 'react'
import { IconChevronLeft, IconChevronRight, IconPlus, IconTrash } from '@tabler/icons-react'
import { useDailyLog, useDeleteLog } from '../hooks/useDailyLog'
import { useProfile } from '../hooks/useProfile'
import { useUiStore } from '../store/uiStore'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { ProgressBar } from '../components/ui/ProgressBar'
import { Badge } from '../components/ui/Badge'
import { LogFoodModal } from '../components/LogFoodModal'
import { formatKcal, formatMacro, formatDate, toDateString } from '../lib/formatters'
import type { MealType, FoodLog } from '../types/log.types'

const MEALS: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack']

function stepDate(dateStr: string, days: number): string {
  const d = new Date(dateStr + 'T12:00:00Z')
  d.setUTCDate(d.getUTCDate() + days)
  return toDateString(d)
}

export function DashboardPage() {
  const { selectedDate, setSelectedDate } = useUiStore()
  const [showModal, setShowModal] = useState(false)
  const { data: logData, isLoading } = useDailyLog(selectedDate)
  const { data: profile } = useProfile()
  const deleteLog = useDeleteLog(selectedDate)

  const totals = logData?.totals
  const targets = profile?.targets
  const calTarget = targets?.calories ?? 2000

  const byMeal = (meal: MealType): FoodLog[] =>
    (logData?.logs ?? []).filter((l) => l.mealType === meal)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <button onClick={() => setSelectedDate(stepDate(selectedDate, -1))} className="rounded-lg p-2 text-warm-muted hover:bg-warm-accent/5">
          <IconChevronLeft size={20} />
        </button>
        <span className="text-sm font-medium text-warm-text">{formatDate(selectedDate)}</span>
        <button onClick={() => setSelectedDate(stepDate(selectedDate, 1))} className="rounded-lg p-2 text-warm-muted hover:bg-warm-accent/5">
          <IconChevronRight size={20} />
        </button>
      </div>

      <Card>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-xs text-warm-muted">Calories</p>
            <p className="text-3xl font-medium text-warm-text">{formatKcal(totals?.calories ?? 0)}</p>
          </div>
          <p className="text-sm text-warm-muted">goal {formatKcal(calTarget)}</p>
        </div>
        <ProgressBar value={totals?.calories ?? 0} max={calTarget} />
        <p className="mt-1 text-right text-xs text-warm-muted">
          {Math.max(0, calTarget - (totals?.calories ?? 0)).toLocaleString()} kcal remaining
        </p>
      </Card>

      <div className="grid grid-cols-3 gap-3">
        {([
          { label: 'Protein', key: 'protein' as const, target: targets?.protein ?? 150 },
          { label: 'Carbs',   key: 'carbs'   as const, target: targets?.carbs   ?? 250 },
          { label: 'Fat',     key: 'fat'     as const, target: targets?.fat     ?? 65 },
        ]).map(({ label, key, target }) => (
          <Card key={key} className="flex flex-col gap-1.5 p-3">
            <p className="text-xs text-warm-muted">{label}</p>
            <p className="text-base font-medium text-warm-text">{formatMacro(totals?.[key] ?? 0)}</p>
            <ProgressBar value={totals?.[key] ?? 0} max={target} />
            <p className="text-xs text-warm-muted">/ {target}g</p>
          </Card>
        ))}
      </div>

      {isLoading && <p className="py-4 text-center text-sm text-warm-muted">Loading...</p>}
      {MEALS.map((meal) => {
        const items = byMeal(meal)
        const mealCal = items.reduce((s, l) => s + l.nutrients.calories, 0)
        return (
          <Card key={meal} className="p-0 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-warm-border">
              <div className="flex items-center gap-2">
                <Badge meal={meal} />
                <span className="text-xs text-warm-muted">{Math.round(mealCal)} kcal</span>
              </div>
            </div>
            {items.length === 0 ? (
              <p className="px-4 py-3 text-sm text-warm-muted/60">Nothing logged yet</p>
            ) : (
              <ul>
                {items.map((log) => (
                  <li key={log._id} className="flex items-center justify-between px-4 py-2.5 hover:bg-warm-accent/5">
                    <div>
                      <p className="text-sm text-warm-text">{log.foodName}</p>
                      <p className="text-xs text-warm-muted">{log.grams}g · {Math.round(log.nutrients.calories)} kcal</p>
                    </div>
                    <button
                      onClick={() => deleteLog.mutate(log._id)}
                      className="rounded p-1 text-warm-muted/40 hover:text-red-400 transition-colors"
                    >
                      <IconTrash size={15} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        )
      })}

      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-20 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-warm-accent text-white shadow-md hover:bg-warm-accent-light transition-colors md:bottom-6 md:right-6 z-30"
        aria-label="Log food"
      >
        <IconPlus size={24} />
      </button>

      {showModal && <LogFoodModal date={selectedDate} onClose={() => setShowModal(false)} />}
    </div>
  )
}
