'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  SparklesIcon,
  HeartIcon,
  StarIcon,
  ClockIcon
} from '@heroicons/react/24/solid';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  prepTime: number;
  tags: string[];
  isVegetarian: boolean;
}

interface RecommendationReason {
  type: 'popular' | 'similar_taste' | 'weather' | 'time_based' | 'dietary';
  message: string;
}

interface Recommendation {
  item: MenuItem;
  confidence: number;
  reason: RecommendationReason;
}

export function AIRecommendations({ userId }: { userId?: string }) {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [preferences, setPreferences] = useState({
    spiceLevel: 'medium',
    dietary: 'none',
    cuisine: 'indian',
    budget: 'medium'
  });

  useEffect(() => {
    // Simulate AI recommendation API call
    const fetchRecommendations = async () => {
      setLoading(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockRecommendations: Recommendation[] = [
        {
          item: {
            id: '1',
            name: 'Butter Chicken Tiffin',
            description: 'Creamy tomato-based curry with tender chicken, served with basmati rice and naan',
            price: 18.99,
            image: '🍛',
            rating: 4.9,
            prepTime: 25,
            tags: ['Popular', 'Creamy', 'Mild Spice'],
            isVegetarian: false
          },
          confidence: 95,
          reason: {
            type: 'similar_taste',
            message: 'Based on your love for creamy curries and mild spices'
          }
        },
        {
          item: {
            id: '2',
            name: 'Palak Paneer',
            description: 'Fresh spinach curry with cottage cheese cubes and aromatic spices',
            price: 16.99,
            image: '🥬',
            rating: 4.7,
            prepTime: 20,
            tags: ['Healthy', 'Vegetarian', 'Iron Rich'],
            isVegetarian: true
          },
          confidence: 88,
          reason: {
            type: 'dietary',
            message: 'Perfect for your vegetarian preferences and health goals'
          }
        },
        {
          item: {
            id: '3',
            name: 'Chicken Biryani',
            description: 'Fragrant basmati rice layered with spiced chicken and saffron',
            price: 22.99,
            image: '🍚',
            rating: 4.8,
            prepTime: 35,
            tags: ['Premium', 'Aromatic', 'Festive'],
            isVegetarian: false
          },
          confidence: 82,
          reason: {
            type: 'weather',
            message: 'Perfect comfort food for today\'s cool weather'
          }
        },
        {
          item: {
            id: '4',
            name: 'Masala Chai & Samosa',
            description: 'Traditional spiced tea with crispy potato samosas',
            price: 8.99,
            image: '☕',
            rating: 4.6,
            prepTime: 10,
            tags: ['Snack', 'Evening', 'Traditional'],
            isVegetarian: true
          },
          confidence: 75,
          reason: {
            type: 'time_based',
            message: 'Perfect evening snack for this time of day'
          }
        }
      ];
      
      setRecommendations(mockRecommendations);
      setLoading(false);
    };

    fetchRecommendations();
  }, [userId, preferences]);

  const getReasonIcon = (type: RecommendationReason['type']) => {
    switch (type) {
      case 'popular': return '🔥';
      case 'similar_taste': return '👅';
      case 'weather': return '🌤️';
      case 'time_based': return '⏰';
      case 'dietary': return '🥗';
      default: return '✨';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600 bg-green-100';
    if (confidence >= 80) return 'text-blue-600 bg-blue-100';
    if (confidence >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-gray-600 bg-gray-100';
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center space-x-3 mb-6">
          <SparklesIcon className="w-6 h-6 text-purple-500 animate-pulse" />
          <h2 className="text-2xl font-bold text-gray-900">AI Recommendations</h2>
        </div>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="flex space-x-4">
                <div className="w-20 h-20 bg-gray-200 rounded-xl"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <SparklesIcon className="w-6 h-6 text-purple-500" />
          <h2 className="text-2xl font-bold text-gray-900">AI Recommendations</h2>
        </div>
        <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
          Customize Preferences
        </button>
      </div>

      <div className="space-y-6">
        {recommendations.map((rec, index) => (
          <motion.div
            key={rec.item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors group"
          >
            {/* Item Image */}
            <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-red-100 rounded-xl flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">
              {rec.item.image}
            </div>

            {/* Item Details */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                  {rec.item.name}
                </h3>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getConfidenceColor(rec.confidence)}`}>
                  {rec.confidence}% match
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {rec.item.description}
              </p>

              {/* Recommendation Reason */}
              <div className="flex items-center space-x-2 mb-3">
                <span className="text-lg">{getReasonIcon(rec.reason.type)}</span>
                <span className="text-sm text-purple-600 font-medium">
                  {rec.reason.message}
                </span>
              </div>

              {/* Item Meta */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <StarIcon className="w-4 h-4 text-yellow-400" />
                    <span>{rec.item.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <ClockIcon className="w-4 h-4" />
                    <span>{rec.item.prepTime} min</span>
                  </div>
                  {rec.item.isVegetarian && (
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                      Vegetarian
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-lg font-bold text-gray-900">
                    ${rec.item.price}
                  </span>
                  <button className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-orange-600 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-3">
                {rec.item.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Feedback Section */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h4 className="font-semibold text-gray-900 mb-3">How are these recommendations?</h4>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors">
            <span>👍</span>
            <span className="text-sm font-medium">Great!</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors">
            <span>👌</span>
            <span className="text-sm font-medium">Good</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
            <span>👎</span>
            <span className="text-sm font-medium">Not for me</span>
          </button>
        </div>
      </div>
    </div>
  );
}