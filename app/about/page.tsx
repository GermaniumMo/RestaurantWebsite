import Image from "next/image"
import { MainLayout } from "@/components/layout/main-layout"
import { Leaf, Star, Heart } from "lucide-react"

const coreValues = [
  {
    icon: Leaf,
    title: "Sustainability",
    description:
      "We're committed to sourcing local, organic ingredients and implementing eco-friendly practices throughout our operations.",
  },
  {
    icon: Star,
    title: "Excellence",
    description:
      "Every detail matters, from ingredient selection to plate presentation, ensuring an exceptional dining experience.",
  },
  {
    icon: Heart,
    title: "Community",
    description:
      "We believe in creating lasting relationships with our guests, suppliers, and the local community.",
  },
]

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "Executive Chef",
    image: "/images/about/sarah-johnson---executive-chef.png",
  },
  {
    name: "David Williams",
    role: "Pastry Chef",
    image: "/images/about/----david-williams-pastry-chef.png",
  },
  {
    name: "John Martinez",
    role: "Restaurant Manager",
    image: "/images/about/--john-martinez----restaurant-manager.png",
  },
  {
    name: "Michael Doe",
    role: "Head Sommelier",
    image: "/images/about/--michael-doe---head-sommelier.png",
  },
]

export default function AboutPage() {
  return (
    <MainLayout>
      {/* Introduction */}
      <section className="bg-secondary pt-32 pb-16 px-4 lg:px-40">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl font-bold mb-4">Our Story</h1>
          <p className="font-serif text-xl text-muted-foreground">
            Discover the passion and dedication behind Savoria, where culinary
            excellence meets warm hospitality.
          </p>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-20 lg:py-40 px-4 lg:px-40">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <h2 className="font-serif text-4xl font-bold">
              A Legacy of Excellence
            </h2>
            <p className="font-serif text-xl text-muted-foreground leading-relaxed">
              Founded in 2010, Savoria has been serving exceptional cuisine and
              creating memorable dining experiences for over a decade. Our
              commitment to quality ingredients, innovative recipes, and
              impeccable service has made us a beloved destination for food
              enthusiasts.
            </p>
            <p className="font-serif text-xl text-muted-foreground leading-relaxed">
              Every dish we serve tells a story of tradition, creativity, and
              passion for gastronomy. Our team of talented chefs combines
              classical techniques with modern interpretations to create
              unforgettable culinary experiences.
            </p>
          </div>
          <div className="flex-1">
            <Image
              src="/images/about/restaurantAbout.png"
              alt="Savoria Restaurant"
              width={600}
              height={400}
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-secondary py-20 lg:py-40 px-4 lg:px-40">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="bg-card p-8 rounded-lg shadow-sm"
              >
                <value.icon className="h-9 w-9 text-primary mb-4" />
                <h3 className="font-serif text-2xl font-bold mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-40 px-4 lg:px-40">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-center mb-12">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="bg-card rounded-lg overflow-hidden shadow-sm text-center"
              >
                <div className="relative aspect-square">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
