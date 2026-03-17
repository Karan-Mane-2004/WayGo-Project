import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, Bell, Package, Gift, Star, 
  TrendingUp, CheckCircle, X, Trash2, Settings
} from 'lucide-react';

interface NotificationsScreenProps {
  onBack: () => void;
}

interface Notification {
  id: string;
  type: 'order' | 'offer' | 'rating' | 'update';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  icon: any;
  color: string;
  bg: string;
}

export function NotificationsScreen({ onBack }: NotificationsScreenProps) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'order',
      title: 'Delivery Completed',
      message: 'Your TV delivery has been completed successfully. Rate your experience!',
      time: '2 hours ago',
      isRead: false,
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
    {
      id: '2',
      type: 'offer',
      title: 'Special Offer for You! 🎉',
      message: 'Get 20% off on your next weekend delivery. Use code WEEKEND20',
      time: '5 hours ago',
      isRead: false,
      icon: Gift,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
    {
      id: '3',
      type: 'order',
      title: 'Driver On The Way',
      message: 'Rajesh is heading to pickup location. Expected arrival in 15 mins.',
      time: '1 day ago',
      isRead: true,
      icon: Package,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      id: '4',
      type: 'update',
      title: 'New Features Available',
      message: 'Check out our new live tracking and route optimization features!',
      time: '2 days ago',
      isRead: true,
      icon: TrendingUp,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
    },
    {
      id: '5',
      type: 'rating',
      title: 'How was your delivery?',
      message: 'Rate your recent delivery experience and help us improve.',
      time: '3 days ago',
      isRead: true,
      icon: Star,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
    },
    {
      id: '6',
      type: 'offer',
      title: 'Referral Bonus Credited',
      message: '₹100 has been added to your wallet for successful referral!',
      time: '4 days ago',
      isRead: true,
      icon: Gift,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
  ]);

  const [selectedFilter, setSelectedFilter] = useState<'all' | 'unread'>('all');

  const filteredNotifications = notifications.filter(notif => 
    selectedFilter === 'all' || !notif.isRead
  );

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, isRead: true } : notif
    ));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, isRead: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-6 shadow-lg sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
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
              <h1 className="text-white">Notifications</h1>
              <p className="text-white/80 text-sm">
                {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
              </p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 bg-white/20 backdrop-blur-sm rounded-xl"
          >
            <Settings className="w-5 h-5 text-white" />
          </motion.button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedFilter('all')}
            className={`flex-1 px-4 py-2 rounded-xl text-sm transition-all ${
              selectedFilter === 'all'
                ? 'bg-white text-purple-600'
                : 'bg-white/20 text-white'
            }`}
          >
            All ({notifications.length})
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedFilter('unread')}
            className={`flex-1 px-4 py-2 rounded-xl text-sm transition-all ${
              selectedFilter === 'unread'
                ? 'bg-white text-purple-600'
                : 'bg-white/20 text-white'
            }`}
          >
            Unread ({unreadCount})
          </motion.button>
        </div>
      </div>

      {/* Quick Actions */}
      {notifications.length > 0 && (
        <div className="px-6 py-4 flex gap-2">
          {unreadCount > 0 && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={markAllAsRead}
              className="flex-1 py-2 bg-white rounded-xl text-sm text-purple-600 shadow-sm flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              Mark all as read
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={clearAll}
            className="flex-1 py-2 bg-white rounded-xl text-sm text-red-600 shadow-sm flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Clear all
          </motion.button>
        </div>
      )}

      {/* Notifications List */}
      <div className="px-6 space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">
              {selectedFilter === 'unread' 
                ? 'No unread notifications' 
                : 'No notifications yet'}
            </p>
          </div>
        ) : (
          filteredNotifications.map((notif, index) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`bg-white rounded-2xl shadow-sm overflow-hidden ${
                !notif.isRead ? 'border-l-4 border-purple-600' : ''
              }`}
            >
              <div className="p-4">
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <div className={`w-12 h-12 ${notif.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <notif.icon className={`w-6 h-6 ${notif.color}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <p className={`text-gray-900 text-sm ${!notif.isRead ? 'font-semibold' : ''}`}>
                        {notif.title}
                      </p>
                      {!notif.isRead && (
                        <div className="w-2 h-2 bg-purple-600 rounded-full flex-shrink-0 ml-2 mt-1"></div>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                      {notif.message}
                    </p>
                    <p className="text-gray-400 text-xs">{notif.time}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-3 pt-3 border-t">
                  {!notif.isRead && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => markAsRead(notif.id)}
                      className="flex-1 py-2 bg-purple-50 text-purple-600 rounded-lg text-sm flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Mark as read
                    </motion.button>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => deleteNotification(notif.id)}
                    className="flex-1 py-2 bg-red-50 text-red-600 rounded-lg text-sm flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
