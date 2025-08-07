import { NextRequest, NextResponse } from "next/server"
import { createTask, listTasks, removeTask, toggleTask } from "@/lib/store"
import { z } from "zod"

export async function GET() {
  return NextResponse.json(listTasks())
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const schema = z.object({ title: z.string().min(1).max(200) })
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 })
  const task = createTask(parsed.data.title)
  return NextResponse.json(task, { status: 201 })
}

export async function PATCH(req: NextRequest) {
  const body = await req.json()
  const schema = z.object({ id: z.string() })
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 })
  const task = toggleTask(parsed.data.id)
  if (!task) return NextResponse.json({ error: "not found" }, { status: 404 })
  return NextResponse.json(task)
}

export async function DELETE(req: NextRequest) {
  const body = await req.json()
  const schema = z.object({ id: z.string() })
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 })
  const ok = removeTask(parsed.data.id)
  if (!ok) return NextResponse.json({ error: "not found" }, { status: 404 })
  return NextResponse.json({ ok: true })
}
