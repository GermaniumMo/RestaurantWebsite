import { Utensils, Wine, Star } from "lucide-react"

const features = [
  {
    icon: Utensils,
    title: "Fine Dining",
    description:
      "Experience culinary excellence with our carefully crafted dishes made from the finest ingredients.",
  },
  {
    icon: Wine,
    title: "Premium Drinks",
    description:
      "Enjoy our extensive selection of premium wines, craft cocktails, and artisanal beverages.",
  },
  {
    icon: Star,
    title: "5-Star Service",
    description:
      "Our dedicated staff ensures every guest receives exceptional service and attention to detail.",
  },
]

export function FeaturesSection() {
  return (
    <section className="bg-secondary py-20 lg:py-40 px-4 lg:px-40">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center"
            >
              <feature.icon className="h-9 w-9 text-primary mb-4" />
              <h3 className="font-serif text-3xl font-bold mb-3">
                {feature.title}
              </h3>
              <p className="font-serif text-xl text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
