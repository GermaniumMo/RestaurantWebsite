"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import { formatPrice } from "@/lib/utils"
import { Plus, Pencil, Trash2, Search } from "lucide-react"
import type { MenuItem } from "@/lib/api"

// Sample data
const initialMenuItems: MenuItem[] = [
  { id: 1, category_id: 1, category_name: "Appetizers", name: "Burrata Caprese", description: "Fresh burrata cheese with heirloom tomatoes", price: 18, image_url: "/images/burrata-caprese.png", is_available: true, is_featured: false, display_order: 1, created_at: "", updated_at: "" },
  { id: 2, category_id: 1, category_name: "Appetizers", name: "Truffle Arancini", description: "Crispy risotto balls with black truffle", price: 16, image_url: "/images/truffle-arancini.png", is_available: true, is_featured: true, display_order: 2, created_at: "", updated_at: "" },
  { id: 7, category_id: 2, category_name: "Main Courses", name: "Grilled Sea Bass", description: "Fresh Mediterranean sea bass with herbs", price: 42, image_url: "/images/-grilled-sea-bass----fresh-mediterranean-sea-bass-.png", is_available: true, is_featured: true, display_order: 1, created_at: "", updated_at: "" },
  { id: 8, category_id: 2, category_name: "Main Courses", name: "Prime Ribeye Steak", description: "28-day aged beef with roasted vegetables", price: 56, image_url: "/images/-prime-ribeye-steak----28-day-aged-beef-with-roast.png", is_available: true, is_featured: true, display_order: 2, created_at: "", updated_at: "" },
  { id: 19, category_id: 3, category_name: "Desserts", name: "Chocolate Symphony", description: "Dark chocolate mousse with berry compote", price: 18, image_url: "/images/-chocolate-symphony----dark-chocolate-mousse-with-.png", is_available: true, is_featured: true, display_order: 1, created_at: "", updated_at: "" },
]

export default function AdminMenuItemsPage() {
  const { toast } = useToast()
  const [menuItems, setMenuItems] = useState(initialMenuItems)
  const [searchQuery, setSearchQuery] = useState("")
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const filteredItems = menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category_name?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleDelete = async () => {
    if (!deletingId) return

    try {
      // In production, this would call the Laravel API
      await new Promise((resolve) => setTimeout(resolve, 500))
      setMenuItems((prev) => prev.filter((item) => item.id !== deletingId))
      toast({
        title: "Menu Item Deleted",
        description: "The menu item has been deleted successfully.",
      })
    } catch {
      toast({
        title: "Error",
        description: "Failed to delete menu item.",
        variant: "destructive",
      })
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-4xl font-bold">Menu Items</h1>
        <Button asChild className="bg-primary hover:bg-primary/90">
          <Link href="/admin/menu-items/new" className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Menu Item
          </Link>
        </Button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search menu items..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Table */}
      <div className="bg-card rounded-lg shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Featured</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="relative w-12 h-12 rounded overflow-hidden">
                    {item.image_url ? (
                      <Image
                        src={item.image_url}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center text-lg">
                        🍽️
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>{item.category_name}</TableCell>
                <TableCell>{formatPrice(item.price)}</TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      item.is_available
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {item.is_available ? "Available" : "Unavailable"}
                  </span>
                </TableCell>
                <TableCell>
                  {item.is_featured && (
                    <span className="px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary">
                      Featured
                    </span>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button asChild variant="outline" size="icon">
                      <Link href={`/admin/menu-items/${item.id}/edit`}>
                        <Pencil className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="text-destructive hover:bg-destructive hover:text-white"
                      onClick={() => setDeletingId(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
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
            <AlertDialogTitle>Delete Menu Item</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this menu item? This action cannot
              be undone.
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
