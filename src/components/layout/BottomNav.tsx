import { NavLink } from 'react-router-dom'
import { IconLayoutDashboard, IconBook, IconSearch, IconChartLine, IconUser } from '@tabler/icons-react'
import { cn } from '../../lib/cn'

const links = [
  { to: '/dashboard', icon: IconLayoutDashboard, label: 'Dashboard' },
  { to: '/diary',     icon: IconBook,             label: 'Diary' },
  { to: '/foods',     icon: IconSearch,            label: 'Foods' },
  { to: '/progress',  icon: IconChartLine,         label: 'Progress' },
  { to: '/profile',   icon: IconUser,              label: 'Profile' },
]

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex h-16 border-t border-warm-border bg-warm-surface md:hidden">
      {links.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            cn(
              'flex flex-1 flex-col items-center justify-center gap-0.5 text-xs',
              isActive ? 'text-warm-accent' : 'text-warm-muted',
            )
          }
        >
          <Icon size={22} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
