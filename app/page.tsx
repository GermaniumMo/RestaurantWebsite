import { MainLayout } from "@/components/layout/main-layout"
import { HeroSection } from "@/components/home/hero-section"
import { FeaturesSection } from "@/components/home/features-section"
import { SignatureDishesSection } from "@/components/home/signature-dishes-section"

export default function HomePage() {
  return (
    <MainLayout headerVariant="transparent">
      <HeroSection />
      <FeaturesSection />
      <SignatureDishesSection />
    </MainLayout>
  )
}
