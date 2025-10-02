import { useState, useEffect } from "react";
import { Search, SlidersHorizontal, Clock, DollarSign, Star, UtensilsCrossed, X } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import burgerImg from "@assets/generated_images/Gourmet_burger_floating_image_a37488b3.png";
import pizzaImg from "@assets/generated_images/Pizza_slice_floating_image_1c51b46c.png";
import sushiImg from "@assets/generated_images/Sushi_rolls_floating_image_1984bf96.png";
import dessertImg from "@assets/generated_images/Chocolate_dessert_floating_image_0029902e.png";

const typingTexts = [
  "Delicious Food Delivered to Your Doorstep",
  "Order from Your Favorite Restaurants",
  "Fast Delivery, Great Taste",
];

const cuisines = ["All", "Italian", "American", "Japanese", "Mexican", "Indian", "Chinese", "Greek", "Thai", "BBQ"];

export default function HeroSection() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [typingText, setTypingText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const [showCuisineFilter, setShowCuisineFilter] = useState(false);
  const [showPriceFilter, setShowPriceFilter] = useState(false);
  const [showRatingFilter, setShowRatingFilter] = useState(false);
  const [showDeliveryFilter, setShowDeliveryFilter] = useState(false);
  
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [minRating, setMinRating] = useState(0);
  const [maxDeliveryTime, setMaxDeliveryTime] = useState(60);

  useEffect(() => {
    const currentText = typingTexts[textIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (typingText.length < currentText.length) {
            setTypingText(currentText.slice(0, typingText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (typingText.length > 0) {
            setTypingText(typingText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setTextIndex((textIndex + 1) % typingTexts.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [typingText, textIndex, isDeleting]);

  const handleExploreRestaurants = () => {
    setLocation("/restaurants");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-destructive/20"></div>
      
      <div className="absolute top-20 right-10 w-64 h-64 animate-float" style={{ animationDelay: "0s" }}>
        <img src={burgerImg} alt="" className="w-full h-full object-contain opacity-80" />
      </div>
      <div className="absolute bottom-20 left-10 w-48 h-48 animate-float" style={{ animationDelay: "1s" }}>
        <img src={pizzaImg} alt="" className="w-full h-full object-contain opacity-80" />
      </div>
      <div className="absolute top-40 left-20 w-40 h-40 animate-float" style={{ animationDelay: "2s" }}>
        <img src={sushiImg} alt="" className="w-full h-full object-contain opacity-80" />
      </div>
      <div className="absolute bottom-40 right-20 w-56 h-56 animate-float" style={{ animationDelay: "1.5s" }}>
        <img src={dessertImg} alt="" className="w-full h-full object-contain opacity-80" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-poppins font-bold mb-6">
          <span className="bg-gradient-to-r from-primary via-chart-2 to-destructive bg-clip-text text-transparent">
            {typingText}
            <span className="animate-pulse-glow">|</span>
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Browse thousands of restaurants, order with ease, and enjoy fast delivery right to your door
        </p>

        <div className="max-w-3xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for restaurants or dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 h-14 text-lg bg-card/50 backdrop-blur-sm border-border"
              data-testid="input-search"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <Button 
            variant="outline" 
            className="gap-2" 
            onClick={() => setShowCuisineFilter(true)}
            data-testid="button-filter-cuisine"
          >
            <UtensilsCrossed className="w-4 h-4" />
            Cuisine
            {selectedCuisine !== "All" && <span className="text-xs">({selectedCuisine})</span>}
          </Button>
          <Button 
            variant="outline" 
            className="gap-2" 
            onClick={() => setShowPriceFilter(true)}
            data-testid="button-filter-price"
          >
            <DollarSign className="w-4 h-4" />
            Price
            {(priceRange[0] > 0 || priceRange[1] < 100) && <span className="text-xs">(${priceRange[0]}-${priceRange[1]})</span>}
          </Button>
          <Button 
            variant="outline" 
            className="gap-2" 
            onClick={() => setShowRatingFilter(true)}
            data-testid="button-filter-rating"
          >
            <Star className="w-4 h-4" />
            Rating
            {minRating > 0 && <span className="text-xs">({minRating}+)</span>}
          </Button>
          <Button 
            variant="outline" 
            className="gap-2" 
            onClick={() => setShowDeliveryFilter(true)}
            data-testid="button-filter-delivery"
          >
            <Clock className="w-4 h-4" />
            Delivery Time
            {maxDeliveryTime < 60 && <span className="text-xs">({maxDeliveryTime} min)</span>}
          </Button>
          <Button variant="outline" size="icon" data-testid="button-more-filters">
            <SlidersHorizontal className="w-4 h-4" />
          </Button>
        </div>

        <Button
          size="lg"
          className="text-lg px-8 h-12 bg-gradient-to-r from-primary to-destructive hover:opacity-90 transition-opacity"
          onClick={handleExploreRestaurants}
          data-testid="button-explore"
        >
          Explore Restaurants
        </Button>
      </div>

      <Dialog open={showCuisineFilter} onOpenChange={setShowCuisineFilter}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Filter by Cuisine</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <RadioGroup value={selectedCuisine} onValueChange={setSelectedCuisine}>
              {cuisines.map((cuisine) => (
                <div key={cuisine} className="flex items-center space-x-2 py-2">
                  <RadioGroupItem value={cuisine} id={cuisine} />
                  <Label htmlFor={cuisine} className="cursor-pointer flex-1">
                    {cuisine}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => setShowCuisineFilter(false)} className="flex-1">Apply</Button>
            <Button variant="outline" onClick={() => { setSelectedCuisine("All"); setShowCuisineFilter(false); }}>
              Reset
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showPriceFilter} onOpenChange={setShowPriceFilter}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Filter by Price Range</DialogTitle>
          </DialogHeader>
          <div className="py-6">
            <div className="mb-4 text-center">
              <span className="text-2xl font-bold">${priceRange[0]} - ${priceRange[1]}</span>
            </div>
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              max={100}
              step={5}
              className="w-full"
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={() => setShowPriceFilter(false)} className="flex-1">Apply</Button>
            <Button variant="outline" onClick={() => { setPriceRange([0, 100]); setShowPriceFilter(false); }}>
              Reset
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showRatingFilter} onOpenChange={setShowRatingFilter}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Filter by Minimum Rating</DialogTitle>
          </DialogHeader>
          <div className="py-6">
            <div className="mb-4 text-center">
              <div className="flex items-center justify-center gap-2">
                <Star className="w-8 h-8 fill-chart-2 text-chart-2" />
                <span className="text-3xl font-bold">{minRating.toFixed(1)}+</span>
              </div>
            </div>
            <Slider
              value={[minRating]}
              onValueChange={(val) => setMinRating(val[0])}
              max={5}
              step={0.5}
              className="w-full"
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={() => setShowRatingFilter(false)} className="flex-1">Apply</Button>
            <Button variant="outline" onClick={() => { setMinRating(0); setShowRatingFilter(false); }}>
              Reset
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showDeliveryFilter} onOpenChange={setShowDeliveryFilter}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Filter by Maximum Delivery Time</DialogTitle>
          </DialogHeader>
          <div className="py-6">
            <div className="mb-4 text-center">
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-8 h-8 text-primary" />
                <span className="text-3xl font-bold">{maxDeliveryTime} min</span>
              </div>
            </div>
            <Slider
              value={[maxDeliveryTime]}
              onValueChange={(val) => setMaxDeliveryTime(val[0])}
              min={10}
              max={60}
              step={5}
              className="w-full"
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={() => setShowDeliveryFilter(false)} className="flex-1">Apply</Button>
            <Button variant="outline" onClick={() => { setMaxDeliveryTime(60); setShowDeliveryFilter(false); }}>
              Reset
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
