'use client';

import { motion } from 'framer-motion';
import { 
  UserPlusIcon,
  ClipboardDocumentListIcon,
  CookingPotIcon,
  TruckIcon,
  StarIcon,
  DevicePhoneMobileIcon,
  CreditCardIcon,
  ClockIcon,
  MapPinIcon,
  BellIcon,
  HeartIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const steps = [
  {
    number: 1,
    title: 'Choose Your Plan',
    description: 'Select from our Basic, Premium, or Family plans based on your needs and preferences.',
    icon: <ClipboardDocumentListIcon className="w-12 h-12" />,
    details: [
      'Browse our flexible subscription plans',
      'Compare features and pricing',
      'Select meal frequency and portion sizes',
      'Choose your preferred cuisines'
    ],
    color: 'from-blue-500 to-blue-600'
  },
  {
    number: 2,
    title: 'Customize Your Meals',
    description: 'Personalize your meal preferences, dietary restrictions, and delivery schedule.',
    icon: <UserPlusIcon className="w-12 h-12" />,
    details: [
      'Set dietary preferences (vegetarian, vegan, etc.)',
      'Specify spice levels and allergies',
      'Choose delivery days and times',
      'Add special instructions'
    ],
    color: 'from-green-500 to-green-600'
  },
  {
    number: 3,
    title: 'We Cook Fresh',
    description: 'Our expert chefs prepare your meals fresh daily using premium ingredients.',
    icon: <CookingPotIcon className="w-12 h-12" />,
    details: [
      'Fresh ingredients sourced daily',
      'Prepared by experienced chefs',
      'Traditional recipes with modern techniques',
      'Quality checked before packaging'
    ],
    color: 'from-orange-500 to-red-500'
  },
  {
    number: 4,
    title: 'Fast Delivery',
    description: 'Your hot, fresh meals are delivered right to your doorstep at the perfect time.',
    icon: <TruckIcon className="w-12 h-12" />,
    details: [
      'Real-time order tracking',
      'Insulated packaging keeps food hot',
      'Contactless delivery options',
      'Flexible delivery windows'
    ],
    color: 'from-purple-500 to-purple-600'
  },
  {
    number: 5,
    title: 'Enjoy & Rate',
    description: 'Savor your delicious meal and share your feedback to help us improve.',
    icon: <StarIcon className="w-12 h-12" />,
    details: [
      'Enjoy restaurant-quality meals at home',
      'Rate your meal experience',
      'Provide feedback for improvements',
      'Build your taste profile for better recommendations'
    ],
    color: 'from-pink-500 to-pink-600'
  }
];

const features = [
  {
    icon: <DevicePhoneMobileIcon className="w-8 h-8" />,
    title: 'Mobile App',
    description: 'Order, track, and manage your subscription from our user-friendly mobile app.',
    benefits: ['Easy ordering', 'Real-time tracking', 'Account management', 'Push notifications']
  },
  {
    icon: <CreditCardIcon className="w-8 h-8" />,
    title: 'Flexible Payments',
    description: 'Multiple payment options with secure processing and easy subscription management.',
    benefits: ['Multiple payment methods', 'Secure transactions', 'Auto-billing', 'Easy cancellation']
  },
  {
    icon: <ClockIcon className="w-8 h-8" />,
    title: 'Flexible Scheduling',
    description: 'Choose your delivery days and times that work best with your schedule.',
    benefits: ['Custom delivery windows', 'Skip or pause anytime', 'Advance scheduling', 'Holiday adjustments']
  },
  {
    icon: <MapPinIcon className="w-8 h-8" />,
    title: 'Wide Coverage',
    description: 'We deliver to major cities across Canada with expanding coverage areas.',
    benefits: ['25+ cities covered', 'Expanding coverage', 'Multiple delivery zones', 'Office delivery available']
  },
  {
    icon: <BellIcon className="w-8 h-8" />,
    title: 'Smart Notifications',
    description: 'Stay updated with order confirmations, preparation updates, and delivery alerts.',
    benefits: ['Order confirmations', 'Preparation updates', 'Delivery notifications', 'Customizable alerts']
  },
  {
    icon: <ShieldCheckIcon className="w-8 h-8" />,
    title: 'Quality Guarantee',
    description: '100% satisfaction guarantee with easy refunds and replacements.',
    benefits: ['Quality assurance', 'Easy refunds', 'Meal replacements', '24/7 support']
  }
];

const faqs = [
  {
    question: 'How fresh are the meals?',
    answer: 'All meals are prepared fresh daily in our commercial kitchens using the finest ingredients. We never use frozen or pre-made components.'
  },
  {
    question: 'Can I skip or pause my subscription?',
    answer: 'Yes! You can skip individual deliveries or pause your subscription for up to 30 days through our app or website without any penalties.'
  },
  {
    question: 'What if I don\'t like a meal?',
    answer: 'We offer a 100% satisfaction guarantee. If you\'re not happy with any meal, contact us within 24 hours and we\'ll provide a full refund or replacement.'
  },
  {
    question: 'How do you keep the food hot during delivery?',
    answer: 'We use specially designed insulated packaging that keeps your meals at the perfect temperature for up to 2 hours during delivery.'
  },
  {
    question: 'Can I change my meal preferences?',
    answer: 'Absolutely! You can update your meal preferences, dietary restrictions, and delivery schedule anytime through your account dashboard.'
  },
  {
    question: 'Do you offer family-size portions?',
    answer: 'Yes! Our Family Plan includes larger portions designed to feed 2-4 people, and you can also add extra portions to any plan.'
  }
];

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Working Professional',
    image: '👩‍💼',
    quote: 'SwaadEats has been a game-changer for my busy lifestyle. Fresh, delicious meals delivered right when I need them!',
    rating: 5
  },
  {
    name: 'Raj Patel',
    role: 'Family of 4',
    image: '👨‍👩‍👧‍👦',
    quote: 'The Family Plan is perfect for us. Kids love the variety and we save so much time on cooking and cleanup.',
    rating: 5
  },
  {
    name: 'Emily Johnson',
    role: 'Health Enthusiast',
    image: '🏃‍♀️',
    quote: 'Love how I can customize meals for my dietary needs. The nutritionist consultation is incredibly helpful!',
    rating: 5
  }
];

export default function HowItWorksPage() {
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
              How It Works
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-4xl mx-auto">
              From selecting your plan to enjoying delicious meals, here's how 
              SwaadEats makes fresh, authentic food accessible to everyone.
            </p>
            <div className="text-6xl mb-8">🍛</div>
          </motion.div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Simple Steps to Delicious Meals
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Getting started with SwaadEats is easy. Follow these simple steps 
              to begin your culinary journey.
            </p>
          </motion.div>

          <div className="space-y-20">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } items-center gap-12`}
              >
                {/* Content */}
                <div className="lg:w-1/2 space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${step.color} text-white flex items-center justify-center text-2xl font-bold`}>
                      {step.number}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                      {step.title}
                    </h3>
                  </div>
                  
                  <p className="text-lg text-gray-700">
                    {step.description}
                  </p>
                  
                  <ul className="space-y-3">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual */}
                <div className="lg:w-1/2">
                  <div className={`bg-gradient-to-br ${step.color} rounded-3xl p-12 text-white text-center shadow-2xl`}>
                    <div className="mb-6 flex justify-center">
                      {step.icon}
                    </div>
                    <div className="text-6xl mb-4">
                      {step.number === 1 && '📋'}
                      {step.number === 2 && '⚙️'}
                      {step.number === 3 && '👨‍🍳'}
                      {step.number === 4 && '🚚'}
                      {step.number === 5 && '😋'}
                    </div>
                    <h4 className="text-xl font-bold">
                      Step {step.number}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Choose SwaadEats?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've designed every aspect of our service to make your experience 
              seamless, convenient, and delicious.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-orange-600 mb-6 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6 text-center">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center space-x-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0"></div>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Your Daily Experience
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Here's what a typical day looks like with SwaadEats
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-orange-200"></div>

            <div className="space-y-12">
              {[
                { time: '8:00 AM', event: 'Order Confirmation', description: 'Receive confirmation for today\'s meal preparation' },
                { time: '10:00 AM', event: 'Preparation Begins', description: 'Our chefs start preparing your fresh meal' },
                { time: '11:30 AM', event: 'Quality Check', description: 'Meal undergoes final quality inspection and packaging' },
                { time: '12:00 PM', event: 'Out for Delivery', description: 'Your meal is on its way with real-time tracking' },
                { time: '12:30 PM', event: 'Delivered Fresh', description: 'Hot, delicious meal arrives at your doorstep' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                      <div className="text-orange-600 font-bold text-lg mb-2">
                        {item.time}
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">
                        {item.event}
                      </h4>
                      <p className="text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="relative z-10">
                    <div className="w-6 h-6 bg-orange-500 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Real experiences from real customers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <div className="flex items-center mb-6">
                  <div className="text-4xl mr-4">{testimonial.image}</div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 italic">"{testimonial.quote}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about how SwaadEats works
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8"
              >
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  {faq.question}
                </h4>
                <p className="text-gray-700">
                  {faq.answer}
                </p>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of satisfied customers and experience the convenience 
              of fresh, delicious meals delivered to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors">
                Choose Your Plan
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-orange-600 transition-colors">
                Try Free Sample
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}