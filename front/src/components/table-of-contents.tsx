"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import type { Section } from "@/lib/api"

interface TableOfContentsProps {
  sections: Section[]
  className?: string
}

interface TocItem {
  id: string
  title: string
  level: "h1" | "h2" | "h3"
}

export function TableOfContents({ sections, className }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("")

  // Extract headings from sections
  const tocItems: TocItem[] = sections
    .filter((section) => section.type === "title" || section.type === "subtitle")
    .map((section) => ({
      id: section.id,
      title: section.content,
      level: section.type === "title" ? (section as any).level || "h2" : "h3",
    }))
    .sort((a, b) => {
      const sectionA = sections.find((s) => s.id === a.id)
      const sectionB = sections.find((s) => s.id === b.id)
      return (sectionA?.order || 0) - (sectionB?.order || 0)
    })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: "-20% 0% -35% 0%" },
    )

    tocItems.forEach((item) => {
      const element = document.getElementById(item.id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [tocItems])

  if (tocItems.length === 0) return null

  return (
    <nav className={cn("space-y-2", className)} aria-label="Table of contents">
      <h4 className="font-semibold text-sm text-foreground mb-3">Table of Contents</h4>
      <ul className="space-y-2 text-sm">
        {tocItems.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={cn(
                "block py-1 text-muted-foreground hover:text-foreground transition-colors",
                item.level === "h1" && "font-medium",
                item.level === "h2" && "pl-0",
                item.level === "h3" && "pl-4 text-xs",
                activeId === item.id && "text-primary font-medium",
              )}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
