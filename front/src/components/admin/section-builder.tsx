"use client"

import { useState } from "react"
import { DragDropContext, Droppable, Draggable, type DropResult } from "@hello-pangea/dnd"
import { Plus, GripVertical, Trash2, Type, Heading, ImageIcon, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { RichTextEditor } from "./rich-text-editor"
import type { Section, SectionType } from "@/lib/api"

interface SectionBuilderProps {
  sections: Section[]
  onChange: (sections: Section[]) => void
}

const sectionTypes = [
  { type: "title" as SectionType, label: "Title", icon: Heading },
  { type: "subtitle" as SectionType, label: "Subtitle", icon: Type },
  { type: "paragraph" as SectionType, label: "Paragraph", icon: FileText },
  { type: "image" as SectionType, label: "Image", icon: ImageIcon },
]

export function SectionBuilder({ sections, onChange }: SectionBuilderProps) {
  const [draggedItem, setDraggedItem] = useState<string | null>(null)

  const addSection = (type: SectionType) => {
    const newSection: Section = {
      id: `section-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      order: sections.length,
      content: type === "image" ? "" : "New " + type,
      ...(type === "title" && { level: "h2" as const }),
      ...(type === "image" && { url: "", alt: "" }),
    } as Section

    onChange([...sections, newSection])
  }

  const updateSection = (id: string, updates: Partial<Section>) => {
    onChange(sections.map((section) => (section.id === id ? { ...section, ...updates } : section)))
  }

  const removeSection = (id: string) => {
    onChange(sections.filter((section) => section.id !== id))
  }

  const handleDragEnd = (result: DropResult) => {
    setDraggedItem(null)

    if (!result.destination) return

    const items = Array.from(sections)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)

    // Update order values
    const updatedItems = items.map((item, index) => ({
      ...item,
      order: index,
    }))

    onChange(updatedItems)
  }

  const renderSectionEditor = (section: Section) => {
    switch (section.type) {
      case "title":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor={`title-${section.id}`}>Title Text</Label>
                <Input
                  id={`title-${section.id}`}
                  value={section.content}
                  onChange={(e) => updateSection(section.id, { content: e.target.value })}
                  placeholder="Enter title text"
                />
              </div>
              <div>
                <Label htmlFor={`level-${section.id}`}>Heading Level</Label>
                <Select
                  value={(section as any).level || "h2"}
                  onValueChange={(value) => updateSection(section.id, { level: value as "h1" | "h2" | "h3" })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="h1">H1 - Main Title</SelectItem>
                    <SelectItem value="h2">H2 - Section Title</SelectItem>
                    <SelectItem value="h3">H3 - Subsection</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )

      case "subtitle":
        return (
          <div>
            <Label htmlFor={`subtitle-${section.id}`}>Subtitle Text</Label>
            <Input
              id={`subtitle-${section.id}`}
              value={section.content}
              onChange={(e) => updateSection(section.id, { content: e.target.value })}
              placeholder="Enter subtitle text"
            />
          </div>
        )

      case "paragraph":
        return (
          <div>
            <Label htmlFor={`paragraph-${section.id}`}>Content</Label>
            <RichTextEditor
              value={section.content}
              onChange={(content) => updateSection(section.id, { content })}
              placeholder="Write your paragraph content here..."
            />
          </div>
        )

      case "image":
        const imageSection = section as any
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor={`image-url-${section.id}`}>Image URL</Label>
              <Input
                id={`image-url-${section.id}`}
                value={imageSection.url || ""}
                onChange={(e) => updateSection(section.id, { url: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div>
              <Label htmlFor={`image-alt-${section.id}`}>Alt Text</Label>
              <Input
                id={`image-alt-${section.id}`}
                value={imageSection.alt || ""}
                onChange={(e) => updateSection(section.id, { alt: e.target.value })}
                placeholder="Describe the image for accessibility"
              />
            </div>
            <div>
              <Label htmlFor={`image-caption-${section.id}`}>Caption (Optional)</Label>
              <Input
                id={`image-caption-${section.id}`}
                value={imageSection.caption || ""}
                onChange={(e) => updateSection(section.id, { caption: e.target.value })}
                placeholder="Image caption"
              />
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const sortedSections = [...sections].sort((a, b) => a.order - b.order)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Content Sections</h3>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Section
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {sectionTypes.map((sectionType) => {
              const Icon = sectionType.icon
              return (
                <DropdownMenuItem key={sectionType.type} onClick={() => addSection(sectionType.type)}>
                  <Icon className="mr-2 h-4 w-4" />
                  {sectionType.label}
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <DragDropContext onDragEnd={handleDragEnd} onDragStart={(start) => setDraggedItem(start.draggableId)}>
        <Droppable droppableId="sections">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
              {sortedSections.map((section, index) => (
                <Draggable key={section.id} draggableId={section.id} index={index}>
                  {(provided, snapshot) => (
                    <Card
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={`${snapshot.isDragging ? "shadow-lg" : ""} ${
                        draggedItem === section.id ? "opacity-50" : ""
                      }`}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-sm font-medium flex items-center gap-2">
                            <div {...provided.dragHandleProps} className="cursor-grab">
                              <GripVertical className="h-4 w-4 text-muted-foreground" />
                            </div>
                            {sectionTypes.find((t) => t.type === section.type)?.label} #{index + 1}
                          </CardTitle>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeSection(section.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent>{renderSectionEditor(section)}</CardContent>
                    </Card>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {sections.length === 0 && (
        <div className="text-center py-12 border-2 border-dashed border-muted rounded-lg">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">No content sections</h3>
          <p className="text-sm text-muted-foreground mb-4">Add sections to build your blog post content.</p>
        </div>
      )}
    </div>
  )
}
