'use client';

import { motion } from 'framer-motion';
import { 
  HeartIcon,
  UsersIcon,
  GlobeAltIcon,
  TrophyIcon,
  ClockIcon,
  ShieldCheckIcon,
  SparklesIcon,
  BuildingOfficeIcon
} from '@heroicons/react/24/outline';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const stats = [
  { label: 'Happy Customers', value: '50,000+', icon: <UsersIcon className="w-8 h-8" /> },
  { label: 'Meals Delivered', value: '2M+', icon: <TrophyIcon className="w-8 h-8" /> },
  { label: 'Cities Served', value: '25+', icon: <GlobeAltIcon className="w-8 h-8" /> },
  { label: 'Years of Experience', value: '8+', icon: <ClockIcon className="w-8 h-8" /> }
];

const team = [
  {
    name: 'Arjun Sharma',
    role: 'Founder & CEO',
    image: '👨‍💼',
    bio: 'Former chef with 15+ years experience in authentic Indian cuisine. Passionate about bringing traditional flavors to modern lifestyles.',
    linkedin: '#'
  },
  {
    name: 'Priya Patel',
    role: 'Head of Operations',
    image: '👩‍💼',
    bio: 'Operations expert with background in food safety and logistics. Ensures every meal meets our quality standards.',
    linkedin: '#'
  },
  {
    name: 'Raj Kumar',
    role: 'Head Chef',
    image: '👨‍🍳',
    bio: 'Culinary artist specializing in regional Indian cuisines. Creates innovative recipes while preserving authentic flavors.',
    linkedin: '#'
  },
  {
    name: 'Sarah Johnson',
    role: 'Nutritionist',
    image: '👩‍⚕️',
    bio: 'Certified nutritionist ensuring all our meals are balanced, healthy, and cater to various dietary requirements.',
    linkedin: '#'
  }
];

const values = [
  {
    icon: <HeartIcon className="w-12 h-12" />,
    title: 'Passion for Food',
    description: 'Every dish is crafted with love and attention to detail, using traditional recipes passed down through generations.'
  },
  {
    icon: <ShieldCheckIcon className="w-12 h-12" />,
    title: 'Quality First',
    description: 'We source the finest ingredients and maintain strict quality controls to ensure every meal exceeds expectations.'
  },
  {
    icon: <UsersIcon className="w-12 h-12" />,
    title: 'Customer Centric',
    description: 'Our customers are at the heart of everything we do. We listen, adapt, and continuously improve based on feedback.'
  },
  {
    icon: <SparklesIcon className="w-12 h-12" />,
    title: 'Innovation',
    description: 'We blend traditional cooking methods with modern technology to create the best food delivery experience.'
  }
];

const milestones = [
  {
    year: '2016',
    title: 'The Beginning',
    description: 'Started as a small home kitchen serving authentic Indian meals to local community in Toronto.',
    icon: '🏠'
  },
  {
    year: '2018',
    title: 'First Commercial Kitchen',
    description: 'Opened our first commercial kitchen and started serving 100+ customers daily.',
    icon: '🏭'
  },
  {
    year: '2020',
    title: 'Digital Transformation',
    description: 'Launched our mobile app and expanded to 5 cities across Canada during the pandemic.',
    icon: '📱'
  },
  {
    year: '2022',
    title: 'Multi-Cuisine Expansion',
    description: 'Added Continental, Chinese, and South Indian cuisines to our menu offerings.',
    icon: '🌍'
  },
  {
    year: '2024',
    title: 'AI-Powered Recommendations',
    description: 'Introduced AI-powered meal recommendations and real-time order tracking.',
    icon: '🤖'
  }
];

export default function AboutPage() {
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
              Our Story
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-4xl mx-auto">
              From a small home kitchen to Canada's favorite tiffin service, 
              discover how we're bringing authentic flavors to your doorstep.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  At SwaadEats, we believe that great food brings people together. Our mission is to 
                  make authentic, healthy, and delicious meals accessible to everyone, regardless of 
                  their busy lifestyle.
                </p>
                <p className="text-lg text-gray-700">
                  We're not just delivering food; we're delivering memories, traditions, and the 
                  warmth of home-cooked meals to families across Canada.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-orange-600 mb-2 flex justify-center">
                      {stat.icon}
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-gray-600">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-3xl p-12 text-center">
                <div className="text-8xl mb-6">🍛</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Authentic Flavors, Modern Convenience
                </h3>
                <p className="text-gray-700">
                  We combine traditional cooking methods with modern technology to bring you 
                  the best of both worlds.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core values guide everything we do, from sourcing ingredients to 
              delivering your meals.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-orange-600 mb-6 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to becoming Canada's favorite tiffin service
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-orange-200"></div>

            <div className="space-y-16">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="bg-white rounded-2xl p-8 shadow-lg">
                      <div className="text-4xl mb-4">{milestone.icon}</div>
                      <div className="text-orange-600 font-bold text-lg mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600">
                        {milestone.description}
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

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The passionate people behind SwaadEats who work tirelessly to bring you 
              the best culinary experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-6xl mb-6">{member.image}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <div className="text-orange-600 font-medium mb-4">
                  {member.role}
                </div>
                <p className="text-gray-600 text-sm mb-6">
                  {member.bio}
                </p>
                <button className="text-orange-600 hover:text-orange-700 font-medium">
                  Connect on LinkedIn →
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Committed to Sustainability
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                We believe in taking care of our planet while taking care of our customers. 
                Our sustainability initiatives include:
              </p>
              
              <div className="space-y-4">
                {[
                  'Eco-friendly packaging made from biodegradable materials',
                  'Local sourcing to reduce carbon footprint',
                  'Zero food waste policy with donation programs',
                  'Electric delivery vehicles in major cities',
                  'Organic ingredient sourcing when possible'
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-3 flex-shrink-0"></div>
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-3xl p-12 text-center">
                <div className="text-8xl mb-6">🌱</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Green Delivery Initiative
                </h3>
                <p className="text-gray-700 mb-6">
                  We've reduced our carbon footprint by 40% through sustainable practices 
                  and eco-friendly packaging.
                </p>
                <div className="bg-white rounded-xl p-4">
                  <div className="text-3xl font-bold text-green-600">40%</div>
                  <div className="text-sm text-gray-600">Carbon Footprint Reduction</div>
                </div>
              </div>
            </motion.div>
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
              Join Our Culinary Journey
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Be part of our story and experience the difference that passion, 
              quality, and authenticity can make.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors">
                Start Your Journey
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-orange-600 transition-colors">
                Contact Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}