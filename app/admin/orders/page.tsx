"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import AdminLayout from "@/components/admin/admin-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { formatCurrency, formatDate } from "@/lib/utils"
import { Eye, Loader2 } from "lucide-react"

interface OrderItem {
  id: number
  menu_item_name: string
  quantity: number
  price: number
  special_instructions?: string
}

interface Order {
  id: number
  user_id: number
  user_name: string
  user_email: string
  total_amount: number
  status: "pending" | "confirmed" | "preparing" | "ready" | "delivered" | "cancelled"
  order_type: "dine-in" | "takeaway" | "delivery"
  delivery_address?: string
  special_instructions?: string
  created_at: string
  items: OrderItem[]
}

// Mock data for demonstration
const mockOrders: Order[] = [
  {
    id: 1,
    user_id: 2,
    user_name: "John Doe",
    user_email: "john@example.com",
    total_amount: 45.99,
    status: "pending",
    order_type: "delivery",
    delivery_address: "123 Main St, City",
    special_instructions: "Ring doorbell twice",
    created_at: "2026-02-05T10:30:00Z",
    items: [
      { id: 1, menu_item_name: "Grilled Salmon", quantity: 1, price: 28.99 },
      { id: 2, menu_item_name: "Caesar Salad", quantity: 1, price: 12.00 },
      { id: 3, menu_item_name: "Sparkling Water", quantity: 1, price: 5.00 },
    ],
  },
  {
    id: 2,
    user_id: 3,
    user_name: "Jane Smith",
    user_email: "jane@example.com",
    total_amount: 67.50,
    status: "preparing",
    order_type: "dine-in",
    created_at: "2026-02-05T11:15:00Z",
    items: [
      { id: 4, menu_item_name: "Ribeye Steak", quantity: 2, price: 55.00, special_instructions: "Medium rare" },
      { id: 5, menu_item_name: "Red Wine", quantity: 1, price: 12.50 },
    ],
  },
  {
    id: 3,
    user_id: 4,
    user_name: "Bob Wilson",
    user_email: "bob@example.com",
    total_amount: 32.00,
    status: "delivered",
    order_type: "takeaway",
    created_at: "2026-02-04T18:45:00Z",
    items: [
      { id: 6, menu_item_name: "Margherita Pizza", quantity: 2, price: 32.00 },
    ],
  },
]

const statusColors: Record<Order["status"], string> = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  preparing: "bg-orange-100 text-orange-800 border-orange-200",
  ready: "bg-green-100 text-green-800 border-green-200",
  delivered: "bg-gray-100 text-gray-800 border-gray-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
}

const orderTypeColors: Record<Order["order_type"], string> = {
  "dine-in": "bg-purple-100 text-purple-800 border-purple-200",
  takeaway: "bg-indigo-100 text-indigo-800 border-indigo-200",
  delivery: "bg-teal-100 text-teal-800 border-teal-200",
}

export default function AdminOrdersPage() {
  const { user, isLoading: authLoading } = useAuth()
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>(mockOrders)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>("all")

  useEffect(() => {
    if (!authLoading && (!user || user.role !== "admin")) {
      router.push("/login")
    }
  }, [user, authLoading, router])

  const handleStatusChange = async (orderId: number, newStatus: Order["status"]) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    )
  }

  const filteredOrders = statusFilter === "all"
    ? orders
    : orders.filter((order) => order.status === statusFilter)

  if (authLoading || !user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Orders</h1>
            <p className="text-muted-foreground mt-1">
              Manage and track customer orders
            </p>
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Orders</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="confirmed">Confirmed</SelectItem>
              <SelectItem value="preparing">Preparing</SelectItem>
              <SelectItem value="ready">Ready</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">#{order.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{order.user_name}</p>
                      <p className="text-sm text-muted-foreground">{order.user_email}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={orderTypeColors[order.order_type]} variant="outline">
                      {order.order_type}
                    </Badge>
                  </TableCell>
                  <TableCell>{order.items.length} items</TableCell>
                  <TableCell className="font-medium">
                    {formatCurrency(order.total_amount)}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={order.status}
                      onValueChange={(value) =>
                        handleStatusChange(order.id, value as Order["status"])
                      }
                    >
                      <SelectTrigger className={`w-32 ${statusColors[order.status]}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="preparing">Preparing</SelectItem>
                        <SelectItem value="ready">Ready</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatDate(order.created_at)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setSelectedOrder(order)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {filteredOrders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                    No orders found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Order Details Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Order #{selectedOrder?.id} Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Customer</h4>
                  <p className="font-medium">{selectedOrder.user_name}</p>
                  <p className="text-sm text-muted-foreground">{selectedOrder.user_email}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground">Order Type</h4>
                  <Badge className={orderTypeColors[selectedOrder.order_type]} variant="outline">
                    {selectedOrder.order_type}
                  </Badge>
                </div>
                {selectedOrder.delivery_address && (
                  <div className="col-span-2">
                    <h4 className="font-medium text-sm text-muted-foreground">Delivery Address</h4>
                    <p>{selectedOrder.delivery_address}</p>
                  </div>
                )}
                {selectedOrder.special_instructions && (
                  <div className="col-span-2">
                    <h4 className="font-medium text-sm text-muted-foreground">Special Instructions</h4>
                    <p>{selectedOrder.special_instructions}</p>
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-medium mb-3">Order Items</h4>
                <div className="space-y-2">
                  {selectedOrder.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center py-2 border-b last:border-0">
                      <div>
                        <p className="font-medium">{item.menu_item_name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        {item.special_instructions && (
                          <p className="text-sm text-muted-foreground italic">
                            Note: {item.special_instructions}
                          </p>
                        )}
                      </div>
                      <p className="font-medium">{formatCurrency(item.price)}</p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center pt-4 border-t mt-4">
                  <p className="font-bold">Total</p>
                  <p className="font-bold text-lg">{formatCurrency(selectedOrder.total_amount)}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  )
}
