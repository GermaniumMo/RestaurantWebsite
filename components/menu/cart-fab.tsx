"use client"

import { useAuth } from "@/lib/auth-context"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"

export function CartFab() {
  const { isAuthenticated } = useAuth()
  const { itemCount, setIsOpen } = useCart()

  if (!isAuthenticated) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        size="lg"
        className="rounded-full w-16 h-16 shadow-lg bg-primary hover:bg-primary/90 relative"
        onClick={() => setIsOpen(true)}
      >
        <ShoppingCart className="h-6 w-6" />
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-destructive text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold">
            {itemCount}
          </span>
        )}
      </Button>
    </div>
  )
}
