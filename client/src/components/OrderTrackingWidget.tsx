import { useState, useEffect } from "react";
import { Package, Truck, CheckCircle, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const trackingSteps = [
  { icon: Package, label: "Order Confirmed", time: "2 min ago" },
  { icon: Clock, label: "Preparing", time: "In progress" },
  { icon: Truck, label: "Out for Delivery", time: "Pending" },
  { icon: CheckCircle, label: "Delivered", time: "Pending" },
];

export default function OrderTrackingWidget() {
  const [progress, setProgress] = useState(25);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 25;
        return prev + 5;
      });
      setCurrentStep(Math.floor((progress / 100) * trackingSteps.length));
    }, 2000);

    return () => clearInterval(interval);
  }, [progress]);

  return (
    <Card className="p-6 max-w-md mx-auto">
      <h3 className="font-poppins font-bold text-xl mb-4">Track Your Order</h3>
      <Progress value={progress} className="mb-6" />

      <div className="space-y-4">
        {trackingSteps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index <= currentStep;
          const isCurrent = index === currentStep;

          return (
            <div
              key={index}
              className={`flex items-center gap-4 ${
                isActive ? "opacity-100" : "opacity-40"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  isCurrent
                    ? "bg-gradient-to-r from-primary to-destructive text-white"
                    : isActive
                    ? "bg-primary/20 text-primary"
                    : "bg-border text-muted-foreground"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className={`font-medium ${isCurrent ? "text-primary" : ""}`}>
                  {step.label}
                </p>
                <p className="text-sm text-muted-foreground">{step.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
