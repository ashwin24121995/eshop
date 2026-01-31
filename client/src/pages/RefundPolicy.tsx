import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { COMPANY_INFO } from "@/const";

export default function RefundPolicy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="gradient-cricket py-16">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Refund & Return Policy</h1>
            <p className="text-xl opacity-90 max-w-3xl text-white">
              We want you to be completely satisfied with your purchase.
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
                    At Cricket Store, operated by {COMPANY_INFO.name} (GST: {COMPANY_INFO.gst}), we are committed to ensuring 
                    your complete satisfaction with every purchase. We understand that sometimes products may not meet your 
                    expectations, and we have established this comprehensive Refund and Return Policy to make the process as 
                    simple and transparent as possible.
                  </p>
                  <p className="mt-4">
                    This policy outlines the terms and conditions for returns, exchanges, and refunds for products purchased 
                    through our website. Please read this policy carefully before making a purchase.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">2. Return Eligibility</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">2.1 Return Period</h3>
                  <p>
                    We offer a 7-day return policy from the date of delivery. To be eligible for a return, you must initiate 
                    the return request within 7 days of receiving your order. Returns requested after this period will not be 
                    accepted.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">2.2 Condition Requirements</h3>
                  <p>To qualify for a return, the product must meet the following conditions:</p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>The product must be unused, unworn, and in the same condition as received</li>
                    <li>All original tags, labels, and packaging must be intact and undamaged</li>
                    <li>The product must be in its original packaging with all accessories and documentation</li>
                    <li>The product must not show any signs of use, wear, or damage</li>
                    <li>For cricket bats, the protective covering must be intact and unopened</li>
                    <li>For clothing items, all hygiene seals must be unbroken</li>
                  </ul>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">2.3 Non-Returnable Items</h3>
                  <p>The following items cannot be returned or exchanged:</p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Products that have been used, worn, or damaged by the customer</li>
                    <li>Products with missing tags, labels, or packaging</li>
                    <li>Customized or personalized products</li>
                    <li>Products purchased during clearance or final sale</li>
                    <li>Protective equipment that has been opened or used (helmets, pads, gloves) for hygiene reasons</li>
                    <li>Cricket balls that have been used or removed from packaging</li>
                    <li>Undergarments and compression wear for hygiene reasons</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">3. Reasons for Returns</h2>
                  <p>We accept returns for the following reasons:</p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">3.1 Defective or Damaged Products</h3>
                  <p>
                    If you receive a product that is defective, damaged, or not functioning as intended, we will provide a full 
                    refund or replacement at no additional cost. Please contact us immediately upon receiving a defective product 
                    and provide photographs of the damage or defect.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">3.2 Wrong Product Delivered</h3>
                  <p>
                    If you receive a product that is different from what you ordered, we will arrange for the correct product to 
                    be delivered or provide a full refund, including return shipping costs.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">3.3 Size or Fit Issues</h3>
                  <p>
                    If a product does not fit properly, you may return it within 7 days for an exchange or refund, provided it 
                    meets all condition requirements. Please refer to our size charts before ordering to minimize sizing issues.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">3.4 Change of Mind</h3>
                  <p>
                    If you simply change your mind about a purchase, you may return the product within 7 days, provided it meets 
                    all condition requirements. Return shipping costs will be borne by the customer in such cases.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">4. Return Process</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">4.1 Initiating a Return</h3>
                  <p>To initiate a return, please follow these steps:</p>
                  <ol className="list-decimal pl-6 space-y-2 my-3">
                    <li>Contact our customer service team via phone ({COMPANY_INFO.contact.phone}) or email ({COMPANY_INFO.contact.email})</li>
                    <li>Provide your order number and reason for return</li>
                    <li>Submit photographs of the product if applicable (for defects or damage)</li>
                    <li>Wait for return authorization from our team</li>
                    <li>Once approved, pack the product securely in its original packaging</li>
                    <li>Ship the product to the address provided by our team</li>
                  </ol>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">4.2 Return Shipping</h3>
                  <p>
                    <strong>For Defective/Damaged Products or Wrong Items:</strong> We will arrange for pickup at no cost to you, 
                    or reimburse your return shipping costs upon receipt of the product.
                  </p>
                  <p className="mt-2">
                    <strong>For Other Returns:</strong> You are responsible for return shipping costs. We recommend using a 
                    trackable shipping service and purchasing shipping insurance, as we cannot guarantee receipt of returned items.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">4.3 Inspection Process</h3>
                  <p>
                    Once we receive your returned product, our team will inspect it to ensure it meets our return eligibility 
                    criteria. This process typically takes 2-3 business days. We will notify you via email once the inspection 
                    is complete and inform you whether your return has been approved or rejected.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">5. Refund Process</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">5.1 Refund Approval</h3>
                  <p>
                    If your return is approved after inspection, we will initiate a refund to your original payment method. 
                    For Cash on Delivery orders, refunds will be processed via bank transfer to the account details you provide.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">5.2 Refund Timeline</h3>
                  <p>
                    Refunds are typically processed within 5-7 business days after approval. The time it takes for the refund 
                    to reflect in your account depends on your bank or payment provider and may take an additional 5-10 business 
                    days.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">5.3 Refund Amount</h3>
                  <p>
                    <strong>For Defective/Damaged Products or Wrong Items:</strong> You will receive a full refund of the product 
                    price plus any shipping charges paid.
                  </p>
                  <p className="mt-2">
                    <strong>For Other Returns:</strong> You will receive a refund of the product price only. Original shipping 
                    charges and return shipping costs are non-refundable.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">5.4 Partial Refunds</h3>
                  <p>
                    In certain situations, partial refunds may be granted:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Products showing signs of use or wear</li>
                    <li>Products with damaged or missing packaging</li>
                    <li>Products returned more than 7 days after delivery</li>
                    <li>Products missing accessories or documentation</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">6. Exchanges</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">6.1 Exchange Policy</h3>
                  <p>
                    We offer exchanges for size, color, or model variations of the same product, subject to availability. 
                    Exchanges must be requested within 7 days of delivery and follow the same eligibility criteria as returns.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">6.2 Exchange Process</h3>
                  <p>
                    To request an exchange, contact our customer service team with your order number and the product you wish 
                    to exchange. We will verify availability and provide instructions for returning the original product. Once 
                    we receive and inspect the returned product, we will ship the replacement item at no additional cost.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">6.3 Price Differences</h3>
                  <p>
                    If the replacement product has a higher price, you will need to pay the difference. If it has a lower price, 
                    we will refund the difference to your original payment method.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">7. Cancellations</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">7.1 Order Cancellation</h3>
                  <p>
                    You may cancel your order before it has been shipped by contacting our customer service team. Once an order 
                    has been shipped, it cannot be cancelled, but you may return it in accordance with this policy.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">7.2 Cancellation Refunds</h3>
                  <p>
                    If you cancel an order before shipment, you will receive a full refund within 5-7 business days. For Cash 
                    on Delivery orders, no payment has been collected, so no refund is necessary.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">8. Special Circumstances</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">8.1 Missing Items</h3>
                  <p>
                    If you receive an incomplete order with missing items, please contact us within 48 hours of delivery. We 
                    will either ship the missing items or provide a partial refund.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">8.2 Damaged During Shipping</h3>
                  <p>
                    If your product is damaged during shipping, please refuse delivery or note the damage on the delivery receipt. 
                    Contact us immediately with photographs of the damage, and we will arrange for a replacement or full refund.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">8.3 Lost Packages</h3>
                  <p>
                    If your package is lost during shipping, please contact us immediately. We will investigate with the shipping 
                    carrier and either resend your order or provide a full refund.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">9. Customer Responsibilities</h2>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Inspect products immediately upon delivery and report any issues within 48 hours</li>
                    <li>Ensure products are properly packaged for return to prevent damage during transit</li>
                    <li>Obtain tracking information for all returned items</li>
                    <li>Provide accurate bank account details for refunds (for COD orders)</li>
                    <li>Respond promptly to any requests for additional information or documentation</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">10. Contact Us</h2>
                  <p>
                    If you have any questions about our Refund and Return Policy or need assistance with a return, please 
                    contact us:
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
                    We reserve the right to modify this Refund and Return Policy at any time. Changes will be effective 
                    immediately upon posting on our website. Your continued use of our services after any changes constitutes 
                    acceptance of the updated policy.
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
