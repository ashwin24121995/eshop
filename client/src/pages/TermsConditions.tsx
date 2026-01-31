import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { COMPANY_INFO } from "@/const";

export default function TermsConditions() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="gradient-cricket py-16">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Terms & Conditions</h1>
            <p className="text-xl opacity-90 max-w-3xl text-white">
              Please read these terms carefully before using our services.
            </p>
          </div>
        </section>

        {/* Terms Content */}
        <section className="py-16">
          <div className="container max-w-4xl">
            <Card>
              <CardContent className="p-8">
                <p className="text-sm text-muted-foreground mb-8"><strong>Last Updated:</strong> January 31, 2026</p>

              <div className="space-y-8 text-muted-foreground leading-relaxed">
                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">1. Introduction and Acceptance</h2>
                  <p>
                    Welcome to Cricket Store, an e-commerce platform operated by {COMPANY_INFO.name} (GST: {COMPANY_INFO.gst}). 
                    These Terms and Conditions ("Terms") govern your access to and use of our website, products, and services. 
                    By accessing or using our website, you agree to be bound by these Terms and all applicable laws and regulations.
                  </p>
                  <p className="mt-4">
                    If you do not agree with any part of these Terms, you must not use our website or services. We reserve the 
                    right to modify these Terms at any time, and such modifications will be effective immediately upon posting. 
                    Your continued use of the website following any changes constitutes acceptance of those changes.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">2. Definitions</h2>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>"We," "Us," "Our"</strong> refers to {COMPANY_INFO.name}</li>
                    <li><strong>"You," "Your," "User"</strong> refers to the person accessing or using our website and services</li>
                    <li><strong>"Website"</strong> refers to Cricket Store and all associated web pages and services</li>
                    <li><strong>"Products"</strong> refers to cricket equipment, accessories, and related items sold through our platform</li>
                    <li><strong>"Order"</strong> refers to your request to purchase products from our website</li>
                    <li><strong>"Account"</strong> refers to the user account created to access our services</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">3. Eligibility and Account Registration</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">3.1 Age Requirement</h3>
                  <p>
                    You must be at least 18 years of age to use our website and make purchases. By using our services, you 
                    represent and warrant that you are of legal age to form a binding contract.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">3.2 Account Creation</h3>
                  <p>
                    To make purchases, you may create an account by providing accurate, current, and complete information. 
                    You are responsible for maintaining the confidentiality of your account credentials and for all activities 
                    that occur under your account. You must immediately notify us of any unauthorized use of your account.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">3.3 Account Termination</h3>
                  <p>
                    We reserve the right to suspend or terminate your account at any time if we believe you have violated 
                    these Terms, engaged in fraudulent activity, or for any other reason we deem appropriate.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">4. Product Information and Pricing</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">4.1 Product Descriptions</h3>
                  <p>
                    We strive to provide accurate product descriptions, specifications, and images. However, we do not warrant 
                    that product descriptions, colors, or other content are accurate, complete, reliable, current, or error-free. 
                    Product images are for illustrative purposes and may differ slightly from actual products.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">4.2 Pricing</h3>
                  <p>
                    All prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes unless otherwise stated. 
                    We reserve the right to change prices at any time without prior notice. However, price changes will not 
                    affect orders that have already been confirmed.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">4.3 Availability</h3>
                  <p>
                    Product availability is subject to change without notice. We make reasonable efforts to accurately display 
                    stock availability, but we cannot guarantee that products will be in stock when you place an order. If a 
                    product becomes unavailable after you place an order, we will notify you and offer a refund or alternative.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">5. Orders and Payment</h2>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">5.1 Order Placement</h3>
                  <p>
                    When you place an order, you are making an offer to purchase products. All orders are subject to acceptance 
                    by us. We reserve the right to refuse or cancel any order for any reason, including product availability, 
                    errors in pricing or product information, or suspected fraudulent activity.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">5.2 Order Confirmation</h3>
                  <p>
                    After you place an order, you will receive an order confirmation email. This confirmation does not constitute 
                    acceptance of your order. We will send you a separate email confirming shipment once your order has been 
                    dispatched.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">5.3 Payment Methods</h3>
                  <p>
                    We currently accept Cash on Delivery (COD) as our primary payment method. Payment must be made in full at 
                    the time of delivery. We reserve the right to add or remove payment methods at any time.
                  </p>

                  <h3 className="text-xl font-semibold text-foreground mb-3 mt-4">5.4 Order Cancellation</h3>
                  <p>
                    You may cancel your order before it has been shipped by contacting our customer service. Once an order has 
                    been shipped, it cannot be cancelled, but you may return it in accordance with our Refund Policy.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">6. Shipping and Delivery</h2>
                  <p>
                    Shipping and delivery terms are detailed in our Shipping Policy. By placing an order, you agree to the 
                    terms outlined in our Shipping Policy, including delivery timeframes, shipping charges, and delivery areas.
                  </p>
                  <p className="mt-4">
                    We are not responsible for delays caused by circumstances beyond our control, including but not limited to 
                    natural disasters, strikes, transportation delays, or government restrictions.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">7. Returns and Refunds</h2>
                  <p>
                    Our return and refund policies are detailed in our Refund Policy. By making a purchase, you agree to the 
                    terms outlined in our Refund Policy, including eligibility criteria, return procedures, and refund processing 
                    times.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">8. Intellectual Property Rights</h2>
                  <p>
                    All content on our website, including text, graphics, logos, images, product descriptions, and software, is 
                    the property of {COMPANY_INFO.name} or its content suppliers and is protected by Indian and international 
                    copyright, trademark, and other intellectual property laws.
                  </p>
                  <p className="mt-4">
                    You may not reproduce, distribute, modify, create derivative works of, publicly display, or exploit any 
                    content from our website without our express written permission.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">9. User Conduct and Prohibited Activities</h2>
                  <p>You agree not to:</p>
                  <ul className="list-disc pl-6 space-y-2 my-3">
                    <li>Use the website for any unlawful purpose or in violation of these Terms</li>
                    <li>Attempt to gain unauthorized access to our systems or networks</li>
                    <li>Interfere with or disrupt the website or servers</li>
                    <li>Transmit viruses, malware, or other harmful code</li>
                    <li>Collect or harvest personal information of other users</li>
                    <li>Impersonate any person or entity or misrepresent your affiliation</li>
                    <li>Engage in fraudulent activities or provide false information</li>
                    <li>Use automated systems or software to extract data from the website</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">10. Limitation of Liability</h2>
                  <p>
                    To the maximum extent permitted by law, {COMPANY_INFO.name} shall not be liable for any indirect, incidental, 
                    special, consequential, or punitive damages, including loss of profits, data, use, or goodwill, arising out 
                    of or related to your use of our website or products.
                  </p>
                  <p className="mt-4">
                    Our total liability for any claims arising from your use of the website or products shall not exceed the 
                    amount you paid for the products giving rise to the claim.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">11. Indemnification</h2>
                  <p>
                    You agree to indemnify, defend, and hold harmless {COMPANY_INFO.name}, its officers, directors, employees, 
                    and agents from any claims, liabilities, damages, losses, costs, or expenses (including reasonable attorney 
                    fees) arising out of or related to your violation of these Terms or your use of the website.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">12. Governing Law and Dispute Resolution</h2>
                  <p>
                    These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising 
                    out of or related to these Terms or your use of the website shall be subject to the exclusive jurisdiction 
                    of the courts in {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state}.
                  </p>
                  <p className="mt-4">
                    Before initiating any legal proceedings, you agree to first attempt to resolve the dispute through good 
                    faith negotiations with us.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">13. Force Majeure</h2>
                  <p>
                    We shall not be liable for any failure or delay in performing our obligations under these Terms due to 
                    circumstances beyond our reasonable control, including acts of God, natural disasters, war, terrorism, 
                    riots, embargoes, acts of civil or military authorities, fire, floods, accidents, pandemics, strikes, or 
                    shortages of transportation, facilities, fuel, energy, labor, or materials.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">14. Severability</h2>
                  <p>
                    If any provision of these Terms is found to be invalid, illegal, or unenforceable, the remaining provisions 
                    shall continue in full force and effect. The invalid provision shall be modified to the minimum extent 
                    necessary to make it valid and enforceable.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">15. Entire Agreement</h2>
                  <p>
                    These Terms, together with our Privacy Policy, Refund Policy, and Shipping Policy, constitute the entire 
                    agreement between you and {COMPANY_INFO.name} regarding your use of the website and supersede all prior 
                    agreements and understandings.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-foreground mb-4">16. Contact Information</h2>
                  <p>
                    If you have any questions or concerns about these Terms and Conditions, please contact us:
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
                  </div>
                </section>

                <section className="border-t pt-6">
                  <p className="text-sm">
                    By using Cricket Store, you acknowledge that you have read, understood, and agree to be bound by these 
                    Terms and Conditions. Thank you for choosing Cricket Store for your cricket equipment needs.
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
