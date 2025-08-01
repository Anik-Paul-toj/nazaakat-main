"use client";

import React, { useState } from "react";
import * as motion from "framer-motion/client";
import { cn } from "@/lib/utils";
import { integralCF, satoshi } from "@/styles/fonts";
import { Button } from "@/components/ui/button";
import InputGroup from "@/components/ui/input-group";
import Link from "next/link";

const ForgotPasswordPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    email: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");
    
    try {
      // TODO: Implement forgot password API call
      // For now, just simulate the request
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSuccess("Password reset link has been sent to your email address.");
    } catch {
      setError("Failed to send password reset email. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-theme-primary via-theme-primary-light to-theme-secondary">
      <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-8"
          >
            <h1 className={cn(integralCF.className, "text-theme-heading text-3xl sm:text-4xl font-bold mb-2")}>
              Forgot Password?
            </h1>
            <p className={cn(satoshi.className, "text-theme-heading/70 text-sm sm:text-base leading-relaxed")}>
              Enter your email address and we&apos;ll send you a link to reset your password.
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-2xl">
            <div className="space-y-6">
              {/* Email Input */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <label
                  className={cn(
                    satoshi.className,
                    "block text-theme-heading font-medium mb-2 text-sm"
                  )}
                >
                  Email Address
                </label>
                <InputGroup className="bg-white/50 border border-theme-primary-dark/20 focus-within:border-theme-heading/40 focus-within:bg-white/70">
                  <InputGroup.Text>
                    <svg
                      className="w-5 h-5 text-theme-heading/60"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                      />
                    </svg>
                  </InputGroup.Text>
                  <InputGroup.Input
                    type="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-transparent text-theme-heading placeholder:text-theme-heading/50"
                  />
                </InputGroup>
              </motion.div>

              {/* Success Message */}
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-green-600 text-sm text-center bg-green-50 border border-green-200 rounded-lg p-3"
                >
                  {success}
                </motion.div>
              )}

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-red-500 text-sm text-center bg-red-50 border border-red-200 rounded-lg p-3"
                >
                  {error}
                </motion.div>
              )}

              {/* Send Reset Link Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Button
                  type="submit"
                  disabled={isLoading}
                  className={cn(
                    satoshi.className,
                    "w-full h-12 bg-theme-heading hover:bg-theme-heading/90 text-white font-medium text-base rounded-full transition-all duration-300 transform hover:scale-105 focus:scale-105 disabled:scale-100"
                  )}
                >
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    "Send Reset Link"
                  )}
                </Button>
              </motion.div>

              {/* Back to Login Link */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="text-center mt-6"
              >
                <p className={cn(satoshi.className, "text-theme-heading/70 text-sm")}>
                  Remember your password?{" "}
                  <Link
                    href="/login"
                    className="text-theme-sub-heading hover:text-theme-heading font-medium transition-colors duration-200"
                  >
                    Back to Login
                  </Link>
                </p>
              </motion.div>
            </div>
          </form>

          {/* Back to Home Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-center mt-6"
          >
            <Link
              href="/"
              className={cn(
                satoshi.className,
                "inline-flex items-center text-theme-heading/60 hover:text-theme-heading transition-colors duration-200 text-sm"
              )}
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
