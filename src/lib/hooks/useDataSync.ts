"use client";

import { useEffect, useCallback } from 'react';

interface DataSyncOptions {
  onUpdate?: () => void;
  checkInterval?: number; // in milliseconds
  showToast?: (message: string, type?: 'success' | 'info') => void;
}

export const useDataSync = ({ onUpdate, checkInterval = 30000, showToast }: DataSyncOptions = {}) => {
  
  const checkForUpdates = useCallback(async () => {
    try {
      // Check the last modified time of products
      const response = await fetch('/api/products/stats', {
        headers: {
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache'
        }
      });
      
      if (response.ok) {
        const stats = await response.json();
        const lastUpdate = localStorage.getItem('last_product_update');
        
        // If we have new data, trigger update
        if (stats.success && stats.data) {
          const currentTime = new Date().toISOString();
          
          if (!lastUpdate || new Date(currentTime) > new Date(lastUpdate)) {
            localStorage.setItem('last_product_update', currentTime);
            if (onUpdate) {
              onUpdate();
            }
            if (showToast && lastUpdate) {
              showToast('Products updated with latest data!', 'success');
            }
          }
        }
      }
    } catch (error) {
      console.error('Failed to check for updates:', error);
    }
  }, [onUpdate, showToast]);

  const forceSync = useCallback(() => {
    localStorage.removeItem('last_product_update');
    if (onUpdate) {
      onUpdate();
    }
    if (showToast) {
      showToast('Refreshing product data...', 'info');
    }
  }, [onUpdate, showToast]);

  // Set up periodic checks
  useEffect(() => {
    if (!onUpdate) return;
    
    const interval = setInterval(checkForUpdates, checkInterval);
    
    // Check immediately on mount
    checkForUpdates();
    
    return () => clearInterval(interval);
  }, [checkForUpdates, checkInterval, onUpdate]);

  // Listen for visibility changes and sync when tab becomes active
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && onUpdate) {
        checkForUpdates();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [checkForUpdates, onUpdate]);

  return {
    forceSync,
    checkForUpdates,
  };
};
