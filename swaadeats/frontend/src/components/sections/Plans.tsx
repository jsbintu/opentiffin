'use client';

import { motion } from 'framer-motion';
import { CheckIcon } from '@heroicons/react/24/solid';
import { Button } from '@/components/ui/Button';

export function Plans() {
  const plans = [
    {
      name: 'Basic Tiffin',
      price: 299,
      period: 'month',
      description: 'Perfect for individuals who want fresh, homemade meals',
      features: [
        '1 meal per day (lunch or dinner)',
        '5 days a week delivery',
        'Basic Indian cuisine',
        'Standard packaging',
        'Email support'
      ],
      popular: false,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Premium Tiffin',
      price: 499,
      period: 'month',
      description: 'Most popular choice for families and food enthusiasts',
      features: [
        '2 meals per day (lunch & dinner)',
        '6 days a week delivery',
        'Indian + Continental cuisine',
        'Premium packaging',
        'Priority support',
        'Customizable menu',
        'Weekend specials'
      ],
      popular: true,
      color: 'from-orange-500 to-red-500'
    },
    {
      name: 'Family Plan',
      price: 899,
      period: 'month',
      description: 'Complete solution for families of 3-4 members',
      features: [
        '3 meals per day for 4 people',
        '7 days a week delivery',
        'Multi-cuisine options',
        'Eco-friendly packaging',
        '24/7 phone support',
        'Custom meal planning',
        'Special occasion meals',
        'Nutritionist consultation'
      ],
      popular: false,
      color: 'from-purple-500 to-violet-500'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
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
            Choose Your Perfect Plan
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Flexible subscription plans designed to fit your lifestyle and budget. 
            All plans include fresh ingredients and authentic flavors.
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${
                plan.popular ? 'ring-2 ring-orange-500 scale-105' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                {/* Plan Header */}
                <div className="text-center mb-8">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${plan.color} flex items-center justify-center`}>
                    <span className="text-2xl text-white">🍽️</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                    <span className="text-gray-600 ml-2">/{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <CheckIcon className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button 
                  className={`w-full ${plan.popular ? '' : 'bg-gray-900 hover:bg-gray-800'}`}
                  size="lg"
                >
                  {plan.popular ? 'Start Free Trial' : 'Choose Plan'}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600">
            All plans include free delivery, no setup fees, and can be paused or cancelled anytime. 
            <br />
            <span className="font-semibold">Try any plan risk-free for 7 days!</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}