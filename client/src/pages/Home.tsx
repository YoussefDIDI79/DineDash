import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import RestaurantsSection from "@/components/RestaurantsSection";
import TrendingDishesSection from "@/components/TrendingDishesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CategoriesSection from "@/components/CategoriesSection";
import SpecialOffersSection from "@/components/SpecialOffersSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import MobileAppSection from "@/components/MobileAppSection";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import LiveChatWidget from "@/components/LiveChatWidget";
import OrderTrackingWidget from "@/components/OrderTrackingWidget";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, Minus, Plus, Package } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  const addToCart = (item: { name: string; price: number }) => {
    setCartItems((items) => {
      const existingItem = items.find((i) => i.name === item.name);
      if (existingItem) {
        toast({
          title: "Item updated",
          description: `${item.name} quantity increased`,
        });
        return items.map((i) =>
          i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        toast({
          title: "Added to cart",
          description: `${item.name} has been added to your cart`,
        });
        return [
          ...items,
          { id: Date.now().toString(), name: item.name, price: item.price, quantity: 1 },
        ];
      }
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleCheckout = () => {
    toast({
      title: "Order Placed!",
      description: "Your order is being prepared. Track it now!",
    });
    setIsCartOpen(false);
    setCartItems([]);
    setTimeout(() => setIsTrackingOpen(true), 1000);
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen">
      <Navbar
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <main>
        <HeroSection />
        <FeaturesSection />
        <RestaurantsSection />
        <TrendingDishesSection onAddToCart={addToCart} />
        <HowItWorksSection />
        <CategoriesSection />
        <SpecialOffersSection />
        <TestimonialsSection />
        <MobileAppSection />
        <NewsletterSection />
      </main>

      <Footer />
      <BackToTop />
      <LiveChatWidget />

      <Button
        onClick={() => setIsTrackingOpen(true)}
        className="fixed bottom-8 right-24 z-40 h-12 gap-2 shadow-lg bg-gradient-to-r from-primary to-destructive hover:opacity-90"
        data-testid="button-track-order"
      >
        <Package className="w-5 h-5" />
        Track Order
      </Button>

      <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
        <SheetContent className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="text-2xl font-poppins">Your Cart</SheetTitle>
          </SheetHeader>

          <div className="mt-8 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Your cart is empty</p>
              </div>
            ) : (
              <>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 p-4 rounded-lg bg-card border border-border"
                    data-testid={`cart-item-${item.id}`}
                  >
                    <div className="flex-1">
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.id, -1)}
                        data-testid={`button-decrease-${item.id}`}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-8 text-center font-medium" data-testid={`quantity-${item.id}`}>
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.id, 1)}
                        data-testid={`button-increase-${item.id}`}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, -item.quantity)}
                      data-testid={`button-remove-${item.id}`}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}

                <div className="border-t border-border pt-4 mt-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-semibold">Total</span>
                    <span className="text-2xl font-bold" data-testid="text-total-price">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>

                  <Button
                    className="w-full h-12 text-lg bg-gradient-to-r from-primary to-destructive hover:opacity-90 transition-opacity"
                    onClick={handleCheckout}
                    data-testid="button-checkout"
                  >
                    Checkout
                  </Button>
                </div>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>

      <Dialog open={isTrackingOpen} onOpenChange={setIsTrackingOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Order Tracking</DialogTitle>
          </DialogHeader>
          <OrderTrackingWidget />
        </DialogContent>
      </Dialog>
    </div>
  );
}
