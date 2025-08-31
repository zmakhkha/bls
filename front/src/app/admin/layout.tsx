import type React from "react"
import { AdminNav } from "@/components/admin/admin-nav"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b">
        <div className="container flex h-16 items-center px-4">
          <h1 className="text-xl font-semibold">Admin Dashboard</h1>
        </div>
      </div>

      <div className="container grid grid-cols-1 md:grid-cols-4 gap-6 px-4 py-6">
        <aside className="md:col-span-1">
          <div className="sticky top-6">
            <AdminNav />
          </div>
        </aside>

        <main className="md:col-span-3">{children}</main>
      </div>
    </div>
  )
}
