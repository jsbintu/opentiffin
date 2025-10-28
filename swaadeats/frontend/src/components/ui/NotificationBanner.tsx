'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, GiftIcon, FireIcon, SparklesIcon } from '@heroicons/react/24/outline';

interface NotificationBannerProps {
  message: string;
  type?: 'info' | 'success' | 'warning' | 'promotion';
  icon?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
  dismissible?: boolean;
  autoHide?: number; // milliseconds
}

export function NotificationBanner({
  message,
  type = 'info',
  icon,
  action,
  dismissible = true,
  autoHide
}: NotificationBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (autoHide) {
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, autoHide);
      return () => clearTimeout(timer);
    }
  }, [autoHide]);

  const typeStyles = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    promotion: 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
  };

  const defaultIcons = {
    info: <SparklesIcon className="w-5 h-5" />,
    success: <SparklesIcon className="w-5 h-5" />,
    warning: <FireIcon className="w-5 h-5" />,
    promotion: <GiftIcon className="w-5 h-5" />
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className={`fixed top-0 left-0 right-0 z-40 border-b ${typeStyles[type]} px-4 py-3`}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {icon || defaultIcons[type]}
              </motion.div>
              <span className="font-medium">{message}</span>
            </div>
            
            <div className="flex items-center space-x-4">
              {action && (
                <motion.button
                  onClick={action.onClick}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                    type === 'promotion' 
                      ? 'bg-white text-orange-600 hover:bg-gray-100' 
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {action.label}
                </motion.button>
              )}
              
              {dismissible && (
                <motion.button
                  onClick={() => setIsVisible(false)}
                  className="p-1 rounded-full hover:bg-black/10 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <XMarkIcon className="w-5 h-5" />
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PromoBanner() {
  return (
    <NotificationBanner
      type="promotion"
      message="🎉 Limited Time: Get 50% off your first month! Use code SWAAD50"
      action={{
        label: "Order Now",
        onClick: () => console.log("Navigate to order")
      }}
      autoHide={10000}
    />
  );
}

export function DeliveryBanner() {
  return (
    <NotificationBanner
      type="info"
      message="🚚 Free delivery on orders over $25 in your area!"
      action={{
        label: "View Menu",
        onClick: () => console.log("Navigate to menu")
      }}
    />
  );
}