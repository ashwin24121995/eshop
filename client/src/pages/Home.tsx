import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ShoppingCart, Truck, Shield, Package, Star, TrendingUp, Award, Users, ArrowRight, Tag } from "lucide-react";

export default function Home() {
  const { data: categories, isLoading: categoriesLoading } = trpc.categories.list.useQuery();
  const { data: featuredProducts, isLoading: productsLoading } = trpc.products.list.useQuery({ featured: true });

  // Map categories to background images
  const categoryImages: Record<string, string> = {
    "cricket-bats": "/images/categories/bats.jpg",
    "cricket-balls": "/images/categories/balls.jpg",
    "batting-pads": "/images/categories/pads.webp",
    "batting-gloves": "/images/categories/gloves.jpg",
    "helmets": "/images/categories/helmets.jpg",
    "cricket-shoes": "/images/categories/shoes.jpg",
    "jerseys": "/images/categories/jerseys.jpg",
    "stumps-bails": "/images/categories/stumps.jpg",
    "accessories": "/images/categories/accessories.jpg",
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section - E-Commerce Style */}
        <section className="relative bg-gradient-to-r from-green-50 to-green-100 overflow-hidden">
          <div className="container py-12 md:py-20">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left Content */}
              <div className="space-y-6">
                {/* Promotional Badge */}
                <div className="flex flex-wrap gap-3">
                  <Badge className="bg-red-500 text-white hover:bg-red-600 px-4 py-2 text-sm font-semibold">
                    <Tag className="w-4 h-4 mr-1" />
                    MEGA SALE - Up to 40% OFF
                  </Badge>
                  <Badge className="bg-green-700 text-white hover:bg-green-800 px-4 py-2 text-sm font-semibold">
                    <Truck className="w-4 h-4 mr-1" />
                    Free Shipping ₹2000+
                  </Badge>
                </div>

                {/* Main Heading */}
                <div>
                  <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-4">
                    Premium Cricket
                    <span className="block text-green-700">Equipment Store</span>
                  </h1>
                  <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                    Shop authentic cricket gear from top brands. Bats, balls, protective equipment & more at unbeatable prices!
                  </p>
                </div>

                {/* Key Features */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-green-700 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">100% Authentic</div>
                      <div className="text-sm text-gray-600">Genuine Products</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-green-700 flex items-center justify-center">
                      <Package className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Cash on Delivery</div>
                      <div className="text-sm text-gray-600">Pay on Arrival</div>
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Link href="/products">
                    <Button size="lg" className="bg-green-700 hover:bg-green-800 text-white font-semibold px-8 shadow-lg">
                      Shop Now
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/category/cricket-bats">
                    <Button size="lg" variant="outline" className="border-2 border-green-700 text-green-700 hover:bg-green-50 font-semibold px-8">
                      View Cricket Bats
                    </Button>
                  </Link>
                </div>

                {/* Trust Indicators */}
                <div className="flex items-center gap-6 pt-4 border-t">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-700">31+</div>
                    <div className="text-sm text-gray-600">Products</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-700">9</div>
                    <div className="text-sm text-gray-600">Categories</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-700">100%</div>
                    <div className="text-sm text-gray-600">Authentic</div>
                  </div>
                </div>
              </div>

              {/* Right Content - Featured Product Showcase */}
              <div className="relative">
                {/* Background Decoration */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-200 to-green-300 rounded-3xl transform rotate-3"></div>
                
                {/* Product Cards */}
                <div className="relative grid grid-cols-2 gap-4 p-4">
                  {!productsLoading && featuredProducts?.slice(0, 4).map((product: any, index: number) => {
                    const images = JSON.parse(product.images as string);
                    const discount = product.originalPrice 
                      ? Math.round(((parseFloat(product.originalPrice) - parseFloat(product.price)) / parseFloat(product.originalPrice)) * 100)
                      : 0;

                    return (
                      <Link key={product.id} href={`/product/${product.slug}`}>
                        <Card className="group cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white">
                          <CardContent className="p-3">
                            <div className="relative mb-3 overflow-hidden rounded-lg bg-gray-100 aspect-square">
                              <img
                                src={images[0] || "/placeholder.png"}
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                              />
                              {discount > 0 && (
                                <Badge className="absolute top-2 right-2 bg-red-500 text-white font-bold">
                                  -{discount}%
                                </Badge>
                              )}
                            </div>
                            <h3 className="font-semibold text-sm mb-2 line-clamp-2 group-hover:text-green-700 transition-colors">
                              {product.name}
                            </h3>
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-lg font-bold text-green-700">
                                  ₹{parseFloat(product.price).toLocaleString('en-IN')}
                                </div>
                                {product.originalPrice && (
                                  <div className="text-xs text-gray-500 line-through">
                                    ₹{parseFloat(product.originalPrice).toLocaleString('en-IN')}
                                  </div>
                                )}
                              </div>
                              <Button size="sm" className="bg-green-700 hover:bg-green-800 text-white h-8 w-8 p-0">
                                <ShoppingCart className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })}
                </div>

                {/* Floating Offer Badge */}
                <div className="absolute -top-4 -right-4 bg-yellow-400 text-black rounded-full w-24 h-24 flex items-center justify-center text-center font-bold shadow-xl transform rotate-12 border-4 border-white">
                  <div>
                    <div className="text-2xl">40%</div>
                    <div className="text-xs">OFF</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Wave Separator */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
              <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="white"/>
            </svg>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="py-12 bg-white">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-3">
                  <Truck className="h-8 w-8 text-green-700" />
                </div>
                <h3 className="font-semibold text-lg mb-1">Free Shipping</h3>
                <p className="text-sm text-muted-foreground">On orders above ₹2000</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-3">
                  <Package className="h-8 w-8 text-green-700" />
                </div>
                <h3 className="font-semibold text-lg mb-1">Cash on Delivery</h3>
                <p className="text-sm text-muted-foreground">Pay when you receive</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-3">
                  <Shield className="h-8 w-8 text-green-700" />
                </div>
                <h3 className="font-semibold text-lg mb-1">Quality Assured</h3>
                <p className="text-sm text-muted-foreground">100% authentic products</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-3">
                  <Award className="h-8 w-8 text-green-700" />
                </div>
                <h3 className="font-semibold text-lg mb-1">Easy Returns</h3>
                <p className="text-sm text-muted-foreground">7-day return policy</p>
              </div>
            </div>
          </div>
        </section>

        {/* Shop by Category */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Shop by Category</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our comprehensive range of cricket equipment carefully curated for players of all levels
              </p>
            </div>

            {categoriesLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="h-48 bg-muted animate-pulse rounded-lg"></div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {categories?.map((category: any) => (
                  <Link key={category.id} href={`/category/${category.slug}`}>
                    <Card className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 h-48 relative">
                      {/* Background Image */}
                      <div 
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                        style={{ 
                          backgroundImage: `url(${categoryImages[category.slug] || '/images/categories/OHajGcNrb35l.jpg'})` 
                        }}
                      ></div>
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                      
                      {/* Content */}
                      <CardContent className="relative h-full flex flex-col justify-end p-6 z-10">
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-300 transition-colors">
                          {category.name}
                        </h3>
                        {category.description && (
                          <p className="text-sm text-white/90 line-clamp-2">
                            {category.description}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Products</h2>
                <p className="text-muted-foreground">
                  Handpicked selections from our premium collection
                </p>
              </div>
              <Link href="/products">
                <Button variant="outline" className="border-green-700 text-green-700 hover:bg-green-50">
                  View All Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            {productsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-96 bg-muted animate-pulse rounded-lg"></div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts?.slice(0, 8).map((product: any) => {
                  const images = JSON.parse(product.images as string);
                  const discount = product.originalPrice 
                    ? Math.round(((parseFloat(product.originalPrice) - parseFloat(product.price)) / parseFloat(product.originalPrice)) * 100)
                    : 0;

                  return (
                    <Link key={product.id} href={`/product/${product.slug}`}>
                      <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300">
                        <CardContent className="p-4">
                          <div className="relative mb-4 overflow-hidden rounded-lg bg-muted aspect-square">
                            <img
                              src={images[0] || "/placeholder.png"}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            {discount > 0 && (
                              <Badge className="absolute top-2 right-2 bg-red-500 text-white">
                                {discount}% OFF
                              </Badge>
                            )}
                          </div>
                          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-green-700 transition-colors">
                            {product.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                            {product.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-2xl font-bold text-green-700">
                                ₹{parseFloat(product.price).toLocaleString('en-IN')}
                              </span>
                              {product.originalPrice && (
                                <span className="text-sm text-muted-foreground line-through ml-2">
                                  ₹{parseFloat(product.originalPrice).toLocaleString('en-IN')}
                                </span>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Cricket Store?</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                With years of experience serving cricket enthusiasts across India, we've built a reputation for 
                quality, authenticity, and exceptional customer service
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Award className="h-6 w-6 text-green-700" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">100% Authentic Products</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Every product in our store is sourced directly from authorized distributors and manufacturers. 
                    We guarantee authenticity and quality on every purchase.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-green-700" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Expert Guidance</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our team includes experienced cricketers who can help you choose the perfect gear based on 
                    your playing style and skill level.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <TrendingUp className="h-6 w-6 text-green-700" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Competitive Pricing</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We offer the best prices in the market without compromising on quality. Regular discounts 
                    and seasonal sales ensure maximum value.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Truck className="h-6 w-6 text-green-700" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Fast & Reliable Delivery</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We partner with trusted courier services to ensure your equipment reaches you safely and on time. 
                    Free shipping on orders above ₹2000.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-green-700" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Secure Shopping</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Your privacy and security are our top priorities. Shop with confidence with our cash on delivery 
                    option and secure payment processing.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Star className="h-6 w-6 text-green-700" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Customer Satisfaction</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    With thousands of happy customers across India, our hassle-free 7-day return policy and responsive 
                    customer support ensure your complete satisfaction.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-green-700 to-green-600 text-white">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Upgrade Your Cricket Game?
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-green-50">
              Browse our complete collection of premium cricket equipment and accessories. 
              Find the perfect gear to match your playing style.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/products">
                <Button size="lg" className="bg-white text-green-700 hover:bg-green-50 font-semibold px-8">
                  Explore All Products
                  <ShoppingCart className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-semibold px-8">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
