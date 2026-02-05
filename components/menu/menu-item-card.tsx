"use client"

import { useState } from "react"
import Image from "next/image"
import { useAuth } from "@/lib/auth-context"
import { useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Minus, Plus } from "lucide-react"
import Link from "next/link"
import type { MenuItem } from "@/lib/api"

interface MenuItemCardProps {
  item: MenuItem
  onViewDetails: () => void
}

export function MenuItemCard({ item, onViewDetails }: MenuItemCardProps) {
  const { isAuthenticated } = useAuth()
  const { addItem } = useCart()
  const { toast } = useToast()
  const [quantity, setQuantity] = useState(1)
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = () => {
    addItem(item, quantity)
    setIsAdding(true)
    toast({
      title: "Added to cart",
      description: `${quantity}x ${item.name} added to your cart`,
    })
    setTimeout(() => {
      setIsAdding(false)
      setQuantity(1)
    }, 1000)
  }

  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      {/* Image */}
      <div className="relative aspect-[4/3]">
        {item.image_url ? (
          <Image
            src={item.image_url}
            alt={item.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <span className="text-4xl">🍽️</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col">
        <h3 className="font-serif text-2xl font-bold mb-2">{item.name}</h3>
        {item.description && (
          <p className="font-serif text-lg text-muted-foreground mb-4 line-clamp-2 flex-1">
            {item.description}
          </p>
        )}

        <div className="flex items-center justify-between mb-4">
          <span className="text-primary font-serif text-xl font-semibold">
            {formatPrice(item.price)}
          </span>
          {item.is_featured && (
            <span className="text-primary text-sm border border-primary px-2 py-1 rounded">
              Featured
            </span>
          )}
        </div>

        {/* Actions */}
        {isAuthenticated ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <Button
                onClick={handleAddToCart}
                className={isAdding ? "bg-green-600 hover:bg-green-600" : "bg-primary hover:bg-primary/90"}
              >
                {isAdding ? "Added!" : "Add to Cart"}
              </Button>
            </div>
            <Button
              variant="outline"
              className="w-full border-primary text-primary hover:bg-primary hover:text-white"
              onClick={onViewDetails}
            >
              View Details
            </Button>
          </div>
        ) : (
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-muted-foreground mb-3">Want to order this item?</p>
            <div className="flex gap-2 justify-center">
              <Button asChild size="sm">
                <Link href="/login">Login to Order</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/register">Sign Up</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
