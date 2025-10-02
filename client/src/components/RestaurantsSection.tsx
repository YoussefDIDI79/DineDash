import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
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

const menuItems = [
  { name: "Margherita Pizza", price: 18.99, image: "🍕" },
  { name: "Pepperoni Pizza", price: 20.99, image: "🍕" },
  { name: "Veggie Supreme", price: 19.99, image: "🍕" },
  { name: "BBQ Chicken", price: 22.99, image: "🍕" },
];

export default function RestaurantsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState<typeof restaurants[0] | null>(null);
  const { toast } = useToast();

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleOrderClick = (restaurant: typeof restaurants[0]) => {
    setSelectedRestaurant(restaurant);
  };

  const handleAddToCart = (item: typeof menuItems[0]) => {
    toast({
      title: "Added to cart",
      description: `${item.name} from ${selectedRestaurant?.name}`,
    });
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
              onOrderClick={() => handleOrderClick(restaurant)}
            />
          ))}
        </div>
      </div>

      <Dialog open={!!selectedRestaurant} onOpenChange={() => setSelectedRestaurant(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-poppins">
              {selectedRestaurant?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
              <Badge>{selectedRestaurant?.cuisine}</Badge>
              <span>⭐ {selectedRestaurant?.rating}</span>
              <span>🕐 {selectedRestaurant?.deliveryTime}</span>
              <span>💵 Min: {selectedRestaurant?.minOrder}</span>
            </div>

            <h3 className="font-semibold text-lg mb-4">Popular Items</h3>
            <div className="grid grid-cols-2 gap-4">
              {menuItems.map((item, index) => (
                <div key={index} className="border border-border rounded-lg p-4">
                  <div className="text-4xl mb-2">{item.image}</div>
                  <h4 className="font-medium mb-1">{item.name}</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">${item.price}</span>
                    <Button size="sm" onClick={() => handleAddToCart(item)}>
                      Add
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
