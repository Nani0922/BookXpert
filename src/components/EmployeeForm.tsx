import React, { useState, useEffect } from 'react'
import { Employee } from '../api/employeeApi'

export default function EmployeeForm({
  initial,
  onCancel,
  onSaved,
}: {
  initial?: Partial<Employee>
  onCancel: () => void
  onSaved: (e: Employee) => void
}) {
  const [name, setName] = useState(initial?.name ?? '')
  const [email, setEmail] = useState(initial?.email ?? '')
  const [role, setRole] = useState(initial?.role ?? '')
  const [active, setActive] = useState(initial?.active ?? true)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setName(initial?.name ?? '')
    setEmail(initial?.email ?? '')
    setRole(initial?.role ?? '')
    setActive(initial?.active ?? true)
  }, [initial])

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setLoading(true)
        // hand back data to parent which will call API
        setTimeout(() => {
          setLoading(false)
          onSaved({ id: initial?.id ?? Date.now().toString(), name, email, role, active })
        }, 400)
      }}
      className="bg-white p-4 rounded shadow"
    >
      <div className="grid gap-3">
        <label>
          <div className="text-sm text-slate-600">Name</div>
          <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </label>
        <label>
          <div className="text-sm text-slate-600">Email</div>
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </label>
        <label>
          <div className="text-sm text-slate-600">Role</div>
          <input value={role} onChange={(e) => setRole(e.target.value)} className="mt-1 w-full border rounded px-3 py-2" />
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
          <span className="text-sm text-slate-700">Active</span>
        </label>
        <div className="flex gap-2">
          <button disabled={loading} className="px-4 py-2 bg-indigo-600 text-white rounded">{loading ? 'Saving...' : 'Save'}</button>
          <button type="button" onClick={onCancel} className="px-4 py-2 border rounded">Cancel</button>
        </div>
      </div>
    </form>
  )
}
