import { motion } from 'motion/react';
import { 
  User, Phone, Mail, Shield, Settings, Bell, Lock, 
  Camera, Edit2, ChevronRight, Database, Key, Globe, Users
} from 'lucide-react';

interface AdminProfileProps {
  user: any;
  onLogout: () => void;
}

export function AdminProfile({ user, onLogout }: AdminProfileProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header with Profile Picture */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 px-6 pt-8 pb-20">
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.1 }}
            className="relative mb-4"
          >
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg">
              <span className="text-orange-600 text-4xl">{user.name.charAt(0).toUpperCase()}</span>
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg">
              <Camera className="w-4 h-4 text-orange-600" />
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
            className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2"
          >
            <Shield className="w-4 h-4 text-white" />
            <span className="text-white text-sm">Administrator</span>
          </motion.div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-6 -mt-12 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-4 shadow-md text-center"
          >
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-gray-900 text-lg">245</p>
            <p className="text-gray-500 text-xs">Total Users</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-4 shadow-md text-center"
          >
            <Database className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-gray-900 text-lg">1.2K</p>
            <p className="text-gray-500 text-xs">Orders</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl p-4 shadow-md text-center"
          >
            <Shield className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <p className="text-gray-900 text-lg">100%</p>
            <p className="text-gray-500 text-xs">Secure</p>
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
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-gray-500 text-xs">Role</p>
                <p className="text-gray-900">Administrator</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* System Settings */}
      <div className="px-6 mb-6">
        <h2 className="text-gray-900 mb-4">System Settings</h2>
        <div className="bg-white rounded-2xl shadow-md divide-y divide-gray-100">
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Settings className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-900">General Settings</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <Bell className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-900">Notifications</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Database className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-gray-900">Database Management</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <Lock className="w-5 h-5 text-orange-600" />
              </div>
              <span className="text-gray-900">Security & Privacy</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <Key className="w-5 h-5 text-red-600" />
              </div>
              <span className="text-gray-900">API Keys</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Globe className="w-5 h-5 text-indigo-600" />
              </div>
              <span className="text-gray-900">Regional Settings</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Platform Stats */}
      <div className="px-6 mb-6">
        <h2 className="text-gray-900 mb-4">Platform Overview</h2>
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-6 text-white">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-white/80 text-xs mb-1">Active Orders</p>
              <p className="text-white text-2xl">47</p>
            </div>
            <div>
              <p className="text-white/80 text-xs mb-1">Online Drivers</p>
              <p className="text-white text-2xl">23</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-white/80 text-xs mb-1">Today Revenue</p>
              <p className="text-white text-2xl">₹12.5K</p>
            </div>
            <div>
              <p className="text-white/80 text-xs mb-1">Active Users</p>
              <p className="text-white text-2xl">156</p>
            </div>
          </div>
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
