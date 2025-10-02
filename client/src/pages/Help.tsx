import { Link } from "wouter";
import { ArrowLeft, HelpCircle, MessageCircle, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I place an order?",
    answer: "Simply browse restaurants, select your items, add them to cart, and proceed to checkout. You can pay with various methods including cards, wallets, or cash on delivery.",
  },
  {
    question: "What are the delivery charges?",
    answer: "Delivery charges vary based on distance and restaurant. Many restaurants offer free delivery on orders above a certain amount. Check the restaurant page for specific details.",
  },
  {
    question: "How can I track my order?",
    answer: "Once your order is confirmed, you'll receive a tracking link. You can also track your order in real-time through our app or website.",
  },
  {
    question: "What if my food arrives cold or incorrect?",
    answer: "We have a quality guarantee. If you're not satisfied with your order, contact our support team immediately and we'll resolve the issue with a refund or replacement.",
  },
  {
    question: "How do I apply a promo code?",
    answer: "During checkout, you'll see a 'Promo Code' field. Enter your code there and click 'Apply' to get the discount on your order.",
  },
  {
    question: "Can I cancel my order?",
    answer: "Yes, you can cancel your order within a few minutes of placing it. Go to 'My Orders' and click 'Cancel Order'. Refunds are processed within 5-7 business days.",
  },
];

export default function Help() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/">
          <Button variant="ghost" className="mb-6 gap-2" data-testid="button-back">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </Link>

        <h1 className="text-4xl font-poppins font-bold mb-4">
          Help <span className="bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">Center</span>
        </h1>
        <p className="text-muted-foreground mb-12">Find answers to common questions or contact our support team</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 text-center hover-elevate active-elevate-2">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Live Chat</h3>
            <p className="text-sm text-muted-foreground mb-4">Chat with our support team</p>
            <Button variant="outline" className="w-full" data-testid="button-live-chat">
              Start Chat
            </Button>
          </Card>

          <Card className="p-6 text-center hover-elevate active-elevate-2">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Call Us</h3>
            <p className="text-sm text-muted-foreground mb-4">+1 (555) 123-4567</p>
            <Button variant="outline" className="w-full" data-testid="button-call">
              Call Now
            </Button>
          </Card>

          <Card className="p-6 text-center hover-elevate active-elevate-2">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Email Us</h3>
            <p className="text-sm text-muted-foreground mb-4">support@foodhub.com</p>
            <Button variant="outline" className="w-full" data-testid="button-email">
              Send Email
            </Button>
          </Card>
        </div>

        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-poppins font-bold">Frequently Asked Questions</h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger data-testid={`faq-question-${index}`}>
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent data-testid={`faq-answer-${index}`}>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
