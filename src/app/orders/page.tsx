import { integralCF } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { FaWhatsapp, FaInstagram, FaPlus, FaSearch } from "react-icons/fa";

export default function Orders() {
  return (
    <main className="my-[50px] sm:my-[72px]">
      <div className="max-w-frame mx-auto px-4 xl:px-0">


        {/* Need Help Section - Moved to Top */}
        <div className="bg-theme-primary-light p-8 rounded-lg mb-12 text-center">
          <h2 className={cn([
            integralCF.className,
            "text-2xl md:text-3xl mb-4 text-theme-heading"
          ])}>
            Need Help with Your Orders?
          </h2>
          <p className="text-theme-sub-heading mb-6">
            Contact Nazaakat directly via WhatsApp or Instagram for any order-related questions or to place new orders.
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

        {/* How to Check Order Status - Transformed into Cards */}
        <div className="mb-8">
          <h2 className={cn([
            integralCF.className,
            "text-2xl md:text-3xl mb-8 text-center text-theme-heading"
          ])}>
            How to Check Order Status
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* For New Orders Card */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="bg-theme-primary-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPlus className="text-2xl text-theme-heading" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-theme-heading">For New Orders</h3>
              <p className="text-theme-sub-heading mb-6 leading-relaxed">
                Contact Nazaakat via WhatsApp or Instagram to place your order. We&apos;ll provide you with order confirmation and updates.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="https://wa.me/918240908096" className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors flex items-center justify-center text-sm">
                  <FaWhatsapp className="mr-2" />
                  WhatsApp
                </a>
                <a href="https://instagram.com/nazaaakat.in" className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors flex items-center justify-center text-sm">
                  <FaInstagram className="mr-2" />
                  Instagram
                </a>
              </div>
            </div>

            {/* For Existing Orders Card */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
              <div className="bg-theme-primary-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaSearch className="text-2xl text-theme-heading" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-theme-heading">For Existing Orders</h3>
              <p className="text-theme-sub-heading mb-6 leading-relaxed">
                Message Nazaakat with your order details to get the latest status and tracking information.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="https://wa.me/918240908096" className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors flex items-center justify-center text-sm">
                  <FaWhatsapp className="mr-2" />
                  WhatsApp
                </a>
                <a href="https://instagram.com/nazaaakat.in" className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors flex items-center justify-center text-sm">
                  <FaInstagram className="mr-2" />
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
} 