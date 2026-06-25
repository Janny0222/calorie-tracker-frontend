import { cn } from '../../lib/cn'
import type { MealType } from '../../types/log.types'

const mealColors: Record<MealType, string> = {
  breakfast: 'bg-warm-accent-muted/30 text-warm-accent',
  lunch:     'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  dinner:    'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  snack:     'bg-warm-muted/10 text-warm-muted',
}

interface BadgeProps {
  meal: MealType
}

export function Badge({ meal }: BadgeProps) {
  return (
    <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium capitalize', mealColors[meal])}>
      {meal}
    </span>
  )
}
