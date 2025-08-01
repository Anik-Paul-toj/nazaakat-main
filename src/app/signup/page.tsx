"use client";

import React, { useState } from "react";
import * as motion from "framer-motion/client";
import { cn } from "@/lib/utils";
import { integralCF, satoshi } from "@/styles/fonts";
import { Button } from "@/components/ui/button";
import InputGroup from "@/components/ui/input-group";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthContext } from "@/lib/context/AuthContext";

const SignupPage = () => {
  const router = useRouter();
  const { signup, isAuthenticated } = useAuthContext();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    // Validate password confirmation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }
    
    try {
      const result = await signup({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
      });
      if (result.success) {
        // Navigation after successful signup
        router.replace("/");
      } else {
        setError(result.error || "Signup failed");
      }
    } catch (err) {
      console.error("Signup error:", err);
      setError("An unexpected error occurred");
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
    <div className="min-h-screen bg-gradient-to-br from-theme-primary-light via-theme-primary to-theme-primary-dark relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-theme-primary-dark/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-theme-primary-darker/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/4 w-64 h-64 bg-theme-heading/10 rounded-full blur-2xl"
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          {/* Logo/Brand Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-6"
          >
            <motion.h1
              className={cn(
                integralCF.className,
                "text-4xl md:text-5xl text-theme-heading mb-2"
              )}
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                background: "linear-gradient(90deg, #3E2723, #2F4F2F, #3E2723)",
                backgroundSize: "200% 100%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Nazaakat
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className={cn(
                satoshi.className,
                "text-theme-sub-heading text-lg font-medium"
              )}
            >
              Join our fashion community
            </motion.p>
          </motion.div>

          {/* Signup Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/20"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <label
                    className={cn(
                      satoshi.className,
                      "block text-theme-heading font-medium mb-2 text-sm"
                    )}
                  >
                    First Name
                  </label>
                  <InputGroup className="bg-white/50 border border-theme-primary-dark/20 focus-within:border-theme-heading/40 focus-within:bg-white/70">
                    <InputGroup.Input
                      type="text"
                      name="firstName"
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="bg-transparent text-theme-heading placeholder:text-theme-heading/50"
                    />
                  </InputGroup>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  <label
                    className={cn(
                      satoshi.className,
                      "block text-theme-heading font-medium mb-2 text-sm"
                    )}
                  >
                    Last Name
                  </label>
                  <InputGroup className="bg-white/50 border border-theme-primary-dark/20 focus-within:border-theme-heading/40 focus-within:bg-white/70">
                    <InputGroup.Input
                      type="text"
                      name="lastName"
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="bg-transparent text-theme-heading placeholder:text-theme-heading/50"
                    />
                  </InputGroup>
                </motion.div>
              </div>

              {/* Email Input */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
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
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-transparent text-theme-heading placeholder:text-theme-heading/50"
                  />
                </InputGroup>
              </motion.div>

              {/* Password Input */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
              >
                <label
                  className={cn(
                    satoshi.className,
                    "block text-theme-heading font-medium mb-2 text-sm"
                  )}
                >
                  Password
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
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </InputGroup.Text>
                  <InputGroup.Input
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    className="bg-transparent text-theme-heading placeholder:text-theme-heading/50"
                  />
                </InputGroup>
              </motion.div>

              {/* Confirm Password Input */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
              >
                <label
                  className={cn(
                    satoshi.className,
                    "block text-theme-heading font-medium mb-2 text-sm"
                  )}
                >
                  Confirm Password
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
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </InputGroup.Text>
                  <InputGroup.Input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required
                    className="bg-transparent text-theme-heading placeholder:text-theme-heading/50"
                  />
                </InputGroup>
              </motion.div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm text-center bg-red-50 border border-red-200 rounded-lg p-3"
                >
                  {error}
                </motion.div>
              )}

              {/* Terms and Conditions */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.1 }}
                className="flex items-start space-x-2"
              >
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="mt-1 w-4 h-4 text-theme-heading bg-white/50 border-theme-primary-dark/20 rounded focus:ring-theme-heading/40 focus:ring-2"
                />
                <label
                  htmlFor="terms"
                  className={cn(
                    satoshi.className,
                    "text-sm text-theme-heading/70 leading-relaxed"
                  )}
                >
                  I agree to the{" "}
                  <Link
                    href="/terms-conditions"
                    className="text-theme-sub-heading hover:text-theme-heading font-medium transition-colors duration-200"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-theme-sub-heading hover:text-theme-heading font-medium transition-colors duration-200"
                  >
                    Privacy Policy
                  </Link>
                </label>
              </motion.div>

              {/* Signup Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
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
                    "Create Account"
                  )}
                </Button>
              </motion.div>

              {/* Sign In Link */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.8 }}
                className="text-center mt-6"
              >
                <p className={cn(satoshi.className, "text-theme-heading/70 text-sm")}>
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="text-theme-sub-heading hover:text-theme-heading font-medium transition-colors duration-200"
                  >
                    Log in
                  </Link>
                </p>
              </motion.div>
            </form>
          </motion.div>

          {/* Back to Home Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 2.0 }}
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
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to Home
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default SignupPage;