export function formatKcal(n: number): string {
  return `${Math.round(n).toLocaleString()} kcal`
}

export function formatMacro(n: number): string {
  const rounded = Math.round(n * 10) / 10
  return rounded % 1 === 0 ? `${rounded}g` : `${rounded}g`
}

export function formatDate(isoDate: string): string {
  return new Date(isoDate + 'T12:00:00Z').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function toDateString(date: Date): string {
  return date.toISOString().slice(0, 10)
}

export function getTodayString(): string {
  return toDateString(new Date())
}
