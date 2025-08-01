"use client";

import React, { useState, useEffect } from "react";
import * as motion from "framer-motion/client";
import { cn } from "@/lib/utils";
import { integralCF, satoshi } from "@/styles/fonts";
import { Button } from "@/components/ui/button";
import InputGroup from "@/components/ui/input-group";
import { useAuthContext } from "@/lib/context/AuthContext";
import { useProfile } from "@/lib/hooks/useProfile";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ProfileUpdateRequest } from "@/types/auth.types";

const ProfilePage = () => {
  const { user, isAuthenticated, isLoading, logout, updateUserData } = useAuthContext();
  const { loading, error, updateProfile, deleteAccount } = useProfile();
  const router = useRouter();
  
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [formData, setFormData] = useState<ProfileUpdateRequest>({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  // Initialize form data when user data is available
  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phone: user.phone || '',
        address: user.address || '',
        city: user.city || '',
        state: user.state || '',
        pincode: user.pincode || '',
      });
    }
  }, [user]);

  React.useEffect(() => {
    // Add debugging
    console.log('Profile page - Auth state:', { isAuthenticated, isLoading, user });
    
    if (!isAuthenticated && !isLoading) {
      console.log('Redirecting to login - not authenticated');
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router, user]);

  const handleInputChange = (field: keyof ProfileUpdateRequest, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    const result = await updateProfile(formData);
    if (result.success && result.user) {
      // Update the user data in the auth context
      updateUserData(result.user);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    // Reset form data to original user data
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phone: user.phone || '',
        address: user.address || '',
        city: user.city || '',
        state: user.state || '',
        pincode: user.pincode || '',
      });
    }
    setIsEditing(false);
  };

  const handleDeleteAccount = async () => {
    const result = await deleteAccount();
    if (result.success) {
      router.push('/');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-theme-primary-light via-theme-primary to-theme-primary-dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-theme-heading mx-auto mb-4"></div>
          <p className={cn(satoshi.className, "text-theme-heading")}>Loading...</p>
        </div>
      </div>
    );
  }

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
          className="w-full max-w-4xl"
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
              {isEditing ? "Edit your account information" : "Manage your account information"}
            </motion.p>
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg"
            >
              {error}
            </motion.div>
          )}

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
                    {formData.firstName?.[0] || user.email[0].toUpperCase()}
                  </span>
                </div>
                <h3 className={cn(satoshi.className, "text-xl font-medium text-theme-heading")}>
                  {formData.firstName} {formData.lastName}
                </h3>
                <p className={cn(satoshi.className, "text-theme-heading/60 text-sm")}>
                  {user.email}
                </p>
              </motion.div>

              {/* Personal Information */}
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
                    First Name *
                  </label>
                  <InputGroup className="bg-white/50 border border-theme-primary-dark/20 focus-within:border-theme-heading/40 focus-within:bg-white/70">
                    <InputGroup.Input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className="bg-transparent text-theme-heading"
                      disabled={!isEditing}
                      required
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
                    Last Name *
                  </label>
                  <InputGroup className="bg-white/50 border border-theme-primary-dark/20 focus-within:border-theme-heading/40 focus-within:bg-white/70">
                    <InputGroup.Input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className="bg-transparent text-theme-heading"
                      disabled={!isEditing}
                      required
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
                    value={user.email}
                    className="bg-transparent text-theme-heading"
                    disabled
                  />
                </InputGroup>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
              >
                <label
                  className={cn(
                    satoshi.className,
                    "block text-theme-heading font-medium mb-2 text-sm"
                  )}
                >
                  Phone Number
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
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </InputGroup.Text>
                  <InputGroup.Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="bg-transparent text-theme-heading"
                    disabled={!isEditing}
                    placeholder="Enter your phone number"
                  />
                </InputGroup>
              </motion.div>

              {/* Address Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="border-t border-theme-primary-dark/20 pt-6"
              >
                <h4 className={cn(satoshi.className, "text-theme-heading font-medium mb-4")}>
                  Address Information
                </h4>
                
                <div className="space-y-4">
                  <div>
                    <label
                      className={cn(
                        satoshi.className,
                        "block text-theme-heading font-medium mb-2 text-sm"
                      )}
                    >
                      Street Address
                    </label>
                    <InputGroup className="bg-white/50 border border-theme-primary-dark/20 focus-within:border-theme-heading/40 focus-within:bg-white/70">
                      <InputGroup.Input
                        type="text"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className="bg-transparent text-theme-heading"
                        disabled={!isEditing}
                        placeholder="Enter your street address"
                      />
                    </InputGroup>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label
                        className={cn(
                          satoshi.className,
                          "block text-theme-heading font-medium mb-2 text-sm"
                        )}
                      >
                        City
                      </label>
                      <InputGroup className="bg-white/50 border border-theme-primary-dark/20 focus-within:border-theme-heading/40 focus-within:bg-white/70">
                        <InputGroup.Input
                          type="text"
                          value={formData.city}
                          onChange={(e) => handleInputChange('city', e.target.value)}
                          className="bg-transparent text-theme-heading"
                          disabled={!isEditing}
                          placeholder="City"
                        />
                      </InputGroup>
                    </div>

                    <div>
                      <label
                        className={cn(
                          satoshi.className,
                          "block text-theme-heading font-medium mb-2 text-sm"
                        )}
                      >
                        State
                      </label>
                      <InputGroup className="bg-white/50 border border-theme-primary-dark/20 focus-within:border-theme-heading/40 focus-within:bg-white/70">
                        <InputGroup.Input
                          type="text"
                          value={formData.state}
                          onChange={(e) => handleInputChange('state', e.target.value)}
                          className="bg-transparent text-theme-heading"
                          disabled={!isEditing}
                          placeholder="State"
                        />
                      </InputGroup>
                    </div>

                    <div>
                      <label
                        className={cn(
                          satoshi.className,
                          "block text-theme-heading font-medium mb-2 text-sm"
                        )}
                      >
                        Pincode
                      </label>
                      <InputGroup className="bg-white/50 border border-theme-primary-dark/20 focus-within:border-theme-heading/40 focus-within:bg-white/70">
                        <InputGroup.Input
                          type="text"
                          value={formData.pincode}
                          onChange={(e) => handleInputChange('pincode', e.target.value)}
                          className="bg-transparent text-theme-heading"
                          disabled={!isEditing}
                          placeholder="Pincode"
                        />
                      </InputGroup>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.4 }}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                {isEditing ? (
                  <>
                    <Button
                      type="button"
                      onClick={handleSave}
                      disabled={loading}
                      className={cn(
                        satoshi.className,
                        "flex-1 h-12 bg-green-600 hover:bg-green-700 text-white font-medium text-base rounded-full transition-all duration-300 transform hover:scale-105 focus:scale-105"
                      )}
                    >
                      {loading ? 'Saving...' : 'Save Changes'}
                    </Button>
                    <Button
                      type="button"
                      onClick={handleCancel}
                      variant="outline"
                      disabled={loading}
                      className={cn(
                        satoshi.className,
                        "flex-1 h-12 bg-white/50 border-theme-primary-dark/20 hover:bg-white/70 text-theme-heading font-medium text-base rounded-full transition-all duration-300"
                      )}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      type="button"
                      onClick={() => setIsEditing(true)}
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
                        "flex-1 h-12 bg-white/50 border-theme-primary-dark/20 hover:bg-white/70 hover:border-blue-400 text-blue-600 font-medium text-base rounded-full transition-all duration-300"
                      )}
                    >
                      Sign Out
                    </Button>
                  </>
                )}
              </motion.div>

              {/* Danger Zone */}
              {!isEditing && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.5 }}
                  className="pt-6 border-t border-red-200 text-center"
                >
                  {!showDeleteConfirm ? (
                    <Button
                      type="button"
                      onClick={() => setShowDeleteConfirm(true)}
                      variant="outline"
                      className={cn(
                        satoshi.className,
                        "h-10 bg-red-50 border-red-300 hover:bg-red-100 hover:border-red-400 text-red-600 font-medium text-sm rounded-full transition-all duration-300"
                      )}
                    >
                      Delete Account
                    </Button>
                  ) : (
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="flex-1">
                        <p className={cn(satoshi.className, "text-red-600 text-sm mb-2")}>
                          Are you sure? This action cannot be undone.
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          onClick={handleDeleteAccount}
                          disabled={loading}
                          className={cn(
                            satoshi.className,
                            "h-10 bg-red-600 hover:bg-red-700 text-white font-medium text-sm rounded-full transition-all duration-300"
                          )}
                        >
                          {loading ? 'Deleting...' : 'Yes, Delete'}
                        </Button>
                        <Button
                          type="button"
                          onClick={() => setShowDeleteConfirm(false)}
                          variant="outline"
                          disabled={loading}
                          className={cn(
                            satoshi.className,
                            "h-10 bg-white border-gray-300 hover:bg-gray-50 text-gray-600 font-medium text-sm rounded-full transition-all duration-300"
                          )}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Back to Home Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.8 }}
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
