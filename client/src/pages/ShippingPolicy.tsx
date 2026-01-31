import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { COMPANY_INFO } from "@/const";

export default function ShippingPolicy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="gradient-cricket py-16">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Shipping & Delivery Policy</h1>
            <p className="text-xl opacity-90 max-w-3xl text-white">
              Fast and reliable delivery of your cricket equipment across India.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16">
          <div className="container max-w-4xl">
            <Card>
              <CardContent className="p-8">
                <p className="text-sm text-muted-foreground mb-8"><strong>Last Updated:</strong> January 31, 2026</p>

              <div className="space-y-8 text-muted-foreground leading-relaxed">
                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">1. Overview</h2>
                  <p>
                    At Cricket Store, operated by {COMPANY_INFO.name} (GST: {COMPANY_INFO.gst}), we are committed to delivering 
                    your cricket equipment safely and efficiently. This Shipping and Delivery Policy outlines our shipping 
                    methods, delivery timeframes, shipping charges, and other important information related to the delivery of 
                    your orders.
                  </p>
                  <p className="mt-4">
                    We strive to process and ship all orders as quickly as possible while ensuring that your products arrive 
                    in perfect condition. Please read this policy carefully to understand our shipping procedures and your 
                    responsibilities.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">2. Shipping Coverage</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">2.1 Delivery Areas</h3>
                  <p>
                    We currently ship to all locations across India, including:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>All major cities and metropolitan areas</li>
                    <li>Tier 2 and Tier 3 cities</li>
                    <li>Rural and remote areas (subject to courier serviceability)</li>
                    <li>Union Territories</li>
                  </ul>
                  <p className="mt-4">
                    Please note that delivery to certain remote locations may take longer than standard delivery times and may 
                    incur additional shipping charges.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">2.2 Non-Serviceable Areas</h3>
                  <p>
                    While we aim to deliver to all locations in India, there may be certain areas where our courier partners 
                    do not provide service. If your delivery address falls in a non-serviceable area, we will notify you 
                    immediately after you place your order and offer a full refund or the option to provide an alternative 
                    delivery address.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">3. Shipping Charges</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">3.1 Standard Shipping Rates</h3>
                  <p>
                    Our shipping charges are calculated based on the total order value:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li><strong>Orders above ₹2,000:</strong> FREE shipping across India</li>
                    <li><strong>Orders below ₹2,000:</strong> Flat shipping charge of ₹100</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">3.2 Special Shipping Charges</h3>
                  <p>
                    Additional shipping charges may apply for:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Remote or difficult-to-reach locations (₹50-200 extra)</li>
                    <li>Oversized or heavy items such as cricket kit bags (calculated at checkout)</li>
                    <li>Express or expedited delivery (if available)</li>
                  </ul>
                  <p className="mt-4">
                    All shipping charges will be clearly displayed at checkout before you complete your purchase.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">4. Processing and Delivery Time</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">4.1 Order Processing</h3>
                  <p>
                    Orders are processed Monday through Saturday, excluding public holidays. Processing includes:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Order verification and payment confirmation</li>
                    <li>Product picking and quality check</li>
                    <li>Secure packaging</li>
                    <li>Handover to courier partner</li>
                  </ul>
                  <p className="mt-4">
                    <strong>Processing Time:</strong> Orders placed before 2:00 PM on business days are typically processed 
                    and shipped within 1-2 business days. Orders placed after 2:00 PM or on weekends/holidays will be processed 
                    on the next business day.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">4.2 Delivery Timeframes</h3>
                  <p>
                    Once your order is shipped, delivery times vary based on your location:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li><strong>Metro Cities:</strong> 3-5 business days</li>
                    <li><strong>Tier 1 Cities:</strong> 4-6 business days</li>
                    <li><strong>Tier 2 & 3 Cities:</strong> 5-7 business days</li>
                    <li><strong>Remote Areas:</strong> 7-10 business days</li>
                  </ul>
                  <p className="mt-4">
                    These are estimated delivery times and may vary due to factors beyond our control. We will make every effort 
                    to ensure timely delivery.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">4.3 Delays</h3>
                  <p>
                    Delivery may be delayed due to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Natural disasters, severe weather conditions, or acts of God</li>
                    <li>Political unrest, strikes, or lockdowns</li>
                    <li>Courier partner delays or operational issues</li>
                    <li>Incorrect or incomplete delivery address</li>
                    <li>Recipient unavailability</li>
                    <li>Customs clearance (if applicable)</li>
                    <li>Festival season or peak shopping periods</li>
                  </ul>
                  <p className="mt-4">
                    We are not responsible for delays caused by circumstances beyond our reasonable control. However, we will 
                    keep you informed and work with our courier partners to minimize delays.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">5. Order Tracking</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">5.1 Tracking Information</h3>
                  <p>
                    Once your order is shipped, you will receive a shipping confirmation email containing:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Order number and tracking ID</li>
                    <li>Courier partner name</li>
                    <li>Estimated delivery date</li>
                    <li>Link to track your shipment</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">5.2 Tracking Your Order</h3>
                  <p>
                    You can track your order by:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Clicking the tracking link in your shipping confirmation email</li>
                    <li>Logging into your account and viewing order status</li>
                    <li>Visiting the courier partner's website with your tracking ID</li>
                    <li>Contacting our customer service team</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">6. Delivery Process</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">6.1 Delivery Attempts</h3>
                  <p>
                    Our courier partners will make up to 3 delivery attempts. If all attempts fail, the package will be returned 
                    to us. You will be responsible for return shipping charges if you wish to have the order re-shipped.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">6.2 Delivery Requirements</h3>
                  <p>
                    For successful delivery:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Ensure someone is available to receive the package during business hours</li>
                    <li>Provide a complete and accurate delivery address with landmarks</li>
                    <li>Include a working phone number for delivery coordination</li>
                    <li>Be prepared to show valid ID proof at the time of delivery</li>
                    <li>Inspect the package before accepting delivery</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">6.3 Cash on Delivery (COD)</h3>
                  <p>
                    For COD orders:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Payment must be made in cash to the delivery person</li>
                    <li>Please keep exact change ready to avoid delays</li>
                    <li>You will receive a payment receipt upon delivery</li>
                    <li>COD charges may apply for certain orders</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">6.4 Package Inspection</h3>
                  <p>
                    We strongly recommend that you:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Inspect the package for any visible damage before accepting delivery</li>
                    <li>Open and check the contents in the presence of the delivery person if possible</li>
                    <li>Note any damage or discrepancies on the delivery receipt</li>
                    <li>Refuse delivery if the package appears severely damaged</li>
                    <li>Contact us immediately if you notice any issues</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">7. Packaging</h2>
                  <p>
                    We take great care in packaging your orders to ensure they arrive safely:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>All products are packed in sturdy, protective packaging materials</li>
                    <li>Fragile items receive extra padding and cushioning</li>
                    <li>Cricket bats are packed in specialized bat covers and boxes</li>
                    <li>Multiple items are secured to prevent movement during transit</li>
                    <li>Packages are sealed and tamper-evident</li>
                    <li>Weather-resistant packaging for monsoon season</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">8. Multiple Items and Split Shipments</h2>
                  <p>
                    If you order multiple items:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>We may ship items separately if they are stored in different warehouses</li>
                    <li>You will receive separate tracking information for each shipment</li>
                    <li>No additional shipping charges will apply for split shipments</li>
                    <li>All items will be delivered to the same address</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">9. Undelivered Packages</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">9.1 Failed Delivery</h3>
                  <p>
                    If delivery fails due to incorrect address, recipient unavailability, or refusal to accept:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>The package will be returned to our facility</li>
                    <li>You will be notified via email and phone</li>
                    <li>Return shipping charges will be deducted from any refund</li>
                    <li>You may request re-shipment by paying applicable shipping charges</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">9.2 Lost Packages</h3>
                  <p>
                    If your package is lost in transit:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Contact us immediately if tracking shows no movement for 7 days</li>
                    <li>We will investigate with the courier partner</li>
                    <li>If confirmed lost, we will resend your order or provide a full refund</li>
                    <li>Claims must be filed within 15 days of the expected delivery date</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">10. International Shipping</h2>
                  <p>
                    We currently do not offer international shipping. Our services are limited to addresses within India only. 
                    We may expand to international shipping in the future, and any updates will be posted on our website.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">11. Damaged or Incorrect Shipments</h2>
                  <p>
                    If you receive a damaged or incorrect product:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Contact us within 48 hours of delivery</li>
                    <li>Provide photographs of the damage or incorrect item</li>
                    <li>Do not discard the packaging or product</li>
                    <li>We will arrange for pickup and send a replacement or refund</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">12. Customer Responsibilities</h2>
                  <p>
                    To ensure smooth delivery, you must:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Provide accurate and complete delivery information</li>
                    <li>Ensure availability to receive the package</li>
                    <li>Respond to delivery notifications and calls from courier partners</li>
                    <li>Inspect packages upon delivery</li>
                    <li>Report any issues immediately</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">13. Contact Us</h2>
                  <p>
                    For shipping-related queries or assistance, please contact us:
                  </p>
                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <p className="font-semibold text-foreground">{COMPANY_INFO.name}</p>
                    <p className="mt-2">
                      {COMPANY_INFO.address.line1}<br />
                      {COMPANY_INFO.address.line2}<br />
                      {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} - {COMPANY_INFO.address.pincode}
                    </p>
                    <p className="mt-2">
                      <strong>Phone:</strong> {COMPANY_INFO.contact.phone}<br />
                      <strong>Email:</strong> {COMPANY_INFO.contact.email}
                    </p>
                    <p className="mt-2">
                      <strong>GST Number:</strong> {COMPANY_INFO.gst}
                    </p>
                    <p className="mt-2 text-sm">
                      <strong>Customer Service Hours:</strong> Monday - Saturday, 9:00 AM - 7:00 PM
                    </p>
                  </div>
                </section>

                <section className="border-t pt-6">
                  <p className="text-sm">
                    We reserve the right to modify this Shipping and Delivery Policy at any time. Changes will be effective 
                    immediately upon posting on our website. Thank you for choosing Cricket Store for your cricket equipment needs.
                  </p>
                </section>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  );
}
