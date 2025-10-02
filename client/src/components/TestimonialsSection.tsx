import { useState, useEffect } from "react";
import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import avatar1 from "@assets/generated_images/Customer_testimonial_avatar_1_ebcb8fa1.png";
import avatar2 from "@assets/generated_images/Customer_testimonial_avatar_2_b02871b4.png";
import avatar3 from "@assets/generated_images/Customer_testimonial_avatar_3_e546b724.png";

const testimonials = [
  {
    name: "Sarah Johnson",
    location: "New York, NY",
    rating: 5,
    review: "Amazing service! The food arrived hot and fresh. The delivery was incredibly fast and the app is so easy to use. Highly recommended!",
    avatar: avatar1,
  },
  {
    name: "Michael Chen",
    location: "San Francisco, CA",
    rating: 5,
    review: "Best food delivery app I've used. Great variety of restaurants and the tracking feature is super helpful. Will definitely order again!",
    avatar: avatar2,
  },
  {
    name: "Emily Rodriguez",
    location: "Chicago, IL",
    rating: 5,
    review: "Love the discounts and offers! The customer service is top-notch and they always deliver on time. My go-to app for ordering food.",
    avatar: avatar3,
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-center mb-4">
          What Our <span className="bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">Customers Say</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Trusted by thousands of happy customers
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className={`p-6 transition-all duration-500 ${
                index === activeIndex ? "scale-105 ring-2 ring-primary" : "opacity-70"
              }`}
              data-testid={`card-testimonial-${index}`}
            >
              <Quote className="w-8 h-8 text-primary mb-4" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-chart-2 text-chart-2" />
                ))}
              </div>

              <p className="text-foreground mb-6 leading-relaxed">{testimonial.review}</p>

              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === activeIndex ? "bg-primary w-8" : "bg-border"
              }`}
              data-testid={`button-testimonial-dot-${index}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
