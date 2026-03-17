import { motion } from 'motion/react';
import { 
  User, Phone, Mail, MapPin, Star, Award, Calendar, 
  Truck, CheckCircle, TrendingUp, Edit2, Camera, ChevronRight,
  Shield, Clock, DollarSign
} from 'lucide-react';

interface DriverProfileProps {
  user: any;
  onLogout: () => void;
}

export function DriverProfile({ user, onLogout }: DriverProfileProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header with Profile Picture */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 px-6 pt-8 pb-20">
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.1 }}
            className="relative mb-4"
          >
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg">
              <span className="text-green-600 text-4xl">{user.name.charAt(0).toUpperCase()}</span>
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg">
              <Camera className="w-4 h-4 text-green-600" />
            </button>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white mb-1"
          >
            {user.name}
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-2 mb-2"
          >
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span className="text-white">{user.rating || 5.0}</span>
            </div>
            <span className="text-white/60">•</span>
            <span className="text-white/90">{user.totalOrders || 0} deliveries</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2"
          >
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-white text-sm">Available</span>
          </motion.div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-6 -mt-12 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-4 shadow-md text-center"
          >
            <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-gray-900 text-lg">₹{user.earnings || 0}</p>
            <p className="text-gray-500 text-xs">Earnings</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl p-4 shadow-md text-center"
          >
            <CheckCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-gray-900 text-lg">{user.totalOrders || 0}</p>
            <p className="text-gray-500 text-xs">Completed</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white rounded-2xl p-4 shadow-md text-center"
          >
            <Award className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <p className="text-gray-900 text-lg">{user.rating || 5.0}</p>
            <p className="text-gray-500 text-xs">Rating</p>
          </motion.div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="px-6 mb-6">
        <h2 className="text-gray-900 mb-4">Personal Information</h2>
        <div className="bg-white rounded-2xl shadow-md divide-y divide-gray-100">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Phone className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-gray-500 text-xs">Phone Number</p>
                <p className="text-gray-900">{user.phone}</p>
              </div>
            </div>
            <Edit2 className="w-4 h-4 text-gray-400" />
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <Mail className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-gray-500 text-xs">Email Address</p>
                <p className="text-gray-900">{user.email}</p>
              </div>
            </div>
            <Edit2 className="w-4 h-4 text-gray-400" />
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Truck className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-gray-500 text-xs">Vehicle Type</p>
                <p className="text-gray-900">{user.vehicleType || 'Auto Rickshaw'}</p>
              </div>
            </div>
            <Edit2 className="w-4 h-4 text-gray-400" />
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-gray-500 text-xs">Member Since</p>
                <p className="text-gray-900">{user.joinedDate || 'March 2026'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Account Settings */}
      <div className="px-6 mb-6">
        <h2 className="text-gray-900 mb-4">Account Settings</h2>
        <div className="bg-white rounded-2xl shadow-md divide-y divide-gray-100">
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-900">Privacy & Security</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-900">Work Hours</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-gray-900">Payment Settings</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-6">
        <button
          onClick={onLogout}
          className="w-full py-4 bg-red-500 text-white rounded-2xl hover:bg-red-600 transition-colors shadow-md"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
