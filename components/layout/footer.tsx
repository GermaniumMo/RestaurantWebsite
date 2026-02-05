"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { ReservationForm } from "@/components/forms/reservation-form"
import { MapPin, Phone, Mail, Facebook, Instagram } from "lucide-react"

export function Footer() {
  const { isAuthenticated } = useAuth()

  return (
    <footer>
      {/* Reservation Section */}
      <section className="bg-dark py-20 px-4 lg:px-40">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-serif text-4xl font-bold text-white mb-3">
              Make a Reservation
            </h2>
            <p className="font-serif text-xl text-white/80">
              Book your table for an unforgettable dining experience
            </p>
          </div>

          {isAuthenticated ? (
            <ReservationForm />
          ) : (
            <div className="text-center p-8 bg-white/5 rounded-lg border border-white/10">
              <h4 className="text-xl font-semibold text-white mb-3">
                Ready to Make a Reservation?
              </h4>
              <p className="text-white/70 mb-6">
                Join Savoria to book your table and enjoy exclusive member benefits.
              </p>
              <div className="flex gap-4 justify-center">
                <Link
                  href="/login"
                  className="px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-colors"
                >
                  Login to Reserve
                </Link>
                <Link
                  href="/register"
                  className="px-6 py-3 border border-white/30 text-white rounded-full font-medium hover:bg-white/10 transition-colors"
                >
                  Create Account
                </Link>
              </div>
              <p className="mt-4 text-sm text-white/50">
                Already have an account?{" "}
                <Link href="/login" className="text-primary hover:underline">
                  Sign in here
                </Link>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer Info Section */}
      <section className="bg-dark py-16 px-4 lg:px-40 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="font-serif text-3xl font-bold text-primary">Savoria</h3>
              <p className="font-serif text-lg text-gray-400">
                Experience the art of fine dining in an elegant atmosphere.
              </p>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="font-serif text-xl font-bold text-white">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-400">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="font-serif">123 Gourmet Street, Culinary District</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span className="font-serif">(555) 123-4567</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span className="font-serif">info@savoria.com</span>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div className="space-y-4">
              <h4 className="font-serif text-xl font-bold text-white">Hours</h4>
              <ul className="space-y-3 text-gray-400 font-serif">
                <li>Mon - Thu: 5:00 PM - 10:00 PM</li>
                <li>Fri - Sat: 5:00 PM - 11:00 PM</li>
                <li>Sun: 4:00 PM - 9:00 PM</li>
              </ul>
            </div>

            {/* Social */}
            <div className="space-y-4">
              <h4 className="font-serif text-xl font-bold text-white">Follow Us</h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-gray-800">
            <p className="text-center text-gray-400 font-serif">
              &copy; {new Date().getFullYear()} Savoria. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </footer>
  )
}
