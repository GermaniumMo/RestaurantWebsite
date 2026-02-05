"use client"

import { useState } from "react"
import Image from "next/image"
import { useCart } from "@/lib/cart-context"
import { formatPrice } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { Minus, Plus } from "lucide-react"
import type { MenuItem } from "@/lib/api"

interface MenuItemModalProps {
  item: MenuItem | null
  open: boolean
  onClose: () => void
}

export function MenuItemModal({ item, open, onClose }: MenuItemModalProps) {
  const { addItem } = useCart()
  const { toast } = useToast()
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => {
    if (!item) return
    addItem(item, quantity)
    toast({
      title: "Added to cart",
      description: `${quantity}x ${item.name} added to your cart`,
    })
    setQuantity(1)
    onClose()
  }

  if (!item) return null

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="sr-only">Item Details</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Image */}
          <div className="relative aspect-square rounded-lg overflow-hidden">
            {item.image_url ? (
              <Image
                src={item.image_url}
                alt={item.name}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center">
                <span className="text-6xl">🍽️</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex flex-col">
            <h2 className="font-serif text-3xl font-bold mb-2">{item.name}</h2>
            {item.description && (
              <p className="text-muted-foreground mb-4">{item.description}</p>
            )}
            <p className="text-primary text-2xl font-bold mb-6">
              {formatPrice(item.price)}
            </p>

            <div className="mt-auto space-y-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center text-lg font-medium">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <Button
                className="w-full bg-primary hover:bg-primary/90"
                onClick={handleAddToCart}
              >
                Add to Cart - {formatPrice(item.price * quantity)}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
