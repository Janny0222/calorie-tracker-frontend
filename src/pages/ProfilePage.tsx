import { useState, useEffect } from 'react'
import { IconSun, IconMoon, IconLogout } from '@tabler/icons-react'
import { useProfile, useUpdateProfile } from '../hooks/useProfile'
import { useAuth } from '../hooks/useAuth'
import { useUiStore } from '../store/uiStore'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { formatKcal, formatMacro } from '../lib/formatters'
import type { ActivityLevel, Goal, Sex, UpdateProfilePayload } from '../types/user.types'

export function ProfilePage() {
  const { data: me, isLoading } = useProfile()
  const updateProfile = useUpdateProfile()
  const { logout } = useAuth()
  const { isDark, toggleDark } = useUiStore()

  const [form, setForm] = useState<UpdateProfilePayload>({
    sex: undefined, age: undefined, heightCm: undefined,
    weightKg: undefined, activityLevel: undefined, goal: undefined,
  })

  useEffect(() => {
    if (me?.profile) setForm({ ...me.profile })
  }, [me])

  const set = (key: keyof UpdateProfilePayload) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const val = e.target.value
    setForm((f) => ({ ...f, [key]: val === '' ? undefined : (key === 'age' || key === 'heightCm' || key === 'weightKg') ? Number(val) : val }))
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    await updateProfile.mutateAsync(form)
  }

  if (isLoading) return <p className="py-8 text-center text-sm text-warm-muted">Loading...</p>

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-lg font-medium text-warm-text">Profile</h1>

      {/* User info */}
      <Card>
        <p className="text-base font-medium text-warm-text">{me?.name}</p>
        <p className="text-sm text-warm-muted">{me?.email}</p>
      </Card>

      {/* Targets */}
      {me?.targets?.calories && (
        <Card>
          <p className="mb-3 text-sm font-medium text-warm-text">Daily targets</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {([
              { label: 'Calories', value: formatKcal(me.targets.calories) },
              { label: 'Protein',  value: `${me.targets.protein ?? 0}g` },
              { label: 'Carbs',    value: `${me.targets.carbs ?? 0}g` },
              { label: 'Fat',      value: `${me.targets.fat ?? 0}g` },
            ]).map(({ label, value }) => (
              <div key={label} className="rounded-lg bg-warm-bg p-3 text-center">
                <p className="text-xs text-warm-muted">{label}</p>
                <p className="mt-0.5 text-sm font-medium text-warm-text">{value}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Profile form */}
      <Card>
        <p className="mb-4 text-sm font-medium text-warm-text">Your details</p>
        <form onSubmit={handleSave} className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-warm-text">Sex</label>
              <select value={form.sex ?? ''} onChange={set('sex')} className="rounded-lg border border-warm-border bg-warm-surface px-3 py-2 text-sm text-warm-text focus:outline-none focus:ring-2 focus:ring-warm-accent/40">
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <Input label="Age" type="number" min="1" max="120" value={form.age ?? ''} onChange={set('age')} placeholder="25" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Height (cm)" type="number" min="50" value={form.heightCm ?? ''} onChange={set('heightCm')} placeholder="170" />
            <Input label="Weight (kg)" type="number" min="1" step="0.1" value={form.weightKg ?? ''} onChange={set('weightKg')} placeholder="70" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-warm-text">Activity level</label>
            <select value={form.activityLevel ?? ''} onChange={set('activityLevel')} className="rounded-lg border border-warm-border bg-warm-surface px-3 py-2 text-sm text-warm-text focus:outline-none focus:ring-2 focus:ring-warm-accent/40">
              <option value="">Select</option>
              <option value="sedentary">Sedentary (desk job, no exercise)</option>
              <option value="light">Light (1–3x/week)</option>
              <option value="moderate">Moderate (3–5x/week)</option>
              <option value="active">Active (6–7x/week)</option>
              <option value="veryActive">Very active (2x/day)</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-warm-text">Goal</label>
            <select value={form.goal ?? ''} onChange={set('goal')} className="rounded-lg border border-warm-border bg-warm-surface px-3 py-2 text-sm text-warm-text focus:outline-none focus:ring-2 focus:ring-warm-accent/40">
              <option value="">Select</option>
              <option value="lose">Lose weight (−500 kcal/day)</option>
              <option value="maintain">Maintain weight</option>
              <option value="gain">Gain weight (+500 kcal/day)</option>
            </select>
          </div>

          {updateProfile.isSuccess && (
            <p className="text-sm text-green-600">Targets updated!</p>
          )}
          {updateProfile.isError && (
            <p className="text-sm text-red-500">{updateProfile.error?.message}</p>
          )}

          <Button type="submit" loading={updateProfile.isPending} className="w-full">
            Save & recompute targets
          </Button>
        </form>
      </Card>

      {/* Preferences */}
      <Card>
        <p className="mb-3 text-sm font-medium text-warm-text">Preferences</p>
        <button
          onClick={toggleDark}
          className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 hover:bg-warm-accent/5 transition-colors"
        >
          <span className="text-sm text-warm-text">{isDark ? 'Light mode' : 'Dark mode'}</span>
          {isDark ? <IconSun size={18} className="text-warm-accent" /> : <IconMoon size={18} className="text-warm-muted" />}
        </button>
      </Card>

      {/* Logout */}
      <button
        onClick={logout}
        className="flex items-center justify-center gap-2 rounded-xl border border-red-200 py-3 text-sm text-red-500 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-900/20 transition-colors"
      >
        <IconLogout size={16} />
        Log out
      </button>
    </div>
  )
}
