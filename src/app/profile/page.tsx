"use client";

import React from "react";
import * as motion from "framer-motion/client";
import { cn } from "@/lib/utils";
import { integralCF, satoshi } from "@/styles/fonts";
import { Button } from "@/components/ui/button";
import InputGroup from "@/components/ui/input-group";
import { useAuth } from "@/lib/hooks/useAuth";
import { useRouter } from "next/navigation";
import Link from "next/link";

const ProfilePage = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) {
    return null;
  }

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
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-2xl"
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-8"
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
              Your Profile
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
              Manage your account information
            </motion.p>
          </motion.div>

          {/* Profile Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/20"
          >
            <div className="space-y-6">
              {/* Profile Picture */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-center"
              >
                <div className="w-24 h-24 mx-auto bg-theme-primary-light rounded-full flex items-center justify-center mb-4">
                  <span className={cn(integralCF.className, "text-2xl text-theme-heading")}>
                    {user.firstName?.[0] || user.email[0].toUpperCase()}
                  </span>
                </div>
                <h3 className={cn(satoshi.className, "text-xl font-medium text-theme-heading")}>
                  {user.firstName} {user.lastName}
                </h3>
                <p className={cn(satoshi.className, "text-theme-heading/60 text-sm")}>
                  {user.email}
                </p>
              </motion.div>

              {/* User Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    First Name
                  </label>
                  <InputGroup className="bg-white/50 border border-theme-primary-dark/20 focus-within:border-theme-heading/40 focus-within:bg-white/70">
                    <InputGroup.Input
                      type="text"
                      defaultValue={user.firstName || ""}
                      className="bg-transparent text-theme-heading"
                      disabled
                    />
                  </InputGroup>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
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
                      defaultValue={user.lastName || ""}
                      className="bg-transparent text-theme-heading"
                      disabled
                    />
                  </InputGroup>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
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
                    defaultValue={user.email}
                    className="bg-transparent text-theme-heading"
                    disabled
                  />
                </InputGroup>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <Button
                  type="button"
                  className={cn(
                    satoshi.className,
                    "flex-1 h-12 bg-theme-heading hover:bg-theme-heading/90 text-white font-medium text-base rounded-full transition-all duration-300 transform hover:scale-105 focus:scale-105"
                  )}
                >
                  Edit Profile
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={logout}
                  className={cn(
                    satoshi.className,
                    "flex-1 h-12 bg-white/50 border-theme-primary-dark/20 hover:bg-white/70 hover:border-red-400 text-red-600 font-medium text-base rounded-full transition-all duration-300"
                  )}
                >
                  Sign Out
                </Button>
              </motion.div>

              {/* Quick Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.4 }}
                className="pt-6 border-t border-theme-primary-dark/20"
              >
                <h4 className={cn(satoshi.className, "text-theme-heading font-medium mb-4")}>
                  Quick Actions
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link
                    href="/orders"
                    className={cn(
                      satoshi.className,
                      "p-4 bg-white/50 border border-theme-primary-dark/20 rounded-lg hover:bg-white/70 transition-all duration-200 text-theme-heading"
                    )}
                  >
                    <div className="flex items-center space-x-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                      <span>View Orders</span>
                    </div>
                  </Link>
                  <Link
                    href="/cart"
                    className={cn(
                      satoshi.className,
                      "p-4 bg-white/50 border border-theme-primary-dark/20 rounded-lg hover:bg-white/70 transition-all duration-200 text-theme-heading"
                    )}
                  >
                    <div className="flex items-center space-x-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                      </svg>
                      <span>Shopping Cart</span>
                    </div>
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Back to Home Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.6 }}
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

export default ProfilePage; 