import { motion } from 'motion/react';
import { DollarSign, TrendingUp, Calendar, Download, ChevronRight } from 'lucide-react';

interface DriverEarningsProps {
  user: any;
}

export function DriverEarnings({ user }: DriverEarningsProps) {
  const earnings = {
    today: 450,
    thisWeek: 3200,
    thisMonth: 12500,
    total: user.earnings || 0,
  };

  const transactions = [
    { id: '1', date: 'Today, 2:30 PM', orderId: '#DEL001', amount: 450, type: 'delivery' },
    { id: '2', date: 'Today, 11:15 AM', orderId: '#DEL002', amount: 380, type: 'delivery' },
    { id: '3', date: 'Yesterday, 6:45 PM', orderId: '#DEL003', amount: 520, type: 'delivery' },
    { id: '4', date: 'Yesterday, 3:20 PM', orderId: '#DEL004', amount: 290, type: 'delivery' },
    { id: '5', date: 'Mar 10, 5:30 PM', orderId: '#DEL005', amount: 410, type: 'delivery' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 px-6 pt-8 pb-8">
        <h1 className="text-white mb-6">My Earnings</h1>
        
        {/* Total Earnings Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/20 backdrop-blur-md rounded-3xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/80 text-sm mb-1">Total Earnings</p>
              <p className="text-white text-4xl">₹{earnings.total.toLocaleString()}</p>
            </div>
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <DollarSign className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-white/90">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">+12% from last month</span>
          </div>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="px-6 -mt-4 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-4 shadow-md text-center"
          >
            <p className="text-gray-600 text-xs mb-1">Today</p>
            <p className="text-gray-900 text-xl">₹{earnings.today}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-4 shadow-md text-center"
          >
            <p className="text-gray-600 text-xs mb-1">This Week</p>
            <p className="text-gray-900 text-xl">₹{earnings.thisWeek.toLocaleString()}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-4 shadow-md text-center"
          >
            <p className="text-gray-600 text-xs mb-1">This Month</p>
            <p className="text-gray-900 text-xl">₹{earnings.thisMonth.toLocaleString()}</p>
          </motion.div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mb-6">
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-white rounded-2xl p-4 shadow-md flex flex-col items-center gap-2 hover:bg-gray-50 transition-colors">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-gray-900 text-sm">View Report</span>
          </button>

          <button className="bg-white rounded-2xl p-4 shadow-md flex flex-col items-center gap-2 hover:bg-gray-50 transition-colors">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <Download className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-gray-900 text-sm">Download</span>
          </button>
        </div>
      </div>

      {/* Transaction History */}
      <div className="px-6">
        <h2 className="text-gray-900 mb-4">Recent Transactions</h2>
        <div className="bg-white rounded-2xl shadow-md divide-y divide-gray-100">
          {transactions.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-900 mb-1">{transaction.orderId}</p>
                  <p className="text-gray-500 text-xs">{transaction.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-green-600 text-lg">+₹{transaction.amount}</p>
                <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Withdrawal Section */}
      <div className="px-6 mt-6">
        <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl p-6 text-white">
          <p className="text-white/80 text-sm mb-2">Available to Withdraw</p>
          <p className="text-white text-3xl mb-4">₹{earnings.total.toLocaleString()}</p>
          <button className="w-full py-3 bg-white text-green-600 rounded-xl hover:bg-gray-100 transition-colors">
            Withdraw to Bank
          </button>
        </div>
      </div>
    </div>
  );
}
