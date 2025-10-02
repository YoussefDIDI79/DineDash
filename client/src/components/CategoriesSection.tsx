import { useState } from "react";

const categories = [
  { name: "Italian", icon: "🍝", color: "from-red-500 to-orange-500" },
  { name: "Chinese", icon: "🥡", color: "from-yellow-500 to-red-500" },
  { name: "Indian", icon: "🍛", color: "from-orange-500 to-red-600" },
  { name: "Mexican", icon: "🌮", color: "from-yellow-400 to-orange-500" },
  { name: "Japanese", icon: "🍱", color: "from-red-400 to-pink-500" },
  { name: "Arabic", icon: "🥙", color: "from-amber-500 to-red-500" },
  { name: "Fast Food", icon: "🍔", color: "from-red-500 to-yellow-500" },
  { name: "Healthy", icon: "🥗", color: "from-green-500 to-emerald-500" },
  { name: "Seafood", icon: "🦞", color: "from-blue-500 to-cyan-500" },
  { name: "Desserts", icon: "🍰", color: "from-pink-500 to-purple-500" },
  { name: "Breakfast", icon: "🍳", color: "from-yellow-500 to-orange-400" },
  { name: "BBQ", icon: "🍖", color: "from-orange-600 to-red-600" },
];

export default function CategoriesSection() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-center mb-4">
          Explore <span className="bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">Cuisines</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Discover food from around the world
        </p>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(category.name)}
              className={`group flex flex-col items-center gap-3 transition-all duration-300 ${
                activeCategory === category.name ? "scale-110" : ""
              }`}
              data-testid={`button-category-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center text-4xl sm:text-5xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 ${
                  activeCategory === category.name ? "ring-4 ring-primary ring-offset-2 ring-offset-background" : ""
                }`}
              >
                {category.icon}
              </div>
              <span className="font-medium text-sm sm:text-base text-center">{category.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
