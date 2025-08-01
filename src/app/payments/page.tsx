import { integralCF } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { FaCreditCard, FaPaypal, FaApple, FaGoogle, FaShieldAlt, FaLock, FaHistory, FaPlus, FaWhatsapp, FaInstagram, FaCheckCircle } from "react-icons/fa";

export default function Payments() {
  return (
    <main className="my-[50px] sm:my-[72px]">
      <div className="max-w-frame mx-auto px-4 xl:px-0">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={cn([
            integralCF.className,
            "text-3xl md:text-4xl lg:text-5xl mb-4 text-theme-heading"
          ])}>
            Payment Methods
          </h1>
          <p className="text-theme-sub-heading text-lg max-w-2xl mx-auto">
            Manage your payment methods and view transaction history for your handcrafted jewellery purchases.
          </p>
        </div>





                {/* Payment Process Cards */}
        <div className="mb-12">
          <h2 className={cn([
            integralCF.className,
            "text-2xl md:text-3xl mb-8 text-center text-theme-heading"
          ])}>
            Payment Information
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* How Payments Work Card */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="bg-theme-primary-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaWhatsapp className="text-2xl text-theme-heading" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-theme-heading">How Payments Work</h3>
              <p className="text-theme-sub-heading leading-relaxed">
                All payments are handled directly through WhatsApp or Instagram. Nazaakat will provide you with payment details and confirm receipt.
              </p>
            </div>

            {/* Payment Confirmation Card */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="bg-theme-primary-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCheckCircle className="text-2xl text-theme-heading" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-theme-heading">Payment Confirmation</h3>
              <p className="text-theme-sub-heading leading-relaxed">
                Once payment is received, Nazaakat will confirm and begin processing your order. You&apos;ll receive updates via the same platform.
              </p>
            </div>
          </div>
        </div>

        {/* Accepted Payment Methods Cards */}
        <div className="mb-12">
          <h2 className={cn([
            integralCF.className,
            "text-2xl md:text-3xl mb-8 text-center text-theme-heading"
          ])}>
            Accepted Payment Methods
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* UPI Payments Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="bg-theme-primary-light w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaWhatsapp className="text-xl text-theme-heading" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-theme-heading">UPI Payments</h3>
              <p className="text-theme-sub-heading text-sm">via WhatsApp</p>
            </div>

            {/* Bank Transfer Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="bg-theme-primary-light w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaInstagram className="text-xl text-theme-heading" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-theme-heading">Bank Transfer</h3>
              <p className="text-theme-sub-heading text-sm">via Instagram</p>
            </div>

            {/* Digital Wallets Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="bg-theme-primary-light w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCreditCard className="text-xl text-theme-heading" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-theme-heading">Digital Wallets</h3>
              <p className="text-theme-sub-heading text-sm">PayTM, PhonePe</p>
            </div>

            {/* Cash on Delivery Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="bg-theme-primary-light w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCreditCard className="text-xl text-theme-heading" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-theme-heading">Cash on Delivery</h3>
              <p className="text-theme-sub-heading text-sm">Pay when delivered</p>
            </div>
          </div>
        </div>

        {/* Contact Support */}
        <div className="bg-theme-primary-light p-8 rounded-lg text-center">
          <h2 className={cn([
            integralCF.className,
            "text-2xl md:text-3xl mb-4 text-theme-heading"
          ])}>
            Need Help with Payments?
          </h2>
          <p className="text-theme-sub-heading mb-6">
            Contact Nazaakat directly via WhatsApp or Instagram for any payment-related questions or issues.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/918240908096" className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition-colors flex items-center justify-center">
              <FaWhatsapp className="mr-2" />
              WhatsApp Nazaakat
            </a>
            <a href="https://instagram.com/nazaaakat.in" className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition-colors flex items-center justify-center">
              <FaInstagram className="mr-2" />
              Instagram DM
            </a>
          </div>
        </div>
      </div>
    </main>
  );
} 