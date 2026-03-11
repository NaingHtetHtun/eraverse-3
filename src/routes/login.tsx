import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { toast } from 'sonner'
import * as React from 'react'
import { useAuthStore } from '../store/auth'

export const Route = createFileRoute('/login')({
  component: Login,
})

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const login = useAuthStore((state) => state.login)
  const navigate = useNavigate()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Simulate simple login
    if (username === 'admin' && password === 'internet') {
      login({ username }, 'fake-jwt-token')
      toast.success('Logged in successfully!')
      // In a real app we might redirect to a dashboard like /categories
      navigate({ to: '/' })
    } else {
      toast.error('Invalid credentials')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-card p-8 shadow-xl">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-foreground">Sign in to your account</h2>
          <p className="text-muted-foreground mt-2">Use admin / internet to login</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground font-medium" htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                required
                className="block w-full mt-1 rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-ring sm:text-sm"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground font-medium" htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                required
                className="block w-full mt-1 rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-ring sm:text-sm"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-lg border border-transparent bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
            >
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
