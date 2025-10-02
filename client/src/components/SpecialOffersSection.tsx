import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const offers = [
  {
    title: "30% OFF on First Order",
    description: "New users get instant discount on their first order",
    badge: "30% OFF",
    gradient: "from-primary via-chart-2 to-destructive",
    timeLeft: 3600,
    code: "FIRST30",
  },
  {
    title: "Buy 1 Get 1 Free",
    description: "On selected pizzas and burgers this week",
    badge: "BOGO",
    gradient: "from-destructive via-pink-500 to-primary",
    timeLeft: 7200,
    code: "BOGO2024",
  },
  {
    title: "Free Delivery",
    description: "On all orders above $25 - Limited time offer",
    badge: "FREE",
    gradient: "from-chart-2 via-primary to-chart-3",
    timeLeft: 5400,
    code: "FREEDEL",
  },
];

export default function SpecialOffersSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(offers[activeIndex].timeLeft);
  const { toast } = useToast();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : offers[activeIndex].timeLeft));
    }, 1000);

    return () => clearInterval(timer);
  }, [activeIndex]);

  useEffect(() => {
    setTimeLeft(offers[activeIndex].timeLeft);
  }, [activeIndex]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % offers.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + offers.length) % offers.length);
  };

  const handleClaimOffer = () => {
    toast({
      title: "Offer Claimed!",
      description: `Your code: ${offers[activeIndex].code}. Applied to your next order.`,
    });
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-center mb-12">
          Special <span className="bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">Offers</span>
        </h2>

        <div className="relative">
          <Card className={`p-8 sm:p-12 bg-gradient-to-br ${offers[activeIndex].gradient} text-white overflow-hidden`}>
            <div className="relative z-10">
              <Badge className="mb-4 bg-white/20 backdrop-blur-sm text-white border-white/30" data-testid="badge-offer">
                {offers[activeIndex].badge}
              </Badge>
              <h3 className="text-3xl sm:text-4xl font-poppins font-bold mb-3">
                {offers[activeIndex].title}
              </h3>
              <p className="text-lg sm:text-xl mb-6 text-white/90">
                {offers[activeIndex].description}
              </p>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                    <span className="text-2xl font-bold">{String(hours).padStart(2, "0")}</span>
                  </div>
                  <span className="text-xl">:</span>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                    <span className="text-2xl font-bold">{String(minutes).padStart(2, "0")}</span>
                  </div>
                  <span className="text-xl">:</span>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                    <span className="text-2xl font-bold">{String(seconds).padStart(2, "0")}</span>
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
                onClick={handleClaimOffer}
                data-testid="button-claim-offer"
              >
                Claim Offer Now
              </Button>
            </div>
          </Card>

          <div className="flex items-center justify-center gap-4 mt-6">
            <Button variant="outline" size="icon" onClick={prevSlide} data-testid="button-prev-offer">
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex gap-2">
              {offers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === activeIndex ? "bg-primary w-8" : "bg-border"
                  }`}
                  data-testid={`button-offer-dot-${index}`}
                />
              ))}
            </div>
            <Button variant="outline" size="icon" onClick={nextSlide} data-testid="button-next-offer">
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
