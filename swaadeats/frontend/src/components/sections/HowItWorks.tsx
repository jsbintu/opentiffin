'use client';

import { motion } from 'framer-motion';

export function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Choose Your Plan',
      description: 'Select from our flexible subscription plans that fit your needs and budget.',
      icon: '📋'
    },
    {
      step: '02',
      title: 'Customize Menu',
      description: 'Pick your favorite dishes or let our chefs surprise you with daily specials.',
      icon: '🍛'
    },
    {
      step: '03',
      title: 'Fresh Preparation',
      description: 'Our expert chefs prepare your meals fresh daily using premium ingredients.',
      icon: '👨‍🍳'
    },
    {
      step: '04',
      title: 'Doorstep Delivery',
      description: 'Enjoy hot, delicious meals delivered right to your doorstep on time.',
      icon: '🚚'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Getting started with SwaadEats is simple. Follow these easy steps to begin your culinary journey.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {step.step}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}