import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Package, TrendingUp, Clock, CheckCircle, X, User,
  Phone, MapPin, Navigation, Home, DollarSign, Star,
  Menu, Bell, Settings, LogOut, Power, Truck, AlertCircle
} from 'lucide-react';
import { orderApi, userApi } from '../utils/api';
import { DriverBottomNav } from './DriverBottomNav';
import { DriverProfile } from './DriverProfile';
import { DriverEarnings } from './DriverEarnings';

interface Order {
  id: string;
  customer: string;
  customerPhone: string;
  customerEmail?: string;
  customerId: string;
  item: string;
  items?: { id: string; name: string; price: number; quantity: number; }[];
  quantity: number;
  from: string;
  to: string;
  distance: string;
  amount: string;
  status: 'pending' | 'assigned' | 'pickup' | 'in-transit' | 'delivered' | 'cancelled';
  paymentMethod?: string;
  createdAt: string;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
}

interface DriverDashboardProps {
  user: any;
  onLogout: () => void;
}

export function DriverDashboard({ user, onLogout }: DriverDashboardProps) {
  const [activeTab, setActiveTab] = useState<'available' | 'active' | 'history' | 'earnings' | 'profile'>('available');
  const [isOnline, setIsOnline] = useState(false);
  const [availableOrders, setAvailableOrders] = useState<Order[]>([]);
  const [myOrders, setMyOrders] = useState<Order[]>([]);
  const [showOrderDetails, setShowOrderDetails] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [stats, setStats] = useState({
    totalEarnings: user.earnings || 0,
    totalDeliveries: user.totalOrders || 0,
    rating: user.rating || 5.0,
    todayDeliveries: 0,
  });

  useEffect(() => {
    loadOrders();
    // Refresh orders every 10 seconds
    const interval = setInterval(loadOrders, 10000);
    return () => clearInterval(interval);
  }, [user.id, activeTab]);

  const loadOrders = async () => {
    if (activeTab === 'available') {
      const result = await orderApi.getPendingOrders();
      if (result.success && result.data?.orders) {
        setAvailableOrders(result.data.orders);
      }
    } else {
      const result = await orderApi.getDriverOrders(user.id);
      if (result.success && result.data?.orders) {
        setMyOrders(result.data.orders);
        
        // Update stats
        const earnings = result.data.orders
          .filter((o: Order) => o.status === 'delivered')
          .reduce((sum: number, o: Order) => sum + parseFloat(o.amount.replace('₹', '').replace(',', '')), 0);
        
        setStats(prev => ({
          ...prev,
          totalEarnings: earnings,
          totalDeliveries: result.data.orders.filter((o: Order) => o.status === 'delivered').length,
        }));
      }
    }
  };

  const toggleOnlineStatus = async () => {
    const newStatus = isOnline ? 'offline' : 'online';
    const result = await userApi.updateDriverStatus(user.id, newStatus);
    
    if (result.success) {
      setIsOnline(!isOnline);
    }
  };

  const handleAcceptOrder = async (order: Order) => {
    setIsLoading(true);
    const result = await orderApi.acceptOrder(order.id, user.id, user.name, user.phone);
    
    if (result.success) {
      console.log('Order accepted:', order.id);
      await loadOrders();
      setShowOrderDetails(null);
      setActiveTab('active');
    }
    setIsLoading(false);
  };

  const handleUpdateStatus = async (orderId: string, status: string) => {
    setIsLoading(true);
    const result = await orderApi.updateStatus(orderId, status, user.id);
    
    if (result.success) {
      console.log('Order status updated:', orderId, status);
      await loadOrders();
      setShowOrderDetails(null);
    }
    setIsLoading(false);
  };

  const getActiveOrders = () => myOrders.filter(o => ['assigned', 'pickup', 'in-transit'].includes(o.status));
  const getCompletedOrders = () => myOrders.filter(o => o.status === 'delivered');

  // Render profile screen
  if (activeTab === 'profile') {
    return (
      <>
        <DriverProfile user={user} onLogout={onLogout} />
        <DriverBottomNav activeTab={activeTab} onNavigate={setActiveTab} />
      </>
    );
  }

  // Render earnings screen
  if (activeTab === 'earnings') {
    return (
      <>
        <DriverEarnings user={user} />
        <DriverBottomNav activeTab={activeTab} onNavigate={setActiveTab} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 px-6 py-6 shadow-lg sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-white mb-1">Driver Dashboard</h1>
            <p className="text-white/80 text-sm">Welcome back, {user.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 bg-white/20 backdrop-blur-sm rounded-xl">
              <Bell className="w-5 h-5 text-white" />
            </button>
            <button 
              onClick={() => setActiveTab('profile')}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center"
            >
              <span className="text-white text-lg">{user.name.charAt(0).toUpperCase()}</span>
            </button>
          </div>
        </div>

        {/* Online/Offline Toggle */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={toggleOnlineStatus}
          className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
            isOnline 
              ? 'bg-white text-green-600' 
              : 'bg-white/20 backdrop-blur-sm text-white border border-white/30'
          }`}
        >
          <Power className="w-5 h-5" />
          <span>{isOnline ? 'Go Offline' : 'Go Online'}</span>
          {isOnline && <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse ml-2" />}
        </motion.button>
      </div>

      {/* Stats Cards */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-4 shadow-md"
          >
            <DollarSign className="w-8 h-8 text-green-600 mb-2" />
            <p className="text-gray-600 text-sm">Total Earnings</p>
            <p className="text-gray-900 text-xl">₹{stats.totalEarnings.toLocaleString()}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-4 shadow-md"
          >
            <Package className="w-8 h-8 text-blue-600 mb-2" />
            <p className="text-gray-600 text-sm">Deliveries</p>
            <p className="text-gray-900 text-xl">{stats.totalDeliveries}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-4 shadow-md"
          >
            <Star className="w-8 h-8 text-yellow-500 mb-2" />
            <p className="text-gray-600 text-sm">Rating</p>
            <p className="text-gray-900 text-xl">{stats.rating.toFixed(1)} ⭐</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-4 shadow-md"
          >
            <CheckCircle className="w-8 h-8 text-purple-600 mb-2" />
            <p className="text-gray-600 text-sm">Active Orders</p>
            <p className="text-gray-900 text-xl">{getActiveOrders().length}</p>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl p-2 shadow-md mb-6 flex gap-2">
          {[
            { id: 'available', label: 'Available', count: availableOrders.length },
            { id: 'active', label: 'Active', count: getActiveOrders().length },
            { id: 'history', label: 'History', count: getCompletedOrders().length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-3 rounded-xl transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-green-500 to-teal-600 text-white shadow-md'
                  : 'text-gray-600'
              }`}
            >
              <span>{tab.label}</span>
              {tab.count > 0 && (
                <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                  activeTab === tab.id ? 'bg-white/20' : 'bg-gray-100'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {activeTab === 'available' && (
            <>
              {!isOnline ? (
                <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 text-center">
                  <AlertCircle className="w-12 h-12 text-orange-500 mx-auto mb-3" />
                  <p className="text-gray-900 mb-2">You're Currently Offline</p>
                  <p className="text-gray-600 text-sm mb-4">
                    Go online to see and accept new delivery orders
                  </p>
                  <button
                    onClick={toggleOnlineStatus}
                    className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors"
                  >
                    Go Online Now
                  </button>
                </div>
              ) : availableOrders.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 text-center">
                  <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">No available orders right now</p>
                  <p className="text-gray-500 text-sm mt-2">New orders will appear here automatically</p>
                </div>
              ) : (
                availableOrders.map((order, index) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    index={index}
                    onViewDetails={setShowOrderDetails}
                    showAcceptButton
                    onAccept={() => handleAcceptOrder(order)}
                  />
                ))
              )}
            </>
          )}

          {activeTab === 'active' && (
            <>
              {getActiveOrders().length === 0 ? (
                <div className="bg-white rounded-2xl p-8 text-center">
                  <Truck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">No active deliveries</p>
                  <p className="text-gray-500 text-sm mt-2">Accept orders from the Available tab</p>
                </div>
              ) : (
                getActiveOrders().map((order, index) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    index={index}
                    onViewDetails={setShowOrderDetails}
                    onUpdateStatus={handleUpdateStatus}
                  />
                ))
              )}
            </>
          )}

          {activeTab === 'history' && (
            <>
              {getCompletedOrders().length === 0 ? (
                <div className="bg-white rounded-2xl p-8 text-center">
                  <CheckCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">No completed deliveries yet</p>
                  <p className="text-gray-500 text-sm mt-2">Your delivery history will appear here</p>
                </div>
              ) : (
                getCompletedOrders().map((order, index) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    index={index}
                    onViewDetails={setShowOrderDetails}
                    isHistory
                  />
                ))
              )}
            </>
          )}
        </div>
      </div>

      {/* Order Details Modal */}
      <AnimatePresence>
        {showOrderDetails && (
          <OrderDetailsModal
            order={showOrderDetails}
            onClose={() => setShowOrderDetails(null)}
            onAccept={() => handleAcceptOrder(showOrderDetails)}
            onUpdateStatus={handleUpdateStatus}
            isLoading={isLoading}
          />
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <DriverBottomNav activeTab={activeTab} onNavigate={setActiveTab} />
    </div>
  );
}

// Order Card Component
function OrderCard({ order, index, onViewDetails, showAcceptButton, onAccept, onUpdateStatus, isHistory }: any) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'assigned': return 'bg-blue-100 text-blue-700';
      case 'pickup': return 'bg-purple-100 text-purple-700';
      case 'in-transit': return 'bg-orange-100 text-orange-700';
      case 'delivered': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getNextStatus = (currentStatus: string) => {
    switch (currentStatus) {
      case 'assigned': return 'pickup';
      case 'pickup': return 'in-transit';
      case 'in-transit': return 'delivered';
      default: return null;
    }
  };

  const getNextActionLabel = (currentStatus: string) => {
    switch (currentStatus) {
      case 'assigned': return 'Mark as Picked Up';
      case 'pickup': return 'Start Delivery';
      case 'in-transit': return 'Mark as Delivered';
      default: return null;
    }
  };

  const nextStatus = getNextStatus(order.status);
  const nextActionLabel = getNextActionLabel(order.status);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-2xl p-4 shadow-md"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-gray-900 mb-1">{order.id}</p>
          <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
            {order.status.replace('-', ' ').toUpperCase()}
          </span>
        </div>
        <p className="text-gray-900 text-xl">{order.amount}</p>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-start gap-2">
          <MapPin className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-gray-600 text-xs">Pickup</p>
            <p className="text-gray-900 text-sm">{order.from}</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Home className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-gray-600 text-xs">Delivery</p>
            <p className="text-gray-900 text-sm">{order.to}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span>{order.distance}</span>
          <span>•</span>
          <span>{order.customer}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onViewDetails(order)}
          className="flex-1 py-2 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
        >
          View Details
        </button>
        
        {showAcceptButton && onAccept && (
          <button
            onClick={onAccept}
            className="flex-1 py-2 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-xl hover:shadow-lg transition-all"
          >
            Accept Order
          </button>
        )}

        {nextStatus && onUpdateStatus && !isHistory && (
          <button
            onClick={() => onUpdateStatus(order.id, nextStatus)}
            className="flex-1 py-2 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-xl hover:shadow-lg transition-all text-sm"
          >
            {nextActionLabel}
          </button>
        )}
      </div>
    </motion.div>
  );
}

// Order Details Modal Component
function OrderDetailsModal({ order, onClose, onAccept, onUpdateStatus, isLoading }: any) {
  const nextStatus = order.status === 'assigned' ? 'pickup' : 
                     order.status === 'pickup' ? 'in-transit' : 
                     order.status === 'in-transit' ? 'delivered' : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-t-3xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-gray-900">Order Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-6">
          {/* Order ID & Amount */}
          <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl p-6 text-white">
            <p className="text-white/80 text-sm mb-2">Order ID</p>
            <p className="text-white text-xl mb-4">{order.id}</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-white/80 text-sm">Payment Amount</p>
                <p className="text-white text-3xl">{order.amount}</p>
              </div>
              <span className="text-white/90 text-sm bg-white/20 px-3 py-1 rounded-lg">
                {order.paymentMethod === 'cash' ? 'Cash on Delivery' : 'Online Payment'}
              </span>
            </div>
          </div>

          {/* Customer Details */}
          <div>
            <h3 className="text-gray-900 mb-3">Customer Details</h3>
            <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">{order.customer.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-gray-900">{order.customer}</p>
                  <p className="text-gray-600 text-sm">{order.customerPhone}</p>
                </div>
              </div>
              <button className="w-full py-3 bg-green-600 text-white rounded-xl flex items-center justify-center gap-2 hover:bg-green-700 transition-colors">
                <Phone className="w-4 h-4" />
                Call Customer
              </button>
            </div>
          </div>

          {/* Delivery Locations */}
          <div>
            <h3 className="text-gray-900 mb-3">Delivery Route</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-3 h-3 bg-green-600 rounded-full" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 text-sm mb-1">Pickup Location</p>
                  <p className="text-gray-900">{order.from}</p>
                </div>
              </div>

              <div className="ml-5 border-l-2 border-dashed border-gray-300 h-6" />

              <div className="flex gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Home className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 text-sm mb-1">Delivery Location</p>
                  <p className="text-gray-900">{order.to}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 text-sm">Distance</span>
                  <span className="text-gray-900">{order.distance}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Items */}
          <div>
            <h3 className="text-gray-900 mb-3">Items to Deliver</h3>
            <div className="bg-gray-50 rounded-2xl p-4 space-y-2">
              {order.items && order.items.length > 0 ? (
                order.items.map((item: any) => (
                  <div key={item.id} className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-gray-900">{item.name}</p>
                      <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-900">{order.item}</p>
                    <p className="text-gray-500 text-sm">Quantity: {order.quantity}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {order.status === 'pending' && onAccept && (
              <button
                onClick={onAccept}
                disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Accepting...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Accept This Order</span>
                  </>
                )}
              </button>
            )}

            {nextStatus && onUpdateStatus && (
              <button
                onClick={() => onUpdateStatus(order.id, nextStatus)}
                disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    {nextStatus === 'pickup' && <Package className="w-5 h-5" />}
                    {nextStatus === 'in-transit' && <Truck className="w-5 h-5" />}
                    {nextStatus === 'delivered' && <CheckCircle className="w-5 h-5" />}
                    <span>
                      {nextStatus === 'pickup' && 'Mark as Picked Up'}
                      {nextStatus === 'in-transit' && 'Start Delivery'}
                      {nextStatus === 'delivered' && 'Mark as Delivered'}
                    </span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}