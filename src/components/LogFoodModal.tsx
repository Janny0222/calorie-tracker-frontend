import { useState } from 'react'
import { IconX, IconSearch } from '@tabler/icons-react'
import { useLogFood } from '../hooks/useDailyLog'
import { useFoodSearch } from '../hooks/useFoodSearch'
import { foodService } from '../services/foodService'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import type { Food } from '../types/food.types'
import type { MealType } from '../types/log.types'
import { formatKcal, formatMacro } from '../lib/formatters'

interface LogFoodModalProps {
  date: string
  onClose: () => void
}

export function LogFoodModal({ date, onClose }: LogFoodModalProps) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Food | null>(null)
  const [grams, setGrams] = useState('100')
  const [meal, setMeal] = useState<MealType>('snack')
  const [preview, setPreview] = useState<Awaited<ReturnType<typeof foodService.getNutrition>> | null>(null)

  const { data: searchData, isFetching } = useFoodSearch(query)
  const logFood = useLogFood()

  const handleSelect = async (food: Food) => {
    setSelected(food)
    const result = await foodService.getNutrition(food._id, 100)
    setPreview(result)
  }

  const handleLog = async () => {
    if (!selected) return
    await logFood.mutateAsync({
      foodId: selected._id,
      grams: Number(grams),
      mealType: meal,
      loggedAt: `${date}T12:00:00.000Z`,
    })
    onClose()
  }

  const meals: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack']

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center">
      <div className="w-full max-w-md rounded-t-2xl bg-warm-surface p-5 sm:rounded-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-medium text-warm-text">Log food</h2>
          <button onClick={onClose} className="text-warm-muted hover:text-warm-text">
            <IconX size={20} />
          </button>
        </div>

        {!selected ? (
          <>
            <div className="relative mb-3">
              <IconSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-warm-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for a food..."
                className="w-full rounded-lg border border-warm-border bg-warm-bg py-2 pl-9 pr-3 text-sm text-warm-text placeholder:text-warm-muted/60 focus:outline-none focus:ring-2 focus:ring-warm-accent/40"
              />
            </div>
            {isFetching && <p className="py-4 text-center text-sm text-warm-muted">Searching...</p>}
            <ul className="max-h-60 overflow-y-auto">
              {searchData?.foods.map((food) => (
                <li key={food._id}>
                  <button
                    onClick={() => handleSelect(food)}
                    className="w-full rounded-lg px-3 py-2 text-left hover:bg-warm-accent/5"
                  >
                    <p className="text-sm font-medium text-warm-text">{food.name}</p>
                    <p className="text-xs text-warm-muted">{formatKcal(food.per100g.calories)} / 100g</p>
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <div className="mb-4 rounded-lg bg-warm-bg p-3">
              <p className="text-sm font-medium text-warm-text">{selected.name}</p>
              {preview && (
                <p className="mt-1 text-xs text-warm-muted">
                  {formatKcal(preview.nutrients.calories * Number(grams) / 100)} · P {formatMacro(preview.nutrients.protein * Number(grams) / 100)} · C {formatMacro(preview.nutrients.carbs * Number(grams) / 100)} · F {formatMacro(preview.nutrients.fat * Number(grams) / 100)}
                </p>
              )}
            </div>

            <div className="mb-3 grid grid-cols-2 gap-3">
              <Input
                label="Grams"
                type="number"
                min="1"
                value={grams}
                onChange={(e) => setGrams(e.target.value)}
              />
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-warm-text">Meal</label>
                <select
                  value={meal}
                  onChange={(e) => setMeal(e.target.value as MealType)}
                  className="rounded-lg border border-warm-border bg-warm-surface px-3 py-2 text-sm text-warm-text focus:outline-none focus:ring-2 focus:ring-warm-accent/40"
                >
                  {meals.map((m) => (
                    <option key={m} value={m} className="capitalize">{m}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setSelected(null)} className="flex-1">Back</Button>
              <Button onClick={handleLog} loading={logFood.isPending} className="flex-1">Log it</Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
