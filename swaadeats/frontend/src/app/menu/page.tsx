'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  StarIcon,
  ClockIcon,
  HeartIcon,
  ShoppingCartIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  prepTime: number;
  isVegetarian: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
  spiceLevel: 'mild' | 'medium' | 'hot' | 'very-hot';
  tags: string[];
  isPopular?: boolean;
  isNew?: boolean;
}

const categories = [
  { id: 'all', name: 'All Items', count: 48 },
  { id: 'indian-classics', name: 'Indian Classics', count: 18 },
  { id: 'continental', name: 'Continental', count: 12 },
  { id: 'chinese', name: 'Chinese', count: 8 },
  { id: 'south-indian', name: 'South Indian', count: 10 },
  { id: 'beverages', name: 'Beverages', count: 6 },
  { id: 'desserts', name: 'Desserts', count: 8 },
];

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Butter Chicken Tiffin',
    description: 'Creamy tomato-based curry with tender chicken pieces, served with basmati rice, naan, and pickle',
    price: 18.99,
    originalPrice: 22.99,
    image: '🍛',
    category: 'indian-classics',
    rating: 4.9,
    reviewCount: 156,
    prepTime: 25,
    isVegetarian: false,
    spiceLevel: 'mild',
    tags: ['Popular', 'Creamy', 'Comfort Food'],
    isPopular: true
  },
  {
    id: '2',
    name: 'Paneer Makhani',
    description: 'Rich and creamy cottage cheese curry with aromatic spices, served with rice and roti',
    price: 16.99,
    image: '🧀',
    category: 'indian-classics',
    rating: 4.8,
    reviewCount: 89,
    prepTime: 20,
    isVegetarian: true,
    spiceLevel: 'mild',
    tags: ['Vegetarian', 'Creamy', 'Popular']
  },
  {
    id: '3',
    name: 'Chicken Biryani',
    description: 'Fragrant basmati rice layered with marinated chicken and exotic spices, served with raita',
    price: 22.99,
    image: '🍚',
    category: 'indian-classics',
    rating: 4.9,
    reviewCount: 203,
    prepTime: 35,
    isVegetarian: false,
    spiceLevel: 'medium',
    tags: ['Premium', 'Aromatic', 'Festive'],
    isPopular: true
  },
  {
    id: '4',
    name: 'Dal Tadka',
    description: 'Yellow lentils tempered with cumin, garlic, and fresh coriander, served with rice',
    price: 14.99,
    image: '🍲',
    category: 'indian-classics',
    rating: 4.7,
    reviewCount: 67,
    prepTime: 15,
    isVegetarian: true,
    isVegan: true,
    spiceLevel: 'mild',
    tags: ['Healthy', 'Comfort Food', 'Vegan']
  },
  {
    id: '5',
    name: 'Grilled Chicken Salad',
    description: 'Fresh mixed greens with grilled chicken breast, cherry tomatoes, and balsamic dressing',
    price: 15.99,
    image: '🥗',
    category: 'continental',
    rating: 4.6,
    reviewCount: 45,
    prepTime: 12,
    isVegetarian: false,
    isGlutenFree: true,
    spiceLevel: 'mild',
    tags: ['Healthy', 'Low Carb', 'Fresh']
  },
  {
    id: '6',
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh mozzarella, tomato sauce, and basil leaves',
    price: 19.99,
    image: '🍕',
    category: 'continental',
    rating: 4.5,
    reviewCount: 78,
    prepTime: 18,
    isVegetarian: true,
    spiceLevel: 'mild',
    tags: ['Classic', 'Cheesy', 'Italian']
  },
  {
    id: '7',
    name: 'Hakka Noodles',
    description: 'Stir-fried noodles with vegetables and choice of chicken or paneer',
    price: 16.99,
    image: '🍜',
    category: 'chinese',
    rating: 4.4,
    reviewCount: 92,
    prepTime: 15,
    isVegetarian: false,
    spiceLevel: 'medium',
    tags: ['Stir-fried', 'Spicy', 'Popular']
  },
  {
    id: '8',
    name: 'Masala Dosa',
    description: 'Crispy rice crepe filled with spiced potato curry, served with sambar and chutney',
    price: 12.99,
    image: '🥞',
    category: 'south-indian',
    rating: 4.8,
    reviewCount: 134,
    prepTime: 20,
    isVegetarian: true,
    isVegan: true,
    spiceLevel: 'medium',
    tags: ['Traditional', 'Crispy', 'Authentic'],
    isNew: true
  }
];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cart, setCart] = useState<{[key: string]: number}>({});
  const [filteredItems, setFilteredItems] = useState(menuItems);

  useEffect(() => {
    let filtered = menuItems;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Sort items
    switch (sortBy) {
      case 'popular':
        filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'prep-time':
        filtered.sort((a, b) => a.prepTime - b.prepTime);
        break;
    }

    setFilteredItems(filtered);
  }, [selectedCategory, searchQuery, sortBy]);

  const toggleFavorite = (itemId: string) => {
    setFavorites(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const addToCart = (itemId: string) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const getSpiceLevelColor = (level: string) => {
    switch (level) {
      case 'mild': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hot': return 'text-orange-600 bg-orange-100';
      case 'very-hot': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Our Menu
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Discover authentic flavors from around the world
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for dishes, ingredients, or cuisine..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-900 text-lg focus:outline-none focus:ring-4 focus:ring-white/20"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
              {/* Categories */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-orange-500 text-white'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span>{category.name}</span>
                        <span className={`text-sm ${
                          selectedCategory === category.id ? 'text-orange-200' : 'text-gray-400'
                        }`}>
                          {category.count}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Options */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Sort By</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="prep-time">Fastest Prep Time</option>
                </select>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="lg:w-3/4">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCategory === 'all' ? 'All Items' : categories.find(c => c.id === selectedCategory)?.name} 
                <span className="text-gray-500 ml-2">({filteredItems.length} items)</span>
              </h2>
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                <FunnelIcon className="w-5 h-5" />
                <span>Filters</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
                >
                  {/* Image Section */}
                  <div className="relative h-48 bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
                    <span className="text-6xl">{item.image}</span>
                    
                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col space-y-2">
                      {item.isPopular && (
                        <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                          Popular
                        </span>
                      )}
                      {item.isNew && (
                        <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                          New
                        </span>
                      )}
                      {item.originalPrice && (
                        <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                          Sale
                        </span>
                      )}
                    </div>

                    {/* Favorite Button */}
                    <button
                      onClick={() => toggleFavorite(item.id)}
                      className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:scale-110 transition-transform"
                    >
                      {favorites.includes(item.id) ? (
                        <HeartSolidIcon className="w-5 h-5 text-red-500" />
                      ) : (
                        <HeartIcon className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                        {item.name}
                      </h3>
                      <div className="flex items-center space-x-1">
                        <StarIcon className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{item.rating}</span>
                        <span className="text-sm text-gray-400">({item.reviewCount})</span>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {item.description}
                    </p>

                    {/* Tags and Info */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.isVegetarian && (
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                          Vegetarian
                        </span>
                      )}
                      {item.isVegan && (
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                          Vegan
                        </span>
                      )}
                      {item.isGlutenFree && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                          Gluten Free
                        </span>
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs ${getSpiceLevelColor(item.spiceLevel)}`}>
                        {item.spiceLevel.charAt(0).toUpperCase() + item.spiceLevel.slice(1)} Spice
                      </span>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <ClockIcon className="w-4 h-4" />
                        <span>{item.prepTime} min</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {item.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">
                            ${item.originalPrice}
                          </span>
                        )}
                        <span className="text-xl font-bold text-gray-900">
                          ${item.price}
                        </span>
                      </div>
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      onClick={() => addToCart(item.id)}
                      className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center space-x-2"
                    >
                      <ShoppingCartIcon className="w-5 h-5" />
                      <span>Add to Cart</span>
                      {cart[item.id] && (
                        <span className="bg-orange-600 text-white px-2 py-1 rounded-full text-xs">
                          {cart[item.id]}
                        </span>
                      )}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No items found</h3>
                <p className="text-gray-600">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}