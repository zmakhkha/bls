import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Pagination as PaginationType } from "@/lib/api"

interface PaginationProps {
  pagination: PaginationType
  baseUrl: string
  searchParams?: Record<string, string>
}

export function Pagination({ pagination, baseUrl, searchParams = {} }: PaginationProps) {
  const { page, totalPages } = pagination

  if (totalPages <= 1) return null

  const createUrl = (pageNum: number) => {
    const params = new URLSearchParams(searchParams)
    if (pageNum > 1) {
      params.set("page", pageNum.toString())
    } else {
      params.delete("page")
    }
    const queryString = params.toString()
    return `${baseUrl}${queryString ? `?${queryString}` : ""}`
  }

  const getVisiblePages = () => {
    const delta = 2
    const range = []
    const rangeWithDots = []

    for (let i = Math.max(2, page - delta); i <= Math.min(totalPages - 1, page + delta); i++) {
      range.push(i)
    }

    if (page - delta > 2) {
      rangeWithDots.push(1, "...")
    } else {
      rangeWithDots.push(1)
    }

    rangeWithDots.push(...range)

    if (page + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages)
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages)
    }

    return rangeWithDots
  }

  return (
    <nav className="flex items-center justify-center space-x-2" aria-label="Pagination">
      <Button
        variant="outline"
        size="sm"
        asChild
        disabled={page <= 1}
        className={cn(page <= 1 && "pointer-events-none opacity-50")}
      >
        <Link href={createUrl(page - 1)} aria-label="Previous page">
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Link>
      </Button>

      <div className="flex items-center space-x-1">
        {getVisiblePages().map((pageNum, index) => {
          if (pageNum === "...") {
            return (
              <span key={`dots-${index}`} className="px-3 py-2 text-sm text-muted-foreground">
                ...
              </span>
            )
          }

          const isCurrentPage = pageNum === page

          return (
            <Button
              key={pageNum}
              variant={isCurrentPage ? "default" : "outline"}
              size="sm"
              asChild
              className={cn("min-w-[2.5rem]", isCurrentPage && "pointer-events-none")}
            >
              <Link href={createUrl(pageNum as number)} aria-label={`Page ${pageNum}`}>
                {pageNum}
              </Link>
            </Button>
          )
        })}
      </div>

      <Button
        variant="outline"
        size="sm"
        asChild
        disabled={page >= totalPages}
        className={cn(page >= totalPages && "pointer-events-none opacity-50")}
      >
        <Link href={createUrl(page + 1)} aria-label="Next page">
          Next
          <ChevronRight className="h-4 w-4" />
        </Link>
      </Button>
    </nav>
  )
}
