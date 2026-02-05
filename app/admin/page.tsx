"use client"

import Link from "next/link"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatDate, formatTime, getStatusColor } from "@/lib/utils"
import { Plus, Clock, UserPlus, FolderPlus } from "lucide-react"
import type { Reservation, User } from "@/lib/api"

// Sample data (would come from Laravel API)
const stats = {
  total_users: 156,
  total_reservations: 342,
  total_menu_items: 39,
  pending_reservations: 12,
  todays_reservations: 8,
  featured_items: 6,
}

const recentReservations: Reservation[] = [
  {
    id: 1,
    user_id: 1,
    name: "John Smith",
    email: "john@example.com",
    reservation_date: "2026-02-06",
    reservation_time: "19:00",
    number_of_guests: 4,
    status: "pending",
    created_at: "2026-02-05T10:30:00Z",
    updated_at: "2026-02-05T10:30:00Z",
  },
  {
    id: 2,
    user_id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    reservation_date: "2026-02-06",
    reservation_time: "20:00",
    number_of_guests: 2,
    status: "confirmed",
    created_at: "2026-02-04T14:00:00Z",
    updated_at: "2026-02-04T14:00:00Z",
  },
  {
    id: 3,
    user_id: 3,
    name: "Michael Brown",
    email: "michael@example.com",
    reservation_date: "2026-02-07",
    reservation_time: "18:30",
    number_of_guests: 6,
    status: "pending",
    created_at: "2026-02-03T16:00:00Z",
    updated_at: "2026-02-03T16:00:00Z",
  },
]

const recentUsers: User[] = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    role: "user",
    created_at: "2026-02-05T10:30:00Z",
    updated_at: "2026-02-05T10:30:00Z",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "user",
    created_at: "2026-02-04T14:00:00Z",
    updated_at: "2026-02-04T14:00:00Z",
  },
  {
    id: 3,
    name: "Admin User",
    email: "admin@savoria.com",
    role: "admin",
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
]

export default function AdminDashboardPage() {
  return (
    <AdminLayout>
      <h1 className="font-serif text-4xl font-bold mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-6">
            <p className="font-serif text-4xl font-bold text-primary">
              {stats.total_users}
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wide mt-1">
              Total Users
            </p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-6">
            <p className="font-serif text-4xl font-bold text-primary">
              {stats.total_reservations}
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wide mt-1">
              Total Reservations
            </p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-6">
            <p className="font-serif text-4xl font-bold text-primary">
              {stats.total_menu_items}
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wide mt-1">
              Menu Items
            </p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-6">
            <p className="font-serif text-4xl font-bold text-primary">
              {stats.pending_reservations}
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wide mt-1">
              Pending Reservations
            </p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-6">
            <p className="font-serif text-4xl font-bold text-primary">
              {stats.todays_reservations}
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wide mt-1">
              Today&apos;s Reservations
            </p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-6">
            <p className="font-serif text-4xl font-bold text-primary">
              {stats.featured_items}
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wide mt-1">
              Featured Items
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="font-serif">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/admin/menu-items/new" className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add Menu Item
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <Link
                href="/admin/reservations?status=pending"
                className="flex items-center gap-2"
              >
                <Clock className="h-4 w-4" />
                Pending Reservations
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/admin/users/new" className="flex items-center gap-2">
                <UserPlus className="h-4 w-4" />
                Add User
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/admin/categories/new" className="flex items-center gap-2">
                <FolderPlus className="h-4 w-4" />
                Add Category
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Reservations */}
        <Card>
          <CardHeader>
            <CardTitle className="font-serif">Recent Reservations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReservations.map((reservation) => (
                <div
                  key={reservation.id}
                  className="flex items-start justify-between py-3 border-b last:border-0"
                >
                  <div>
                    <p className="font-semibold">{reservation.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(reservation.reservation_date)} at{" "}
                      {formatTime(reservation.reservation_time)} -{" "}
                      {reservation.number_of_guests} guests
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(
                      reservation.status
                    )}`}
                  >
                    {reservation.status.charAt(0).toUpperCase() +
                      reservation.status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
            <Button asChild variant="outline" size="sm" className="mt-4">
              <Link href="/admin/reservations">View All Reservations</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Recent Users */}
        <Card>
          <CardHeader>
            <CardTitle className="font-serif">Recent Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex items-start justify-between py-3 border-b last:border-0"
                >
                  <div>
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {user.email} - Joined {formatDate(user.created_at)}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      user.role === "admin"
                        ? "bg-red-100 text-red-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </span>
                </div>
              ))}
            </div>
            <Button asChild variant="outline" size="sm" className="mt-4">
              <Link href="/admin/users">View All Users</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
