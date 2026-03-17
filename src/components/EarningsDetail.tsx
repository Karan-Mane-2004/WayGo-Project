import { motion } from 'motion/react';
import { DollarSign, TrendingUp, Calendar, Download, X, Wallet, CreditCard } from 'lucide-react';

interface EarningsDetailProps {
  onClose: () => void;
}

export function EarningsDetail({ onClose }: EarningsDetailProps) {
  const earningsData = {
    today: 2450,
    week: 15240,
    month: 62800,
    total: 284500,
  };

  const recentEarnings = [
    { id: '#D2891', amount: 450, date: 'Today, 2:30 PM', status: 'Completed' },
    { id: '#D2890', amount: 650, date: 'Today, 11:45 AM', status: 'Completed' },
    { id: '#D2889', amount: 350, date: 'Today, 9:20 AM', status: 'Completed' },
    { id: '#D2888', amount: 550, date: 'Yesterday, 5:30 PM', status: 'Completed' },
    { id: '#D2887', amount: 400, date: 'Yesterday, 3:15 PM', status: 'Completed' },
  ];

  const weeklyData = [
    { day: 'Mon', amount: 2100 },
    { day: 'Tue', amount: 2400 },
    { day: 'Wed', amount: 1800 },
    { day: 'Thu', amount: 2650 },
    { day: 'Fri', amount: 2850 },
    { day: 'Sat', amount: 1890 },
    { day: 'Sun', amount: 1550 },
  ];

  const maxAmount = Math.max(...weeklyData.map(d => d.amount));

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
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <DollarSign className="w-10 h-10" />
            </motion.div>
            <h2 className="text-white text-2xl mb-2">Total Earnings</h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl mb-4"
            >
              ₹{earningsData.total.toLocaleString()}
            </motion.p>
            <div className="flex items-center justify-center gap-2 text-white/90">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">+12% from last month</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4 text-center"
            >
              <p className="text-2xl text-blue-600 mb-1">₹{earningsData.today}</p>
              <p className="text-xs text-gray-600">Today</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-4 text-center"
            >
              <p className="text-2xl text-purple-600 mb-1">₹{earningsData.week.toLocaleString()}</p>
              <p className="text-xs text-gray-600">This Week</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-4 text-center"
            >
              <p className="text-2xl text-orange-600 mb-1">₹{earningsData.month.toLocaleString()}</p>
              <p className="text-xs text-gray-600">This Month</p>
            </motion.div>
          </div>

          {/* Weekly Chart */}
          <div className="bg-gray-50 rounded-2xl p-5">
            <h3 className="text-gray-900 mb-4">This Week</h3>
            <div className="flex items-end justify-between gap-2 h-32">
              {weeklyData.map((day, index) => (
                <motion.div
                  key={day.day}
                  initial={{ height: 0 }}
                  animate={{ height: `${(day.amount / maxAmount) * 100}%` }}
                  transition={{ delay: index * 0.1, type: 'spring' }}
                  className="flex-1 bg-gradient-to-t from-green-500 to-emerald-400 rounded-t-lg relative group"
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    ₹{day.amount}
                  </div>
                  <p className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-600 whitespace-nowrap">
                    {day.day}
                  </p>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 pt-4 border-t border-gray-200 flex justify-between items-center">
              <span className="text-sm text-gray-600">Average per day</span>
              <span className="text-green-600">₹{Math.round(earningsData.week / 7)}</span>
            </div>
          </div>

          {/* Recent Earnings */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-900">Recent Earnings</h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 text-green-600 text-sm"
              >
                <Download className="w-4 h-4" />
                <span>Export</span>
              </motion.button>
            </div>
            <div className="space-y-3">
              {recentEarnings.map((earning, index) => (
                <motion.div
                  key={earning.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Wallet className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-gray-900">{earning.id}</p>
                      <p className="text-xs text-gray-500">{earning.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-green-600">+₹{earning.amount}</p>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                      {earning.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Withdrawal Options */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5">
            <h3 className="text-gray-900 mb-4">Withdraw Earnings</h3>
            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white rounded-xl p-4 flex items-center justify-between border-2 border-purple-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-gray-900 text-sm">Bank Account</p>
                    <p className="text-xs text-gray-500">Instant transfer</p>
                  </div>
                </div>
                <span className="text-purple-600">→</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white rounded-xl p-4 flex items-center justify-between border-2 border-blue-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-gray-900 text-sm">Digital Wallet</p>
                    <p className="text-xs text-gray-500">UPI/Paytm</p>
                  </div>
                </div>
                <span className="text-blue-600">→</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
