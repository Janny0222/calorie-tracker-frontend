import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IconFlame } from '@tabler/icons-react'
import { useAuth } from '../hooks/useAuth'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card } from '../components/ui/Card'

type Tab = 'login' | 'signup'

export function AuthPage() {
  const [tab, setTab] = useState<Tab>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const { login, signup, isAuthenticated } = useAuth()

  if (isAuthenticated) {
    navigate('/dashboard', { replace: true })
    return null
  }

  const error = login.error?.message ?? signup.error?.message ?? null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (tab === 'login') {
      await login.mutateAsync({ email, password })
    } else {
      await signup.mutateAsync({ name, email, password })
    }
    navigate('/dashboard', { replace: true })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-warm-bg px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <IconFlame size={32} className="text-warm-accent" />
            <span className="text-2xl font-medium text-warm-text">NutriTrack</span>
          </div>
          <p className="text-sm text-warm-muted">Track what you eat, reach your goals</p>
        </div>

        <Card>
          <div className="mb-6 flex rounded-lg border border-warm-border">
            {(['login', 'signup'] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors capitalize ${
                  tab === t
                    ? 'bg-warm-accent text-white'
                    : 'text-warm-muted hover:text-warm-text'
                }`}
              >
                {t === 'login' ? 'Log in' : 'Sign up'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {tab === 'signup' && (
              <Input
                label="Name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Jan Michael"
              />
            )}
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
            />

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
                {error}
              </p>
            )}

            <Button
              type="submit"
              loading={login.isPending || signup.isPending}
              className="w-full"
            >
              {tab === 'login' ? 'Log in' : 'Create account'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
