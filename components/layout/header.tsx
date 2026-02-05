"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useCart } from "@/lib/cart-context"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, ShoppingCart, User, LogOut, LayoutDashboard, Calendar, UserCircle } from "lucide-react"

interface HeaderProps {
  variant?: "transparent" | "solid"
}

export function Header({ variant = "solid" }: HeaderProps) {
  const pathname = usePathname()
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const { itemCount, setIsOpen: setCartOpen } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/#reservation", label: "Reservation" },
  ]

  const isTransparent = variant === "transparent"
  const headerBg = isTransparent 
    ? "bg-transparent" 
    : "bg-background border-b border-border"
  const textColor = isTransparent ? "text-white" : "text-foreground"
  const logoColor = isTransparent ? "text-white" : "text-foreground"

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 h-[72px]",
        headerBg,
        isTransparent && "top-5"
      )}
    >
      <div className="flex items-center justify-between h-full px-4 lg:px-40 max-w-full mx-auto">
        {/* Logo */}
        <Link href="/" className={cn("font-serif text-4xl font-semibold", logoColor)}>
          Savoria
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "font-serif text-2xl transition-colors hover:text-primary",
                pathname === item.href ? "text-primary" : isTransparent ? "text-white" : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Auth/Cart */}
        <div className="hidden lg:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "rounded-xl",
                      isTransparent ? "text-white hover:bg-white/10" : "text-primary hover:bg-primary/10"
                    )}
                  >
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <div className="px-2 py-1.5 text-sm font-medium text-primary">
                    {user?.name}
                  </div>
                  <DropdownMenuSeparator />
                  {isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin" className="flex items-center gap-2">
                        <LayoutDashboard className="h-4 w-4" />
                        Admin Dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="flex items-center gap-2">
                      <UserCircle className="h-4 w-4" />
                      My Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/reservations" className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      My Reservations
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="flex items-center gap-2 text-destructive">
                    <LogOut className="h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "rounded-xl relative",
                  isTransparent ? "text-white hover:bg-white/10" : "text-foreground hover:bg-muted"
                )}
                onClick={() => setCartOpen(true)}
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Button>

              <Button asChild className="rounded-full bg-dark text-white hover:bg-dark/90">
                <Link href="/menu">Order Now</Link>
              </Button>
            </>
          ) : (
            <>
              <Button asChild className="rounded-full bg-primary text-white hover:bg-primary/90">
                <Link href="/login">Login to Reserve</Link>
              </Button>
              <Button asChild className="rounded-full bg-dark text-white hover:bg-dark/90">
                <Link href="/register">Sign Up</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="flex lg:hidden items-center gap-2">
          {isAuthenticated && (
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "rounded-xl relative",
                isTransparent ? "text-white" : "text-foreground"
              )}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Button>
          )}
          
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(isTransparent ? "text-white" : "text-foreground")}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-dark text-white">
              <nav className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "font-serif text-xl py-2 transition-colors hover:text-primary",
                      pathname === item.href ? "text-primary" : "text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="border-t border-gray-700 my-4" />
                {isAuthenticated ? (
                  <>
                    <div className="text-primary font-medium">{user?.name}</div>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-muted-foreground hover:text-white"
                      >
                        Admin Dashboard
                      </Link>
                    )}
                    <Link
                      href="/profile"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-muted-foreground hover:text-white"
                    >
                      My Profile
                    </Link>
                    <Link
                      href="/reservations"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-muted-foreground hover:text-white"
                    >
                      My Reservations
                    </Link>
                    <button
                      onClick={() => {
                        logout()
                        setMobileMenuOpen(false)
                      }}
                      className="text-left text-destructive hover:text-destructive/80"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col gap-3">
                    <Button asChild className="rounded-full bg-primary text-white">
                      <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                        Login
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="rounded-full">
                      <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                        Sign Up
                      </Link>
                    </Button>
                  </div>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
