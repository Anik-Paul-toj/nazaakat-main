"use client";

import { integralCF } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { FaWhatsapp, FaEnvelope, FaClock, FaInstagram, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useState } from "react";

export default function CustomerSupport() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      id: 1,
      question: "How do I place an order?",
              answer: "Contact Nazaakat directly via WhatsApp or Instagram DM to place your order. Share the product details and your preferences, and we&apos;ll guide you through the process."
    },
    {
      id: 2,
      question: "How do I make payments?",
              answer: "Payments are handled directly through WhatsApp or Instagram. Nazaakat accepts various payment methods including UPI, bank transfer, and digital wallets."
    },
    {
      id: 3,
      question: "How do I track my order?",
              answer: "Nazaakat will provide you with tracking updates via WhatsApp or Instagram. You&apos;ll receive regular updates about your order status and delivery."
    },
    {
      id: 4,
      question: "What is your return policy?",
              answer: "We accept returns within 7 days of delivery if the item is in original condition. Contact Nazaakat directly via WhatsApp or Instagram to initiate a return."
    },
    {
      id: 5,
      question: "How long does shipping take?",
      answer: "Standard delivery takes 3-5 business days within the city, and 5-7 days for other locations. Express delivery is available for urgent orders."
    },
    {
      id: 6,
      question: "Are your jewellery pieces handmade?",
              answer: "Yes, all our resin jewellery pieces are handcrafted with love and creativity by Nazaakat. Each piece is unique and carefully made to order."
    },
    {
      id: 7,
      question: "Can I customize my jewellery?",
              answer: "Absolutely! Nazaakat offers custom designs based on your preferences. Contact us via WhatsApp or Instagram to discuss your custom requirements."
    },
    {
      id: 8,
      question: "Do you ship internationally?",
              answer: "Currently, we ship within India. For international shipping inquiries, please contact Nazaakat directly via WhatsApp or Instagram."
    },
    {
      id: 9,
      question: "How do I care for my resin jewellery?",
      answer: "Store in a cool, dry place away from direct sunlight. Clean gently with a soft cloth. Avoid contact with perfumes, lotions, and water."
    }
  ];

  return (
    <main className="my-[50px] sm:my-[72px]">
      <div className="max-w-frame mx-auto px-4 xl:px-0">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={cn([
            integralCF.className,
            "text-3xl md:text-4xl lg:text-5xl mb-4 text-theme-heading"
          ])}>
            Customer Support
          </h1>
          <p className="text-theme-sub-heading text-lg max-w-2xl mx-auto">
            We&apos;re here to help you with any questions about our beautiful handcrafted resin jewellery.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
            <div className="bg-theme-primary-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaWhatsapp className="text-2xl text-theme-heading" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-theme-heading">WhatsApp Support</h3>
            <p className="text-theme-sub-heading mb-4">Chat with Nazaakat directly on WhatsApp</p>
            <a href="https://wa.me/918240908096" className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors inline-block">
              Chat on WhatsApp
            </a>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
            <div className="bg-theme-primary-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaInstagram className="text-2xl text-theme-heading" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-theme-heading">Instagram DM</h3>
            <p className="text-theme-sub-heading mb-4">Message us on Instagram</p>
            <a href="https://instagram.com/nazaaakat.in" className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors inline-block">
              DM on Instagram
            </a>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
            <div className="bg-theme-primary-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaEnvelope className="text-2xl text-theme-heading" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-theme-heading">Email Support</h3>
            <p className="text-theme-sub-heading mb-4">Send us a detailed message</p>
            <a href="mailto:support@nazaakat.com" className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors inline-block">
              Send Email
            </a>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <h2 className={cn([
            integralCF.className,
            "text-2xl md:text-3xl mb-8 text-center text-theme-heading"
          ])}>
            Frequently Asked Questions
          </h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <div key={faq.id} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-semibold text-lg text-theme-heading">{faq.question}</h3>
                  {openFaq === faq.id ? (
                    <FaChevronUp className="text-theme-heading" />
                  ) : (
                    <FaChevronDown className="text-theme-heading" />
                  )}
                </button>
                {openFaq === faq.id && (
                  <div className="px-6 pb-6">
                    <p className="text-theme-sub-heading leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Business Hours */}
        <div className="bg-theme-primary-light p-8 rounded-lg text-center">
          <div className="flex items-center justify-center mb-4">
            <FaClock className="text-2xl mr-3 text-theme-heading" />
            <h3 className="text-xl font-semibold text-theme-heading">Business Hours</h3>
          </div>
          <p className="text-theme-sub-heading mb-2">Monday - Friday: 9:00 AM - 6:00 PM</p>
          <p className="text-theme-sub-heading mb-2">Saturday: 10:00 AM - 4:00 PM</p>
          <p className="text-theme-sub-heading">Sunday: Closed</p>
        </div>
      </div>
    </main>
  );
} 