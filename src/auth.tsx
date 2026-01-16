import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'

export function isLoggedIn() {
  if (typeof window === 'undefined') return false
  return Boolean(localStorage.getItem('bookxpert_user'))
}

export function RequireAuth({ children }: { children: JSX.Element }) {
  const location = useLocation()
  if (isLoggedIn()) return children
  // Redirect to login, preserve the attempted URL in state
  return <Navigate to="/login" state={{ from: location }} replace />
}

export default null as any
import React, { createContext, useContext, useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

type User = { email: string }

type AuthContextType = {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => Promise<void>
}

const AdminCredentials = { email: 'admin@bookxpert.local', password: 'admin123' }
const AUTH_KEY = 'bookxpert_auth_v1'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem(AUTH_KEY)
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        setUser(parsed)
      } catch {}
    }
  }, [])

  const login = async (email: string, password: string) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    const ok = email === AdminCredentials.email && password === AdminCredentials.password
    if (ok) {
      const u = { email }
      localStorage.setItem(AUTH_KEY, JSON.stringify(u))
      setUser(u)
    }
    setLoading(false)
    return ok
  }

  const logout = async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 500))
    localStorage.removeItem(AUTH_KEY)
    setUser(null)
    setLoading(false)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

// A small helper to protect routes
export function RequireAuth({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth()
  if (loading) return null
  if (!user) return <Navigate to="/login" replace />
  return children
}

export { AdminCredentials }
