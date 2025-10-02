import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail, Clock } from "lucide-react";
import { SiVisa, SiMastercard, SiPaypal, SiApplepay, SiGooglepay } from "react-icons/si";

const footerLinks = {
  about: ["About Us", "Our Story", "Careers", "Press", "Blog"],
  quickLinks: ["Restaurants", "Cuisines", "Offers", "Help Center", "Contact"],
};

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-destructive flex items-center justify-center">
                <span className="text-2xl font-bold text-white">F</span>
              </div>
              <span className="text-2xl font-poppins font-bold bg-gradient-to-r from-primary to-destructive bg-clip-text text-transparent">
                FoodHub
              </span>
            </div>
            <p className="text-muted-foreground mb-4">
              Your favorite food delivered fast. Order from the best restaurants in your area.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors" data-testid="link-facebook">
                <Facebook className="w-5 h-5 text-primary" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors" data-testid="link-instagram">
                <Instagram className="w-5 h-5 text-primary" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors" data-testid="link-twitter">
                <Twitter className="w-5 h-5 text-primary" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors" data-testid="link-linkedin">
                <Linkedin className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-poppins font-semibold text-lg mb-4">About Us</h3>
            <ul className="space-y-2">
              {footerLinks.about.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid={`link-about-${index}`}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-poppins font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid={`link-quick-${index}`}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-poppins font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-sm">123 Food Street, NY 10001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground text-sm">support@foodhub.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground text-sm">24/7 Available</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">We Accept:</span>
              <div className="flex gap-3">
                <SiVisa className="w-8 h-8 text-muted-foreground hover:text-foreground transition-colors" />
                <SiMastercard className="w-8 h-8 text-muted-foreground hover:text-foreground transition-colors" />
                <SiPaypal className="w-8 h-8 text-muted-foreground hover:text-foreground transition-colors" />
                <SiApplepay className="w-8 h-8 text-muted-foreground hover:text-foreground transition-colors" />
                <SiGooglepay className="w-8 h-8 text-muted-foreground hover:text-foreground transition-colors" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span>© 2024 FoodHub. All rights reserved.</span>
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <select className="bg-transparent border border-border rounded px-2 py-1 text-sm" data-testid="select-language">
                <option value="en">English</option>
                <option value="es">Español</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
