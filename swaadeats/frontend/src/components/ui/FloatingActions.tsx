'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChatBubbleLeftRightIcon,
  PhoneIcon,
  QuestionMarkCircleIcon,
  ShoppingCartIcon,
  PlusIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { FloatingActionButton } from './EnhancedButton';

export function FloatingActions() {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    {
      icon: <ChatBubbleLeftRightIcon className="w-6 h-6" />,
      label: 'Live Chat',
      color: 'blue' as const,
      onClick: () => console.log('Open chat')
    },
    {
      icon: <PhoneIcon className="w-6 h-6" />,
      label: 'Call Support',
      color: 'green' as const,
      onClick: () => console.log('Call support')
    },
    {
      icon: <QuestionMarkCircleIcon className="w-6 h-6" />,
      label: 'Help Center',
      color: 'purple' as const,
      onClick: () => console.log('Open help')
    },
    {
      icon: <ShoppingCartIcon className="w-6 h-6" />,
      label: 'View Cart',
      color: 'orange' as const,
      onClick: () => console.log('Open cart')
    }
  ];

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-20 right-0 space-y-4"
          >
            {actions.map((action, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: 50, y: 20 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-3"
              >
                <motion.span
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 + 0.1 }}
                  className="bg-white text-gray-800 px-3 py-2 rounded-lg shadow-lg text-sm font-medium whitespace-nowrap"
                >
                  {action.label}
                </motion.span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={action.onClick}
                  className={`w-12 h-12 bg-gradient-to-r ${
                    action.color === 'blue' ? 'from-blue-500 to-blue-600' :
                    action.color === 'green' ? 'from-green-500 to-green-600' :
                    action.color === 'purple' ? 'from-purple-500 to-purple-600' :
                    'from-orange-500 to-red-500'
                  } text-white rounded-full shadow-lg flex items-center justify-center`}
                >
                  {action.icon}
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, rotate: 180 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full shadow-2xl flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <XMarkIcon className="w-8 h-8" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <PlusIcon className="w-8 h-8" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

export function QuickOrderButton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="fixed bottom-8 left-8 z-50"
    >
      <motion.button
        whileHover={{ 
          scale: 1.05,
          boxShadow: "0 10px 25px rgba(251, 146, 60, 0.3)"
        }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full shadow-lg flex items-center space-x-2 font-semibold"
      >
        <ShoppingCartIcon className="w-5 h-5" />
        <span>Quick Order</span>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-2 h-2 bg-white rounded-full"
        />
      </motion.button>
    </motion.div>
  );
}