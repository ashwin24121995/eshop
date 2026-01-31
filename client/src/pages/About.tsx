import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { COMPANY_INFO } from "@/const";
import { Mail, Phone, MapPin, Shield, Truck, Award } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="gradient-cricket py-16">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">About Cricket Store</h1>
            <p className="text-xl opacity-90 max-w-3xl text-white">
              Your trusted partner for premium cricket equipment and accessories across India
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-16">
          <div className="container max-w-4xl">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Welcome to Cricket Store, India's premier destination for high-quality cricket equipment and accessories. 
                    We are passionate about cricket and committed to providing players of all levels with the best gear to 
                    enhance their performance on the field.
                  </p>
                  <p>
                    Established with a vision to make authentic cricket equipment accessible to every cricket enthusiast, 
                    we have built a reputation for quality, reliability, and exceptional customer service. Our extensive 
                    collection includes everything from professional-grade cricket bats and balls to protective gear, 
                    footwear, and accessories.
                  </p>
                  <p>
                    At Cricket Store, we understand that cricket is more than just a sport—it's a passion that brings 
                    communities together. That's why we carefully curate our product range to ensure that every item meets 
                    the highest standards of quality and performance. Whether you're a beginner learning the basics or a 
                    seasoned professional competing at the highest level, we have the right equipment for you.
                  </p>
                  <p>
                    Our commitment extends beyond just selling products. We believe in building lasting relationships with 
                    our customers by providing expert advice, competitive pricing, and convenient shopping options including 
                    cash on delivery and easy returns. We take pride in being a part of your cricket journey and helping 
                    you achieve your goals on the field.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Cricket Store</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">100% Authentic Products</h3>
                  <p className="text-muted-foreground">
                    We source all our products directly from authorized manufacturers and distributors, 
                    ensuring you receive only genuine, high-quality cricket equipment.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Truck className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">Fast & Reliable Delivery</h3>
                  <p className="text-muted-foreground">
                    We offer prompt delivery across India with free shipping on orders above ₹2000. 
                    Track your order every step of the way until it reaches your doorstep.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">Secure Shopping</h3>
                  <p className="text-muted-foreground">
                    Shop with confidence knowing your transactions are secure. We offer cash on delivery 
                    for your convenience and have a hassle-free 7-day return policy.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Company Information */}
        <section className="py-16">
          <div className="container max-w-4xl">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">Company Information</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-xl mb-2">Legal Entity</h3>
                    <p className="text-muted-foreground">{COMPANY_INFO.name}</p>
                  </div>

                  <div>
                    <h3 className="font-bold text-xl mb-2">GST Number</h3>
                    <p className="text-muted-foreground">{COMPANY_INFO.gst}</p>
                  </div>

                  <div>
                    <h3 className="font-bold text-xl mb-2 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      Registered Office Address
                    </h3>
                    <p className="text-muted-foreground">
                      {COMPANY_INFO.address.line1}<br />
                      {COMPANY_INFO.address.line2}<br />
                      {COMPANY_INFO.address.city}, {COMPANY_INFO.address.district}<br />
                      {COMPANY_INFO.address.state} - {COMPANY_INFO.address.pincode}<br />
                      {COMPANY_INFO.address.country}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-bold text-xl mb-3">Contact Details</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-primary" />
                        <a 
                          href={`tel:${COMPANY_INFO.contact.phone}`}
                          className="text-muted-foreground hover:text-primary"
                        >
                          {COMPANY_INFO.contact.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-primary" />
                        <a 
                          href={`mailto:${COMPANY_INFO.contact.email}`}
                          className="text-muted-foreground hover:text-primary"
                        >
                          {COMPANY_INFO.contact.email}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-bold text-xl mb-3">Business Hours</h3>
                    <div className="text-muted-foreground space-y-1">
                      <p>Monday - Saturday: 9:00 AM - 7:00 PM</p>
                      <p>Sunday: 10:00 AM - 6:00 PM</p>
                      <p className="text-sm mt-2">
                        *Online orders can be placed 24/7. Customer support available during business hours.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 bg-muted/30">
          <div className="container max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-2xl mb-4">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To provide cricket enthusiasts across India with access to premium, authentic cricket equipment 
                    at competitive prices, while delivering exceptional customer service and building a community of 
                    passionate cricketers.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-2xl mb-4">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To become India's most trusted and preferred online destination for cricket equipment, known for 
                    our commitment to quality, authenticity, customer satisfaction, and supporting the growth of 
                    cricket at all levels.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
