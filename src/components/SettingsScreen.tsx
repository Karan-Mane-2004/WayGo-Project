import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, Bell, Moon, Globe, Lock, 
  Smartphone, Volume2, MapPin, CreditCard,
  Download, Share2, Info, ChevronRight, Check
} from 'lucide-react';

interface SettingsScreenProps {
  onBack: () => void;
}

export function SettingsScreen({ onBack }: SettingsScreenProps) {
  const [notifications, setNotifications] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promotions, setPromotions] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [locationAccess, setLocationAccess] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const settingsSections = [
    {
      title: 'Notifications',
      items: [
        {
          id: 'all-notifications',
          icon: Bell,
          label: 'Push Notifications',
          description: 'Receive notifications about orders',
          type: 'toggle',
          value: notifications,
          onChange: setNotifications,
          color: 'text-blue-600',
          bg: 'bg-blue-50',
        },
        {
          id: 'order-updates',
          icon: Smartphone,
          label: 'Order Updates',
          description: 'Get notified about order status',
          type: 'toggle',
          value: orderUpdates,
          onChange: setOrderUpdates,
          color: 'text-purple-600',
          bg: 'bg-purple-50',
        },
        {
          id: 'promotions',
          icon: Bell,
          label: 'Promotions & Offers',
          description: 'Receive special offers and deals',
          type: 'toggle',
          value: promotions,
          onChange: setPromotions,
          color: 'text-pink-600',
          bg: 'bg-pink-50',
        },
        {
          id: 'sound',
          icon: Volume2,
          label: 'Sound',
          description: 'Notification sounds',
          type: 'toggle',
          value: soundEnabled,
          onChange: setSoundEnabled,
          color: 'text-orange-600',
          bg: 'bg-orange-50',
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          id: 'dark-mode',
          icon: Moon,
          label: 'Dark Mode',
          description: 'Switch to dark theme',
          type: 'toggle',
          value: darkMode,
          onChange: setDarkMode,
          color: 'text-indigo-600',
          bg: 'bg-indigo-50',
        },
        {
          id: 'language',
          icon: Globe,
          label: 'Language',
          description: 'English (US)',
          type: 'link',
          color: 'text-green-600',
          bg: 'bg-green-50',
        },
        {
          id: 'location',
          icon: MapPin,
          label: 'Location Services',
          description: 'Allow access for better experience',
          type: 'toggle',
          value: locationAccess,
          onChange: setLocationAccess,
          color: 'text-red-600',
          bg: 'bg-red-50',
        },
      ],
    },
    {
      title: 'Security & Privacy',
      items: [
        {
          id: 'password',
          icon: Lock,
          label: 'Change Password',
          description: 'Update your password',
          type: 'link',
          color: 'text-gray-600',
          bg: 'bg-gray-50',
        },
        {
          id: 'payment-methods',
          icon: CreditCard,
          label: 'Payment Methods',
          description: 'Manage saved payment methods',
          type: 'link',
          color: 'text-blue-600',
          bg: 'bg-blue-50',
        },
      ],
    },
    {
      title: 'App',
      items: [
        {
          id: 'cache',
          icon: Download,
          label: 'Clear Cache',
          description: 'Free up storage space',
          type: 'link',
          color: 'text-orange-600',
          bg: 'bg-orange-50',
        },
        {
          id: 'share',
          icon: Share2,
          label: 'Share App',
          description: 'Invite friends to join',
          type: 'link',
          color: 'text-purple-600',
          bg: 'bg-purple-50',
        },
        {
          id: 'about',
          icon: Info,
          label: 'About',
          description: 'Version 1.0.0',
          type: 'link',
          color: 'text-teal-600',
          bg: 'bg-teal-50',
        },
      ],
    },
  ];

  const handleAction = (itemId: string) => {
    switch (itemId) {
      case 'cache':
        alert('Cache cleared successfully!');
        break;
      case 'share':
        if (navigator.share) {
          navigator.share({
            title: 'DeliverEase',
            text: 'Check out this amazing delivery app!',
            url: window.location.href,
          });
        }
        break;
      case 'about':
        alert('DeliverEase v1.0.0\n\nYour trusted delivery partner for large items.');
        break;
      default:
        console.log('Action:', itemId);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-6 shadow-lg sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-xl"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </motion.button>
          <div>
            <h1 className="text-white">Settings</h1>
            <p className="text-white/80 text-sm">Manage your preferences</p>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="px-6 py-6 space-y-6">
        {settingsSections.map((section, sectionIndex) => (
          <div key={section.title}>
            <h3 className="text-gray-600 text-sm mb-3 px-2">{section.title}</h3>
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              {section.items.map((item, itemIndex) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: sectionIndex * 0.1 + itemIndex * 0.05 }}
                  className={`p-4 flex items-center gap-4 ${
                    itemIndex !== section.items.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  {/* Icon */}
                  <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-900 text-sm mb-1">{item.label}</p>
                    <p className="text-gray-500 text-xs">{item.description}</p>
                  </div>

                  {/* Action */}
                  {item.type === 'toggle' && item.value !== undefined && item.onChange ? (
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => item.onChange(!item.value)}
                      className={`relative w-12 h-7 rounded-full transition-colors ${
                        item.value ? 'bg-purple-600' : 'bg-gray-200'
                      }`}
                    >
                      <motion.div
                        animate={{
                          x: item.value ? 20 : 2,
                        }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md flex items-center justify-center"
                      >
                        {item.value && <Check className="w-3 h-3 text-purple-600" />}
                      </motion.div>
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleAction(item.id)}
                      className="p-2"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </motion.button>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        ))}

        {/* Data & Storage Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-5"
        >
          <h3 className="text-gray-900 text-sm mb-3">Data & Storage</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Cache Size</span>
              <span className="text-gray-900">12.5 MB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Downloads</span>
              <span className="text-gray-900">8.2 MB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total</span>
              <span className="text-purple-600">20.7 MB</span>
            </div>
          </div>
        </motion.div>

        {/* App Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center space-y-2"
        >
          <p className="text-gray-500 text-sm">DeliverEase</p>
          <p className="text-gray-400 text-xs">Version 1.0.0</p>
          <p className="text-gray-400 text-xs">© 2026 All rights reserved</p>
        </motion.div>
      </div>
    </div>
  );
}
