"use client";

import { integralCF } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function TermsConditions() {
  return (
    <main className="my-[50px] sm:my-[72px]">
      <div className="max-w-frame mx-auto px-4 xl:px-0">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={cn([
            integralCF.className,
            "text-3xl md:text-4xl lg:text-5xl mb-4 text-theme-heading"
          ])}>
            Terms &amp; Conditions
          </h1>
          <p className="text-theme-sub-heading text-lg max-w-2xl mx-auto">
            Please read these terms and conditions carefully before using our services or purchasing our handcrafted jewellery.
          </p>
        </div>

        {/* Acknowledgment */}
        <div className="bg-theme-primary-light p-6 rounded-lg mb-12 text-center">
          <p className="text-theme-sub-heading">
            By using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions.
          </p>
        </div>

        {/* Terms Content with Accordion */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <Accordion type="single" collapsible className="w-full">
            
            <AccordionItem value="acceptance" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">1. Acceptance of Terms</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <p className="text-theme-sub-heading mb-4">
                  By accessing and using the Nazaakat website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
                <p className="text-theme-sub-heading">
                  These terms apply to all visitors, users, and others who access or use the service.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="products" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">2. Products and Services</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <p className="text-theme-sub-heading mb-4">
                  Nazaakat offers handcrafted resin jewellery created with love and creativity by Anuja. All products are:
                </p>
                <ul className="text-theme-sub-heading space-y-2 ml-6">
                  <li>• Handcrafted and unique - each piece is individually made</li>
                  <li>• Made with high-quality resin and materials</li>
                  <li>• Subject to availability - limited quantities due to handcrafted nature</li>
                  <li>• Priced in Indian Rupees (INR) as displayed on the website</li>
                  <li>• Non-returnable due to custom nature (see return policy for exceptions)</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="ordering" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">3. Ordering and Payment</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Order Process</h3>
                    <p className="text-theme-sub-heading">
                      All orders are processed through WhatsApp or Instagram messaging. Anuja will confirm availability and provide payment details.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Payment Methods</h3>
                    <p className="text-theme-sub-heading mb-2">We accept the following payment methods:</p>
                    <ul className="text-theme-sub-heading space-y-1 ml-6">
                      <li>• UPI payments (Google Pay, PhonePe, PayTM)</li>
                      <li>• Bank transfers</li>
                      <li>• Cash on delivery (local areas only)</li>
                      <li>• Digital wallets</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Pricing</h3>
                    <p className="text-theme-sub-heading">
                      All prices are shown in Indian Rupees (INR) and include applicable taxes. Prices may change without notice.
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="shipping" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">4. Shipping and Delivery</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Processing Time</h3>
                    <p className="text-theme-sub-heading">
                      Each piece is handcrafted to order. Processing time is 3-5 business days before shipping.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Delivery Times</h3>
                    <p className="text-theme-sub-heading">
                      Standard shipping takes 3-7 business days within India. International shipping may take 10-21 days.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Shipping Costs</h3>
                    <p className="text-theme-sub-heading">
                      Shipping costs vary by location and are calculated at checkout. Free shipping available on orders above ₹1000.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Risk of Loss</h3>
                    <p className="text-theme-sub-heading">
                      The risk of loss and title for items purchased pass to you upon delivery of the items to the carrier.
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="returns" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">5. Returns and Refunds</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Return Policy</h3>
                    <p className="text-theme-sub-heading">
                      Due to the handcrafted nature of our jewellery, returns are only accepted for manufacturing defects or damage during shipping.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Return Process</h3>
                    <p className="text-theme-sub-heading">
                      Contact Anuja via WhatsApp or Instagram within 7 days of delivery to report any issues. Photos may be required.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-theme-heading">Refunds</h3>
                    <p className="text-theme-sub-heading">
                      Refunds will be processed within 3-5 business days after approval. Shipping costs are non-refundable.
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="privacy" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">6. Privacy and Data Protection</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <p className="text-theme-sub-heading mb-4">
                  Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the service, to understand our practices.
                </p>
                <p className="text-theme-sub-heading">
                  We collect, use, and protect your personal information in accordance with our Privacy Policy and applicable data protection laws.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="intellectual" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">7. Intellectual Property</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <p className="text-theme-sub-heading mb-4">
                  The service and its original content, features, and functionality are and will remain the exclusive property of Nazaakat and its licensors.
                </p>
                <p className="text-theme-sub-heading">
                  All handcrafted jewellery designs are the intellectual property of Anuja and may not be reproduced, copied, or imitated without permission.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="liability" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">8. Limitation of Liability</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <p className="text-theme-sub-heading">
                  In no event shall Nazaakat, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the service.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="changes" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">9. Changes to Terms</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <p className="text-theme-sub-heading">
                  We reserve the right, at our sole discretion, to modify or replace these terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="contact" className="border-b border-gray-100">
              <AccordionTrigger className="px-8 py-6 text-left hover:no-underline">
                <h2 className="text-xl font-semibold text-theme-heading">10. Contact Information</h2>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6">
                <p className="text-theme-sub-heading mb-4">
                  If you have any questions about these Terms & Conditions, please contact us:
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