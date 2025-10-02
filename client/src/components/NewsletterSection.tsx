import { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubscribe = () => {
    if (email) {
      toast({
        title: "Successfully subscribed!",
        description: "Check your email for a 20% discount code.",
      });
      setEmail("");
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-chart-2 to-destructive p-8 sm:p-12">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
          </div>

          <div className="relative z-10 text-center text-white">
            <Mail className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-poppins font-bold mb-3">
              Get 20% OFF on Your First Order
            </h2>
            <p className="text-lg sm:text-xl mb-8 text-white/90">
              Subscribe to our newsletter and receive exclusive deals
            </p>

            <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/20 backdrop-blur-sm border-white/30 text-white placeholder:text-white/70 h-12"
                data-testid="input-newsletter-email"
              />
              <Button
                onClick={handleSubscribe}
                className="bg-white text-primary hover:bg-white/90 h-12 px-8"
                data-testid="button-subscribe"
              >
                Subscribe
              </Button>
            </div>

            <p className="text-sm text-white/80 mt-4">
              No spam, unsubscribe anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
