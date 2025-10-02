import { Truck, MapPin, CreditCard, DollarSign, Shield, Headphones, RotateCcw, Gift } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Get your food delivered in 30 minutes or less",
  },
  {
    icon: MapPin,
    title: "Live Tracking",
    description: "Track your order in real-time from restaurant to doorstep",
  },
  {
    icon: CreditCard,
    title: "Multiple Payments",
    description: "Pay with cards, wallets, or cash on delivery",
  },
  {
    icon: DollarSign,
    title: "Best Prices",
    description: "Enjoy competitive prices and exclusive deals",
  },
  {
    icon: Shield,
    title: "Quality Guarantee",
    description: "Fresh food with hygiene and safety standards",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer service at your fingertips",
  },
  {
    icon: RotateCcw,
    title: "Easy Refunds",
    description: "Hassle-free refund policy for your peace of mind",
  },
  {
    icon: Gift,
    title: "Loyalty Rewards",
    description: "Earn points with every order and get rewards",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-center mb-4">
          Why Choose <span className="bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">FoodHub</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Experience the best food delivery service with our premium features
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 hover-elevate active-elevate-2 transition-all duration-300 hover:scale-105 group overflow-visible"
                data-testid={`card-feature-${index}`}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-destructive flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-poppins font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
