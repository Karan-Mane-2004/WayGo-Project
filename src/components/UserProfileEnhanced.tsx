import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Edit2, Save, X, Bell, Shield, CreditCard, Heart } from 'lucide-react';
import { useState } from 'react';

interface UserProfileEnhancedProps {
  onClose: () => void;
}

export function UserProfileEnhanced({ onClose }: UserProfileEnhancedProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john.doe@example.com');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [address, setAddress] = useState('123 MG Road, Bangalore');

  const handleSave = () => {
    setIsEditing(false);
    // In real app, would save to backend
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 50 }}
        className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex flex-col items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4"
            >
              <User className="w-12 h-12 text-purple-600" />
            </motion.div>
            <h2 className="text-white text-2xl mb-1">{name}</h2>
            <p className="text-white/80 text-sm">Premium Member</p>
            <div className="flex gap-2 mt-4">
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                12 Orders
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                ⭐ 4.9
              </div>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="p-6 space-y-4">
          {/* Edit Button */}
          <div className="flex justify-end">
            {!isEditing ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl"
              >
                <Edit2 className="w-4 h-4" />
                <span>Edit Profile</span>
              </motion.button>
            ) : (
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-xl"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSave}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl"
                >
                  <Save className="w-4 h-4" />
                  <span>Save</span>
                </motion.button>
              </div>
            )}
          </div>

          {/* Personal Information */}
          <div className="space-y-3">
            <h3 className="text-gray-900 mb-3">Personal Information</h3>
            
            {/* Name */}
            <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Full Name</p>
                {isEditing ? (
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  />
                ) : (
                  <p className="text-gray-900">{name}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Email</p>
                {isEditing ? (
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  />
                ) : (
                  <p className="text-gray-900">{email}</p>
                )}
              </div>
            </div>

            {/* Phone */}
            <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Phone</p>
                {isEditing ? (
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  />
                ) : (
                  <p className="text-gray-900">{phone}</p>
                )}
              </div>
            </div>

            {/* Address */}
            <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Address</p>
                {isEditing ? (
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  />
                ) : (
                  <p className="text-gray-900">{address}</p>
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-3 pt-4 border-t border-gray-200">
            <h3 className="text-gray-900 mb-3">Settings</h3>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-blue-600" />
                <div className="text-left">
                  <p className="text-gray-900 text-sm">Notifications</p>
                  <p className="text-xs text-gray-500">Manage your alerts</p>
                </div>
              </div>
              <span className="text-blue-600">→</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-purple-600" />
                <div className="text-left">
                  <p className="text-gray-900 text-sm">Payment Methods</p>
                  <p className="text-xs text-gray-500">Manage payments</p>
                </div>
              </div>
              <span className="text-purple-600">→</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-green-600" />
                <div className="text-left">
                  <p className="text-gray-900 text-sm">Privacy & Security</p>
                  <p className="text-xs text-gray-500">Manage your data</p>
                </div>
              </div>
              <span className="text-green-600">→</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-pink-50 to-pink-100 rounded-xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-pink-600" />
                <div className="text-left">
                  <p className="text-gray-900 text-sm">Saved Addresses</p>
                  <p className="text-xs text-gray-500">Manage addresses</p>
                </div>
              </div>
              <span className="text-pink-600">→</span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
