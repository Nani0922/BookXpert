import React from 'react'
import { Employee } from '../api/employeeApi'

export default function EmployeeList({ items, onEdit, onDelete }: { items: Employee[]; onEdit: (e: Employee) => void; onDelete: (id: string) => void }) {
  if (!items.length) return <div className="text-slate-500">No employees found</div>
  return (
    <div className="space-y-2">
      {items.map((e) => (
        <div key={e.id} className="bg-white p-3 rounded shadow-sm flex items-center justify-between">
          <div>
            <div className="font-medium">{e.name}</div>
            <div className="text-sm text-slate-500">{e.email} • {e.role}</div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded text-sm ${e.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>{e.active ? 'Active' : 'Inactive'}</span>
            <button onClick={() => onEdit(e)} className="px-3 py-1 border rounded">Edit</button>
            <button onClick={() => onDelete(e.id)} className="px-3 py-1 border rounded text-red-600">Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}
