"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { FileText, Plus, Settings, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  {
    title: "All Posts",
    href: "/admin/posts",
    icon: FileText,
  },
  {
    title: "New Post",
    href: "/admin/posts/new",
    icon: Plus,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
]

export function AdminNav() {
  const pathname = usePathname()

  return (
    <nav className="space-y-2">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href || (item.href === "/admin/posts" && pathname.startsWith("/admin/posts"))

        return (
          <Link key={item.href} href={item.href}>
            <Button
              variant={isActive ? "default" : "ghost"}
              className={cn("w-full justify-start", isActive && "bg-primary text-primary-foreground")}
            >
              <Icon className="mr-2 h-4 w-4" />
              {item.title}
            </Button>
          </Link>
        )
      })}

      <div className="pt-4 border-t">
        <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </nav>
  )
}
