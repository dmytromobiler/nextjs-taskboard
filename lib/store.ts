import { Task } from "./types"

// Simple in memory store for demo
const store: { tasks: Task[] } = {
  tasks: [
    {
      id: "t-1",
      title: "Read design brief",
      done: true,
      createdAt: Date.now() - 86400000,
      updatedAt: Date.now() - 86300000
    },
    {
      id: "t-2",
      title: "Build first screen",
      done: false,
      createdAt: Date.now() - 3600000,
      updatedAt: Date.now() - 3500000
    }
  ]
}

function now() {
  return Date.now()
}

export function listTasks(): Task[] {
  return store.tasks.sort((a, b) => b.createdAt - a.createdAt)
}

export function createTask(title: string): Task {
  const t: Task = {
    id: `t-${Math.random().toString(36).slice(2, 8)}`,
    title,
    done: false,
    createdAt: now(),
    updatedAt: now()
  }
  store.tasks.push(t)
  return t
}

export function toggleTask(id: string): Task | undefined {
  const t = store.tasks.find(x => x.id === id)
  if (!t) return undefined
  t.done = !t.done
  t.updatedAt = now()
  return t
}

export function removeTask(id: string): boolean {
  const idx = store.tasks.findIndex(x => x.id === id)
  if (idx === -1) return false
  store.tasks.splice(idx, 1)
  return true
}
