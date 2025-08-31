"use client"

import { useState } from "react"
import { Bold, Italic, Link, List, ListOrdered } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export function RichTextEditor({ value, onChange, placeholder, className }: RichTextEditorProps) {
  const [isPreview, setIsPreview] = useState(false)

  const insertMarkdown = (before: string, after = "") => {
    const textarea = document.querySelector(`textarea[data-editor="true"]`) as HTMLTextAreaElement
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.substring(start, end)
    const newText = value.substring(0, start) + before + selectedText + after + value.substring(end)

    onChange(newText)

    // Restore cursor position
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + before.length, end + before.length)
    }, 0)
  }

  const formatButtons = [
    {
      icon: Bold,
      label: "Bold",
      action: () => insertMarkdown("**", "**"),
    },
    {
      icon: Italic,
      label: "Italic",
      action: () => insertMarkdown("*", "*"),
    },
    {
      icon: Link,
      label: "Link",
      action: () => insertMarkdown("[", "](url)"),
    },
    {
      icon: List,
      label: "Bullet List",
      action: () => insertMarkdown("- "),
    },
    {
      icon: ListOrdered,
      label: "Numbered List",
      action: () => insertMarkdown("1. "),
    },
  ]

  const renderPreview = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/\[(.*?)\]$$(.*?)$$/g, '<a href="$2" class="text-primary underline">$1</a>')
      .replace(/^- (.+)$/gm, "<li>$1</li>")
      .replace(/^(\d+)\. (.+)$/gm, "<li>$1. $2</li>")
      .replace(/\n/g, "<br>")
  }

  return (
    <div className={cn("border rounded-md", className)}>
      <div className="flex items-center justify-between p-2 border-b bg-muted/50">
        <div className="flex items-center gap-1">
          {formatButtons.map((button) => {
            const Icon = button.icon
            return (
              <Button
                key={button.label}
                variant="ghost"
                size="sm"
                onClick={button.action}
                disabled={isPreview}
                title={button.label}
              >
                <Icon className="h-4 w-4" />
              </Button>
            )
          })}
        </div>
        <div className="flex items-center gap-2">
          <Button variant={!isPreview ? "default" : "ghost"} size="sm" onClick={() => setIsPreview(false)}>
            Write
          </Button>
          <Button variant={isPreview ? "default" : "ghost"} size="sm" onClick={() => setIsPreview(true)}>
            Preview
          </Button>
        </div>
      </div>

      <div className="p-3">
        {isPreview ? (
          <div
            className="min-h-[120px] prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: renderPreview(value) }}
          />
        ) : (
          <Textarea
            data-editor="true"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="min-h-[120px] border-0 p-0 resize-none focus-visible:ring-0"
          />
        )}
      </div>
    </div>
  )
}
