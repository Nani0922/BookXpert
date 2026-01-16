import React, { useEffect, useState } from 'react'
import { Employee, getAll, createEmployee, updateEmployee, deleteEmployee } from '../api/employeeApi'
import EmployeeList from '../components/EmployeeList'
import EmployeeForm from '../components/EmployeeForm'

export default function Employees() {
  const [items, setItems] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Employee | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<'all'|'active'|'inactive'>('all')

  const load = async () => {
    setLoading(true)
    const list = await getAll()
    setItems(list)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const handleSave = async (payload: Employee) => {
    if (editing) {
      const updated = await updateEmployee(editing.id, payload)
      if (updated) setItems((s) => s.map((it) => (it.id === updated.id ? updated : it)))
    } else {
      const created = await createEmployee({ name: payload.name, email: payload.email, role: payload.role, active: payload.active })
      setItems((s) => [created, ...s])
    }
    setShowForm(false)
    setEditing(null)
  }

  const handleEdit = (e: Employee) => { setEditing(e); setShowForm(true) }
  const handleDelete = async (id: string) => {
    if (!confirm('Delete this employee?')) return
    const ok = await deleteEmployee(id)
    if (ok) setItems((s) => s.filter((x) => x.id !== id))
  }

  const filtered = items.filter((i) => {
    if (filter === 'active' && !i.active) return false
    if (filter === 'inactive' && i.active) return false
    if (query && !(`${i.name} ${i.email} ${i.role ?? ''}`.toLowerCase().includes(query.toLowerCase()))) return false
    return true
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Employees</h1>
        <div className="flex items-center gap-2">
          <input placeholder="Search by name, email, role" value={query} onChange={(e) => setQuery(e.target.value)} className="border rounded px-3 py-2" />
          <select value={filter} onChange={(e) => setFilter(e.target.value as any)} className="border rounded px-3 py-2">
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <button onClick={() => { setShowForm(true); setEditing(null) }} className="px-3 py-2 bg-indigo-600 text-white rounded">Add employee</button>
        </div>
      </div>

      {showForm && (
        <EmployeeForm initial={editing ?? undefined} onCancel={() => { setShowForm(false); setEditing(null) }} onSaved={handleSave} />
      )}

      <div>
        {loading ? (
          <div className="space-y-2">
            <div className="skeleton h-12" />
            <div className="skeleton h-12" />
            <div className="skeleton h-12" />
          </div>
        ) : (
          <EmployeeList items={filtered} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </div>
    </div>
  )
}
