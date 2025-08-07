import { listTasks } from "@/lib/store"
import Client from "./view"

export const dynamic = "force-dynamic"

export default async function TasksPage() {
  const tasks = listTasks()
  return <Client initial={tasks} />
}
