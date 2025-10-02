import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Star, Clock, DollarSign, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const restaurants = [
  { id: 1, name: "Pizza Paradise", cuisine: "Italian", rating: 4.8, deliveryTime: "25-30 min", minOrder: "$15", logo: "PP" },
  { id: 2, name: "Burger House", cuisine: "American", rating: 4.6, deliveryTime: "20-25 min", minOrder: "$12", logo: "BH" },
  { id: 3, name: "Sushi Master", cuisine: "Japanese", rating: 4.9, deliveryTime: "30-35 min", minOrder: "$20", logo: "SM" },
  { id: 4, name: "Taco Fiesta", cuisine: "Mexican", rating: 4.7, deliveryTime: "25-30 min", minOrder: "$10", logo: "TF" },
  { id: 5, name: "Curry Palace", cuisine: "Indian", rating: 4.5, deliveryTime: "35-40 min", minOrder: "$18", logo: "CP" },
  { id: 6, name: "Dragon Wok", cuisine: "Chinese", rating: 4.8, deliveryTime: "25-30 min", minOrder: "$15", logo: "DW" },
  { id: 7, name: "Mediterranean Grill", cuisine: "Greek", rating: 4.7, deliveryTime: "30-35 min", minOrder: "$16", logo: "MG" },
  { id: 8, name: "Thai Spice", cuisine: "Thai", rating: 4.6, deliveryTime: "25-30 min", minOrder: "$14", logo: "TS" },
  { id: 9, name: "BBQ Pit", cuisine: "BBQ", rating: 4.9, deliveryTime: "35-40 min", minOrder: "$22", logo: "BP" },
  { id: 10, name: "Fresh Salads", cuisine: "Healthy", rating: 4.5, deliveryTime: "15-20 min", minOrder: "$12", logo: "FS" },
];

export default function Restaurants() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRestaurants = restaurants.filter(
    (restaurant) =>
      restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Link href="/">
          <Button variant="ghost" className="mb-6 gap-2" data-testid="button-back">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </Link>

        <h1 className="text-4xl font-poppins font-bold mb-4">
          All <span className="bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">Restaurants</span>
        </h1>
        <p className="text-muted-foreground mb-8">Browse and order from your favorite restaurants</p>

        <div className="mb-8">
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search restaurants or cuisines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12"
              data-testid="input-search-restaurants"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <Card key={restaurant.id} className="p-4 hover-elevate active-elevate-2 group" data-testid={`card-restaurant-${restaurant.id}`}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-16 h-16 rounded-full bg-card-foreground/5 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold bg-gradient-to-br from-primary to-destructive bg-clip-text text-transparent">
                    {restaurant.logo}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-poppins font-semibold text-lg truncate">{restaurant.name}</h3>
                  <Badge variant="secondary" className="text-xs mt-1">
                    {restaurant.cuisine}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-chart-2 text-chart-2" />
                  <span className="font-medium text-foreground">{restaurant.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{restaurant.deliveryTime}</span>
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  <span>{restaurant.minOrder}</span>
                </div>
              </div>

              <Button className="w-full" data-testid={`button-order-${restaurant.id}`}>
                View Menu
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
