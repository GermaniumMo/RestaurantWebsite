"use client"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  UtensilsCrossed,
  Calendar,
  Users,
  FolderTree,
  Home,
  LogOut,
} from "lucide-react"

const navItems = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/menu-items", icon: UtensilsCrossed, label: "Menu Items" },
  { href: "/admin/reservations", icon: Calendar, label: "Reservations" },
  { href: "/admin/users", icon: Users, label: "Users" },
  { href: "/admin/categories", icon: FolderTree, label: "Categories" },
]

interface AdminLayoutProps {
  children: React.ReactNode
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { user, isAuthenticated, isAdmin, isLoading, logout } = useAuth()

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || !isAdmin)) {
      router.push("/login")
    }
  }, [isLoading, isAuthenticated, isAdmin, router])

  if (isLoading || !isAuthenticated || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark">
        <p className="text-white">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-dark text-white flex-shrink-0">
        <div className="p-6">
          <Link href="/" className="block">
            <h2 className="font-serif text-2xl font-bold text-primary">
              Savoria
            </h2>
            <p className="text-xs text-gray-400">Admin Panel</p>
          </Link>
        </div>

        <nav className="px-4 space-y-1">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg font-serif text-lg transition-colors",
                  isActive
                    ? "bg-primary text-white"
                    : "text-gray-400 hover:bg-primary/20 hover:text-white"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            )
          })}

          <div className="border-t border-gray-700 my-4" />

          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg font-serif text-lg text-gray-400 hover:bg-primary/20 hover:text-white transition-colors"
          >
            <Home className="h-5 w-5" />
            Back to Site
          </Link>

          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-serif text-lg text-gray-400 hover:bg-primary/20 hover:text-white transition-colors"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-secondary min-h-screen">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <p className="text-muted-foreground">
              Welcome back, {user?.name}!
            </p>
            <p className="text-muted-foreground">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          {children}
        </div>
      </main>
    </div>
  )
}
