import { Link } from "wouter";
import { COMPANY_INFO } from "@/const";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t mt-auto">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Cricket Store</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted destination for premium cricket equipment and accessories.
              Quality products at competitive prices with cash on delivery.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products">
                  <a className="text-muted-foreground hover:text-primary">All Products</a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="text-muted-foreground hover:text-primary">About Us</a>
                </Link>
              </li>
              <li>
                <Link href="/my-orders">
                  <a className="text-muted-foreground hover:text-primary">Track Order</a>
                </Link>
              </li>
              <li>
                <Link href="/cart">
                  <a className="text-muted-foreground hover:text-primary">Shopping Cart</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-lg mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy">
                  <a className="text-muted-foreground hover:text-primary">Privacy Policy</a>
                </Link>
              </li>
              <li>
                <Link href="/terms-conditions">
                  <a className="text-muted-foreground hover:text-primary">Terms & Conditions</a>
                </Link>
              </li>
              <li>
                <Link href="/refund-policy">
                  <a className="text-muted-foreground hover:text-primary">Refund Policy</a>
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy">
                  <a className="text-muted-foreground hover:text-primary">Shipping Policy</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
                <span className="text-muted-foreground">
                  {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.line2}, {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} - {COMPANY_INFO.address.pincode}
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <a href={`tel:${COMPANY_INFO.contact.phone}`} className="text-muted-foreground hover:text-primary">
                  {COMPANY_INFO.contact.phone}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a href={`mailto:${COMPANY_INFO.contact.email}`} className="text-muted-foreground hover:text-primary">
                  {COMPANY_INFO.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground text-center md:text-left">
              <p className="font-semibold">{COMPANY_INFO.name}</p>
              <p>GST: {COMPANY_INFO.gst}</p>
              <p className="mt-2">© {new Date().getFullYear()} Cricket Store. All rights reserved.</p>
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>We Accept:</span>
              <span className="font-semibold">Cash on Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
