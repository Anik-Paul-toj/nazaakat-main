import { integralCF } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { FaTruck, FaMapMarkerAlt, FaClock, FaCheckCircle, FaExclamationTriangle, FaWhatsapp, FaInstagram } from "react-icons/fa";

export default function ManageDeliveries() {
  return (
    <main className="my-[50px] sm:my-[72px]">
      <div className="max-w-frame mx-auto px-4 xl:px-0">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={cn([
            integralCF.className,
            "text-3xl md:text-4xl lg:text-5xl mb-4 text-theme-heading"
          ])}>
            Manage Deliveries
          </h1>
          <p className="text-theme-sub-heading text-lg max-w-2xl mx-auto">
            Track your orders, manage delivery preferences, and stay updated on your handcrafted jewellery shipments.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center flex flex-col h-full">
            <div className="bg-theme-primary-light w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaTruck className="text-xl text-theme-heading" />
            </div>
            <h3 className="font-semibold text-lg mb-2 text-theme-heading">Track Order</h3>
            <p className="text-theme-sub-heading mb-4 flex-grow">Contact Nazaakat via WhatsApp or Instagram to track your order</p>
            <button className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors mt-auto">
              Track Now
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center flex flex-col h-full">
            <div className="bg-theme-primary-light w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaMapMarkerAlt className="text-xl text-theme-heading" />
            </div>
            <h3 className="font-semibold text-lg mb-2 text-theme-heading">Delivery Address</h3>
            <p className="text-theme-sub-heading mb-4 flex-grow">Contact Nazaakat to update your shipping addresses</p>
            <button className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors mt-auto">
              Manage Addresses
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center flex flex-col h-full">
            <div className="bg-theme-primary-light w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaClock className="text-xl text-theme-heading" />
            </div>
            <h3 className="font-semibold text-lg mb-2 text-theme-heading">Delivery Preferences</h3>
            <p className="text-theme-sub-heading mb-4 flex-grow">Contact Nazaakat to set your preferred delivery times and options</p>
            <button className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors mt-auto">
              Set Preferences
            </button>
          </div>
        </div>





        {/* Contact Support */}
        <div className="bg-theme-primary-light p-8 rounded-lg text-center">
          <h2 className={cn([
            integralCF.className,
            "text-2xl md:text-3xl mb-4 text-theme-heading"
          ])}>
            Need Help with Your Delivery?
          </h2>
          <p className="text-theme-sub-heading mb-6">
            Contact Nazaakat directly via WhatsApp or Instagram for any delivery-related questions or issues.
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