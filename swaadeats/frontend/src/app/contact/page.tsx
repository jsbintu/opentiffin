'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
  ChatBubbleLeftRightIcon,
  QuestionMarkCircleIcon,
  ExclamationTriangleIcon,
  HeartIcon
} from '@heroicons/react/24/outline';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  category: string;
  message: string;
}

const contactMethods = [
  {
    icon: <PhoneIcon className="w-8 h-8" />,
    title: 'Phone Support',
    description: 'Speak directly with our customer service team',
    contact: '+1 (647) 123-4567',
    availability: 'Mon-Sun: 8:00 AM - 10:00 PM EST',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: <EnvelopeIcon className="w-8 h-8" />,
    title: 'Email Support',
    description: 'Send us a detailed message and we\'ll respond within 24 hours',
    contact: 'support@swaadeats.com',
    availability: 'Response within 24 hours',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: <ChatBubbleLeftRightIcon className="w-8 h-8" />,
    title: 'Live Chat',
    description: 'Get instant help through our live chat feature',
    contact: 'Available on website & app',
    availability: 'Mon-Sun: 9:00 AM - 9:00 PM EST',
    color: 'from-purple-500 to-purple-600'
  }
];

const offices = [
  {
    city: 'Toronto',
    address: '123 King Street West, Suite 500, Toronto, ON M5H 3T9',
    phone: '+1 (416) 123-4567',
    email: 'toronto@swaadeats.com',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM EST'
  },
  {
    city: 'Vancouver',
    address: '456 Robson Street, Suite 300, Vancouver, BC V6B 6L5',
    phone: '+1 (604) 123-4567',
    email: 'vancouver@swaadeats.com',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM PST'
  },
  {
    city: 'Calgary',
    address: '789 8th Avenue SW, Suite 200, Calgary, AB T2P 1C5',
    phone: '+1 (403) 123-4567',
    email: 'calgary@swaadeats.com',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM MST'
  }
];

const categories = [
  { value: 'general', label: 'General Inquiry', icon: <QuestionMarkCircleIcon className="w-5 h-5" /> },
  { value: 'order', label: 'Order Support', icon: <ExclamationTriangleIcon className="w-5 h-5" /> },
  { value: 'feedback', label: 'Feedback', icon: <HeartIcon className="w-5 h-5" /> },
  { value: 'partnership', label: 'Partnership', icon: <ChatBubbleLeftRightIcon className="w-5 h-5" /> }
];

const faqs = [
  {
    question: 'How do I track my order?',
    answer: 'You can track your order in real-time through our mobile app or website. You\'ll receive SMS and email notifications with tracking updates.'
  },
  {
    question: 'Can I modify my subscription?',
    answer: 'Yes! You can pause, modify, or cancel your subscription anytime through your account dashboard or by contacting our support team.'
  },
  {
    question: 'What if I\'m not satisfied with my meal?',
    answer: 'We offer a 100% satisfaction guarantee. If you\'re not happy with your meal, contact us within 24 hours and we\'ll make it right.'
  },
  {
    question: 'Do you accommodate dietary restrictions?',
    answer: 'Absolutely! We cater to various dietary needs including vegetarian, vegan, gluten-free, diabetic-friendly, and other specific requirements.'
  }
];

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: 'general',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        category: 'general',
        message: ''
      });
    }, 3000);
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
              Get in Touch
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              We're here to help! Reach out to us for any questions, feedback, 
              or support you need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              How Can We Help You?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the best way to reach us based on your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className={`bg-gradient-to-r ${method.color} p-8 text-white text-center`}>
                  <div className="flex justify-center mb-4">
                    {method.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{method.title}</h3>
                  <p className="opacity-90">{method.description}</p>
                </div>
                
                <div className="p-8">
                  <div className="text-center mb-6">
                    <div className="text-2xl font-bold text-gray-900 mb-2">
                      {method.contact}
                    </div>
                    <div className="text-gray-600 flex items-center justify-center space-x-2">
                      <ClockIcon className="w-4 h-4" />
                      <span>{method.availability}</span>
                    </div>
                  </div>
                  
                  <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                    Contact Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Send us a Message
                </h3>
                
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="text-6xl mb-4">✅</div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-gray-600">
                      We'll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                          placeholder="Your full name"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                          placeholder="+1 (xxx) xxx-xxxx"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Category *
                        </label>
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                          {categories.map((category) => (
                            <option key={category.value} value={category.value}>
                              {category.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder="Brief description of your inquiry"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder="Please provide details about your inquiry..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-lg font-semibold text-lg hover:from-orange-600 hover:to-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Office Locations */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Our Offices
                </h3>
                <p className="text-gray-600 mb-8">
                  Visit us at one of our locations across Canada or reach out to 
                  your local team directly.
                </p>
              </div>

              {offices.map((office, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <h4 className="text-xl font-bold text-gray-900 mb-4">
                    {office.city} Office
                  </h4>
                  
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <MapPinIcon className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{office.address}</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <PhoneIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      <span className="text-gray-700">{office.phone}</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <EnvelopeIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      <span className="text-gray-700">{office.email}</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <ClockIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      <span className="text-gray-700">{office.hours}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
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
              Quick answers to common questions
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

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              Can't find what you're looking for?
            </p>
            <button className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-red-50 border-t-4 border-red-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="text-4xl mb-4">🚨</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Emergency Support
            </h3>
            <p className="text-gray-700 mb-6">
              For urgent issues with your order or food safety concerns, 
              contact our emergency hotline immediately.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+16471234567"
                className="bg-red-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors"
              >
                Emergency Hotline: +1 (647) 123-4567
              </a>
              <span className="text-gray-600 self-center">
                Available 24/7
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}