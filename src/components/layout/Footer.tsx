import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  const footerSections = {
    "About": [
      "Our Story",
      "Careers",
      "Press",
      "Investor Relations",
      "Sustainability"
    ],
    "Customer Service": [
      "Contact Us",
      "Help Center",
      "Returns & Exchanges",
      "Shipping Info",
      "Size Guide"
    ],
    "Account": [
      "Sign In",
      "Create Account",
      "Order Status",
      "Wishlist",
      "Rewards Program"
    ],
    "Legal": [
      "Privacy Policy",
      "Terms of Service",
      "Cookie Policy",
      "Refund Policy",
      "Accessibility"
    ]
  };

  return (
    <footer className="bg-muted/30 border-t">
      {/* Newsletter Section */}
      <div className="bg-gradient-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-2">Stay in the loop</h3>
          <p className="mb-6 opacity-90">
            Subscribe to our newsletter for exclusive deals and updates
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-background text-foreground border-0 h-12"
            />
            <Button 
              variant="secondary" 
              className="h-12 px-8 font-semibold"
            >
              Subscribe
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">E</span>
              </div>
              <span className="text-xl font-bold">EcomStore</span>
            </div>
            <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
              Your trusted online marketplace for quality products at unbeatable prices. 
              Shop with confidence and enjoy fast, secure delivery.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>1-800-ECOM-STORE</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>support@ecomstore.com</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>123 Commerce St, Digital City</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerSections).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-4 text-foreground">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <button className="text-muted-foreground hover:text-primary transition-colors text-sm text-left">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Media & Payment */}
        <div className="border-t pt-8 mt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Social Media */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium mr-4">Follow us:</span>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>

            {/* Payment Methods */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">We accept:</span>
              <div className="flex items-center gap-2">
                {["VISA", "MC", "AMEX", "PAYPAL"].map((method) => (
                  <div
                    key={method}
                    className="h-8 w-12 bg-muted rounded flex items-center justify-center text-xs font-bold"
                  >
                    {method}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t pt-6 mt-6 text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 EcomStore. All rights reserved. | 
            <button className="hover:text-primary transition-colors ml-1">Privacy Policy</button> | 
            <button className="hover:text-primary transition-colors ml-1">Terms of Service</button>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;