import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Wallet, Plus, ArrowUpRight, ArrowDownLeft, 
  Gift, Clock, CheckCircle, X, CreditCard,
  Smartphone, ArrowLeft, TrendingUp, Zap
} from 'lucide-react';

interface WalletScreenProps {
  onBack: () => void;
}

interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

export function WalletScreen({ onBack }: WalletScreenProps) {
  const [balance, setBalance] = useState(1250);
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [amount, setAmount] = useState('');

  const transactions: Transaction[] = [
    {
      id: '1',
      type: 'debit',
      amount: 350,
      description: 'TV Delivery Payment',
      date: 'Jan 28, 2026',
      status: 'completed',
    },
    {
      id: '2',
      type: 'credit',
      amount: 500,
      description: 'Added to wallet',
      date: 'Jan 25, 2026',
      status: 'completed',
    },
    {
      id: '3',
      type: 'credit',
      amount: 100,
      description: 'Referral Bonus',
      date: 'Jan 22, 2026',
      status: 'completed',
    },
    {
      id: '4',
      type: 'debit',
      amount: 450,
      description: 'Refrigerator Delivery',
      date: 'Jan 20, 2026',
      status: 'completed',
    },
    {
      id: '5',
      type: 'credit',
      amount: 1000,
      description: 'Added to wallet',
      date: 'Jan 18, 2026',
      status: 'completed',
    },
    {
      id: '6',
      type: 'debit',
      amount: 550,
      description: 'Sofa Delivery Payment',
      date: 'Jan 15, 2026',
      status: 'completed',
    },
  ];

  const quickAmounts = [500, 1000, 2000, 5000];

  const handleAddMoney = () => {
    const amountNum = parseInt(amount);
    if (amountNum > 0) {
      setBalance(balance + amountNum);
      setShowAddMoney(false);
      setAmount('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 pt-6 pb-32 shadow-lg">
        <div className="flex items-center gap-4 mb-8">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-xl"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </motion.button>
          <div>
            <h1 className="text-white">My Wallet</h1>
            <p className="text-white/80 text-sm">Manage your payments</p>
          </div>
        </div>
      </div>

      {/* Balance Card */}
      <div className="px-6 -mt-24 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-white to-purple-50 rounded-3xl p-6 shadow-2xl border border-purple-100"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Available Balance</p>
                <p className="text-gray-900 text-3xl mt-1">₹{balance.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowAddMoney(true)}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl flex items-center justify-center gap-2 shadow-lg"
          >
            <Plus className="w-5 h-5" />
            <span>Add Money</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Quick Stats */}
      <div className="px-6 mb-6">
        <div className="grid grid-cols-2 gap-3">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-4 shadow-md"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-gray-600 text-xs">Total Added</p>
                <p className="text-gray-900 text-lg">₹1,600</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-4 shadow-md"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-gray-600 text-xs">Total Spent</p>
                <p className="text-gray-900 text-lg">₹1,350</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Transactions */}
      <div className="px-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-gray-900">Recent Transactions</h2>
          <button className="text-purple-600 text-sm">View All</button>
        </div>

        <div className="space-y-3">
          {transactions.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
              className="bg-white rounded-2xl p-4 shadow-sm flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  transaction.type === 'credit' 
                    ? 'bg-green-100' 
                    : 'bg-red-100'
                }`}>
                  {transaction.type === 'credit' ? (
                    <ArrowDownLeft className="w-6 h-6 text-green-600" />
                  ) : (
                    <ArrowUpRight className="w-6 h-6 text-red-600" />
                  )}
                </div>
                <div>
                  <p className="text-gray-900 text-sm mb-1">{transaction.description}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-gray-500 text-xs">{transaction.date}</p>
                    {transaction.status === 'completed' && (
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    )}
                  </div>
                </div>
              </div>
              <div className={`text-right ${
                transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
              }`}>
                <p className="text-lg">
                  {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add Money Modal */}
      {showAddMoney && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowAddMoney(false)}
          className="fixed inset-0 bg-black/50 flex items-end z-50"
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-t-3xl w-full pb-8"
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between rounded-t-3xl">
              <h2 className="text-gray-900">Add Money to Wallet</h2>
              <button
                onClick={() => setShowAddMoney(false)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="px-6 py-6 space-y-6">
              {/* Amount Input */}
              <div>
                <label className="text-sm text-gray-600 mb-2 block">Enter Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">₹</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600 transition-colors text-xl"
                    placeholder="0"
                  />
                </div>
              </div>

              {/* Quick Amounts */}
              <div>
                <label className="text-sm text-gray-600 mb-3 block">Quick Add</label>
                <div className="grid grid-cols-4 gap-3">
                  {quickAmounts.map((quickAmount) => (
                    <button
                      key={quickAmount}
                      onClick={() => setAmount(quickAmount.toString())}
                      className={`py-3 rounded-xl border-2 transition-all ${
                        amount === quickAmount.toString()
                          ? 'border-purple-600 bg-purple-50 text-purple-600'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-purple-300'
                      }`}
                    >
                      ₹{quickAmount}
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <label className="text-sm text-gray-600 mb-3 block">Payment Method</label>
                <div className="space-y-3">
                  <button className="w-full p-4 bg-white border-2 border-purple-600 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                        <Smartphone className="w-6 h-6 text-purple-600" />
                      </div>
                      <div className="text-left">
                        <p className="text-gray-900 text-sm">UPI</p>
                        <p className="text-gray-500 text-xs">GPay, PhonePe, Paytm</p>
                      </div>
                    </div>
                    <CheckCircle className="w-6 h-6 text-purple-600" />
                  </button>

                  <button className="w-full p-4 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-between hover:border-purple-300 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-gray-600" />
                      </div>
                      <div className="text-left">
                        <p className="text-gray-900 text-sm">Card</p>
                        <p className="text-gray-500 text-xs">Credit/Debit Card</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Add Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddMoney}
                disabled={!amount || parseInt(amount) <= 0}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="w-5 h-5" />
                <span>Add ₹{amount || '0'} to Wallet</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
