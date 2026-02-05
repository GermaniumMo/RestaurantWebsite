"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { ApiError } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"

export default function RegisterPage() {
  const router = useRouter()
  const { register, isAuthenticated, isLoading: authLoading } = useAuth()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirm_password: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.push("/")
    }
  }, [authLoading, isAuthenticated, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    // Client-side validation
    const validationErrors: Record<string, string> = {}

    if (formData.name.length < 2) {
      validationErrors.name = "Name must be at least 2 characters long."
    }

    if (formData.password.length < 6) {
      validationErrors.password = "Password must be at least 6 characters long."
    }

    if (formData.password !== formData.confirm_password) {
      validationErrors.confirm_password = "Passwords do not match."
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsLoading(true)

    try {
      await register(formData.name, formData.email, formData.password)
      toast({
        title: "Account created!",
        description: "Welcome to Savoria. Enjoy your dining experience!",
      })
      router.push("/")
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.errors) {
          setErrors(
            Object.fromEntries(
              Object.entries(error.errors).map(([key, value]) => [key, value[0]])
            )
          )
        } else {
          setErrors({ general: error.message })
        }
      } else {
        setErrors({ general: "Failed to create account. Please try again." })
      }
    } finally {
      setIsLoading(false)
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark">
        <p className="text-white">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-4">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 h-[72px]">
        <div className="flex items-center justify-between h-full px-4 lg:px-40">
          <Link href="/" className="font-serif text-4xl font-semibold text-white">
            Savoria
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="font-serif text-2xl text-white hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/menu" className="font-serif text-2xl text-white hover:text-primary transition-colors">
              Menu
            </Link>
            <Link href="/about" className="font-serif text-2xl text-white hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/contact" className="font-serif text-2xl text-white hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button asChild className="rounded-full bg-primary text-white hover:bg-primary/90">
              <Link href="/register">Sign Up</Link>
            </Button>
            <Button asChild className="rounded-full bg-dark-secondary text-white hover:bg-dark-secondary/90">
              <Link href="/login">Login</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Register Form */}
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl font-bold text-white mb-2">
            Join Savoria
          </h1>
          <p className="font-serif text-xl text-white/80">
            Create your account for exclusive dining experiences
          </p>
        </div>

        {errors.general && (
          <div className="mb-4 p-4 bg-destructive/10 border border-destructive rounded-lg">
            <p className="text-destructive text-sm">{errors.general}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className={`bg-dark-secondary border-gray-700 text-white placeholder:text-gray-500 py-6 ${
                errors.name ? "border-destructive" : ""
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-destructive">{errors.name}</p>
            )}
          </div>

          <div>
            <Input
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className={`bg-dark-secondary border-gray-700 text-white placeholder:text-gray-500 py-6 ${
                errors.email ? "border-destructive" : ""
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-destructive">{errors.email}</p>
            )}
          </div>

          <div>
            <Input
              type="password"
              placeholder="Password (min. 6 characters)"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              className={`bg-dark-secondary border-gray-700 text-white placeholder:text-gray-500 py-6 ${
                errors.password ? "border-destructive" : ""
              }`}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-destructive">{errors.password}</p>
            )}
          </div>

          <div>
            <Input
              type="password"
              placeholder="Confirm Password"
              value={formData.confirm_password}
              onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })}
              required
              className={`bg-dark-secondary border-gray-700 text-white placeholder:text-gray-500 py-6 ${
                errors.confirm_password ? "border-destructive" : ""
              }`}
            />
            {errors.confirm_password && (
              <p className="mt-1 text-sm text-destructive">{errors.confirm_password}</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary/90 text-white py-6"
          >
            {isLoading ? "Creating account..." : "Create Account"}
          </Button>

          <p className="text-center text-white/80 font-serif text-lg">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:underline">
              Sign in here
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
