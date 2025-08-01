"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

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

interface WishlistItem {
  _id: string;
  name: string;
  color: string;
  tag: string;
  mrp: number;
  discountedPrice: number;
  photos: Array<{
    public_id: string;
    url: string;
    secure_url: string;
    width?: number;
    height?: number;
    format?: string;
    resource_type?: string;
  }>;
  discountPercentage: number;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (userData: SignupData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUserData: (user: User) => void;
  refreshAuth: () => void;
  addToWishlist: (productId: string) => Promise<{ success: boolean; error?: string }>;
  removeFromWishlist: (productId: string) => Promise<{ success: boolean; error?: string }>;
  getWishlist: () => Promise<{ success: boolean; wishlist?: WishlistItem[]; error?: string }>;
}

interface SignupData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const refreshAuth = () => {
    const token = localStorage.getItem('auth_token');
    const userData = localStorage.getItem('user_data');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
        setIsLoading(false);
      } catch (error) {
        console.error('Invalid stored user data:', error);
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_data');
        setUser(null);
        setIsAuthenticated(false);
        setIsLoading(false);
      }
    } else {
      setUser(null);
      setIsAuthenticated(false);
      setIsLoading(false);
    }
  };

  // Check for existing token on mount
  useEffect(() => {
    refreshAuth();
  }, []);

  // Listen for storage changes across tabs/windows
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'auth_token' || e.key === 'user_data') {
        refreshAuth();
      }
    };

    // Listen for custom auth events
    const handleCustomAuthEvent = () => {
      refreshAuth();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('auth-updated', handleCustomAuthEvent);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('auth-updated', handleCustomAuthEvent);
    };
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    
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
        
        setUser(data.user);
        setIsAuthenticated(true);
        setIsLoading(false);
        
        // Dispatch custom event to notify other components
        window.dispatchEvent(new CustomEvent('auth-updated'));
        
        return { success: true };
      } else {
        setIsLoading(false);
        return { success: false, error: data.error || 'Login failed' };
      }
    } catch (error) {
      console.error('Login error:', error);
      setIsLoading(false);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const signup = async (userData: SignupData) => {
    setIsLoading(true);
    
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
        
        setUser(data.user);
        setIsAuthenticated(true);
        setIsLoading(false);
        
        // Dispatch custom event to notify other components
        window.dispatchEvent(new CustomEvent('auth-updated'));
        
        return { success: true };
      } else {
        setIsLoading(false);
        return { success: false, error: data.error || 'Signup failed' };
      }
    } catch (error) {
      console.error('Signup error:', error);
      setIsLoading(false);
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    setUser(null);
    setIsAuthenticated(false);
    setIsLoading(false);
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('auth-updated'));
  };

  const updateUserData = (updatedUser: User) => {
    localStorage.setItem('user_data', JSON.stringify(updatedUser));
    setUser(updatedUser);
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('auth-updated'));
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
      
      if (data.success && user) {
        // Update local user data
        const updatedUser = {
          ...user,
          wishlist: [...(user.wishlist || []), productId],
        };
        updateUserData(updatedUser);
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
      
      if (data.success && user) {
        // Update local user data
        const updatedUser = {
          ...user,
          wishlist: (user.wishlist || []).filter(id => id !== productId),
        };
        updateUserData(updatedUser);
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

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    signup,
    logout,
    updateUserData,
    refreshAuth,
    addToWishlist,
    removeFromWishlist,
    getWishlist,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
