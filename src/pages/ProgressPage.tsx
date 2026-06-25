import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { IconPlus, IconX, IconTrash } from '@tabler/icons-react'
import { useWeightHistory, useLogWeight, useDeleteWeight } from '../hooks/useWeightHistory'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { formatDate } from '../lib/formatters'

export function ProgressPage() {
  const [showModal, setShowModal] = useState(false)
  const [weightKg, setWeightKg] = useState('')
  const [note, setNote] = useState('')
  const { data, isLoading } = useWeightHistory()
  const logWeight = useLogWeight()
  const deleteWeight = useDeleteWeight()

  const entries = [...(data?.entries ?? [])].sort(
    (a, b) => new Date(a.loggedAt).getTime() - new Date(b.loggedAt).getTime()
  )

  const chartData = entries.map((e) => ({
    date: formatDate(e.loggedAt.slice(0, 10)),
    kg: e.weightKg,
  }))

  const latest = entries[entries.length - 1]
  const prev = entries[entries.length - 2]
  const change = latest && prev ? latest.weightKg - prev.weightKg : null

  const handleLog = async (e: React.FormEvent) => {
    e.preventDefault()
    await logWeight.mutateAsync({ weightKg: Number(weightKg), note })
    setWeightKg('')
    setNote('')
    setShowModal(false)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-medium text-warm-text">Progress</h1>
        <Button onClick={() => setShowModal(true)} className="flex items-center gap-1.5 text-sm">
          <IconPlus size={16} /> Log weight
        </Button>
      </div>

      {/* Latest weight card */}
      {latest && (
        <Card className="flex items-center justify-between">
          <div>
            <p className="text-xs text-warm-muted">Current weight</p>
            <p className="text-3xl font-medium text-warm-text">{latest.weightKg} <span className="text-base font-normal text-warm-muted">kg</span></p>
          </div>
          {change !== null && (
            <div className={`text-right`}>
              <p className="text-xs text-warm-muted">vs previous</p>
              <p className={`text-lg font-medium ${change < 0 ? 'text-green-600' : change > 0 ? 'text-red-500' : 'text-warm-muted'}`}>
                {change > 0 ? '+' : ''}{change.toFixed(1)} kg
              </p>
            </div>
          )}
        </Card>
      )}

      {/* Weight chart */}
      {isLoading && <p className="text-center text-sm text-warm-muted">Loading...</p>}
      {entries.length >= 2 && (
        <Card>
          <p className="mb-3 text-sm font-medium text-warm-text">Weight over time</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--warm-border)" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--warm-muted)' }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--warm-muted)' }} tickLine={false} axisLine={false} domain={['auto', 'auto']} />
              <Tooltip
                contentStyle={{ background: 'var(--warm-surface)', border: '1px solid var(--warm-border)', borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: 'var(--warm-text)' }}
              />
              <Line type="monotone" dataKey="kg" stroke="var(--warm-accent)" strokeWidth={2} dot={{ fill: 'var(--warm-accent)', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}

      {entries.length === 0 && !isLoading && (
        <p className="py-8 text-center text-sm text-warm-muted">No weight entries yet. Log your first one!</p>
      )}

      {/* History list */}
      {entries.length > 0 && (
        <Card className="p-0 overflow-hidden">
          <p className="border-b border-warm-border px-4 py-3 text-sm font-medium text-warm-text">History</p>
          <ul>
            {[...entries].reverse().map((entry) => (
              <li key={entry._id} className="flex items-center justify-between px-4 py-2.5 hover:bg-warm-accent/5">
                <div>
                  <p className="text-sm text-warm-text">{entry.weightKg} kg</p>
                  <p className="text-xs text-warm-muted">{formatDate(entry.loggedAt.slice(0, 10))}{entry.note ? ` · ${entry.note}` : ''}</p>
                </div>
                <button
                  onClick={() => deleteWeight.mutate(entry._id)}
                  className="rounded p-1 text-warm-muted/40 hover:text-red-400 transition-colors"
                >
                  <IconTrash size={15} />
                </button>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* Log weight modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center">
          <div className="w-full max-w-sm rounded-t-2xl bg-warm-surface p-5 sm:rounded-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-medium text-warm-text">Log weight</h2>
              <button onClick={() => setShowModal(false)} className="text-warm-muted"><IconX size={20} /></button>
            </div>
            <form onSubmit={handleLog} className="flex flex-col gap-3">
              <Input label="Weight (kg)" type="number" step="0.1" min="1" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} required placeholder="70.5" />
              <Input label="Note (optional)" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Morning, before breakfast" />
              <Button type="submit" loading={logWeight.isPending} className="w-full">Save</Button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
