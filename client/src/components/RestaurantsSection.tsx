import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import RestaurantCard from "./RestaurantCard";

const restaurants = [
  { name: "Pizza Paradise", cuisine: "Italian", rating: 4.8, deliveryTime: "25-30 min", minOrder: "$15", logo: "PP" },
  { name: "Burger House", cuisine: "American", rating: 4.6, deliveryTime: "20-25 min", minOrder: "$12", logo: "BH" },
  { name: "Sushi Master", cuisine: "Japanese", rating: 4.9, deliveryTime: "30-35 min", minOrder: "$20", logo: "SM" },
  { name: "Taco Fiesta", cuisine: "Mexican", rating: 4.7, deliveryTime: "25-30 min", minOrder: "$10", logo: "TF" },
  { name: "Curry Palace", cuisine: "Indian", rating: 4.5, deliveryTime: "35-40 min", minOrder: "$18", logo: "CP" },
  { name: "Dragon Wok", cuisine: "Chinese", rating: 4.8, deliveryTime: "25-30 min", minOrder: "$15", logo: "DW" },
  { name: "Mediterranean Grill", cuisine: "Greek", rating: 4.7, deliveryTime: "30-35 min", minOrder: "$16", logo: "MG" },
  { name: "Thai Spice", cuisine: "Thai", rating: 4.6, deliveryTime: "25-30 min", minOrder: "$14", logo: "TS" },
  { name: "BBQ Pit", cuisine: "BBQ", rating: 4.9, deliveryTime: "35-40 min", minOrder: "$22", logo: "BP" },
  { name: "Fresh Salads", cuisine: "Healthy", rating: 4.5, deliveryTime: "15-20 min", minOrder: "$12", logo: "FS" },
];

export default function RestaurantsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-poppins font-bold mb-2">
              Popular <span className="bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">Restaurants</span>
            </h2>
            <p className="text-muted-foreground">Explore top-rated restaurants in your area</p>
          </div>
          <div className="hidden md:flex gap-2">
            <Button variant="outline" size="icon" onClick={() => scroll("left")} data-testid="button-scroll-left">
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => scroll("right")} data-testid="button-scroll-right">
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {restaurants.map((restaurant, index) => (
            <RestaurantCard
              key={index}
              {...restaurant}
              onOrderClick={() => console.log(`Order from ${restaurant.name}`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
