import { Sidebar } from './Sidebar'
import { BottomNav } from './BottomNav'

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-warm-bg">
      <Sidebar />
      <main className="ml-0 pb-16 md:ml-[48px] md:pb-0 lg:ml-[220px]">
        <div className="mx-auto max-w-3xl px-4 py-6">
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
