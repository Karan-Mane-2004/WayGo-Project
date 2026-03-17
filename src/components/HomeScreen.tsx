import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Search, MapPin, Star, TrendingUp, Zap, Gift, 
  Truck, Clock, Shield, ChevronRight, Heart,
  Tv, Refrigerator, Sofa, Package, Home as HomeIcon, 
  Sparkles, Tag, Navigation, Users
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
  userName: string;
  userLocation?: string;
}

export function HomeScreen({ onNavigate, userName, userLocation = "Current Location" }: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const categories = [
    { id: 'tv', name: 'TV & Electronics', icon: Tv, color: 'from-blue-500 to-blue-600', count: 150 },
    { id: 'appliances', name: 'Appliances', icon: Refrigerator, color: 'from-green-500 to-green-600', count: 200 },
    { id: 'furniture', name: 'Furniture', icon: Sofa, color: 'from-purple-500 to-purple-600', count: 180 },
    { id: 'home', name: 'Home Items', icon: HomeIcon, color: 'from-orange-500 to-orange-600', count: 220 },
    { id: 'office', name: 'Office', icon: Package, color: 'from-pink-500 to-pink-600', count: 120 },
    { id: 'other', name: 'Others', icon: Package, color: 'from-gray-500 to-gray-600', count: 90 },
  ];

  const offers = [
    { id: 1, title: 'First Order Free', subtitle: 'Get free delivery on first order', discount: '100% OFF', color: 'from-orange-500 to-red-500' },
    { id: 2, title: 'Flat ₹200 OFF', subtitle: 'On orders above ₹1000', discount: '₹200', color: 'from-blue-500 to-purple-500' },
    { id: 3, title: 'Weekend Special', subtitle: 'Extra 20% off on weekends', discount: '20% OFF', color: 'from-green-500 to-teal-500' },
  ];

  const quickServices = [
    { id: 'express', name: 'Express Delivery', icon: Zap, desc: 'Get it in 2 hours', color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { id: 'scheduled', name: 'Schedule', icon: Clock, desc: 'Choose your time', color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'safe', name: 'Safe Delivery', icon: Shield, desc: 'Insured transport', color: 'text-green-600', bg: 'bg-green-50' },
    { id: 'tracking', name: 'Live Track', icon: Navigation, desc: 'Real-time GPS', color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const trending = [
    { id: 1, name: '55" Smart TV', category: 'Electronics', price: 350, rating: 4.8, deliveries: 120, image: 'smart television delivery' },
    { id: 2, name: 'Double Door Fridge', category: 'Appliances', price: 450, rating: 4.9, deliveries: 95, image: 'refrigerator delivery truck' },
    { id: 3, name: '5 Seater Sofa', category: 'Furniture', price: 550, rating: 4.7, deliveries: 80, image: 'sofa furniture delivery' },
    { id: 4, name: 'Dining Table Set', category: 'Furniture', price: 500, rating: 4.6, deliveries: 70, image: 'dining table moving' },
  ];

  const stats = [
    { label: 'Active Users', value: '10K+', icon: Users },
    { label: 'Deliveries', value: '50K+', icon: Truck },
    { label: 'Rating', value: '4.8', icon: Star },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 pt-6 pb-8 shadow-lg">
        <div className="flex items-start justify-between mb-6">
          <div>
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-white/80 text-sm"
            >
              {greeting},
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white mt-1"
            >
              {userName}
            </motion.h1>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('offers')}
            className="relative p-3 bg-white/20 backdrop-blur-sm rounded-xl"
          >
            <Gift className="w-6 h-6 text-white" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
              3
            </span>
          </motion.button>
        </div>

        {/* Location */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          onClick={() => onNavigate('address')}
          className="flex items-center gap-2 mb-6 text-white/90 hover:text-white transition-colors"
        >
          <MapPin className="w-5 h-5" />
          <span className="text-sm">{userLocation}</span>
          <ChevronRight className="w-4 h-4" />
        </motion.button>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for items, services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          />
        </motion.div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="bg-white rounded-2xl p-4 shadow-md text-center"
            >
              <div className="w-10 h-10 mx-auto mb-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-gray-900 text-lg">{stat.value}</p>
              <p className="text-gray-500 text-xs">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Offers Carousel */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-900">Special Offers</h2>
            <button 
              onClick={() => onNavigate('offers')}
              className="text-purple-600 text-sm flex items-center gap-1"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {offers.map((offer, index) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`min-w-[280px] bg-gradient-to-r ${offer.color} rounded-2xl p-5 shadow-lg cursor-pointer`}
                onClick={() => onNavigate('offers')}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-white text-lg mb-1">{offer.title}</p>
                    <p className="text-white/80 text-sm">{offer.subtitle}</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                    <Tag className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 inline-block">
                  <p className="text-white">{offer.discount}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Services */}
        <div className="mb-6">
          <h2 className="text-gray-900 mb-4">Quick Services</h2>
          <div className="grid grid-cols-2 gap-3">
            {quickServices.map((service, index) => (
              <motion.button
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('booking')}
                className={`${service.bg} rounded-2xl p-4 text-left`}
              >
                <service.icon className={`w-8 h-8 ${service.color} mb-2`} />
                <p className="text-gray-900 text-sm mb-1">{service.name}</p>
                <p className="text-gray-500 text-xs">{service.desc}</p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-6">
          <h2 className="text-gray-900 mb-4">Browse Categories</h2>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((category, index) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('booking')}
                className="bg-white rounded-2xl p-4 shadow-sm text-center"
              >
                <div className={`w-14 h-14 mx-auto mb-2 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                <p className="text-gray-900 text-xs mb-1">{category.name}</p>
                <p className="text-gray-500 text-xs">{category.count}+ items</p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Trending Deliveries */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-gray-900">Trending</h2>
              <TrendingUp className="w-5 h-5 text-orange-500" />
            </div>
            <button 
              onClick={() => onNavigate('booking')}
              className="text-purple-600 text-sm flex items-center gap-1"
            >
              See All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {trending.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => onNavigate('booking')}
                className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4 cursor-pointer"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl flex items-center justify-center overflow-hidden">
                  <ImageWithFallback 
                    src={`https://source.unsplash.com/80x80/?${item.image}`}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <p className="text-gray-900 text-sm mb-1">{item.name}</p>
                      <p className="text-gray-500 text-xs">{item.category}</p>
                    </div>
                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm text-gray-700">{item.rating}</span>
                      </div>
                      <span className="text-gray-400">•</span>
                      <span className="text-xs text-gray-500">{item.deliveries} deliveries</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Truck className="w-4 h-4 text-purple-600" />
                      <span className="text-purple-600 text-sm">₹{item.price}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6" />
            <h2 className="text-white">Why Choose Us?</h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm">Safe & Insured</p>
                <p className="text-xs text-white/70">100% damage protection</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm">Fast Delivery</p>
                <p className="text-xs text-white/70">Express service available</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm">Trusted Service</p>
                <p className="text-xs text-white/70">4.8 rating from 10K+ users</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}