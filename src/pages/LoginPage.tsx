import { Button } from '@/components/common/Button'
import { Card } from '@/components/common/Card'
import { Input } from '@/components/common/Input'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { FiLock, FiMail } from 'react-icons/fi'

export function LoginPage(): React.ReactElement {
  const { session, executeLogin } = useAuth()
  const [email, setEmail] = useState('admin@northwind.example')
  const [password, setPassword] = useState('demo1234')
  const [error, setError] = useState<string | undefined>(undefined)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (session) {
    return <Navigate to={ROUTES.dashboard} replace />
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault()
    setError(undefined)
    setIsSubmitting(true)
    try {
      await executeLogin({ email, password })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.35),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(139,92,246,0.22),_transparent_55%)]" />
      <div className="relative w-full max-w-md">
        <div className="mb-6 text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-200/90">
            Enterprise usage monitoring
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight">Sign in to continue</h1>
          <p className="mt-2 text-sm text-slate-300">
            Mock authentication for this frontend assignment. Use any valid email and a
            password with 6+ characters.
          </p>
        </div>

        <Card className="border-slate-200/70 bg-white/95 shadow-xl shadow-slate-950/30">
          <form className="space-y-4" onSubmit={(event) => void handleSubmit(event)}>
            <Input
              label="Work email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <Input
              label="Password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              hint="Minimum 6 characters."
            />
            {error ? (
              <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
                {error}
              </p>
            ) : null}
            <Button
              type="submit"
              className="w-full"
              isLoading={isSubmitting}
              leftIcon={<FiMail aria-hidden />}
            >
              Sign in
            </Button>
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
              <FiLock aria-hidden />
              Tokens are stored in localStorage for session simulation only.
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}
