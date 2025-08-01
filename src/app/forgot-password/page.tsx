"use client";

import React from "react";
import * as motion from "framer-motion/client";
import { cn } from "@/lib/utils";
import { integralCF, satoshi } from "@/styles/fonts";
import Link from "next/link";

const ForgotPasswordPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-theme-primary via-theme-primary-light to-theme-secondary">
      <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
            <div className="px-6 sm:px-8 py-8 sm:py-10">
              {/* Header */}
              <div className="text-center mb-8">
                <Link
                  href="/"
                  className={cn([
                    integralCF.className,
                    "text-2xl sm:text-3xl mb-2 inline-block tracking-widest drop-shadow-sm hover:text-theme-primary-darker transition-colors duration-200",
                  ])}
                  style={{
                    background: "linear-gradient(90deg, #3E2723, #2F4F2F, #3E2723)",
                    backgroundSize: "200% 100%",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  NAZAAKAT
                </Link>
                <h1 className={cn([satoshi.className, "text-xl sm:text-2xl font-bold text-theme-heading mt-4"])}>
                  Password Reset Unavailable
                </h1>
                <p className={cn([satoshi.className, "text-theme-heading/60 text-sm mt-2"])}>
                  For security reasons, password reset is currently not available.
                </p>
              </div>

              {/* Info Message */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg"
              >
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-blue-800">
                      Need help with your account?
                    </p>
                    <p className="text-xs text-blue-600 mt-1">
                      Please contact support or create a new account if you&apos;ve forgotten your password.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                <Link
                  href="/login"
                  className="w-full bg-gradient-to-r from-theme-primary to-theme-primary-dark hover:from-theme-primary-dark hover:to-theme-primary text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg text-center block"
                >
                  Back to Login
                </Link>
                
                <Link
                  href="/signup"
                  className="w-full bg-white hover:bg-gray-50 text-theme-primary border-2 border-theme-primary font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02] text-center block"
                >
                  Create New Account
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
