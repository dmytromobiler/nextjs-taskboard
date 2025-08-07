'use client'
import { useState } from "react"
import { Task } from "@/lib/types"
import { TaskItem } from "@/components/TaskItem"

async function postJSON(url: string, data?: unknown, method = "POST") {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: data ? JSON.stringify(data) : undefined
  })
  if (!res.ok) throw new Error("Request failed")
  return res.json()
}

export default function Client({ initial }: { initial: Task[] }) {
  const [items, setItems] = useState<Task[]>(initial)
  const [title, setTitle] = useState("")

  async function add() {
    if (!title.trim()) return
    const t = await postJSON("/api/tasks", { title })
    setItems([t, ...items])
    setTitle("")
  }

  async function toggle(id: string) {
    const t = await postJSON("/api/tasks", { id }, "PATCH")
    setItems(items.map(x => x.id === id ? t : x))
  }

  async function remove(id: string) {
    await postJSON("/api/tasks", { id }, "DELETE")
    setItems(items.filter(x => x.id !== id))
  }

  return (
    <section className="max-w-xl">
      <h1 className="text-2xl font-semibold mb-4">Tasks</h1>
      <div className="flex gap-2 mb-4">
        <input
          className="border rounded px-3 py-2 flex-1"
          placeholder="Add a task"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <button className="px-3 py-2 rounded bg-gray-900 text-white" onClick={add}>add</button>
      </div>
      <ul>
        {items.map(t => (
          <TaskItem key={t.id} task={t} onToggle={toggle} onRemove={remove} />
        ))}
      </ul>
    </section>
  )
}
