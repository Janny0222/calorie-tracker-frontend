import { cn } from '../../lib/cn'

interface CardProps {
  className?: string
  children: React.ReactNode
}

export function Card({ className, children }: CardProps) {
  return (
    <div className={cn('rounded-xl border border-warm-border bg-warm-surface p-4', className)}>
      {children}
    </div>
  )
}
