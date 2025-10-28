'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface EnhancedCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  tilt?: boolean;
  scale?: boolean;
  shadow?: 'sm' | 'md' | 'lg' | 'xl';
}

export function EnhancedCard({
  children,
  className = '',
  hover = true,
  glow = false,
  tilt = false,
  scale = true,
  shadow = 'lg'
}: EnhancedCardProps) {
  const shadowClasses = {
    sm: 'shadow-sm hover:shadow-md',
    md: 'shadow-md hover:shadow-lg',
    lg: 'shadow-lg hover:shadow-xl',
    xl: 'shadow-xl hover:shadow-2xl'
  };

  const hoverEffects = {
    scale: scale ? 1.02 : 1,
    y: hover ? -5 : 0,
    rotateX: tilt ? 5 : 0,
    rotateY: tilt ? 5 : 0,
    boxShadow: glow ? "0 10px 40px rgba(251, 146, 60, 0.3)" : undefined
  };

  return (
    <motion.div
      className={`bg-white rounded-2xl ${shadowClasses[shadow]} transition-all duration-300 ${className}`}
      whileHover={hoverEffects}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export function GlassCard({
  children,
  className = ''
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={`bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl shadow-xl ${className}`}
      whileHover={{
        scale: 1.02,
        y: -5,
        backgroundColor: "rgba(255, 255, 255, 0.25)"
      }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export function FeatureCard({
  icon,
  title,
  description,
  className = ''
}: {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <EnhancedCard className={`p-8 text-center ${className}`} glow>
      <motion.div
        className="text-orange-600 mb-6 flex justify-center"
        whileHover={{ rotate: 360, scale: 1.1 }}
        transition={{ duration: 0.5 }}
      >
        {icon}
      </motion.div>
      <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </EnhancedCard>
  );
}

export function TestimonialCard({
  name,
  role,
  image,
  quote,
  rating,
  className = ''
}: {
  name: string;
  role: string;
  image: string;
  quote: string;
  rating: number;
  className?: string;
}) {
  return (
    <EnhancedCard className={`p-8 ${className}`} tilt>
      <div className="flex items-center mb-6">
        <motion.div
          className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          {image}
        </motion.div>
        <div>
          <h4 className="font-bold text-gray-900">{name}</h4>
          <p className="text-gray-600 text-sm">{role}</p>
        </div>
      </div>
      
      <div className="flex items-center mb-4">
        {[...Array(rating)].map((_, i) => (
          <motion.svg
            key={i}
            className="w-5 h-5 text-yellow-400 fill-current"
            viewBox="0 0 20 20"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </motion.svg>
        ))}
      </div>
      
      <p className="text-gray-700 italic">"{quote}"</p>
    </EnhancedCard>
  );
}

export function PricingCard({
  title,
  price,
  period,
  features,
  popular = false,
  className = ''
}: {
  title: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
  className?: string;
}) {
  return (
    <EnhancedCard 
      className={`p-8 relative ${popular ? 'border-2 border-orange-500' : ''} ${className}`}
      glow={popular}
      scale={popular}
    >
      {popular && (
        <motion.div
          className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full text-sm font-bold"
          initial={{ scale: 0, y: -10 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          Most Popular
        </motion.div>
      )}
      
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
        <div className="mb-4">
          <span className="text-4xl font-bold text-gray-900">{price}</span>
          <span className="text-gray-600">/{period}</span>
        </div>
      </div>
      
      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <motion.li
            key={index}
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700">{feature}</span>
          </motion.li>
        ))}
      </ul>
      
      <motion.button
        className={`w-full py-3 rounded-lg font-semibold transition-colors ${
          popular 
            ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600' 
            : 'border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white'
        }`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Get Started
      </motion.button>
    </EnhancedCard>
  );
}