import Image from "next/image"
import { formatPrice } from "@/lib/utils"

const signatureDishes = [
  {
    name: "Grilled Salmon",
    description: "Fresh Atlantic salmon with asparagus and lemon butter sauce",
    price: 42,
    image: "/images/dishes/grilled-salmon.jpg",
  },
  {
    name: "Prime Ribeye Steak",
    description: "28-day aged beef with roasted potatoes and herb butter",
    price: 56,
    image: "/images/dishes/ribeye-steak.jpg",
  },
  {
    name: "Pasta Carbonara",
    description: "Creamy pasta with pancetta, parmesan and fresh black pepper",
    price: 24,
    image: "/images/dishes/pasta-carbonara.jpg",
  },
]

export function SignatureDishesSection() {
  return (
    <section className="py-20 lg:py-40 px-4 lg:px-40">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl font-bold mb-3">
            Our Signature Dishes
          </h2>
          <p className="font-serif text-xl text-muted-foreground">
            Discover our chef&apos;s carefully curated selection
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {signatureDishes.map((dish) => (
            <div
              key={dish.name}
              className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl font-bold mb-2">
                  {dish.name}
                </h3>
                <p className="font-serif text-lg text-muted-foreground mb-4">
                  {dish.description}
                </p>
                <span className="text-primary font-serif text-xl font-semibold">
                  {formatPrice(dish.price)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
