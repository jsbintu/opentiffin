'use client';

import { motion } from 'framer-motion';
import { StarIcon } from '@heroicons/react/24/solid';

export function FeaturedMenu() {
  const menuItems = [
    {
      name: 'Butter Chicken Tiffin',
      description: 'Creamy tomato-based curry with tender chicken, served with basmati rice and naan',
      price: 18.99,
      rating: 4.9,
      image: '🍛',
      tags: ['Popular', 'Spicy']
    },
    {
      name: 'Paneer Makhani',
      description: 'Rich and creamy cottage cheese curry with aromatic spices and fresh herbs',
      price: 16.99,
      rating: 4.8,
      image: '🧀',
      tags: ['Vegetarian', 'Creamy']
    },
    {
      name: 'Biryani Special',
      description: 'Fragrant basmati rice layered with marinated meat and exotic spices',
      price: 22.99,
      rating: 4.9,
      image: '🍚',
      tags: ['Premium', 'Aromatic']
    },
    {
      name: 'Dal Tadka',
      description: 'Yellow lentils tempered with cumin, garlic, and fresh coriander',
      price: 14.99,
      rating: 4.7,
      image: '🍲',
      tags: ['Healthy', 'Comfort Food']
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Menu Items
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our most loved dishes, crafted with authentic recipes and the finest ingredients.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="aspect-square bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                {item.image}
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                  <div className="flex items-center space-x-1">
                    <StarIcon className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm text-gray-600">{item.rating}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-gray-900">${item.price}</span>
                  <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300">
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300">
            View Full Menu
          </button>
        </motion.div>
      </div>
    </section>
  );
}