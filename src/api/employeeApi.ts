export type Employee = {
  id: string
  name: string
  email: string
  active: boolean
  role?: string
}

const STORAGE_KEY = 'bookxpert_employees_v1'

function load(): Employee[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    const seed: Employee[] = [
      { id: '1', name: 'Alice Johnson', email: 'alice@example.com', active: true, role: 'Manager' },
      { id: '2', name: 'Bob Smith', email: 'bob@example.com', active: false, role: 'Clerk' },
    ]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed))
    return seed
  }
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function save(list: Employee[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

export async function getAll(): Promise<Employee[]> {
  await new Promise((r) => setTimeout(r, 350))
  return load()
}

export async function createEmployee(payload: Omit<Employee, 'id'>): Promise<Employee> {
  await new Promise((r) => setTimeout(r, 350))
  const list = load()
  const id = Date.now().toString()
  const record: Employee = { id, ...payload }
  list.unshift(record)
  save(list)
  return record
}

export async function updateEmployee(id: string, patch: Partial<Employee>): Promise<Employee | null> {
  await new Promise((r) => setTimeout(r, 300))
  const list = load()
  const idx = list.findIndex((e) => e.id === id)
  if (idx === -1) return null
  list[idx] = { ...list[idx], ...patch }
  save(list)
  return list[idx]
}

export async function deleteEmployee(id: string): Promise<boolean> {
  await new Promise((r) => setTimeout(r, 250))
  let list = load()
  const before = list.length
  list = list.filter((e) => e.id !== id)
  save(list)
  return list.length < before
}
