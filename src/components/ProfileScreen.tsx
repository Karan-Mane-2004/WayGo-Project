import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, MapPin, Wallet, HelpCircle, Settings, 
  LogOut, ChevronRight, Star, Phone, Mail,
  Edit2, Bell, Shield, FileText, Award, Gift
} from 'lucide-react';

interface ProfileScreenProps {
  onNavigate: (screen: string) => void;
  onLogout: () => void;
  userName: string;
  userEmail: string;
  userPhone: string;
  defaultAddress?: string;
  onUpdateProfile?: (data: { name?: string; phone?: string; address?: string }) => void;
  onUpdateAddresses?: (addresses: any[]) => void;
}

export function ProfileScreen({ 
  onNavigate, 
  onLogout, 
  userName = "Rajesh Kumar",
  userEmail = "rajesh.kumar@email.com",
  userPhone = "+91 98765 43210",
  defaultAddress,
  onUpdateProfile,
  onUpdateAddresses
}: ProfileScreenProps) {
  const [rating] = useState(4.8);
  const [totalOrders] = useState(24);
  const [walletBalance] = useState(1250);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editFormData, setEditFormData] = useState({
    name: userName,
    phone: userPhone,
  });

  const menuSections = [
    {
      title: 'Account',
      items: [
        { id: 'edit-profile', icon: Edit2, label: 'Edit Profile', color: 'text-blue-600', bg: 'bg-blue-50' },
        { id: 'addresses', icon: MapPin, label: 'Saved Addresses', color: 'text-green-600', bg: 'bg-green-50' },
        { id: 'wallet', icon: Wallet, label: 'My Wallet', color: 'text-purple-600', bg: 'bg-purple-50', badge: `₹${walletBalance}` },
      ],
    },
    {
      title: 'Orders & Offers',
      items: [
        { id: 'orders', icon: Award, label: 'My Orders', color: 'text-orange-600', bg: 'bg-orange-50', badge: totalOrders.toString() },
        { id: 'offers', icon: Gift, label: 'Offers & Rewards', color: 'text-pink-600', bg: 'bg-pink-50', badge: '3' },
      ],
    },
    {
      title: 'Support',
      items: [
        { id: 'help', icon: HelpCircle, label: 'Help & Support', color: 'text-blue-600', bg: 'bg-blue-50' },
        { id: 'settings', icon: Settings, label: 'Settings', color: 'text-gray-600', bg: 'bg-gray-50' },
        { id: 'notifications', icon: Bell, label: 'Notifications', color: 'text-yellow-600', bg: 'bg-yellow-50' },
        { id: 'privacy', icon: Shield, label: 'Privacy Policy', color: 'text-indigo-600', bg: 'bg-indigo-50' },
        { id: 'terms', icon: FileText, label: 'Terms & Conditions', color: 'text-teal-600', bg: 'bg-teal-50' },
      ],
    },
  ];

  const handleMenuClick = (itemId: string) => {
    if (itemId === 'edit-profile') {
      setShowEditProfile(true);
    } else if (itemId === 'addresses') {
      onNavigate('address');
    } else if (itemId === 'wallet') {
      onNavigate('wallet');
    } else if (itemId === 'help') {
      onNavigate('help');
    } else if (itemId === 'orders') {
      onNavigate('orders');
    } else if (itemId === 'offers') {
      onNavigate('offers');
    } else if (itemId === 'settings') {
      onNavigate('settings');
    } else if (itemId === 'notifications') {
      onNavigate('notifications');
    }
  };

  const handleSaveProfile = () => {
    if (onUpdateProfile) {
      onUpdateProfile({
        name: editFormData.name,
        phone: editFormData.phone,
      });
    }
    setShowEditProfile(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 pt-6 pb-20 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-white">My Profile</h1>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-xl"
          >
            <Settings className="w-5 h-5 text-white" />
          </motion.button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="px-6 -mt-16 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 shadow-2xl"
        >
          {/* Avatar and Info */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-white" />
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-gray-100"
              >
                <Edit2 className="w-3.5 h-3.5 text-purple-600" />
              </motion.button>
            </div>
            <div className="flex-1">
              <h2 className="text-gray-900 mb-1">{userName}</h2>
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-gray-700 text-sm">{rating} Rating</span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-600 text-sm">{totalOrders} Orders</span>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-3 pt-4 border-t">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Phone className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-sm text-gray-900">{userPhone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Mail className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm text-gray-900">{userEmail}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Menu Sections */}
      <div className="px-6 space-y-6">
        {menuSections.map((section, sectionIndex) => (
          <div key={section.title}>
            <h3 className="text-gray-600 text-sm mb-3 px-2">{section.title}</h3>
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              {section.items.map((item, itemIndex) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: sectionIndex * 0.1 + itemIndex * 0.05 }}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleMenuClick(item.id)}
                  className={`w-full p-4 flex items-center gap-4 ${
                    itemIndex !== section.items.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center`}>
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-gray-900">{item.label}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.badge && (
                      <span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        ))}

        {/* Logout Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onLogout}
          className="w-full bg-white rounded-2xl p-4 shadow-md flex items-center justify-center gap-3 text-red-600"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </motion.button>

        {/* App Version */}
        <p className="text-center text-gray-400 text-sm pb-4">
          Version 1.0.0
        </p>
      </div>

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 shadow-2xl w-96">
            <h2 className="text-gray-900 text-lg font-medium mb-4">Edit Profile</h2>
            <div className="space-y-4">
              <div>
                <label className="text-gray-700 text-sm block mb-1">Name</label>
                <input
                  type="text"
                  value={editFormData.name}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-gray-700 text-sm block mb-1">Phone</label>
                <input
                  type="text"
                  value={editFormData.phone}
                  onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <button
                onClick={handleSaveProfile}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Save
              </button>
              <button
                onClick={() => setShowEditProfile(false)}
                className="ml-2 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}