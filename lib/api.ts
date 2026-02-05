// API Client for Laravel Backend
// This service handles all communication with the Laravel API

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api"

interface RequestOptions extends RequestInit {
  params?: Record<string, string>
}

class ApiClient {
  private baseUrl: string
  private token: string | null = null

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("auth_token")
    }
  }

  setToken(token: string | null) {
    this.token = token
    if (typeof window !== "undefined") {
      if (token) {
        localStorage.setItem("auth_token", token)
      } else {
        localStorage.removeItem("auth_token")
      }
    }
  }

  getToken() {
    return this.token
  }

  private async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const { params, ...fetchOptions } = options
    
    let url = `${this.baseUrl}${endpoint}`
    if (params) {
      const searchParams = new URLSearchParams(params)
      url += `?${searchParams.toString()}`
    }

    const headers: HeadersInit = {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...options.headers,
    }

    if (this.token) {
      ;(headers as Record<string, string>)["Authorization"] = `Bearer ${this.token}`
    }

    const response = await fetch(url, {
      ...fetchOptions,
      headers,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "An error occurred" }))
      throw new ApiError(response.status, error.message || "An error occurred", error.errors)
    }

    return response.json()
  }

  async get<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
    return this.request<T>(endpoint, { method: "GET", params })
  }

  async post<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async put<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: "DELETE" })
  }
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public errors?: Record<string, string[]>
  ) {
    super(message)
    this.name = "ApiError"
  }
}

export const api = new ApiClient(API_BASE_URL)

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ token: string; user: User }>("/auth/login", { email, password }),
  register: (data: RegisterData) =>
    api.post<{ token: string; user: User }>("/auth/register", data),
  logout: () => api.post("/auth/logout"),
  me: () => api.get<User>("/auth/me"),
}

// Menu API
export const menuApi = {
  getAll: () => api.get<{ data: MenuItem[] }>("/menu"),
  getFeatured: () => api.get<{ data: MenuItem[] }>("/menu/featured"),
  getById: (id: number) => api.get<{ data: MenuItem }>(`/menu/${id}`),
}

// Categories API
export const categoriesApi = {
  getAll: () => api.get<{ data: Category[] }>("/categories"),
}

// Cart API
export const cartApi = {
  get: () => api.get<{ data: CartItem[] }>("/cart"),
  add: (menuItemId: number, quantity: number) =>
    api.post<{ data: CartItem }>("/cart", { menu_item_id: menuItemId, quantity }),
  update: (id: number, quantity: number) =>
    api.put<{ data: CartItem }>(`/cart/${id}`, { quantity }),
  remove: (id: number) => api.delete(`/cart/${id}`),
  clear: () => api.delete("/cart"),
}

// Orders API
export const ordersApi = {
  checkout: (data: CheckoutData) =>
    api.post<{ data: Order; message: string }>("/checkout", data),
  getAll: () => api.get<{ data: Order[] }>("/orders"),
  getById: (id: number) => api.get<{ data: Order }>(`/orders/${id}`),
}

// Reservations API
export const reservationsApi = {
  create: (data: ReservationData) =>
    api.post<{ data: Reservation; message: string }>("/reservations", data),
  getMy: () => api.get<{ data: Reservation[] }>("/reservations"),
  cancel: (id: number) => api.put(`/reservations/${id}/cancel`),
}

// Admin API
export const adminApi = {
  // Dashboard stats
  getStats: () => api.get<DashboardStats>("/admin/stats"),
  
  // Categories
  categories: {
    getAll: () => api.get<{ data: Category[] }>("/admin/categories"),
    create: (data: Partial<Category>) => api.post<{ data: Category }>("/admin/categories", data),
    update: (id: number, data: Partial<Category>) => api.put<{ data: Category }>(`/admin/categories/${id}`, data),
    delete: (id: number) => api.delete(`/admin/categories/${id}`),
  },
  
  // Menu Items
  menuItems: {
    getAll: () => api.get<{ data: MenuItem[] }>("/admin/menu-items"),
    create: (data: Partial<MenuItem>) => api.post<{ data: MenuItem }>("/admin/menu-items", data),
    update: (id: number, data: Partial<MenuItem>) => api.put<{ data: MenuItem }>(`/admin/menu-items/${id}`, data),
    delete: (id: number) => api.delete(`/admin/menu-items/${id}`),
  },
  
  // Reservations
  reservations: {
    getAll: (status?: string) => api.get<{ data: Reservation[] }>("/admin/reservations", status ? { status } : undefined),
    updateStatus: (id: number, status: string) => api.put(`/admin/reservations/${id}/status`, { status }),
    delete: (id: number) => api.delete(`/admin/reservations/${id}`),
  },
  
  // Users
  users: {
    getAll: () => api.get<{ data: User[] }>("/admin/users"),
    create: (data: Partial<User> & { password?: string }) => api.post<{ data: User }>("/admin/users", data),
    update: (id: number, data: Partial<User>) => api.put<{ data: User }>(`/admin/users/${id}`, data),
    delete: (id: number) => api.delete(`/admin/users/${id}`),
  },

  // Orders
  orders: {
    getAll: () => api.get<{ data: Order[] }>("/admin/orders"),
    updateStatus: (id: number, status: string) => api.put(`/admin/orders/${id}/status`, { status }),
  },
}

// Types
export interface User {
  id: number
  name: string
  email: string
  role: "admin" | "user"
  phone?: string
  last_login?: string
  created_at: string
  updated_at: string
}

export interface Category {
  id: number
  name: string
  description?: string
  display_order: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface MenuItem {
  id: number
  category_id: number | null
  category_name?: string
  name: string
  description?: string
  price: number
  image_url?: string
  is_available: boolean
  is_featured: boolean
  display_order: number
  created_at: string
  updated_at: string
}

export interface CartItem {
  id: number
  user_id: number
  menu_item_id: number
  menu_item?: MenuItem
  quantity: number
  created_at: string
  updated_at: string
}

export interface Reservation {
  id: number
  user_id: number | null
  name: string
  email: string
  phone?: string
  reservation_date: string
  reservation_time: string
  number_of_guests: number
  special_requests?: string
  status: "pending" | "confirmed" | "cancelled" | "completed"
  created_at: string
  updated_at: string
}

export interface Order {
  id: number
  user_id: number | null
  customer_name: string
  customer_email: string
  customer_phone?: string
  total_amount: number
  status: "pending" | "confirmed" | "preparing" | "ready" | "delivered" | "cancelled"
  order_type: "pickup" | "delivery"
  delivery_address?: string
  notes?: string
  order_items?: OrderItem[]
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: number
  order_id: number
  menu_item_id: number
  menu_item?: MenuItem
  quantity: number
  unit_price: number
  total_price: number
  special_instructions?: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
  password_confirmation: string
}

export interface CheckoutData {
  customer_name: string
  customer_email: string
  customer_phone: string
  order_type: "pickup" | "delivery"
  delivery_address?: string
  notes?: string
  cart: Array<{
    id: number
    quantity: number
    price: number
    special_instructions?: string
  }>
}

export interface ReservationData {
  name: string
  email: string
  phone?: string
  reservation_date: string
  reservation_time: string
  number_of_guests: number
  special_requests?: string
}

export interface DashboardStats {
  total_users: number
  total_reservations: number
  total_menu_items: number
  pending_reservations: number
  todays_reservations: number
  featured_items: number
  recent_reservations: Reservation[]
  recent_users: User[]
}
