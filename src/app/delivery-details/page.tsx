import { integralCF } from "@/styles/fonts";
import { cn } from "@/lib/utils";
import { FaTruck, FaGlobe, FaClock, FaMapMarkerAlt, FaShieldAlt } from "react-icons/fa";

export default function DeliveryDetails() {
  return (
    <main className="my-[50px] sm:my-[72px]">
      <div className="max-w-frame mx-auto px-4 xl:px-0">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={cn([
            integralCF.className,
            "text-3xl md:text-4xl lg:text-5xl mb-4 text-theme-heading"
          ])}>
            Delivery Details
          </h1>
          <p className="text-theme-sub-heading text-lg max-w-2xl mx-auto">
            Learn about our shipping options, delivery times, and tracking information for your beautiful handcrafted jewellery.
          </p>
        </div>

        {/* Shipping Options */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
            <div className="bg-theme-primary-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaTruck className="text-2xl text-theme-heading" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-theme-heading">Standard Shipping</h3>
            <p className="text-theme-sub-heading mb-2">3-5 Business Days</p>
            <p className="text-2xl font-bold text-theme-heading mb-4">₹299</p>
                          <ul className="text-sm text-theme-sub-heading space-y-1">
                <li>• Free on orders over ₹2000</li>
                <li>• Tracking included</li>
                <li>• Insurance included</li>
              </ul>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
            <div className="bg-theme-primary-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaClock className="text-2xl text-theme-heading" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-theme-heading">Express Shipping</h3>
            <p className="text-theme-sub-heading mb-2">1-2 Business Days</p>
            <p className="text-2xl font-bold text-theme-heading mb-4">₹599</p>
            <ul className="text-sm text-theme-sub-heading space-y-1">
              <li>• Priority handling</li>
              <li>• Real-time tracking</li>
              <li>• Signature required</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
            <div className="bg-theme-primary-light w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaGlobe className="text-2xl text-theme-heading" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-theme-heading">International</h3>
            <p className="text-theme-sub-heading mb-2">7-14 Business Days</p>
            <p className="text-2xl font-bold text-theme-heading mb-4">₹999</p>
            <ul className="text-sm text-theme-sub-heading space-y-1">
              <li>• Customs handling</li>
              <li>• International tracking</li>
              <li>• Insurance included</li>
            </ul>
          </div>
        </div>

        {/* Delivery Process */}
        <div className="mb-16">
          <h2 className={cn([
            integralCF.className,
            "text-2xl md:text-3xl mb-8 text-center text-theme-heading"
          ])}>
            Our Delivery Process
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-theme-primary-light w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-sm font-bold text-theme-heading">1</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-theme-heading">Order Confirmation</h3>
                  <p className="text-theme-sub-heading">You&apos;ll receive an email confirmation with your order details and estimated delivery date.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-theme-primary-light w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-sm font-bold text-theme-heading">2</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-theme-heading">Processing</h3>
                  <p className="text-theme-sub-heading">Your handcrafted jewellery is carefully packaged and prepared for shipping within 1-2 business days.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-theme-primary-light w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-sm font-bold text-theme-heading">3</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-theme-heading">Shipping</h3>
                  <p className="text-theme-sub-heading">Your order is shipped with tracking information sent to your email for real-time updates.</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-theme-primary-light w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-sm font-bold text-theme-heading">4</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-theme-heading">In Transit</h3>
                  <p className="text-theme-sub-heading">Track your package&apos;s journey with detailed updates and estimated delivery times.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-theme-primary-light w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-sm font-bold text-theme-heading">5</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-theme-heading">Delivery</h3>
                  <p className="text-theme-sub-heading">Your beautiful handcrafted jewellery arrives safely at your doorstep, ready to enhance your style.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-theme-primary-light w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-sm font-bold text-theme-heading">6</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-theme-heading">Enjoy</h3>
                  <p className="text-theme-sub-heading">Unbox your unique piece and enjoy the elegance and beauty of your handcrafted resin jewellery.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Information */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center mb-4">
              <FaMapMarkerAlt className="text-2xl mr-3 text-theme-heading" />
              <h3 className="text-xl font-semibold text-theme-heading">Delivery Areas</h3>
            </div>
            <p className="text-theme-sub-heading mb-4">We deliver to all major cities and towns across the country. Remote areas may have extended delivery times.</p>
            <ul className="text-sm text-theme-sub-heading space-y-1">
              <li>• All 50 states</li>
              <li>• Major metropolitan areas</li>
              <li>• Rural and remote locations</li>
              <li>• International shipping available</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center mb-4">
              <FaShieldAlt className="text-2xl mr-3 text-theme-heading" />
              <h3 className="text-xl font-semibold text-theme-heading">Package Protection</h3>
            </div>
            <p className="text-theme-sub-heading mb-4">Your handcrafted jewellery is carefully packaged to ensure it arrives in perfect condition.</p>
            <ul className="text-sm text-theme-sub-heading space-y-1">
              <li>• Protective packaging</li>
              <li>• Insurance included</li>
              <li>• Fragile item handling</li>
              <li>• Weather-resistant materials</li>
            </ul>
          </div>
        </div>

        {/* Tracking Information */}
        <div className="bg-theme-primary-light p-8 rounded-lg text-center">
          <h2 className={cn([
            integralCF.className,
            "text-2xl md:text-3xl mb-4 text-theme-heading"
          ])}>
            Track Your Order
          </h2>
          <p className="text-theme-sub-heading mb-6">Enter your tracking number to get real-time updates on your delivery</p>
          <div className="max-w-md mx-auto">
            <div className="flex">
              <input 
                type="text" 
                placeholder="Enter tracking number"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-black"
              />
              <button className="bg-black text-white px-6 py-3 rounded-r hover:bg-gray-800 transition-colors">
                Track
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
} 