'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckIcon,
  XMarkIcon,
  StarIcon,
  ClockIcon,
  TruckIcon,
  HeartIcon,
  ShieldCheckIcon,
  GiftIcon
} from '@heroicons/react/24/outline';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  duration: string;
  meals: number;
  features: string[];
  excludedFeatures?: string[];
  isPopular?: boolean;
  isRecommended?: boolean;
  color: string;
  icon: string;
  savings?: string;
}

const plans: Plan[] = [
  {
    id: 'basic',
    name: 'Basic Tiffin',
    description: 'Perfect for individuals who want healthy, home-style meals',
    price: 199,
    originalPrice: 249,
    duration: 'month',
    meals: 30,
    features: [
      '30 meals per month',
      'Basic Indian cuisine',
      'Standard delivery',
      'Customer support',
      'Mobile app access',
      'Meal customization'
    ],
    excludedFeatures: [
      'Premium cuisines',
      'Priority delivery',
      'Nutritionist consultation'
    ],
    color: 'from-blue-500 to-blue-600',
    icon: '🍱',
    savings: 'Save $50'
  },
  {
    id: 'premium',
    name: 'Premium Tiffin',
    description: 'Most popular choice with premium features and variety',
    price: 299,
    originalPrice: 399,
    duration: 'month',
    meals: 30,
    features: [
      '30 premium meals per month',
      'Multi-cuisine options',
      'Priority delivery',
      '24/7 customer support',
      'Mobile app access',
      'Advanced meal customization',
      'Nutritionist consultation',
      'Weekend specials',
      'Free delivery',
      'Meal tracking'
    ],
    color: 'from-orange-500 to-red-500',
    icon: '👑',
    isPopular: true,
    isRecommended: true,
    savings: 'Save $100'
  },
  {
    id: 'family',
    name: 'Family Plan',
    description: 'Ideal for families with diverse taste preferences',
    price: 499,
    originalPrice: 649,
    duration: 'month',
    meals: 60,
    features: [
      '60 meals per month',
      'Family-size portions',
      'Multi-cuisine variety',
      'Priority delivery',
      '24/7 customer support',
      'Mobile app access',
      'Individual meal preferences',
      'Nutritionist consultation',
      'Weekend & festival specials',
      'Free delivery',
      'Meal tracking',
      'Family dashboard',
      'Kids meal options'
    ],
    color: 'from-purple-500 to-pink-500',
    icon: '👨‍👩‍👧‍👦',
    savings: 'Save $150'
  }
];

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    plan: 'Premium Tiffin',
    rating: 5,
    comment: 'The variety and quality of food is amazing! I love the nutritionist consultation feature.',
    image: '👩‍💼',
    location: 'Toronto, ON'
  },
  {
    id: 2,
    name: 'Raj Patel',
    plan: 'Family Plan',
    rating: 5,
    comment: 'Perfect for our family of 4. Kids love the special meals and we save so much time!',
    image: '👨‍💻',
    location: 'Vancouver, BC'
  },
  {
    id: 3,
    name: 'Sarah Johnson',
    plan: 'Basic Tiffin',
    rating: 4,
    comment: 'Great value for money. The food is always fresh and delivered on time.',
    image: '👩‍🎓',
    location: 'Calgary, AB'
  }
];

const faqs = [
  {
    question: 'Can I customize my meals?',
    answer: 'Yes! All plans include meal customization. Premium and Family plans offer advanced customization options including dietary restrictions, spice levels, and ingredient preferences.'
  },
  {
    question: 'What if I need to pause my subscription?',
    answer: 'You can pause your subscription anytime through the mobile app or website. We offer flexible pause options from 1 day to 30 days without any charges.'
  },
  {
    question: 'Do you accommodate dietary restrictions?',
    answer: 'Absolutely! We cater to various dietary needs including vegetarian, vegan, gluten-free, diabetic-friendly, and other specific requirements. Our nutritionist can help create a personalized meal plan.'
  },
  {
    question: 'What areas do you deliver to?',
    answer: 'We currently deliver across major cities in Canada including Toronto, Vancouver, Calgary, Montreal, and Ottawa. Check our delivery map for specific areas.'
  },
  {
    question: 'Can I change my plan anytime?',
    answer: 'Yes, you can upgrade or downgrade your plan anytime. Changes will be reflected in your next billing cycle, and we\'ll prorate any differences.'
  }
];

export default function PlansPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    // Here you would typically redirect to checkout or open a modal
    console.log('Selected plan:', planId);
  };

  const getDiscountedPrice = (price: number) => {
    return billingCycle === 'yearly' ? Math.round(price * 12 * 0.85) : price;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Choose Your Perfect Plan
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              Enjoy delicious, healthy meals delivered fresh to your doorstep. 
              Choose from our flexible subscription plans designed for every lifestyle.
            </p>
            
            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <span className={`text-lg ${billingCycle === 'monthly' ? 'text-white' : 'text-orange-200'}`}>
                Monthly
              </span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                className="relative inline-flex h-6 w-11 items-center rounded-full bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`text-lg ${billingCycle === 'yearly' ? 'text-white' : 'text-orange-200'}`}>
                Yearly
              </span>
              {billingCycle === 'yearly' && (
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Save 15%
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-3xl shadow-xl overflow-hidden ${
                  plan.isRecommended ? 'ring-4 ring-orange-500 scale-105' : ''
                } hover:shadow-2xl transition-all duration-300`}
              >
                {/* Popular Badge */}
                {plan.isPopular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Header */}
                <div className={`bg-gradient-to-r ${plan.color} p-8 text-white text-center`}>
                  <div className="text-4xl mb-4">{plan.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="opacity-90 mb-6">{plan.description}</p>
                  
                  <div className="flex items-center justify-center space-x-2 mb-4">
                    {plan.originalPrice && (
                      <span className="text-lg line-through opacity-60">
                        ${billingCycle === 'yearly' ? plan.originalPrice * 12 : plan.originalPrice}
                      </span>
                    )}
                    <span className="text-4xl font-bold">
                      ${getDiscountedPrice(plan.price)}
                    </span>
                    <span className="text-lg opacity-80">
                      /{billingCycle === 'yearly' ? 'year' : 'month'}
                    </span>
                  </div>
                  
                  {plan.savings && (
                    <div className="bg-white/20 rounded-full px-4 py-2 inline-block">
                      <span className="text-sm font-medium">{plan.savings}</span>
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="p-8">
                  <div className="mb-6">
                    <div className="flex items-center space-x-2 mb-4">
                      <ClockIcon className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-600">{plan.meals} meals per {plan.duration}</span>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <CheckIcon className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                    {plan.excludedFeatures?.map((feature, featureIndex) => (
                      <li key={`excluded-${featureIndex}`} className="flex items-start space-x-3 opacity-50">
                        <XMarkIcon className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-500">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleSelectPlan(plan.id)}
                    className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 ${
                      plan.isRecommended
                        ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 shadow-lg hover:shadow-xl'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    {selectedPlan === plan.id ? 'Selected' : 'Choose Plan'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose SwaadEats?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to delivering not just meals, but a complete culinary experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <HeartIcon className="w-8 h-8" />,
                title: 'Made with Love',
                description: 'Every meal is prepared with care using traditional recipes and fresh ingredients'
              },
              {
                icon: <ShieldCheckIcon className="w-8 h-8" />,
                title: 'Quality Assured',
                description: 'Rigorous quality checks and food safety standards ensure the best for you'
              },
              {
                icon: <TruckIcon className="w-8 h-8" />,
                title: 'Timely Delivery',
                description: 'Hot, fresh meals delivered right to your doorstep at the perfect time'
              },
              {
                icon: <GiftIcon className="w-8 h-8" />,
                title: 'Flexible Plans',
                description: 'Pause, modify, or cancel anytime. No long-term commitments required'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Join thousands of satisfied customers who love SwaadEats
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-4">{testimonial.image}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                    <p className="text-sm text-orange-600">{testimonial.plan}</p>
                  </div>
                </div>
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 italic">"{testimonial.comment}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Got questions? We've got answers!
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-100 transition-colors"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  <span className="text-2xl text-gray-400">
                    {expandedFaq === index ? '−' : '+'}
                  </span>
                </button>
                {expandedFaq === index && (
                  <div className="px-8 pb-6">
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Culinary Journey?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of satisfied customers and experience the convenience of fresh, 
              delicious meals delivered to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors">
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-orange-600 transition-colors">
                Contact Sales
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}