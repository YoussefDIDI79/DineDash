import { useState } from "react";
import { Button } from "@/components/ui/button";
import DishCard from "./DishCard";

const categories = ["All", "Pizza", "Burgers", "Sushi", "Desserts", "Drinks", "Salads", "Pasta"];

const dishes = [
  { name: "Margherita Pizza", restaurant: "Pizza Paradise", price: 18.99, discount: 20, image: "🍕", category: "Pizza" },
  { name: "Classic Burger", restaurant: "Burger House", price: 12.99, discount: 0, image: "🍔", category: "Burgers" },
  { name: "Salmon Sushi Roll", restaurant: "Sushi Master", price: 22.99, discount: 15, image: "🍣", category: "Sushi" },
  { name: "Chocolate Cake", restaurant: "Sweet Treats", price: 8.99, discount: 10, image: "🍰", category: "Desserts" },
  { name: "Fresh Lemonade", restaurant: "Juice Bar", price: 4.99, discount: 0, image: "🍋", category: "Drinks" },
  { name: "Caesar Salad", restaurant: "Fresh Salads", price: 9.99, discount: 0, image: "🥗", category: "Salads" },
  { name: "Pepperoni Pizza", restaurant: "Pizza Paradise", price: 20.99, discount: 25, image: "🍕", category: "Pizza" },
  { name: "Cheese Burger", restaurant: "Burger House", price: 14.99, discount: 0, image: "🍔", category: "Burgers" },
  { name: "Carbonara Pasta", restaurant: "Italian Bistro", price: 16.99, discount: 0, image: "🍝", category: "Pasta" },
];

interface TrendingDishesSectionProps {
  onAddToCart?: (item: { name: string; price: number }) => void;
}

export default function TrendingDishesSection({ onAddToCart }: TrendingDishesSectionProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredDishes =
    activeCategory === "All"
      ? dishes
      : dishes.filter((dish) => dish.category === activeCategory);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-center mb-4">
          Trending <span className="bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">Dishes</span>
        </h2>
        <p className="text-center text-muted-foreground mb-8">
          Most popular dishes from top restaurants
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              data-testid={`button-category-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDishes.map((dish, index) => {
            const discountedPrice = dish.discount ? dish.price - (dish.price * dish.discount) / 100 : dish.price;
            return (
              <DishCard
                key={index}
                {...dish}
                onAddToCart={() => onAddToCart?.({ name: dish.name, price: discountedPrice })}
                onToggleFavorite={(isFav) => console.log(`${dish.name} favorite:`, isFav)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
