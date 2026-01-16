import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import { getAll } from '../api/employeeApi'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [active, setActive] = useState(0)
  const [inactive, setInactive] = useState(0)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    getAll().then((list) => {
      if (!mounted) return
      setTotal(list.length)
      setActive(list.filter((l) => l.active).length)
      setInactive(list.filter((l) => !l.active).length)
      setLoading(false)
    })
    return () => { mounted = false }
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <Link to="/employees" className="px-3 py-2 bg-indigo-600 text-white rounded">Go to Employees</Link>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card title="Total employees" value={loading ? <div className="skeleton h-8 w-24" /> : total} />
        <Card title="Active" value={loading ? <div className="skeleton h-8 w-24" /> : active} />
        <Card title="Inactive" value={loading ? <div className="skeleton h-8 w-24" /> : inactive} />
      </div>

      <section className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Quick actions</h2>
        <p className="text-sm text-slate-600">Go to Employees page to add, edit, delete, search & filter.</p>
      </section>
    </div>
  )
}
