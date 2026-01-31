import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { COMPANY_INFO } from "@/const";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="gradient-cricket py-16">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Privacy Policy</h1>
            <p className="text-xl opacity-90 max-w-3xl text-white">
              Your privacy is important to us. Learn how we collect, use, and protect your personal information.
            </p>
          </div>
        </section>

        {/* Privacy Policy Content */}
        <section className="py-16">
          <div className="container max-w-4xl">
            <Card>
              <CardContent className="p-8 space-y-8">
                <div>
                  <p className="text-sm text-muted-foreground mb-6">
                    <strong>Last Updated:</strong> January 31, 2026
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    This Privacy Policy describes how {COMPANY_INFO.name} ("we," "us," or "our") collects, uses, 
                    discloses, and protects your personal information when you visit our website (the "Website") 
                    and purchase our products. We are committed to protecting your privacy and ensuring 
                    the security of your personal information in accordance with the Information Technology Act, 2000, 
                    and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal 
                    Data or Information) Rules, 2011.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
                  
                  <h3 className="text-xl font-semibold mb-3 mt-6">1.1 Personal Information</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We collect personal information that you voluntarily provide to us when you:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Create an account on our Website</li>
                    <li>Place an order for products</li>
                    <li>Subscribe to our newsletter or marketing communications</li>
                    <li>Contact our customer support team</li>
                    <li>Participate in surveys, promotions, or contests</li>
                    <li>Leave reviews or feedback on our products</li>
                  </ul>

                  <p className="text-muted-foreground leading-relaxed mt-4">
                    The types of personal information we may collect include:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4 mt-2">
                    <li><strong>Contact Information:</strong> Full name, email address, phone number, billing address, shipping address</li>
                    <li><strong>Account Information:</strong> Username, password (encrypted), account preferences</li>
                    <li><strong>Payment Information:</strong> For cash on delivery orders, we collect delivery address and contact details. We do not collect or store credit card or banking information as we only accept cash on delivery.</li>
                    <li><strong>Order Information:</strong> Products purchased, order history, delivery preferences</li>
                    <li><strong>Communication Data:</strong> Your messages, inquiries, feedback, and correspondence with us</li>
                  </ul>

                  <h3 className="text-xl font-semibold mb-3 mt-6">1.2 Automatically Collected Information</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    When you visit our Website, we automatically collect certain information about your device and browsing behavior:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li><strong>Device Information:</strong> IP address, browser type and version, operating system, device identifiers</li>
                    <li><strong>Usage Data:</strong> Pages visited, time spent on pages, click patterns, referring/exit pages</li>
                    <li><strong>Location Data:</strong> Approximate geographic location based on IP address</li>
                    <li><strong>Cookies and Tracking Technologies:</strong> We use cookies, web beacons, and similar technologies to enhance your experience</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We use the collected information for the following purposes:
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">2.1 Order Processing and Fulfillment</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Process and fulfill your orders</li>
                    <li>Arrange delivery of products to your specified address</li>
                    <li>Send order confirmations, shipping updates, and delivery notifications</li>
                    <li>Handle returns, exchanges, and refunds</li>
                    <li>Verify your identity and prevent fraud</li>
                  </ul>

                  <h3 className="text-xl font-semibold mb-3 mt-6">2.2 Customer Service and Support</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Respond to your inquiries, questions, and requests</li>
                    <li>Provide customer support and technical assistance</li>
                    <li>Resolve disputes and troubleshoot problems</li>
                    <li>Collect feedback and improve our services</li>
                  </ul>

                  <h3 className="text-xl font-semibold mb-3 mt-6">2.3 Marketing and Communications</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Send promotional emails about new products, special offers, and sales (with your consent)</li>
                    <li>Personalize your shopping experience and show relevant product recommendations</li>
                    <li>Conduct market research and analyze customer preferences</li>
                    <li>Send administrative information about your account or our services</li>
                  </ul>

                  <h3 className="text-xl font-semibold mb-3 mt-6">2.4 Website Improvement and Analytics</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Analyze website usage patterns and trends</li>
                    <li>Improve website functionality, design, and user experience</li>
                    <li>Test new features and optimize performance</li>
                    <li>Monitor and prevent security threats and fraudulent activities</li>
                  </ul>

                  <h3 className="text-xl font-semibold mb-3 mt-6">2.5 Legal Compliance</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li>Comply with applicable laws, regulations, and legal processes</li>
                    <li>Enforce our Terms & Conditions and other policies</li>
                    <li>Protect our rights, property, and safety, as well as those of our customers and third parties</li>
                    <li>Maintain accurate business records and tax documentation</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">3. Information Sharing and Disclosure</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We do not sell, rent, or trade your personal information to third parties. However, we may share your 
                    information in the following circumstances:
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">3.1 Service Providers</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We engage trusted third-party service providers to perform functions on our behalf, including:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li><strong>Shipping and Delivery Partners:</strong> To deliver products to your address (e.g., courier services, logistics companies)</li>
                    <li><strong>Payment Processors:</strong> Although we only accept cash on delivery, we may use payment gateways for future payment options</li>
                    <li><strong>Email Service Providers:</strong> To send transactional and marketing emails</li>
                    <li><strong>Customer Support Tools:</strong> To manage customer inquiries and support tickets</li>
                    <li><strong>Analytics Providers:</strong> To analyze website traffic and user behavior</li>
                    <li><strong>Cloud Storage Providers:</strong> To securely store data and backups</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    These service providers have access to your personal information only to perform specific tasks on our behalf 
                    and are obligated to protect your information and use it only for the purposes we specify.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">3.2 Legal Requirements</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We may disclose your information if required to do so by law or in response to valid requests by public 
                    authorities (e.g., court orders, government agencies, law enforcement). We may also disclose information 
                    to protect our rights, privacy, safety, or property, and that of our customers or the public.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">3.3 Business Transfers</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    In the event of a merger, acquisition, reorganization, bankruptcy, or sale of assets, your personal 
                    information may be transferred to the successor entity. We will notify you of any such change and the 
                    choices you may have regarding your information.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">3.4 With Your Consent</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We may share your information with third parties when you have given us explicit consent to do so.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We implement appropriate technical and organizational security measures to protect your personal information 
                    against unauthorized access, alteration, disclosure, or destruction. Our security measures include:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li><strong>Encryption:</strong> We use SSL/TLS encryption to protect data transmitted between your browser and our servers</li>
                    <li><strong>Secure Storage:</strong> Personal information is stored on secure servers with restricted access</li>
                    <li><strong>Access Controls:</strong> Only authorized personnel have access to personal information, and they are bound by confidentiality obligations</li>
                    <li><strong>Password Protection:</strong> User passwords are encrypted using industry-standard hashing algorithms</li>
                    <li><strong>Regular Security Audits:</strong> We conduct periodic security assessments and vulnerability testing</li>
                    <li><strong>Incident Response:</strong> We have procedures in place to detect, respond to, and recover from security incidents</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive 
                    to protect your personal information, we cannot guarantee its absolute security. You are responsible for 
                    maintaining the confidentiality of your account credentials and for any activities that occur under your account.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">5. Data Retention</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy 
                    Policy, unless a longer retention period is required or permitted by law. The retention period depends on the 
                    nature of the information and the purposes for which it is processed:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4 mt-4">
                    <li><strong>Account Information:</strong> Retained for the duration of your account and for a reasonable period after account closure</li>
                    <li><strong>Order and Transaction Data:</strong> Retained for at least 7 years for accounting, tax, and legal compliance purposes</li>
                    <li><strong>Marketing Communications:</strong> Retained until you unsubscribe or withdraw consent</li>
                    <li><strong>Customer Support Records:</strong> Retained for 3-5 years for quality assurance and dispute resolution</li>
                    <li><strong>Website Analytics Data:</strong> Aggregated and anonymized data may be retained indefinitely for statistical purposes</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    When personal information is no longer needed, we securely delete or anonymize it in accordance with our data 
                    retention and deletion policies.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">6. Your Rights and Choices</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    You have certain rights regarding your personal information:
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">6.1 Access and Correction</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    You have the right to access, review, and update your personal information. You can do this by logging into 
                    your account or contacting us at {COMPANY_INFO.contact.email}.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">6.2 Data Deletion</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    You may request deletion of your personal information, subject to certain legal obligations that may require 
                    us to retain certain data (e.g., transaction records for tax purposes). To request deletion, contact us at {COMPANY_INFO.contact.email}.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">6.3 Marketing Opt-Out</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    You can opt out of receiving promotional emails by clicking the "unsubscribe" link in any marketing email or 
                    by contacting us. Please note that even if you opt out of marketing communications, we may still send you 
                    transactional emails related to your orders and account.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">6.4 Cookie Preferences</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    You can manage your cookie preferences through your browser settings. Most browsers allow you to refuse cookies 
                    or alert you when cookies are being sent. However, disabling cookies may affect your ability to use certain 
                    features of our Website.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">6.5 Data Portability</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    You have the right to request a copy of your personal information in a structured, commonly used, and 
                    machine-readable format. Contact us at {COMPANY_INFO.contact.email} to make such a request.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">6.6 Withdrawal of Consent</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Where we process your personal information based on your consent, you have the right to withdraw that consent 
                    at any time. This will not affect the lawfulness of processing based on consent before its withdrawal.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">7. Cookies and Tracking Technologies</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We use cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, 
                    and personalize content. Cookies are small text files stored on your device that help us remember your 
                    preferences and understand how you use our Website.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">Types of Cookies We Use:</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                    <li><strong>Essential Cookies:</strong> Required for the Website to function properly (e.g., shopping cart, login sessions)</li>
                    <li><strong>Performance Cookies:</strong> Help us understand how visitors interact with our Website by collecting anonymous usage data</li>
                    <li><strong>Functional Cookies:</strong> Remember your preferences and settings to provide a personalized experience</li>
                    <li><strong>Marketing Cookies:</strong> Track your browsing activity to show relevant advertisements and measure campaign effectiveness</li>
                  </ul>

                  <p className="text-muted-foreground leading-relaxed mt-4">
                    You can control cookies through your browser settings. However, blocking certain cookies may impact your ability 
                    to use some features of our Website. For more information about cookies and how to manage them, visit 
                    www.allaboutcookies.org.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">8. Third-Party Links</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our Website may contain links to third-party websites, services, or applications that are not operated by us. 
                    We are not responsible for the privacy practices of these third parties. We encourage you to review the privacy 
                    policies of any third-party sites you visit. This Privacy Policy applies only to information collected through 
                    our Website.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">9. Children's Privacy</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our Website and services are not directed to children under the age of 18. We do not knowingly collect personal 
                    information from children under 18. If you are a parent or guardian and believe that your child has provided us 
                    with personal information, please contact us at {COMPANY_INFO.contact.email}, and we will take steps to delete such 
                    information from our systems.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">10. International Data Transfers</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Your personal information may be transferred to and processed in countries other than your country of residence. 
                    These countries may have data protection laws that are different from the laws of your country. We ensure that 
                    any such transfers comply with applicable data protection laws and that appropriate safeguards are in place to 
                    protect your information.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">11. Changes to This Privacy Policy</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal 
                    requirements, or other factors. We will notify you of any material changes by posting the updated Privacy Policy 
                    on this page with a new "Last Updated" date. We encourage you to review this Privacy Policy periodically to stay 
                    informed about how we protect your information. Your continued use of our Website after any changes indicates 
                    your acceptance of the updated Privacy Policy.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">12. Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please 
                    contact us:
                  </p>
                  <div className="bg-muted p-6 rounded-lg space-y-2">
                    <p className="font-semibold">{COMPANY_INFO.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {COMPANY_INFO.address.line1}<br />
                      {COMPANY_INFO.address.line2}<br />
                      {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} - {COMPANY_INFO.address.pincode}
                    </p>
                    <p className="text-sm text-muted-foreground">Phone: {COMPANY_INFO.contact.phone}</p>
                    <p className="text-sm text-muted-foreground">Email: {COMPANY_INFO.contact.email}</p>
                    <p className="text-sm text-muted-foreground">GST: {COMPANY_INFO.gst}</p>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <p className="text-sm text-muted-foreground">
                    By using our Website and services, you acknowledge that you have read, understood, and agree to be bound by 
                    this Privacy Policy. If you do not agree with this Privacy Policy, please do not use our Website or services.
                  </p>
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
