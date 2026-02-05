"use client"

import { Header } from "./header"
import { Footer } from "./footer"
import { CartSidebar } from "./cart-sidebar"

interface MainLayoutProps {
  children: React.ReactNode
  headerVariant?: "transparent" | "solid"
  showFooter?: boolean
}

export function MainLayout({
  children,
  headerVariant = "solid",
  showFooter = true,
}: MainLayoutProps) {
  return (
    <>
      <Header variant={headerVariant} />
      <main>{children}</main>
      {showFooter && <Footer />}
      <CartSidebar />
    </>
  )
}
