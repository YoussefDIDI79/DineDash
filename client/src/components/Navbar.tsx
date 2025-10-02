import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingCart, Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface NavbarProps {
  cartItemCount?: number;
  onCartClick?: () => void;
}

export default function Navbar({ cartItemCount = 0, onCartClick }: NavbarProps) {
  const [isDark, setIsDark] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-lg shadow-lg h-16"
          : "bg-transparent h-20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-destructive flex items-center justify-center">
              <span className="text-2xl font-bold text-white">F</span>
            </div>
            <span className="text-2xl font-poppins font-bold bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">
              FoodHub
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className={`font-medium transition-colors ${location === "/" ? "text-primary" : "text-foreground hover:text-primary"}`} data-testid="link-home">
              Home
            </Link>
            <Link href="/restaurants" className={`font-medium transition-colors ${location === "/restaurants" ? "text-primary" : "text-foreground hover:text-primary"}`} data-testid="link-restaurants">
              Restaurants
            </Link>
            <Link href="/offers" className={`font-medium transition-colors ${location === "/offers" ? "text-primary" : "text-foreground hover:text-primary"}`} data-testid="link-offers">
              Offers
            </Link>
            <Link href="/help" className={`font-medium transition-colors ${location === "/help" ? "text-primary" : "text-foreground hover:text-primary"}`} data-testid="link-help">
              Help
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsDark(!isDark)}
              data-testid="button-theme-toggle"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={onCartClick}
              data-testid="button-cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <Badge
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  variant="destructive"
                  data-testid="badge-cart-count"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <div className="px-4 py-3 space-y-2">
            <Link href="/" className="block py-2 text-foreground hover:text-primary transition-colors" data-testid="link-mobile-home">
              Home
            </Link>
            <Link href="/restaurants" className="block py-2 text-foreground hover:text-primary transition-colors" data-testid="link-mobile-restaurants">
              Restaurants
            </Link>
            <Link href="/offers" className="block py-2 text-foreground hover:text-primary transition-colors" data-testid="link-mobile-offers">
              Offers
            </Link>
            <Link href="/help" className="block py-2 text-foreground hover:text-primary transition-colors" data-testid="link-mobile-help">
              Help
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
