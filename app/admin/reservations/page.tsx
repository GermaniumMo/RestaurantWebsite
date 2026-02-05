"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast"
import { formatDate, formatTime, getStatusColor } from "@/lib/utils"
import { Search, Trash2 } from "lucide-react"
import type { Reservation } from "@/lib/api"

// Sample data
const initialReservations: Reservation[] = [
  { id: 1, user_id: 1, name: "John Smith", email: "john@example.com", phone: "555-1234", reservation_date: "2026-02-06", reservation_time: "19:00", number_of_guests: 4, special_requests: "Anniversary dinner", status: "pending", created_at: "2026-02-05T10:30:00Z", updated_at: "2026-02-05T10:30:00Z" },
  { id: 2, user_id: 2, name: "Sarah Johnson", email: "sarah@example.com", phone: "555-5678", reservation_date: "2026-02-06", reservation_time: "20:00", number_of_guests: 2, status: "confirmed", created_at: "2026-02-04T14:00:00Z", updated_at: "2026-02-04T14:00:00Z" },
  { id: 3, user_id: 3, name: "Michael Brown", email: "michael@example.com", phone: "555-9012", reservation_date: "2026-02-07", reservation_time: "18:30", number_of_guests: 6, special_requests: "Birthday celebration - bring cake", status: "pending", created_at: "2026-02-03T16:00:00Z", updated_at: "2026-02-03T16:00:00Z" },
  { id: 4, user_id: 4, name: "Emily Davis", email: "emily@example.com", phone: "555-3456", reservation_date: "2026-02-05", reservation_time: "19:30", number_of_guests: 3, status: "completed", created_at: "2026-02-01T10:00:00Z", updated_at: "2026-02-05T22:00:00Z" },
]

const statusOptions = ["all", "pending", "confirmed", "cancelled", "completed"]

export default function AdminReservationsPage() {
  const { toast } = useToast()
  const [reservations, setReservations] = useState(initialReservations)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const filteredReservations = reservations.filter((reservation) => {
    const matchesSearch =
      reservation.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus =
      statusFilter === "all" || reservation.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      // In production, this would call the Laravel API
      await new Promise((resolve) => setTimeout(resolve, 500))
      setReservations((prev) =>
        prev.map((r) =>
          r.id === id ? { ...r, status: newStatus as Reservation["status"] } : r
        )
      )
      toast({
        title: "Status Updated",
        description: `Reservation status changed to ${newStatus}.`,
      })
    } catch {
      toast({
        title: "Error",
        description: "Failed to update status.",
        variant: "destructive",
      })
    }
  }

  const handleDelete = async () => {
    if (!deletingId) return

    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      setReservations((prev) => prev.filter((r) => r.id !== deletingId))
      toast({
        title: "Reservation Deleted",
        description: "The reservation has been deleted.",
      })
    } catch {
      toast({
        title: "Error",
        description: "Failed to delete reservation.",
        variant: "destructive",
      })
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <AdminLayout>
      <h1 className="font-serif text-4xl font-bold mb-8">Reservations</h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((status) => (
              <SelectItem key={status} value={status}>
                {status === "all"
                  ? "All Statuses"
                  : status.charAt(0).toUpperCase() + status.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="bg-card rounded-lg shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Guest</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead>Guests</TableHead>
              <TableHead>Special Requests</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReservations.map((reservation) => (
              <TableRow key={reservation.id}>
                <TableCell>
                  <div>
                    <p className="font-medium">{reservation.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {reservation.email}
                    </p>
                    {reservation.phone && (
                      <p className="text-sm text-muted-foreground">
                        {reservation.phone}
                      </p>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">
                      {formatDate(reservation.reservation_date)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {formatTime(reservation.reservation_time)}
                    </p>
                  </div>
                </TableCell>
                <TableCell>{reservation.number_of_guests}</TableCell>
                <TableCell className="max-w-48">
                  {reservation.special_requests ? (
                    <p className="text-sm truncate">{reservation.special_requests}</p>
                  ) : (
                    <span className="text-muted-foreground">-</span>
                  )}
                </TableCell>
                <TableCell>
                  <Select
                    value={reservation.status}
                    onValueChange={(value) =>
                      handleStatusChange(reservation.id, value)
                    }
                  >
                    <SelectTrigger className="w-32">
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(
                          reservation.status
                        )}`}
                      >
                        {reservation.status.charAt(0).toUpperCase() +
                          reservation.status.slice(1)}
                      </span>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="outline"
                    size="icon"
                    className="text-destructive hover:bg-destructive hover:text-white"
                    onClick={() => setDeletingId(reservation.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Delete Confirmation */}
      <AlertDialog
        open={deletingId !== null}
        onOpenChange={(open) => !open && setDeletingId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Reservation</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this reservation? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  )
}
