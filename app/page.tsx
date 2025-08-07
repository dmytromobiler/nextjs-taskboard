import Link from "next/link"

export default function Page() {
  return (
    <section className="prose">
      <h1>Welcome</h1>
      <p>This is a real looking Next app scaffold with a tiny tasks feature.</p>
      <ul>
        <li>App Router, TypeScript, Tailwind, ESLint, Prettier</li>
        <li>API route with in memory store</li>
        <li>Vitest for unit tests</li>
      </ul>
      <p>
        Go to the <Link href="/tasks">tasks page</Link> to try it.
      </p>
    </section>
  )
}
