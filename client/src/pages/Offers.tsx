import { useState, useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const offers = [
  {
    id: 1,
    title: "30% OFF on First Order",
    description: "New users get instant discount on their first order. Valid for all restaurants.",
    badge: "30% OFF",
    gradient: "from-primary via-chart-2 to-destructive",
    timeLeft: 3600,
    code: "FIRST30",
  },
  {
    id: 2,
    title: "Buy 1 Get 1 Free",
    description: "On selected pizzas and burgers this week. Limited time offer.",
    badge: "BOGO",
    gradient: "from-destructive via-pink-500 to-primary",
    timeLeft: 7200,
    code: "BOGO2024",
  },
  {
    id: 3,
    title: "Free Delivery",
    description: "On all orders above $25 - No delivery charges applied.",
    badge: "FREE",
    gradient: "from-chart-2 via-primary to-chart-3",
    timeLeft: 5400,
    code: "FREEDEL",
  },
  {
    id: 4,
    title: "Weekend Special",
    description: "Get 25% off on all orders during weekends. Saturday & Sunday only.",
    badge: "25% OFF",
    gradient: "from-purple-500 via-primary to-destructive",
    timeLeft: 9000,
    code: "WEEKEND25",
  },
  {
    id: 5,
    title: "Lunch Deal",
    description: "Order between 12 PM - 3 PM and save 20% on your meal.",
    badge: "20% OFF",
    gradient: "from-orange-500 via-chart-2 to-primary",
    timeLeft: 6300,
    code: "LUNCH20",
  },
  {
    id: 6,
    title: "Family Pack",
    description: "Order for 4 or more and get 15% discount on total bill.",
    badge: "15% OFF",
    gradient: "from-green-500 via-chart-2 to-primary",
    timeLeft: 4800,
    code: "FAMILY15",
  },
];

export default function Offers() {
  const { toast } = useToast();
  const [timers, setTimers] = useState<{ [key: number]: number }>(
    offers.reduce((acc, offer) => ({ ...acc, [offer.id]: offer.timeLeft }), {})
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers((prev) =>
        Object.keys(prev).reduce(
          (acc, key) => ({
            ...acc,
            [key]: prev[parseInt(key)] > 0 ? prev[parseInt(key)] - 1 : offers.find(o => o.id === parseInt(key))?.timeLeft || 0,
          }),
          {}
        )
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return {
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(secs).padStart(2, "0"),
    };
  };

  const handleClaimOffer = (offer: typeof offers[0]) => {
    toast({
      title: "Offer Claimed!",
      description: `Your code: ${offer.code}. Applied to your next order.`,
    });
  };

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
          Special <span className="bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">Offers</span>
        </h1>
        <p className="text-muted-foreground mb-8">Don't miss out on these amazing deals</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map((offer) => {
            const time = formatTime(timers[offer.id] || 0);
            return (
              <Card
                key={offer.id}
                className={`p-8 bg-gradient-to-br ${offer.gradient} text-white overflow-hidden`}
                data-testid={`card-offer-${offer.id}`}
              >
                <Badge className="mb-4 bg-white/20 backdrop-blur-sm text-white border-white/30">
                  {offer.badge}
                </Badge>
                <h3 className="text-2xl font-poppins font-bold mb-3">{offer.title}</h3>
                <p className="text-white/90 mb-6">{offer.description}</p>

                <div className="flex items-center gap-2 mb-6">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-2 py-1">
                    <span className="text-lg font-bold">{time.hours}</span>
                  </div>
                  <span>:</span>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-2 py-1">
                    <span className="text-lg font-bold">{time.minutes}</span>
                  </div>
                  <span>:</span>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-2 py-1">
                    <span className="text-lg font-bold">{time.seconds}</span>
                  </div>
                </div>

                <Button
                  className="w-full bg-white text-primary hover:bg-white/90"
                  onClick={() => handleClaimOffer(offer)}
                  data-testid={`button-claim-${offer.id}`}
                >
                  Claim Offer Now
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
