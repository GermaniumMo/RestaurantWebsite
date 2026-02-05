"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { reservationsApi, type ReservationData, ApiError } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

const timeSlots = [
  { value: "17:00", label: "5:00 PM" },
  { value: "17:30", label: "5:30 PM" },
  { value: "18:00", label: "6:00 PM" },
  { value: "18:30", label: "6:30 PM" },
  { value: "19:00", label: "7:00 PM" },
  { value: "19:30", label: "7:30 PM" },
  { value: "20:00", label: "8:00 PM" },
  { value: "20:30", label: "8:30 PM" },
  { value: "21:00", label: "9:00 PM" },
]

const guestOptions = [
  { value: "1", label: "1 Guest" },
  { value: "2", label: "2 Guests" },
  { value: "3", label: "3 Guests" },
  { value: "4", label: "4 Guests" },
  { value: "5", label: "5 Guests" },
  { value: "6", label: "6 Guests" },
  { value: "7", label: "7 Guests" },
  { value: "8", label: "8+ Guests" },
]

export function ReservationForm() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<ReservationData>({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    reservation_date: "",
    reservation_time: "",
    number_of_guests: 2,
    special_requests: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await reservationsApi.create(formData)
      toast({
        title: "Reservation Confirmed",
        description: "Your table has been reserved. We look forward to seeing you!",
      })
      // Reset form
      setFormData({
        name: user?.name || "",
        email: user?.email || "",
        phone: "",
        reservation_date: "",
        reservation_time: "",
        number_of_guests: 2,
        special_requests: "",
      })
    } catch (error) {
      const message = error instanceof ApiError 
        ? error.message 
        : "Failed to make reservation. Please try again."
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const today = new Date().toISOString().split("T")[0]

  return (
    <form onSubmit={handleSubmit} id="reservation" className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-4">
          <Input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="bg-dark-secondary border-gray-700 text-white placeholder:text-gray-500"
          />
          <Input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="bg-dark-secondary border-gray-700 text-white placeholder:text-gray-500"
          />
          <Input
            type="tel"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
            className="bg-dark-secondary border-gray-700 text-white placeholder:text-gray-500"
          />
        </div>

        <div className="space-y-4">
          <Input
            type="date"
            min={today}
            value={formData.reservation_date}
            onChange={(e) => setFormData({ ...formData, reservation_date: e.target.value })}
            required
            className="bg-dark-secondary border-gray-700 text-white [&::-webkit-calendar-picker-indicator]:invert"
          />
          <Select
            value={formData.reservation_time}
            onValueChange={(value) => setFormData({ ...formData, reservation_time: value })}
          >
            <SelectTrigger className="bg-dark-secondary border-gray-700 text-white">
              <SelectValue placeholder="Select time" />
            </SelectTrigger>
            <SelectContent>
              {timeSlots.map((slot) => (
                <SelectItem key={slot.value} value={slot.value}>
                  {slot.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={formData.number_of_guests.toString()}
            onValueChange={(value) =>
              setFormData({ ...formData, number_of_guests: parseInt(value) })
            }
          >
            <SelectTrigger className="bg-dark-secondary border-gray-700 text-white">
              <SelectValue placeholder="Select guests" />
            </SelectTrigger>
            <SelectContent>
              {guestOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full md:w-1/3 bg-primary hover:bg-primary/90 text-white py-6"
        >
          {isLoading ? "Reserving..." : "Reserve Now"}
        </Button>
      </div>
    </form>
  )
}
