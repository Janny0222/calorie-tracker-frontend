import { IconTrash } from '@tabler/icons-react'
import { useDailyLog, useDeleteLog } from '../hooks/useDailyLog'
import { useUiStore } from '../store/uiStore'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { formatDate, formatKcal } from '../lib/formatters'
import type { MealType } from '../types/log.types'

const MEALS: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack']

export function DiaryPage() {
  const { selectedDate, setSelectedDate } = useUiStore()
  const { data: logData, isLoading } = useDailyLog(selectedDate)
  const deleteLog = useDeleteLog(selectedDate)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-medium text-warm-text">Diary</h1>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="rounded-lg border border-warm-border bg-warm-surface px-3 py-1.5 text-sm text-warm-text focus:outline-none focus:ring-2 focus:ring-warm-accent/40"
        />
      </div>

      <Card className="p-3">
        <p className="text-sm font-medium text-warm-text">{formatDate(selectedDate)}</p>
        <p className="text-xs text-warm-muted mt-0.5">
          {formatKcal(logData?.totals.calories ?? 0)} total · {logData?.logs.length ?? 0} entries
        </p>
      </Card>

      {isLoading && <p className="py-4 text-center text-sm text-warm-muted">Loading...</p>}

      {MEALS.map((meal) => {
        const items = (logData?.logs ?? []).filter((l) => l.mealType === meal)
        if (items.length === 0) return null
        return (
          <Card key={meal} className="p-0 overflow-hidden">
            <div className="flex items-center gap-2 border-b border-warm-border px-4 py-3">
              <Badge meal={meal} />
              <span className="text-xs text-warm-muted">
                {Math.round(items.reduce((s, l) => s + l.nutrients.calories, 0))} kcal
              </span>
            </div>
            <ul>
              {items.map((log) => (
                <li key={log._id} className="flex items-center justify-between px-4 py-2.5 hover:bg-warm-accent/5">
                  <div>
                    <p className="text-sm text-warm-text">{log.foodName}</p>
                    <p className="text-xs text-warm-muted">
                      {log.grams}g · {Math.round(log.nutrients.calories)} kcal · P {log.nutrients.protein.toFixed(1)}g
                    </p>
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
          </Card>
        )
      })}

      {!isLoading && logData?.logs.length === 0 && (
        <p className="py-8 text-center text-sm text-warm-muted">No entries for this day</p>
      )}
    </div>
  )
}
