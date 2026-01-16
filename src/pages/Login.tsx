import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const nav = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    // simulate auth delay
    await new Promise((r) => setTimeout(r, 700))
    // naive check: require non-empty email/password
    if (!email.trim() || !password) {
      setError('Please provide email and password')
      setLoading(false)
      return
    }
    // set a simple localStorage flag to indicate the user is signed in
    localStorage.setItem('bookxpert_user', JSON.stringify({ email: email.trim() }))
    setLoading(false)
    nav('/', { replace: true })
  }

  return (
    <div className="max-w-md mx-auto mt-20">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Sign in</h2>
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="block text-sm text-slate-700">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm text-slate-700">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
          </div>
          {error && <div className="text-sm text-red-600">{error}</div>}
          <div className="flex items-center justify-between">
            <button type="submit" disabled={loading} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded">
              {loading ? 'Please wait...' : 'Sign in'}
            </button>
            <button type="button" onClick={() => { setEmail('admin@bookxpert.local'); setPassword('admin123') }} className="px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded">
              Fill admin
            </button>
          </div>
        </form>

        <div className="mt-4 text-sm text-slate-600">
          <div className="font-medium">Admin hint</div>
          <div>Email: <span className="font-mono">admin@bookxpert.local</span></div>
          <div>Password: <span className="font-mono">admin123</span></div>
        </div>
      </div>
    </div>
  )
}
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, AdminCredentials } from '../auth'
import LoadingOverlay from '../components/LoadingOverlay'

export default function Login() {
  const { login, loading } = useAuth()
  const [email, setEmail] = useState(AdminCredentials.email)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const nav = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const ok = await login(email.trim(), password)
    if (ok) {
      nav('/', { replace: true })
    } else {
      setError('Invalid credentials — check the admin hint below.')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20">
      {loading && <LoadingOverlay message="Please wait while loading..." />}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Sign in to BookXpert</h2>
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="block text-sm text-slate-700">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm text-slate-700">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
          </div>
          {error && <div className="text-sm text-red-600">{error}</div>}
          <div className="flex items-center justify-between">
            <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded">Sign in</button>
            <button type="button" onClick={() => { setEmail(AdminCredentials.email); setPassword(AdminCredentials.password) }} className="px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded">Fill admin</button>
          </div>
        </form>

        <div className="mt-4 text-sm text-slate-600">
          <div className="font-medium">Admin login (hint)</div>
          <div>Email: <span className="font-mono">{AdminCredentials.email}</span></div>
          <div>Password: <span className="font-mono">{AdminCredentials.password}</span></div>
        </div>
      </div>
    </div>
  )
}
