import React from 'react'
import { NavLink } from 'react-router-dom'

const NavItem = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `block px-4 py-2 rounded-md ${isActive ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}`
    }
  >
    {children}
  </NavLink>
)

export default function Sidebar() {
  return (
    <aside className="w-64 border-r bg-white min-h-screen p-4">
      <div className="text-2xl font-bold mb-6">BookXpert</div>
      <nav className="flex flex-col gap-2">
        <NavItem to="/">Dashboard</NavItem>
        <NavItem to="/employees">Employees</NavItem>
      </nav>
    </aside>
  )
}
