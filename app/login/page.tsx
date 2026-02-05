"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { ApiError } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { login, isAuthenticated, isLoading: authLoading } = useAuth()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const redirect = searchParams.get("redirect") || "/"

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.push(redirect)
    }
  }, [authLoading, isAuthenticated, router, redirect])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setIsLoading(true)

    try {
      await login(formData.email, formData.password)
      toast({
        title: "Welcome back!",
        description: "You have successfully logged in.",
      })
      router.push(redirect)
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
        setErrors({ general: "Invalid email or password." })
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

      {/* Login Form */}
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl font-bold text-white mb-2">
            Welcome Back
          </h1>
          <p className="font-serif text-xl text-white/80">
            Sign in to your account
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
              placeholder="Password"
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

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary/90 text-white py-6"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>

          <p className="text-center text-white/80 font-serif text-lg">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-primary hover:underline">
              Sign up here
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
