import { cn } from '../../lib/cn'

interface ProgressBarProps {
  value: number
  max: number
  className?: string
}

export function ProgressBar({ value, max, className }: ProgressBarProps) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0
  const over = max > 0 && value / max > 1.1

  return (
    <div className={cn('h-1.5 w-full rounded-full bg-warm-accent-muted/40', className)}>
      <div
        className={cn(
          'h-full rounded-full transition-all',
          over ? 'bg-red-400' : pct >= 100 ? 'bg-green-500' : 'bg-warm-accent',
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
