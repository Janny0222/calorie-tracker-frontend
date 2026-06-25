import { useState } from 'react'
import { IconSearch, IconPlus, IconX, IconTrash } from '@tabler/icons-react'
import { useFoodSearch, useCreateCustomFood } from '../hooks/useFoodSearch'
import { useLogFood } from '../hooks/useDailyLog'
import { useUiStore } from '../store/uiStore'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { formatKcal, formatMacro } from '../lib/formatters'
import type { Food } from '../types/food.types'
import type { MealType } from '../types/log.types'

type Tab = 'search' | 'meal' | 'custom'

type MealItem = { id: string; food: Food; grams: string }

const NUTRIENT_FIELDS = ['calories', 'protein', 'carbs', 'fat', 'sodium', 'sugar', 'fiber'] as const

const MEALS: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack']

export function FoodsPage() {
  // Search tab
  const [tab, setTab] = useState<Tab>('search')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Food | null>(null)
  const [grams, setGrams] = useState('100')
  const [meal, setMeal] = useState<MealType>('snack')
  const [logStatus, setLogStatus] = useState<string | null>(null)

  // Meal builder tab
  const [mealItems, setMealItems] = useState<MealItem[]>([])
  const [mealQuery, setMealQuery] = useState('')
  const [mealMeal, setMealMeal] = useState<MealType>('lunch')
  const [addingFood, setAddingFood] = useState<Food | null>(null)
  const [addingGrams, setAddingGrams] = useState('100')
  const [mealLogStatus, setMealLogStatus] = useState<string | null>(null)

  // Custom food tab
  const [customName, setCustomName] = useState('')
  const [customNutrients, setCustomNutrients] = useState(
    Object.fromEntries(NUTRIENT_FIELDS.map((f) => [f, '0']))
  )

  const { selectedDate } = useUiStore()
  const { data: searchData, isFetching } = useFoodSearch(query)
  const { data: mealSearchData, isFetching: mealFetching } = useFoodSearch(mealQuery)
  const createCustom = useCreateCustomFood()
  const logFood = useLogFood()

  // ── Search tab handlers ──

  const handleLog = async () => {
    if (!selected) return
    await logFood.mutateAsync({
      foodId: selected._id,
      grams: Number(grams),
      mealType: meal,
      loggedAt: `${selectedDate}T12:00:00.000Z`,
    })
    setLogStatus(`Logged ${selected.name} (${grams}g)`)
    setSelected(null)
    setGrams('100')
  }

  // ── Meal builder handlers ──

  const handleAddToMeal = () => {
    if (!addingFood) return
    setMealItems((prev) => [
      ...prev,
      { id: `${addingFood._id}-${prev.length}`, food: addingFood, grams: addingGrams },
    ])
    setAddingFood(null)
    setAddingGrams('100')
    setMealQuery('')
  }

  const updateItemGrams = (id: string, val: string) =>
    setMealItems((prev) => prev.map((item) => (item.id === id ? { ...item, grams: val } : item)))

  const removeItem = (id: string) =>
    setMealItems((prev) => prev.filter((item) => item.id !== id))

  const handleLogAll = async () => {
    if (mealItems.length === 0) return
    for (const item of mealItems) {
      await logFood.mutateAsync({
        foodId: item.food._id,
        grams: Number(item.grams),
        mealType: mealMeal,
        loggedAt: `${selectedDate}T12:00:00.000Z`,
      })
    }
    setMealLogStatus(`Logged ${mealItems.length} ingredients to ${mealMeal}`)
    setMealItems([])
  }

  const mealTotals = mealItems.reduce(
    (acc, item) => {
      const factor = Number(item.grams || 0) / 100
      return {
        calories: acc.calories + item.food.per100g.calories * factor,
        protein: acc.protein + item.food.per100g.protein * factor,
        carbs: acc.carbs + item.food.per100g.carbs * factor,
        fat: acc.fat + item.food.per100g.fat * factor,
      }
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  )

  // ── Custom food handler ──

  const handleCreateCustom = async (e: React.FormEvent) => {
    e.preventDefault()
    await createCustom.mutateAsync({
      name: customName,
      per100g: Object.fromEntries(
        NUTRIENT_FIELDS.map((f) => [f, Number(customNutrients[f])])
      ) as any,
    })
    setCustomName('')
    setCustomNutrients(Object.fromEntries(NUTRIENT_FIELDS.map((f) => [f, '0'])))
  }

  const TABS: { key: Tab; label: string }[] = [
    { key: 'search', label: 'Search' },
    { key: 'meal', label: 'Meal Builder' },
    { key: 'custom', label: 'Custom' },
  ]

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-medium text-warm-text">Foods</h1>

      {/* Tabs */}
      <div className="flex rounded-lg border border-warm-border overflow-hidden">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 py-2 text-sm font-medium transition-colors ${
              tab === t.key ? 'bg-warm-accent text-white' : 'text-warm-muted hover:text-warm-text'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Search tab ── */}
      {tab === 'search' && (
        <>
          {logStatus && (
            <div className="flex items-center justify-between rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 dark:bg-green-900/20 dark:text-green-400">
              <span>{logStatus}</span>
              <button onClick={() => setLogStatus(null)}><IconX size={14} /></button>
            </div>
          )}

          <div className="relative">
            <IconSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-warm-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a food..."
              className="w-full rounded-lg border border-warm-border bg-warm-surface py-2.5 pl-9 pr-3 text-sm text-warm-text placeholder:text-warm-muted/60 focus:outline-none focus:ring-2 focus:ring-warm-accent/40"
            />
          </div>

          {isFetching && <p className="text-center text-sm text-warm-muted">Searching...</p>}

          {selected ? (
            <Card>
              <div className="mb-3 flex items-start justify-between">
                <div>
                  <p className="font-medium text-warm-text">{selected.name}</p>
                  <p className="text-xs text-warm-muted mt-0.5">{formatKcal(selected.per100g.calories)} per 100g</p>
                </div>
                <button onClick={() => setSelected(null)} className="text-warm-muted hover:text-warm-text">
                  <IconX size={18} />
                </button>
              </div>
              <div className="mb-4 rounded-lg bg-warm-accent/10 px-3 py-2.5 text-center">
                <p className="text-xs text-warm-muted mb-0.5">For {grams || 0}g</p>
                <p className="text-2xl font-semibold text-warm-accent">
                  {Math.round(selected.per100g.calories * Number(grams || 0) / 100)} kcal
                </p>
              </div>
              <div className="mb-4 grid grid-cols-3 gap-2 text-center">
                {(['protein', 'carbs', 'fat'] as const).map((k) => (
                  <div key={k} className="rounded-lg bg-warm-bg p-2">
                    <p className="text-xs text-warm-muted capitalize">{k}</p>
                    <p className="text-sm font-medium text-warm-text">
                      {formatMacro(selected.per100g[k] * Number(grams || 0) / 100)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <Input label="Grams" type="number" min="1" value={grams} onChange={(e) => setGrams(e.target.value)} />
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-warm-text">Meal</label>
                  <select
                    value={meal}
                    onChange={(e) => setMeal(e.target.value as MealType)}
                    className="rounded-lg border border-warm-border bg-warm-surface px-3 py-2 text-sm text-warm-text focus:outline-none focus:ring-2 focus:ring-warm-accent/40"
                  >
                    {MEALS.map((m) => <option key={m} value={m} className="capitalize">{m}</option>)}
                  </select>
                </div>
              </div>
              <Button onClick={handleLog} loading={logFood.isPending} className="w-full">
                Log to {selectedDate}
              </Button>
            </Card>
          ) : (
            <ul className="flex flex-col gap-2">
              {searchData?.foods.map((food) => (
                <li key={food._id}>
                  <button
                    onClick={() => setSelected(food)}
                    className="w-full rounded-xl border border-warm-border bg-warm-surface p-4 text-left hover:bg-warm-accent/5 transition-colors"
                  >
                    <p className="text-sm font-medium text-warm-text">{food.name}</p>
                    <p className="text-xs text-warm-muted mt-0.5">
                      {formatKcal(food.per100g.calories)} · P {formatMacro(food.per100g.protein)} · C {formatMacro(food.per100g.carbs)} · F {formatMacro(food.per100g.fat)}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {/* ── Meal Builder tab ── */}
      {tab === 'meal' && (
        <>
          {mealLogStatus && (
            <div className="flex items-center justify-between rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 dark:bg-green-900/20 dark:text-green-400">
              <span>{mealLogStatus}</span>
              <button onClick={() => setMealLogStatus(null)}><IconX size={14} /></button>
            </div>
          )}

          {/* Search bar — hidden while selecting grams for an ingredient */}
          {!addingFood ? (
            <div className="relative">
              <IconSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-warm-muted" />
              <input
                value={mealQuery}
                onChange={(e) => setMealQuery(e.target.value)}
                placeholder="Search ingredient to add..."
                className="w-full rounded-lg border border-warm-border bg-warm-surface py-2.5 pl-9 pr-3 text-sm text-warm-text placeholder:text-warm-muted/60 focus:outline-none focus:ring-2 focus:ring-warm-accent/40"
              />
            </div>
          ) : (
            /* Gram entry for selected ingredient */
            <Card>
              <div className="mb-3 flex items-start justify-between">
                <p className="font-medium text-warm-text">{addingFood.name}</p>
                <button onClick={() => setAddingFood(null)} className="text-warm-muted hover:text-warm-text">
                  <IconX size={18} />
                </button>
              </div>
              <div className="mb-3 rounded-lg bg-warm-accent/10 px-3 py-2 text-center">
                <p className="text-xs text-warm-muted mb-0.5">For {addingGrams || 0}g</p>
                <p className="text-xl font-semibold text-warm-accent">
                  {Math.round(addingFood.per100g.calories * Number(addingGrams || 0) / 100)} kcal
                </p>
              </div>
              <Input
                label="Grams"
                type="number"
                min="1"
                value={addingGrams}
                onChange={(e) => setAddingGrams(e.target.value)}
                className="mb-3"
              />
              <Button onClick={handleAddToMeal} className="w-full">
                <IconPlus size={15} /> Add to meal
              </Button>
            </Card>
          )}

          {mealFetching && <p className="text-center text-sm text-warm-muted">Searching...</p>}

          {/* Search results */}
          {!addingFood && mealQuery.trim().length >= 2 && (
            <ul className="flex flex-col gap-2">
              {mealSearchData?.foods.map((food) => (
                <li key={food._id}>
                  <button
                    onClick={() => { setAddingFood(food); setMealQuery('') }}
                    className="w-full rounded-xl border border-warm-border bg-warm-surface p-3 text-left hover:bg-warm-accent/5 transition-colors"
                  >
                    <p className="text-sm font-medium text-warm-text">{food.name}</p>
                    <p className="text-xs text-warm-muted mt-0.5">
                      {formatKcal(food.per100g.calories)} per 100g
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {/* Ingredient list with editable grams */}
          {mealItems.length > 0 && (
            <>
              <Card className="p-0 overflow-hidden">
                <p className="border-b border-warm-border px-4 py-2.5 text-xs font-medium text-warm-muted uppercase tracking-wide">
                  Ingredients
                </p>
                <ul>
                  {mealItems.map((item) => {
                    const factor = Number(item.grams || 0) / 100
                    return (
                      <li key={item.id} className="flex items-center gap-3 border-b border-warm-border/50 px-4 py-2.5 last:border-0">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm text-warm-text">{item.food.name}</p>
                          <p className="text-xs text-warm-muted">
                            {Math.round(item.food.per100g.calories * factor)} kcal ·
                            P {formatMacro(item.food.per100g.protein * factor)} ·
                            C {formatMacro(item.food.per100g.carbs * factor)} ·
                            F {formatMacro(item.food.per100g.fat * factor)}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <input
                            type="number"
                            min="1"
                            value={item.grams}
                            onChange={(e) => updateItemGrams(item.id, e.target.value)}
                            className="w-16 rounded-lg border border-warm-border bg-warm-bg px-2 py-1 text-center text-sm text-warm-text focus:outline-none focus:ring-2 focus:ring-warm-accent/40"
                          />
                          <span className="text-xs text-warm-muted">g</span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="rounded p-1 text-warm-muted/40 hover:text-red-400 transition-colors"
                          >
                            <IconTrash size={14} />
                          </button>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </Card>

              {/* Running total + log all */}
              <Card className="border-warm-accent/30 bg-warm-accent/5">
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-warm-muted">Total</p>
                <p className="mb-3 text-2xl font-semibold text-warm-accent">{formatKcal(mealTotals.calories)}</p>
                <div className="mb-4 grid grid-cols-3 gap-2 text-center">
                  {(['protein', 'carbs', 'fat'] as const).map((k) => (
                    <div key={k} className="rounded-lg bg-warm-surface p-2">
                      <p className="text-xs text-warm-muted capitalize">{k}</p>
                      <p className="text-sm font-medium text-warm-text">{formatMacro(mealTotals[k])}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-end gap-3">
                  <div className="flex flex-1 flex-col gap-1">
                    <label className="text-xs font-medium text-warm-muted">Log as</label>
                    <select
                      value={mealMeal}
                      onChange={(e) => setMealMeal(e.target.value as MealType)}
                      className="rounded-lg border border-warm-border bg-warm-surface px-3 py-2 text-sm text-warm-text focus:outline-none focus:ring-2 focus:ring-warm-accent/40"
                    >
                      {MEALS.map((m) => <option key={m} value={m} className="capitalize">{m}</option>)}
                    </select>
                  </div>
                  <Button onClick={handleLogAll} loading={logFood.isPending} className="flex-1">
                    Log all
                  </Button>
                </div>
              </Card>
            </>
          )}

          {mealItems.length === 0 && !addingFood && (
            <p className="py-8 text-center text-sm text-warm-muted">
              Search an ingredient above to start building your meal
            </p>
          )}
        </>
      )}

      {/* ── Custom food tab ── */}
      {tab === 'custom' && (
        <Card>
          <h2 className="mb-4 text-sm font-medium text-warm-text">Add custom food</h2>
          <form onSubmit={handleCreateCustom} className="flex flex-col gap-3">
            <Input label="Food name" value={customName} onChange={(e) => setCustomName(e.target.value)} required placeholder="e.g. Lola's Adobo" />
            <p className="text-xs text-warm-muted">Nutrients per 100g</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {NUTRIENT_FIELDS.map((field) => (
                <Input
                  key={field}
                  label={field.charAt(0).toUpperCase() + field.slice(1)}
                  type="number"
                  min="0"
                  step="0.1"
                  value={customNutrients[field]}
                  onChange={(e) => setCustomNutrients((prev) => ({ ...prev, [field]: e.target.value }))}
                />
              ))}
            </div>
            <Button type="submit" loading={createCustom.isPending} className="w-full">
              <IconPlus size={16} /> Add food
            </Button>
            {createCustom.isSuccess && (
              <p className="text-center text-sm text-green-600">Food added!</p>
            )}
          </form>
        </Card>
      )}
    </div>
  )
}
