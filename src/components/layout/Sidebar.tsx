import { NavLink } from 'react-router-dom'
import { IconLayoutDashboard, IconBook, IconSearch, IconChartLine, IconUser, IconSun, IconMoon, IconLogout, IconFlame } from '@tabler/icons-react'
import { cn } from '../../lib/cn'
import { useUiStore } from '../../store/uiStore'
import { useAuth } from '../../hooks/useAuth'

const links = [
  { to: '/dashboard', icon: IconLayoutDashboard, label: 'Dashboard' },
  { to: '/diary',     icon: IconBook,             label: 'Diary' },
  { to: '/foods',     icon: IconSearch,            label: 'Foods' },
  { to: '/progress',  icon: IconChartLine,         label: 'Progress' },
  { to: '/profile',   icon: IconUser,              label: 'Profile' },
]

export function Sidebar() {
  const { isDark, toggleDark } = useUiStore()
  const { logout } = useAuth()

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-full w-[48px] flex-col border-r border-warm-border bg-warm-surface md:flex lg:w-[220px]">
      <div className="flex h-16 items-center gap-2 border-b border-warm-border px-3 lg:px-4">
        <IconFlame size={24} className="shrink-0 text-warm-accent" />
        <span className="hidden text-base font-medium text-warm-text lg:block">NutriTrack</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-2">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-2 py-2 text-sm transition-colors',
                isActive
                  ? 'bg-warm-accent/10 text-warm-accent font-medium'
                  : 'text-warm-muted hover:bg-warm-accent/5 hover:text-warm-text',
              )
            }
          >
            <Icon size={20} className="shrink-0" />
            <span className="hidden lg:block">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="flex flex-col gap-1 border-t border-warm-border p-2">
        <button
          onClick={toggleDark}
          className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-warm-muted hover:bg-warm-accent/5 hover:text-warm-text transition-colors"
        >
          {isDark ? <IconSun size={20} className="shrink-0" /> : <IconMoon size={20} className="shrink-0" />}
          <span className="hidden lg:block">{isDark ? 'Light mode' : 'Dark mode'}</span>
        </button>
        <button
          onClick={logout}
          className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-warm-muted hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 transition-colors"
        >
          <IconLogout size={20} className="shrink-0" />
          <span className="hidden lg:block">Log out</span>
        </button>
      </div>
    </aside>
  )
}
