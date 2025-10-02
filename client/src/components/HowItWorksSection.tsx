import { Search, CheckCircle, CreditCard, UtensilsCrossed } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Browse Menu",
    description: "Explore restaurants and dishes in your area",
    number: 1,
  },
  {
    icon: CheckCircle,
    title: "Select Items",
    description: "Choose your favorite meals and customize",
    number: 2,
  },
  {
    icon: CreditCard,
    title: "Secure Payment",
    description: "Pay safely with multiple payment options",
    number: 3,
  },
  {
    icon: UtensilsCrossed,
    title: "Enjoy Food",
    description: "Get it delivered hot and fresh to your door",
    number: 4,
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-center mb-4">
          How It <span className="bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">Works</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Four simple steps to get your favorite food delivered
        </p>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-chart-2 to-destructive -translate-y-1/2"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center" data-testid={`step-${index}`}>
                  <div className="relative inline-block mb-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-destructive flex items-center justify-center">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">{step.number}</span>
                    </div>
                  </div>
                  <h3 className="font-poppins font-semibold text-xl mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
