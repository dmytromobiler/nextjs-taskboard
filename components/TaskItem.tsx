'use client'
import { Task } from "@/lib/types"
import { useTransition } from "react"

export function TaskItem({ task, onToggle, onRemove }: {
  task: Task
  onToggle: (id: string) => Promise<void> | void
  onRemove: (id: string) => Promise<void> | void
}) {
  const [isPending, startTransition] = useTransition()
  return (
    <li className="flex items-center gap-3 py-2">
      <input
        aria-label="done"
        className="h-4 w-4"
        type="checkbox"
        checked={task.done}
        onChange={() => startTransition(() => onToggle(task.id))}
      />
      <span className={task.done ? "line-through text-gray-400" : ""}>{task.title}</span>
      <button
        className="ml-auto text-sm text-red-600"
        onClick={() => startTransition(() => onRemove(task.id))}
        disabled={isPending}
      >
        remove
      </button>
    </li>
  )
}
