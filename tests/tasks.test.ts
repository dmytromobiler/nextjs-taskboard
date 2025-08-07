import { describe, it, expect } from "vitest"
import { listTasks, createTask, toggleTask, removeTask } from "../lib/store"

describe("store", () => {
  it("creates then toggles then removes", () => {
    const before = listTasks().length
    const t = createTask("demo")
    expect(listTasks().length).toBe(before + 1)
    const toggled = toggleTask(t.id)
    expect(toggled?.done).toBe(true)
    const ok = removeTask(t.id)
    expect(ok).toBe(true)
  })
})
