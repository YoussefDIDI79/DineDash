import { Smartphone, Star, Zap, Shield, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiApple, SiGoogleplay } from "react-icons/si";
import appMockup from "@assets/generated_images/Food_delivery_app_mockup_7d2e7ae2.png";

const benefits = [
  { icon: Star, text: "Exclusive app-only deals and discounts" },
  { icon: Zap, text: "Faster ordering with saved preferences" },
  { icon: Shield, text: "Secure payments and data protection" },
  { icon: Gift, text: "Earn loyalty points with every order" },
];

export default function MobileAppSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl font-poppins font-bold mb-4">
              Download Our <span className="bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">Mobile App</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get the best food delivery experience with our mobile app. Order on the go and enjoy exclusive app-only benefits.
            </p>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="flex items-center gap-3" data-testid={`benefit-${index}`}>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-destructive flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-foreground">{benefit.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              <Button
                size="lg"
                className="gap-2 bg-black text-white hover:bg-black/90"
                data-testid="button-app-store"
              >
                <SiApple className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </Button>
              <Button
                size="lg"
                className="gap-2 bg-black text-white hover:bg-black/90"
                data-testid="button-google-play"
              >
                <SiGoogleplay className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-xs">Get it on</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-24 h-24 bg-white rounded-lg p-2 flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-primary to-destructive rounded flex items-center justify-center">
                  <Smartphone className="w-12 h-12 text-white" />
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Scan to Download</p>
                <p className="text-xs text-muted-foreground">Quick QR Code Access</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-destructive/30 rounded-3xl blur-3xl"></div>
              <img
                src={appMockup}
                alt="Mobile App"
                className="relative z-10 w-full max-w-sm animate-float"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
