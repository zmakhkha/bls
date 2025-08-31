"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const tags = [
  { name: "Pregnancy", slug: "pregnancy", count: 12 },
  { name: "Postpartum", slug: "postpartum", count: 8 },
  { name: "Newborn", slug: "newborn", count: 15 },
  { name: "Nutrition", slug: "nutrition", count: 10 },
  { name: "Mental Health", slug: "mental-health", count: 6 },
  { name: "Baby Care", slug: "baby-care", count: 9 },
  { name: "Breastfeeding", slug: "breastfeeding", count: 7 },
  { name: "Sleep", slug: "sleep", count: 11 },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r bg-sidebar/50 p-6">
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-sidebar-foreground mb-4">Topics</h2>
          <nav className="space-y-2">
            {tags.map((tag) => (
              <Link
                key={tag.slug}
                href={`/?tag=${tag.slug}`}
                className={cn(
                  "flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  pathname === `/?tag=${tag.slug}`
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground",
                )}
              >
                <span>{tag.name}</span>
                <span className="text-xs text-muted-foreground">{tag.count}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="pt-4 border-t border-sidebar-border">
          <Link
            href="/admin"
            className="flex items-center rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            Admin Panel
          </Link>
        </div>
      </div>
    </aside>
  )
}
