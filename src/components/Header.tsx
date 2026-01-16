import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Header() {
  const nav = useNavigate()
  const userRaw = typeof window !== 'undefined' ? localStorage.getItem('bookxpert_user') : null
  const isLoggedIn = Boolean(userRaw)

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b bg-white">
      <div className="text-lg font-semibold">BookXpert — Employee Dashboard</div>
      <div className="flex items-center gap-4">
        <button
          onClick={() => alert('Profile / settings')}
          className="px-3 py-1 rounded bg-slate-100 hover:bg-slate-200"
        >
          Profile
        </button>
        {isLoggedIn ? (
          <button
            onClick={() => { localStorage.removeItem('bookxpert_user'); nav('/login') }}
            className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600"
          >
            Logout
          </button>
        ) : (
          <button onClick={() => nav('/login')} className="px-3 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700">Login</button>
        )}
      </div>
    </header>
  )
}
