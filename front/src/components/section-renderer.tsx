import Image from "next/image"
import { cn } from "@/lib/utils"
import type { Section } from "@/lib/api"
import type { JSX } from "react"

interface SectionRendererProps {
  sections: Section[]
  className?: string
}

export function SectionRenderer({ sections, className }: SectionRendererProps) {
  const renderSection = (section: Section) => {
    switch (section.type) {
      case "title":
        const TitleTag = section.level as keyof JSX.IntrinsicElements
        return (
          <TitleTag
            key={section.id}
            className={cn(
              "font-semibold text-balance scroll-mt-20",
              section.level === "h1" && "text-3xl md:text-4xl",
              section.level === "h2" && "text-2xl md:text-3xl mt-8 mb-4",
              section.level === "h3" && "text-xl md:text-2xl mt-6 mb-3",
            )}
            id={section.id}
          >
            {section.content}
          </TitleTag>
        )

      case "subtitle":
        return (
          <h4
            key={section.id}
            className="text-lg font-medium text-muted-foreground text-balance mt-4 mb-3"
            id={section.id}
          >
            {section.content}
          </h4>
        )

      case "paragraph":
        return (
          <div
            key={section.id}
            className="prose prose-gray dark:prose-invert max-w-none mb-4 text-pretty leading-relaxed"
            dangerouslySetInnerHTML={{ __html: section.content }}
          />
        )

      case "image":
        return (
          <figure key={section.id} className="my-8">
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image
                src={section.url || "/placeholder.svg"}
                alt={section.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>
            {section.caption && (
              <figcaption className="text-sm text-muted-foreground text-center mt-2 italic">
                {section.caption}
              </figcaption>
            )}
          </figure>
        )

      default:
        return null
    }
  }

  const sortedSections = [...sections].sort((a, b) => a.order - b.order)

  return <div className={cn("space-y-4", className)}>{sortedSections.map(renderSection)}</div>
}
