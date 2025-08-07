'use client'
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export default function Header() {
  const pathname = usePathname()
  const link = (href: string, label: string) => (
    <Link
      key={href}
      href={href}
      className={cn(
        "px-3 py-2 rounded-md text-sm font-medium",
        pathname === href ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-100"
      )}
    >
      {label}
    </Link>
  )

  return (
    <header className="border-b">
      <div className="mx-auto max-w-5xl px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold">Acme Tasks</Link>
        <nav className="space-x-2">
          {link("/", "Home")}
          {link("/tasks", "Tasks")}
        </nav>
      </div>
    </header>
  )
}
