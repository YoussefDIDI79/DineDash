import { useState, useEffect } from "react";
import { Search, SlidersHorizontal, Clock, DollarSign, Star, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import burgerImg from "@assets/generated_images/Gourmet_burger_floating_image_a37488b3.png";
import pizzaImg from "@assets/generated_images/Pizza_slice_floating_image_1c51b46c.png";
import sushiImg from "@assets/generated_images/Sushi_rolls_floating_image_1984bf96.png";
import dessertImg from "@assets/generated_images/Chocolate_dessert_floating_image_0029902e.png";

const typingTexts = [
  "Delicious Food Delivered to Your Doorstep",
  "Order from Your Favorite Restaurants",
  "Fast Delivery, Great Taste",
];

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typingText, setTypingText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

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
          <Button variant="outline" className="gap-2" data-testid="button-filter-cuisine">
            <UtensilsCrossed className="w-4 h-4" />
            Cuisine
          </Button>
          <Button variant="outline" className="gap-2" data-testid="button-filter-price">
            <DollarSign className="w-4 h-4" />
            Price
          </Button>
          <Button variant="outline" className="gap-2" data-testid="button-filter-rating">
            <Star className="w-4 h-4" />
            Rating
          </Button>
          <Button variant="outline" className="gap-2" data-testid="button-filter-delivery">
            <Clock className="w-4 h-4" />
            Delivery Time
          </Button>
          <Button variant="outline" size="icon" data-testid="button-more-filters">
            <SlidersHorizontal className="w-4 h-4" />
          </Button>
        </div>

        <Button
          size="lg"
          className="text-lg px-8 h-12 bg-gradient-to-r from-primary to-destructive hover:opacity-90 transition-opacity"
          data-testid="button-explore"
        >
          Explore Restaurants
        </Button>
      </div>
    </section>
  );
}
