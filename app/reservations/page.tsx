"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { MainLayout } from "@/components/layout/main-layout"
import { useAuth } from "@/lib/auth-context"
import { formatDate, formatTime, getStatusColor } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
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
import type { Reservation } from "@/lib/api"

// Sample reservations data (would come from Laravel API)
const sampleReservations: Reservation[] = [
  {
    id: 1,
    user_id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "555-1234",
    reservation_date: "2026-02-14",
    reservation_time: "19:00",
    number_of_guests: 4,
    special_requests: "Anniversary celebration - please prepare a dessert with candles",
    status: "confirmed",
    created_at: "2026-02-01T10:30:00Z",
    updated_at: "2026-02-01T10:30:00Z",
  },
  {
    id: 2,
    user_id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "555-1234",
    reservation_date: "2026-02-20",
    reservation_time: "20:00",
    number_of_guests: 2,
    status: "pending",
    created_at: "2026-02-05T14:00:00Z",
    updated_at: "2026-02-05T14:00:00Z",
  },
]

export default function ReservationsPage() {
  const router = useRouter()
  const { isAuthenticated, isLoading: authLoading } = useAuth()
  const { toast } = useToast()

  const [reservations, setReservations] = useState<Reservation[]>(sampleReservations)
  const [cancellingId, setCancellingId] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login?redirect=/reservations")
    }
  }, [authLoading, isAuthenticated, router])

  const handleCancelReservation = async () => {
    if (!cancellingId) return

    setIsLoading(true)
    try {
      // In production, this would call the Laravel API
      await new Promise((resolve) => setTimeout(resolve, 1000))
      
      setReservations((prev) =>
        prev.filter((r) => r.id !== cancellingId)
      )
      
      toast({
        title: "Reservation Cancelled",
        description: "Your reservation has been cancelled successfully.",
      })
    } catch {
      toast({
        title: "Error",
        description: "Failed to cancel reservation. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
      setCancellingId(null)
    }
  }

  const canCancel = (reservation: Reservation) => {
    if (reservation.status !== "pending") return false
    const reservationDateTime = new Date(
      `${reservation.reservation_date}T${reservation.reservation_time}`
    )
    return reservationDateTime > new Date()
  }

  if (authLoading || !isAuthenticated) {
    return (
      <MainLayout showFooter={false}>
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout showFooter={false}>
      {/* Header */}
      <section className="bg-secondary pt-32 pb-8 px-4 lg:px-40">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl font-bold mb-4">My Reservations</h1>
          <p className="font-serif text-xl text-muted-foreground">
            View and manage your dining reservations
          </p>
        </div>
      </section>

      {/* Reservations List */}
      <section className="py-12 px-4 lg:px-40 min-h-[50vh]">
        <div className="max-w-4xl mx-auto">
          {reservations.length === 0 ? (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold mb-2">No Reservations Yet</h3>
              <p className="text-muted-foreground mb-6">
                You haven&apos;t made any reservations yet. Book your table now!
              </p>
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link href="/#reservation">Make a Reservation</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reservations.map((reservation) => (
                <Card key={reservation.id} className="flex flex-col">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <span className="font-semibold">
                      {formatDate(reservation.reservation_date)}
                    </span>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(
                        reservation.status
                      )}`}
                    >
                      {reservation.status.charAt(0).toUpperCase() +
                        reservation.status.slice(1)}
                    </span>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-3">
                    <h3 className="font-serif text-2xl font-bold">
                      {formatTime(reservation.reservation_time)}
                    </h3>
                    <div className="text-sm space-y-1">
                      <p>
                        <span className="font-medium">Guests:</span>{" "}
                        {reservation.number_of_guests}
                      </p>
                      <p>
                        <span className="font-medium">Name:</span>{" "}
                        {reservation.name}
                      </p>
                      <p>
                        <span className="font-medium">Email:</span>{" "}
                        {reservation.email}
                      </p>
                      {reservation.phone && (
                        <p>
                          <span className="font-medium">Phone:</span>{" "}
                          {reservation.phone}
                        </p>
                      )}
                    </div>
                    {reservation.special_requests && (
                      <div className="mt-3">
                        <p className="font-medium text-sm">Special Requests:</p>
                        <p className="text-sm text-muted-foreground">
                          {reservation.special_requests}
                        </p>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="flex flex-col items-start gap-2 pt-0">
                    <p className="text-xs text-muted-foreground">
                      Booked on {formatDate(reservation.created_at)}
                    </p>
                    {canCancel(reservation) && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive border-destructive hover:bg-destructive hover:text-white"
                        onClick={() => setCancellingId(reservation.id)}
                      >
                        Cancel Reservation
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Cancel Confirmation Dialog */}
      <AlertDialog
        open={cancellingId !== null}
        onOpenChange={(open) => !open && setCancellingId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Reservation</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel this reservation? This action cannot
              be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No, keep it</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCancelReservation}
              className="bg-destructive hover:bg-destructive/90"
              disabled={isLoading}
            >
              {isLoading ? "Cancelling..." : "Yes, cancel"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </MainLayout>
  )
}
