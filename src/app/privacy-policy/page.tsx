"use client";

import { integralCF } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function PrivacyPolicy() {
  return (
    <main className="my-[50px] sm:my-[72px]">
      <div className="max-w-frame mx-auto px-4 xl:px-0">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={cn([
            integralCF.className,
            "text-3xl md:text-4xl lg:text-5xl mb-4 text-theme-heading"
          ])}>
            Privacy Policy
          </h1>
          <p className="text-theme-sub-heading text-lg max-w-2xl mx-auto">
            We are committed to protecting your privacy and ensuring the security of your personal information.
          </p>
        </div>

        {/* Privacy Commitment */}
        <div className="bg-theme-primary-light p-6 rounded-lg mb-12 text-center">
          <p className="text-theme-sub-heading">
            Your privacy is important to us. We are committed to protecting your personal information and being transparent about our data practices.
          </p>
        </div>

        {/* Privacy Content with Accordion */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <Accordion type="single" collapsible className="w-full">
            
            <AccordionItem value="information" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">1. Information We Collect</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Personal Information</h3>
                    <p className="text-theme-sub-heading mb-2">We collect information you provide directly to us, such as:</p>
                    <ul className="text-theme-sub-heading space-y-1 ml-6">
                      <li>• Name and contact information (phone number, email)</li>
                      <li>• Delivery address for jewellery orders</li>
                      <li>• Payment information (processed securely through UPI/digital wallets)</li>
                      <li>• Order history and preferences</li>
                      <li>• Communication preferences for WhatsApp/Instagram</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Automatically Collected Information</h3>
                    <p className="text-theme-sub-heading mb-2">We automatically collect certain information when you visit our website:</p>
                    <ul className="text-theme-sub-heading space-y-1 ml-6">
                      <li>• Device information and IP address</li>
                      <li>• Browser type and version</li>
                      <li>• Pages visited and time spent</li>
                      <li>• Referring website information</li>
                    </ul>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="usage" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">2. How We Use Your Information</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <p className="text-theme-sub-heading mb-4">We use the information we collect to:</p>
                <ul className="text-theme-sub-heading space-y-2 ml-6">
                  <li>• Process and fulfill your orders for handcrafted resin jewellery</li>
                  <li>• Communicate with you via WhatsApp/Instagram about your orders</li>
                  <li>• Provide customer support and respond to inquiries</li>
                  <li>• Send you updates about new jewellery collections (with your consent)</li>
                  <li>• Improve our website and services</li>
                  <li>• Prevent fraud and ensure security</li>
                  <li>• Comply with legal obligations</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="sharing" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">3. Information Sharing</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Service Providers</h3>
                    <p className="text-theme-sub-heading">
                      We may share your information with trusted third-party service providers who assist us in operating our website, processing payments, and delivering orders.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Payment Processors</h3>
                    <p className="text-theme-sub-heading">
                      Payment information is processed securely through UPI platforms and digital wallets. We do not store your payment details.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Legal Requirements</h3>
                    <p className="text-theme-sub-heading">
                      We may disclose your information if required by law or to protect our rights, property, or safety.
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="security" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">4. Data Security</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <p className="text-theme-sub-heading mb-4">
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                </p>
                <div className="space-y-2 text-theme-sub-heading">
                  <p>• Secure website with SSL encryption</p>
                  <p>• Secure payment processing through trusted UPI platforms</p>
                  <p>• Limited access to personal information</p>
                  <p>• Regular security assessments</p>
                  <p>• Secure communication channels (WhatsApp/Instagram)</p>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="cookies" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">5. Cookies and Tracking</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">What Are Cookies</h3>
                    <p className="text-theme-sub-heading">
                      Cookies are small text files stored on your device that help us provide a better user experience and analyze website usage.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">How We Use Cookies</h3>
                    <ul className="text-theme-sub-heading space-y-1 ml-6">
                      <li>• Remember your preferences and settings</li>
                      <li>• Analyze website traffic and usage patterns</li>
                      <li>• Provide personalized jewellery recommendations</li>
                      <li>• Improve website functionality and performance</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Managing Cookies</h3>
                    <p className="text-theme-sub-heading">
                      You can control and manage cookies through your browser settings. However, disabling certain cookies may affect website functionality.
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="rights" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">6. Your Rights and Choices</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Access and Update</h3>
                    <p className="text-theme-sub-heading">
                      You have the right to access, update, or correct your personal information by contacting us via WhatsApp or Instagram.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Marketing Communications</h3>
                    <p className="text-theme-sub-heading">
                      You can opt out of marketing communications at any time by messaging us on WhatsApp or Instagram.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Data Deletion</h3>
                    <p className="text-theme-sub-heading">
                      You may request deletion of your personal information, subject to certain legal and business requirements.
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="children" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">7. Children&apos;s Privacy</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <p className="text-theme-sub-heading">
                  Our services are not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="international" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">8. International Transfers</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <p className="text-theme-sub-heading">
                  Your information may be transferred to and processed in countries other than your own. We ensure that such transfers comply with applicable data protection laws and implement appropriate safeguards to protect your information.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="changes" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">9. Changes to This Policy</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <p className="text-theme-sub-heading">
                  We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on our website and updating the &quot;Last Updated&quot; date. Your continued use of our services after such changes constitutes acceptance of the updated policy.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="contact" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">10. Contact Us</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <p className="text-theme-sub-heading mb-4">
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="space-y-2 text-theme-sub-heading">
                  <p>WhatsApp: +91 82409 08096</p>
                  <p>Instagram: @nazaaakat.in</p>
                  <p>Email: anuja@nazaakat.com</p>
                  <p>Location: [Your City, State, India]</p>
                </div>
              </AccordionContent>
            </AccordionItem>

          </Accordion>
        </div>


      </div>
    </main>
  );
} 