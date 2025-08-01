"use client";

import { useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  wishlist?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface SignupData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  // Check for existing token on mount
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const userData = localStorage.getItem('user_data');
    
    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false,
        });
      } catch (error) {
        console.error('Invalid stored user data:', error);
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_data');
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    } else {
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  }, []);

  // Listen for storage changes across tabs/windows
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'auth_token' || e.key === 'user_data') {
        const token = localStorage.getItem('auth_token');
        const userData = localStorage.getItem('user_data');
        
        if (token && userData) {
          try {
            const user = JSON.parse(userData);
            setAuthState({
              user,
              isAuthenticated: true,
              isLoading: false,
            });
          } catch (error) {
            console.error('Invalid stored user data:', error);
            setAuthState({
              user: null,
              isAuthenticated: false,
              isLoading: false,
            });
          }
        } else {
          setAuthState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const login = async (email: string, password: string) => {
    setAuthState(prev => ({ ...prev, isLoading: true }));
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success && data.user && data.token) {
        // Store token and user data
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user_data', JSON.stringify(data.user));
        
        setAuthState({
          user: data.user,
          isAuthenticated: true,
          isLoading: false,
        });
        
        return { success: true };
      } else {
        setAuthState(prev => ({ ...prev, isLoading: false }));
        return { success: false, error: data.error || 'Login failed' };
      }
    } catch (error) {
      console.error('Login error:', error);
      setAuthState(prev => ({ ...prev, isLoading: false }));
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const signup = async (userData: SignupData) => {
    setAuthState(prev => ({ ...prev, isLoading: true }));
    
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (data.success && data.user && data.token) {
        // Store token and user data
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user_data', JSON.stringify(data.user));
        
        // Update state immediately with the new user data
        const newAuthState = {
          user: data.user,
          isAuthenticated: true,
          isLoading: false,
        };
        
        // Use a callback to ensure state is updated immediately
        setAuthState(() => newAuthState);
        
        // Dispatch a custom storage event to trigger other components to update
        window.dispatchEvent(new StorageEvent('storage', {
          key: 'auth_token',
          newValue: data.token,
          storageArea: localStorage
        }));
        
        // Force a small delay to ensure all components update and re-render
        await new Promise(resolve => setTimeout(resolve, 100));
        
        return { success: true };
      } else {
        setAuthState(prev => ({ ...prev, isLoading: false }));
        return { success: false, error: data.error || 'Signup failed' };
      }
    } catch (error) {
      console.error('Signup error:', error);
      setAuthState(prev => ({ ...prev, isLoading: false }));
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  };

  // Wishlist functions
  const addToWishlist = async (productId: string) => {
    const token = localStorage.getItem('auth_token');
    if (!token) return { success: false, error: 'Please login first' };

    try {
      const response = await fetch('/api/wishlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });

      const data = await response.json();
      
      if (data.success && authState.user) {
        // Update local user data
        const updatedUser = {
          ...authState.user,
          wishlist: [...(authState.user.wishlist || []), productId],
        };
        localStorage.setItem('user_data', JSON.stringify(updatedUser));
        setAuthState(prev => ({ ...prev, user: updatedUser }));
      }
      
      return data;
    } catch (error) {
      console.error('Add to wishlist error:', error);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const removeFromWishlist = async (productId: string) => {
    const token = localStorage.getItem('auth_token');
    if (!token) return { success: false, error: 'Please login first' };

    try {
      const response = await fetch('/api/wishlist', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });

      const data = await response.json();
      
      if (data.success && authState.user) {
        // Update local user data
        const updatedUser = {
          ...authState.user,
          wishlist: (authState.user.wishlist || []).filter(id => id !== productId),
        };
        localStorage.setItem('user_data', JSON.stringify(updatedUser));
        setAuthState(prev => ({ ...prev, user: updatedUser }));
      }
      
      return data;
    } catch (error) {
      console.error('Remove from wishlist error:', error);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const getWishlist = async () => {
    const token = localStorage.getItem('auth_token');
    if (!token) return { success: false, error: 'Please login first' };

    try {
      const response = await fetch('/api/wishlist', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Get wishlist error:', error);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const updateUserData = (updatedUser: User) => {
    localStorage.setItem('user_data', JSON.stringify(updatedUser));
    setAuthState(prev => ({
      ...prev,
      user: updatedUser,
    }));
  };

  return {
    ...authState,
    login,
    signup,
    logout,
    updateUserData,
    addToWishlist,
    removeFromWishlist,
    getWishlist,
  };
}; 