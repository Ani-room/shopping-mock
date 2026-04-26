import { useState, useEffect } from "react";
import { ArrowRight, Star, Truck, Shield, Headphones, RotateCcw, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/products/ProductCard";

const Home = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
  });

  // Countdown timer for flash sale
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const categories = [
    { name: "Electronics", icon: "📱", color: "bg-blue-100" },
    { name: "Fashion", icon: "👗", color: "bg-pink-100" },
    { name: "Home & Garden", icon: "🏠", color: "bg-green-100" },
    { name: "Sports", icon: "⚽", color: "bg-orange-100" },
    { name: "Books", icon: "📚", color: "bg-purple-100" },
    { name: "Beauty", icon: "💄", color: "bg-red-100" },
    { name: "Toys", icon: "🧸", color: "bg-yellow-100" },
    { name: "Automotive", icon: "🚗", color: "bg-gray-100" }
  ];

  const features = [
    {
      icon: Truck,
      title: "Free Shipping",
      description: "On orders over $50"
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "100% protected transactions"
    },
    {
      icon: RotateCcw,
      title: "Easy Returns",
      description: "30-day return policy"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Customer service anytime"
    }
  ];

  const featuredProducts = [
    {
      id: "1",
      name: "Premium Wireless Headphones with Noise Cancellation",
      price: 199.99,
      originalPrice: 299.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      rating: 4.8,
      reviewCount: 1234,
      discount: 33,
      category: "Electronics"
    },
    {
      id: "2",
      name: "Luxury Designer Watch Collection",
      price: 599.99,
      originalPrice: 799.99,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      rating: 4.9,
      reviewCount: 856,
      discount: 25,
      isNew: true,
      category: "Fashion"
    },
    {
      id: "3",
      name: "Smart Home Security Camera System",
      price: 299.99,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      rating: 4.7,
      reviewCount: 643,
      category: "Electronics"
    },
    {
      id: "4",
      name: "Professional Coffee Maker Machine",
      price: 449.99,
      originalPrice: 549.99,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop",
      rating: 4.6,
      reviewCount: 421,
      discount: 18,
      category: "Home & Garden"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero text-primary-foreground">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <Badge className="mb-6 bg-white/20 text-primary-foreground border-white/30">
              ✨ New Collection 2024
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Discover Amazing Products at 
              <span className="block text-secondary"> Unbeatable Prices</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-90 leading-relaxed animate-slide-up">
              Shop millions of products from thousands of stores worldwide. 
              Quality guaranteed, fast shipping, and exceptional customer service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-scale-in">
              <Button size="xl" variant="secondary" className="shadow-lg">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="xl" variant="outline" className="bg-white/10 border-white/20 text-primary-foreground hover:bg-white/20">
                Explore Categories
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 text-sm">
                <feature.icon className="h-8 w-8 text-primary flex-shrink-0" />
                <div>
                  <div className="font-semibold">{feature.title}</div>
                  <div className="text-muted-foreground">{feature.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Shop by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our wide range of categories and find exactly what you're looking for
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center text-2xl mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Flash Sale Section */}
      <section className="py-16 bg-gradient-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-white/20 text-secondary-foreground border-white/30">
              🔥 Flash Sale
            </Badge>
            <h2 className="text-3xl font-bold mb-4">Limited Time Offers</h2>
            <p className="opacity-90 mb-6">Hurry up! These deals won't last long</p>
            
            {/* Countdown Timer */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="text-center">
                <div className="bg-white/20 backdrop-blur rounded-lg p-4 min-w-[80px]">
                  <div className="text-2xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
                  <div className="text-sm opacity-75">Hours</div>
                </div>
              </div>
              <div className="text-2xl font-bold">:</div>
              <div className="text-center">
                <div className="bg-white/20 backdrop-blur rounded-lg p-4 min-w-[80px]">
                  <div className="text-2xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                  <div className="text-sm opacity-75">Minutes</div>
                </div>
              </div>
              <div className="text-2xl font-bold">:</div>
              <div className="text-center">
                <div className="bg-white/20 backdrop-blur rounded-lg p-4 min-w-[80px]">
                  <div className="text-2xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                  <div className="text-sm opacity-75">Seconds</div>
                </div>
              </div>
            </div>

            <Button size="xl" variant="outline" className="bg-white/10 border-white/20 text-secondary-foreground hover:bg-white/20">
              <Timer className="mr-2 h-5 w-5" />
              View All Flash Deals
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our hand-picked selection of premium products with amazing deals
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline" className="px-8">
              View All Products
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-muted-foreground">Over 100,000+ happy customers worldwide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                rating: 5,
                text: "Amazing products and fast delivery! I've been shopping here for months and never disappointed.",
                author: "Sarah Johnson",
                role: "Verified Buyer"
              },
              {
                rating: 5,
                text: "The customer service is exceptional. They helped me find exactly what I was looking for.",
                author: "Mike Chen",
                role: "Premium Member"
              },
              {
                rating: 5,
                text: "Great prices and quality products. The return policy is also very customer-friendly.",
                author: "Emily Davis",
                role: "Regular Customer"
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-star-filled text-star-filled" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <div className="font-semibold">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;