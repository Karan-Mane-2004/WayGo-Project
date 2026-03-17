import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, MapPin, Navigation, Calendar, TrendingUp, 
  Download, Filter, Search, ChevronRight, Star
} from 'lucide-react';

interface RouteHistoryProps {
  onClose: () => void;
}

interface Route {
  id: string;
  date: Date;
  from: string;
  to: string;
  distance: number; // km
  duration: number; // minutes
  avgSpeed: number; // km/h
  earnings: string;
  rating: number;
  customerName: string;
}

export function RouteHistory({ onClose }: RouteHistoryProps) {
  const [filter, setFilter] = useState<'all' | 'today' | 'week' | 'month'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Sample route history data
  const routes: Route[] = [
    {
      id: 'RT-2891',
      date: new Date('2025-12-05T14:30:00'),
      from: 'Electronics Store, MG Road',
      to: 'Sector 15, Apartment 304',
      distance: 4.2,
      duration: 18,
      avgSpeed: 28,
      earnings: '₹450',
      rating: 5,
      customerName: 'Rajesh Kumar'
    },
    {
      id: 'RT-2890',
      date: new Date('2025-12-05T11:15:00'),
      from: 'Furniture Mart, Gandhi Nagar',
      to: 'Phase 2, House 45',
      distance: 6.8,
      duration: 25,
      avgSpeed: 26,
      earnings: '₹650',
      rating: 4,
      customerName: 'Priya Sharma'
    },
    {
      id: 'RT-2889',
      date: new Date('2025-12-04T16:45:00'),
      from: 'Home Appliances, Central Mall',
      to: 'Sector 22, Villa 12',
      distance: 8.5,
      duration: 32,
      avgSpeed: 24,
      earnings: '₹750',
      rating: 5,
      customerName: 'Amit Patel'
    },
    {
      id: 'RT-2888',
      date: new Date('2025-12-04T10:20:00'),
      from: 'TV Store, Market Road',
      to: 'Apartment Complex, Ring Road',
      distance: 3.5,
      duration: 15,
      avgSpeed: 30,
      earnings: '₹400',
      rating: 4,
      customerName: 'Sneha Gupta'
    },
  ];

  // Calculate statistics
  const totalDistance = routes.reduce((sum, route) => sum + route.distance, 0);
  const totalEarnings = routes.reduce((sum, route) => sum + parseInt(route.earnings.replace('₹', '')), 0);
  const avgRating = routes.reduce((sum, route) => sum + route.rating, 0) / routes.length;

  return (
    <div className="fixed inset-0 bg-gray-50 z-50 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-6 shadow-lg"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-white">Route History</h2>
          <button
            onClick={onClose}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <Navigation className="w-6 h-6 mx-auto mb-1 text-white/80" />
            <p className="text-xl text-white">{totalDistance.toFixed(1)}</p>
            <p className="text-xs text-white/70">Total km</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <TrendingUp className="w-6 h-6 mx-auto mb-1 text-white/80" />
            <p className="text-xl text-white">₹{totalEarnings}</p>
            <p className="text-xs text-white/70">Earnings</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <Star className="w-6 h-6 mx-auto mb-1 text-white/80" />
            <p className="text-xl text-white">{avgRating.toFixed(1)}</p>
            <p className="text-xs text-white/70">Avg Rating</p>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="px-4 py-4 bg-white border-b border-gray-200">
        <div className="flex gap-2 mb-3 overflow-x-auto">
          {(['all', 'today', 'week', 'month'] as const).map((f) => (
            <motion.button
              key={f}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                filter === f
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </motion.button>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search routes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-100 border-0 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Route List */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-4">
          {routes.map((route, index) => (
            <motion.div
              key={route.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              {/* Route Header */}
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 px-4 py-3 border-b border-indigo-100">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-gray-900">{route.id}</p>
                    <p className="text-sm text-gray-600">{route.customerName}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-gray-900">{route.rating}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>{route.date.toLocaleDateString()}</span>
                  <Clock className="w-4 h-4 ml-2" />
                  <span>{route.date.toLocaleTimeString()}</span>
                </div>
              </div>

              {/* Route Details */}
              <div className="p-4">
                {/* Locations */}
                <div className="space-y-3 mb-4">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">From</p>
                      <p className="text-sm text-gray-900">{route.from}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Navigation className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">To</p>
                      <p className="text-sm text-gray-900">{route.to}</p>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-2 pt-3 border-t border-gray-100">
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-1">Distance</p>
                    <p className="text-sm text-gray-900">{route.distance} km</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-1">Duration</p>
                    <p className="text-sm text-gray-900">{route.duration} min</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-1">Avg Speed</p>
                    <p className="text-sm text-gray-900">{route.avgSpeed} km/h</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-1">Earned</p>
                    <p className="text-sm text-green-600">{route.earnings}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="px-4 pb-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-200 transition-colors"
                >
                  View Route Map
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Export Button */}
      <div className="bg-white border-t border-gray-200 p-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg"
        >
          <Download className="w-5 h-5" />
          <span>Export History (CSV)</span>
        </motion.button>
      </div>
    </div>
  );
}
