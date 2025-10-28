'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { EnhancedButton } from '@/components/ui/EnhancedButton';
import { 
  AnimatedSection, 
  StaggeredContainer, 
  StaggeredItem, 
  FloatingElement, 
  PulseElement, 
  TypewriterText,
  CountUpAnimation
} from '@/components/ui/AnimatedElements';
import { 
  PlayIcon, 
  StarIcon,
  ClockIcon,
  TruckIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/solid';

export function Hero() {
  const stats = [
    { label: 'Happy Customers', value: '10,000+' },
    { label: 'Meals Delivered', value: '50,000+' },
    { label: 'Average Rating', value: '4.9/5' },
    { label: 'Cities Served', value: '15+' },
  ];

  const features = [
    {
      icon: ClockIcon,
      text: 'Fresh Daily Meals'
    },
    {
      icon: TruckIcon,
      text: 'Free Delivery'
    },
    {
      icon: ShieldCheckIcon,
      text: 'Quality Guaranteed'
    }
  ];

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-orange-50 via-white to-red-50 overflow-hidden">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <FloatingElement intensity={30} duration={8}>
          <div className="absolute top-20 left-20 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl"></div>
        </FloatingElement>
        <FloatingElement intensity={25} duration={10}>
          <div className="absolute top-40 right-20 w-72 h-72 bg-red-300 rounded-full mix-blend-multiply filter blur-xl"></div>
        </FloatingElement>
        <FloatingElement intensity={20} duration={12}>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl"></div>
        </FloatingElement>
      </div>

      {/* Floating Food Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingElement intensity={15} duration={6} className="absolute top-32 left-16 text-4xl opacity-20">
          🍛
        </FloatingElement>
        <FloatingElement intensity={20} duration={8} className="absolute top-48 right-24 text-3xl opacity-15">
          🥘
        </FloatingElement>
        <FloatingElement intensity={12} duration={7} className="absolute bottom-32 left-32 text-3xl opacity-20">
          🍜
        </FloatingElement>
        <FloatingElement intensity={18} duration={9} className="absolute top-64 right-16 text-2xl opacity-15">
          🌶️
        </FloatingElement>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <AnimatedSection direction="left" className="space-y-8">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium shadow-lg"
              >
                <PulseElement>
                  <StarIcon className="w-4 h-4 mr-2" />
                </PulseElement>
                Rated #1 Food Delivery Service
              </motion.div>
              
              <div className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                <TypewriterText 
                  text="Authentic "
                  speed={0.1}
                  className="inline"
                />
                <motion.span 
                  className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
                >
                  Swaad 
                </motion.span>
                <TypewriterText 
                  text="Delivered Fresh"
                  speed={0.1}
                  delay={1.5}
                  className="inline"
                />
              </div>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5 }}
                className="text-xl text-gray-600 leading-relaxed max-w-lg"
              >
                Experience the finest Indian and global cuisine with our premium tiffin service. 
                Fresh, homemade meals delivered daily to your doorstep.
              </motion.p>
            </div>

            {/* Features */}
            <StaggeredContainer className="flex flex-wrap gap-6" staggerDelay={0.1}>
              {features.map((feature, index) => (
                <StaggeredItem key={index}>
                  <motion.div 
                    className="flex items-center space-x-2 bg-white/50 backdrop-blur-sm rounded-lg px-3 py-2 shadow-sm"
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <PulseElement>
                      <feature.icon className="w-5 h-5 text-orange-500" />
                    </PulseElement>
                    <span className="text-gray-700 font-medium">{feature.text}</span>
                  </motion.div>
                </StaggeredItem>
              ))}
            </StaggeredContainer>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <EnhancedButton 
                variant="glow" 
                size="lg" 
                className="text-lg px-8 py-4"
                icon={<span className="text-xl">🚀</span>}
                iconPosition="left"
              >
                Start Your Subscription
              </EnhancedButton>
              <EnhancedButton 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-4"
                icon={<PlayIcon className="w-5 h-5" />}
                iconPosition="left"
              >
                Watch How It Works
              </EnhancedButton>
            </motion.div>

            {/* Stats */}
            <StaggeredContainer 
              className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-gray-200"
              staggerDelay={0.2}
            >
              {stats.map((stat, index) => (
                <StaggeredItem key={index}>
                  <motion.div 
                    className="text-center bg-white/30 backdrop-blur-sm rounded-lg p-4 shadow-sm"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <motion.div 
                      className="text-2xl font-bold text-gray-900"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 3.5 + (index * 0.1), type: "spring", stiffness: 200 }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                </StaggeredItem>
              ))}
            </StaggeredContainer>
          </AnimatedSection>

          {/* Right Content - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 1, 0]
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="bg-white rounded-3xl shadow-2xl p-8 transform rotate-3"
              >
                <div className="aspect-square bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-32 h-32 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mx-auto flex items-center justify-center">
                      <span className="text-4xl">🍛</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Today's Special</h3>
                    <p className="text-gray-600">Butter Chicken Tiffin</p>
                    <div className="flex items-center justify-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon key={i} className="w-4 h-4 text-yellow-400" />
                      ))}
                      <span className="text-sm text-gray-600 ml-2">(4.9)</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                x: [0, 5, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-lg p-4 z-20"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-xl">✅</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Fresh & Healthy</div>
                  <div className="text-sm text-gray-600">Made with love</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ 
                y: [0, 10, 0],
                x: [0, -5, 0]
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
              className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg p-4 z-20"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <TruckIcon className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Fast Delivery</div>
                  <div className="text-sm text-gray-600">30 min or less</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}