"use client"

import { useState, useMemo } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { MenuItemCard } from "@/components/menu/menu-item-card"
import { MenuItemModal } from "@/components/menu/menu-item-modal"
import { CartFab } from "@/components/menu/cart-fab"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { MenuItem } from "@/lib/api"

// Static menu data (would come from Laravel API in production)
const categories = [
  { id: 1, name: "Appetizers", description: "Start your meal with our delicious appetizers" },
  { id: 2, name: "Main Courses", description: "Our signature main dishes" },
  { id: 3, name: "Desserts", description: "Sweet endings to your perfect meal" },
  { id: 4, name: "Beverages", description: "Refreshing drinks and fine wines" },
]

const menuItems: MenuItem[] = [
  // Appetizers
  { id: 1, category_id: 1, category_name: "Appetizers", name: "Burrata Caprese", description: "Fresh burrata cheese with heirloom tomatoes, basil, and balsamic reduction", price: 18, image_url: "/images/burrata-caprese.png", is_available: true, is_featured: false, display_order: 1, created_at: "", updated_at: "" },
  { id: 2, category_id: 1, category_name: "Appetizers", name: "Truffle Arancini", description: "Crispy risotto balls with black truffle and parmesan", price: 16, image_url: "/images/truffle-arancini.png", is_available: true, is_featured: true, display_order: 2, created_at: "", updated_at: "" },
  { id: 3, category_id: 1, category_name: "Appetizers", name: "Tuna Tartare", description: "Fresh ahi tuna with avocado, sesame, and ginger-soy dressing", price: 22, image_url: "/images/tuna-tartare.png", is_available: true, is_featured: false, display_order: 3, created_at: "", updated_at: "" },
  { id: 4, category_id: 1, category_name: "Appetizers", name: "Pan-Seared Scallops", description: "Diver scallops with cauliflower puree and crispy pancetta", price: 24, image_url: "/images/pan-seared-scallops.png", is_available: true, is_featured: true, display_order: 4, created_at: "", updated_at: "" },
  { id: 5, category_id: 1, category_name: "Appetizers", name: "Crispy Calamari", description: "Fresh squid rings with spicy marinara and lemon aioli", price: 16, image_url: "/images/crispy-calamari----fresh-squid-rings-with-spicy-ma.png", is_available: true, is_featured: false, display_order: 5, created_at: "", updated_at: "" },
  { id: 6, category_id: 1, category_name: "Appetizers", name: "Wild Mushroom Bruschetta", description: "Toasted sourdough with sauteed wild mushrooms and truffle oil", price: 14, image_url: "/images/wild-mushroom-bruschetta----toasted-sourdough-with.png", is_available: true, is_featured: false, display_order: 6, created_at: "", updated_at: "" },
  
  // Main Courses
  { id: 7, category_id: 2, category_name: "Main Courses", name: "Grilled Sea Bass", description: "Fresh Mediterranean sea bass with herbs and lemon butter sauce", price: 42, image_url: "/images/-grilled-sea-bass----fresh-mediterranean-sea-bass-.png", is_available: true, is_featured: true, display_order: 1, created_at: "", updated_at: "" },
  { id: 8, category_id: 2, category_name: "Main Courses", name: "Prime Ribeye Steak", description: "28-day aged beef with roasted vegetables and red wine jus", price: 56, image_url: "/images/-prime-ribeye-steak----28-day-aged-beef-with-roast.png", is_available: true, is_featured: true, display_order: 2, created_at: "", updated_at: "" },
  { id: 9, category_id: 2, category_name: "Main Courses", name: "Beef Tenderloin", description: "Filet mignon with truffle mashed potatoes and asparagus", price: 52, image_url: "/images/beef-tenderloin----filet-mignon-with-truffle-mashe.png", is_available: true, is_featured: false, display_order: 3, created_at: "", updated_at: "" },
  { id: 10, category_id: 2, category_name: "Main Courses", name: "Duck Confit", description: "Slow-cooked duck leg with cherry reduction and roasted vegetables", price: 38, image_url: "/images/duck-confit.png", is_available: true, is_featured: false, display_order: 4, created_at: "", updated_at: "" },
  { id: 11, category_id: 2, category_name: "Main Courses", name: "Lobster Ravioli", description: "Handmade pasta filled with Maine lobster in saffron cream sauce", price: 44, image_url: "/images/lobster-ravioli.png", is_available: true, is_featured: true, display_order: 5, created_at: "", updated_at: "" },
  { id: 12, category_id: 2, category_name: "Main Courses", name: "Rack of Lamb", description: "Herb-crusted lamb with mint pesto and potato gratin", price: 48, image_url: "/images/rack-of-lamb.png", is_available: true, is_featured: false, display_order: 6, created_at: "", updated_at: "" },
  { id: 13, category_id: 2, category_name: "Main Courses", name: "Chilean Sea Bass", description: "Miso-glazed sea bass with bok choy and ginger sauce", price: 46, image_url: "/images/chilean-sea-bass.png", is_available: true, is_featured: false, display_order: 7, created_at: "", updated_at: "" },
  { id: 14, category_id: 2, category_name: "Main Courses", name: "Osso Buco", description: "Braised veal shank with saffron risotto and gremolata", price: 42, image_url: "/images/osso-buco.png", is_available: true, is_featured: false, display_order: 8, created_at: "", updated_at: "" },
  { id: 15, category_id: 2, category_name: "Main Courses", name: "Pork Belly", description: "Slow-braised pork belly with apple glaze and mashed sweet potato", price: 36, image_url: "/images/-pork-belly----slow-braised-pork-belly-with-apple-.png", is_available: true, is_featured: false, display_order: 9, created_at: "", updated_at: "" },
  { id: 16, category_id: 2, category_name: "Main Courses", name: "Chicken Saltimbocca", description: "Pan-seared chicken breast with prosciutto and sage butter", price: 32, image_url: "/images/chicken-saltimbocca----pan-seared-chicken-breast-w.png", is_available: true, is_featured: false, display_order: 10, created_at: "", updated_at: "" },
  { id: 17, category_id: 2, category_name: "Main Courses", name: "Salmon Teriyaki", description: "Grilled Atlantic salmon with teriyaki glaze and steamed rice", price: 34, image_url: "/images/salmon-teriyaki----grilled-atlantic-salmon-with-te.png", is_available: true, is_featured: false, display_order: 11, created_at: "", updated_at: "" },
  { id: 18, category_id: 2, category_name: "Main Courses", name: "Vegetarian Wellington", description: "Puff pastry filled with roasted vegetables and mushroom duxelles", price: 28, image_url: "/images/vegetarian-wellington----puff-pastry-filled-with-r.png", is_available: true, is_featured: false, display_order: 12, created_at: "", updated_at: "" },
  
  // Desserts
  { id: 19, category_id: 3, category_name: "Desserts", name: "Chocolate Symphony", description: "Dark chocolate mousse with berry compote and gold leaf", price: 18, image_url: "/images/-chocolate-symphony----dark-chocolate-mousse-with-.png", is_available: true, is_featured: true, display_order: 1, created_at: "", updated_at: "" },
  { id: 20, category_id: 3, category_name: "Desserts", name: "Classic Tiramisu", description: "Traditional Italian dessert with mascarpone and espresso", price: 14, image_url: "/images/classic-tiramisu.png", is_available: true, is_featured: false, display_order: 2, created_at: "", updated_at: "" },
  { id: 21, category_id: 3, category_name: "Desserts", name: "Creme Brulee", description: "Vanilla bean custard with caramelized sugar crust", price: 12, image_url: "/images/creme-brulee.png", is_available: true, is_featured: false, display_order: 3, created_at: "", updated_at: "" },
  { id: 22, category_id: 3, category_name: "Desserts", name: "Chocolate Lava Cake", description: "Warm molten chocolate cake with vanilla ice cream", price: 14, image_url: "/images/chocolate-lava-cake.png", is_available: true, is_featured: false, display_order: 4, created_at: "", updated_at: "" },
  { id: 23, category_id: 3, category_name: "Desserts", name: "Lemon Tart", description: "Buttery pastry shell filled with tangy lemon curd and meringue", price: 12, image_url: "/images/-lemon-tart----buttery-pastry-shell-filled-with-ta.png", is_available: true, is_featured: false, display_order: 5, created_at: "", updated_at: "" },
  { id: 24, category_id: 3, category_name: "Desserts", name: "Panna Cotta", description: "Silky vanilla cream with seasonal berry compote", price: 10, image_url: "/images/panna-cotta.png", is_available: true, is_featured: false, display_order: 6, created_at: "", updated_at: "" },
  { id: 25, category_id: 3, category_name: "Desserts", name: "Apple Tarte Tatin", description: "Upside-down apple tart with caramel and vanilla ice cream", price: 14, image_url: "/images/-apple-tarte-tatin----upside-down-apple-tart-with-.png", is_available: true, is_featured: false, display_order: 7, created_at: "", updated_at: "" },
  { id: 26, category_id: 3, category_name: "Desserts", name: "Gelato Selection", description: "Three scoops of artisanal gelato of your choice", price: 12, image_url: "/images/-gelato-selection----three-scoops-of-artisanal-gel.png", is_available: true, is_featured: false, display_order: 8, created_at: "", updated_at: "" },
  { id: 27, category_id: 3, category_name: "Desserts", name: "New York Cheesecake", description: "Rich cheesecake with graham cracker crust and strawberry sauce", price: 12, image_url: "/images/new-york-cheesecake----rich-cheesecake-with-graham.png", is_available: true, is_featured: false, display_order: 9, created_at: "", updated_at: "" },
  
  // Beverages
  { id: 28, category_id: 4, category_name: "Beverages", name: "Savoria Signature Cocktail", description: "Gin, elderflower, cucumber and lime", price: 16, image_url: "/images/-savoria-signature-cocktail----gin--elderflower--c.png", is_available: true, is_featured: true, display_order: 1, created_at: "", updated_at: "" },
  { id: 29, category_id: 4, category_name: "Beverages", name: "Old Fashioned", description: "Premium bourbon with house-made bitters and orange", price: 14, image_url: "/images/-old-fashioned----premium-bourbon-with-house-made-.png", is_available: true, is_featured: false, display_order: 2, created_at: "", updated_at: "" },
  { id: 30, category_id: 4, category_name: "Beverages", name: "Espresso Martini", description: "Vodka, coffee liqueur, and fresh espresso", price: 15, image_url: "/images/espresso-martini----vodka--coffee-liqueur--and-fre.png", is_available: true, is_featured: false, display_order: 3, created_at: "", updated_at: "" },
  { id: 31, category_id: 4, category_name: "Beverages", name: "House Wine - Red", description: "Cabernet Sauvignon from Napa Valley", price: 12, image_url: "/images/bottle--house-wine---red----cabernet-sauvignon-fro.png", is_available: true, is_featured: false, display_order: 4, created_at: "", updated_at: "" },
  { id: 32, category_id: 4, category_name: "Beverages", name: "House Wine - White", description: "Chardonnay from Sonoma", price: 12, image_url: "/images/bottle--house-wine---white----chardonnay-from-sono.png", is_available: true, is_featured: false, display_order: 5, created_at: "", updated_at: "" },
  { id: 33, category_id: 4, category_name: "Beverages", name: "Champagne", description: "Dom Perignon Vintage", price: 350, image_url: "/images/bottle--champagne----dom-p-rignon-vintage-.png", is_available: true, is_featured: false, display_order: 6, created_at: "", updated_at: "" },
  { id: 34, category_id: 4, category_name: "Beverages", name: "Craft Beer Selection", description: "Local brewery rotation", price: 8, image_url: "/images/bottle--craft-beer-selection----local-brewery-rota.png", is_available: true, is_featured: false, display_order: 7, created_at: "", updated_at: "" },
  { id: 35, category_id: 4, category_name: "Beverages", name: "Coffee Selection", description: "Espresso, cappuccino, or latte", price: 5, image_url: "/images/-cup--coffee-selection----espresso--cappuccino--or.png", is_available: true, is_featured: false, display_order: 8, created_at: "", updated_at: "" },
  { id: 36, category_id: 4, category_name: "Beverages", name: "Premium Tea", description: "Earl Grey, green tea, or chamomile", price: 4, image_url: "/images/cup--premium-tea----earl-grey--green-tea--or-chamo.png", is_available: true, is_featured: false, display_order: 9, created_at: "", updated_at: "" },
  { id: 37, category_id: 4, category_name: "Beverages", name: "Fresh Juice", description: "Orange, apple, or cranberry", price: 6, image_url: "/images/fresh-juice----orange--apple--or-cranberry-.png", is_available: true, is_featured: false, display_order: 10, created_at: "", updated_at: "" },
  { id: 38, category_id: 4, category_name: "Beverages", name: "Virgin Mojito", description: "Fresh mint, lime, and sparkling water", price: 8, image_url: "/images/-mocktail---virgin-mojito----fresh-mint--lime--and.png", is_available: true, is_featured: false, display_order: 11, created_at: "", updated_at: "" },
  { id: 39, category_id: 4, category_name: "Beverages", name: "Sparkling Water", description: "San Pellegrino or Perrier", price: 4, image_url: "/images/sparkling-water----san-pellegrino-or-perrier-.png", is_available: true, is_featured: false, display_order: 12, created_at: "", updated_at: "" },
]

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)

  const filteredItems = useMemo(() => {
    if (selectedCategory === "all") return menuItems
    return menuItems.filter((item) => item.category_name === selectedCategory)
  }, [selectedCategory])

  const groupedItems = useMemo(() => {
    const groups: Record<string, MenuItem[]> = {}
    filteredItems.forEach((item) => {
      const category = item.category_name || "Other"
      if (!groups[category]) {
        groups[category] = []
      }
      groups[category].push(item)
    })
    return groups
  }, [filteredItems])

  return (
    <MainLayout showFooter={false}>
      {/* Header */}
      <section className="bg-secondary pt-32 pb-8 px-4 lg:px-40">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl font-bold mb-4">Our Menu</h1>
          <p className="font-serif text-xl text-muted-foreground">
            Discover our carefully crafted dishes made with the finest ingredients
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 px-4 lg:px-40 sticky top-[72px] bg-background z-40 border-b">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2">
            <Button
              variant={selectedCategory === "all" ? "default" : "ghost"}
              className={cn(
                "rounded-full",
                selectedCategory === "all" 
                  ? "bg-primary text-white" 
                  : "text-muted-foreground hover:bg-primary/10 hover:text-primary"
              )}
              onClick={() => setSelectedCategory("all")}
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.name ? "default" : "ghost"}
                className={cn(
                  "rounded-full",
                  selectedCategory === category.name
                    ? "bg-primary text-white"
                    : "text-muted-foreground hover:bg-primary/10 hover:text-primary"
                )}
                onClick={() => setSelectedCategory(category.name)}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-12 px-4 lg:px-40">
        <div className="max-w-6xl mx-auto space-y-12">
          {Object.entries(groupedItems).map(([categoryName, items]) => (
            <div key={categoryName}>
              <h2 className="font-serif text-3xl font-bold text-primary text-center mb-8">
                {categoryName}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    onViewDetails={() => setSelectedItem(item)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cart FAB */}
      <CartFab />

      {/* Item Details Modal */}
      <MenuItemModal
        item={selectedItem}
        open={!!selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </MainLayout>
  )
}
