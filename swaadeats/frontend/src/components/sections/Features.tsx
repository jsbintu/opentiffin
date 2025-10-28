'use client';

import { motion } from 'framer-motion';
import { 
  ClockIcon,
  HeartIcon,
  TruckIcon,
  ShieldCheckIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  SparklesIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

export function Features() {
  const features = [
    {
      icon: ClockIcon,
      title: 'Fresh Daily Preparation',
      description: 'All meals are prepared fresh daily using the finest ingredients and traditional cooking methods.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: HeartIcon,
      title: 'Healthy & Nutritious',
      description: 'Carefully balanced meals with proper nutrition, perfect for maintaining a healthy lifestyle.',
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: TruckIcon,
      title: 'Reliable Delivery',
      description: 'On-time delivery guaranteed with real-time tracking and temperature-controlled transport.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Quality Assured',
      description: 'Rigorous quality checks and food safety standards ensure every meal meets our high standards.',
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Affordable Pricing',
      description: 'Premium quality meals at competitive prices with flexible subscription plans.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: UserGroupIcon,
      title: 'Family Plans',
      description: 'Special family packages and group discounts for households and office teams.',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: SparklesIcon,
      title: 'Authentic Flavors',
      description: 'Traditional recipes passed down through generations, bringing authentic taste to your table.',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: GlobeAltIcon,
      title: 'Global Cuisine',
      description: 'Diverse menu featuring Indian, Continental, Chinese, and other international cuisines.',
      color: 'from-teal-500 to-cyan-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose SwaadEats?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to delivering not just food, but an exceptional culinary experience 
            that brings families together and satisfies your taste buds.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                transition: { duration: 0.2 }
              }}
              className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-full h-full text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of satisfied customers who have made SwaadEats their trusted food partner. 
              Start your culinary journey today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl">
                Start Free Trial
              </button>
              <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300">
                View Sample Menu
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}