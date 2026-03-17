import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users, Truck, Package, DollarSign, TrendingUp, Clock,
  CheckCircle, XCircle, User, Phone, Mail, MapPin, Calendar,
  Search, Filter, MoreVertical, Eye, Trash2, Bell, Settings, LogOut
} from 'lucide-react';
import { adminApi } from '../utils/api';
import { AdminBottomNav } from './AdminBottomNav';
import { AdminProfile } from './AdminProfile';
import { console } from 'inspector';

interface AdminDashboardProps {
  user: any;
  onLogout: () => void;
}

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'customers' | 'drivers' | 'profile'>('overview');
  const [stats, setStats] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [drivers, setDrivers] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
    // console.log(loadData());
    const interval = setInterval(loadData, 15000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    
    // Load statistics
    const statsResult = await adminApi.getStats();
    if (statsResult.success) {
      setStats(statsResult.data.stats);
    }

    // Load all orders
    const ordersResult = await adminApi.getAllOrders();
    if (ordersResult.success) {
      setOrders(ordersResult.data.orders);
    }

    // Load customers
    const customersResult = await adminApi.getUsersByRole('customer');
    if (customersResult.success) {
      setCustomers(customersResult.data.users);
    }

    // Load drivers
    const driversResult = await adminApi.getUsersByRole('driver');
    if (driversResult.success) {
      setDrivers(driversResult.data.users);
    }

    setIsLoading(false);
  };

  const handleDeleteUser = async (userId: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      const result = await adminApi.deleteUser(userId);
      if (result.success) {
        await loadData();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-600 px-6 py-6 shadow-lg sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-white mb-1">Admin Dashboard</h1>
            <p className="text-white/80 text-sm">Manage your delivery platform</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 bg-white/20 backdrop-blur-sm rounded-xl">
              <Bell className="w-5 h-5 text-white" />
            </button>
            <button className="p-2 bg-white/20 backdrop-blur-sm rounded-xl">
              <Settings className="w-5 h-5 text-white" />
            </button>
            <button 
              onClick={onLogout}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-xl"
            >
              <LogOut className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        {stats && (
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
              <p className="text-white/80 text-xs mb-1">Total Orders</p>
              <p className="text-white text-xl">{stats.totalOrders}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
              <p className="text-white/80 text-xs mb-1">Revenue</p>
              <p className="text-white text-xl">₹{stats.totalRevenue.toLocaleString()}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
              <p className="text-white/80 text-xs mb-1">Customers</p>
              <p className="text-white text-xl">{stats.totalCustomers}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
              <p className="text-white/80 text-xs mb-1">Drivers</p>
              <p className="text-white text-xl">{stats.totalDrivers}</p>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="px-6 py-6">
        {/* Tabs */}
        <div className="bg-white rounded-2xl p-2 shadow-md mb-6 grid grid-cols-4 gap-2">
          {[
            { id: 'overview', label: 'Overview', icon: TrendingUp },
            { id: 'orders', label: 'Orders', icon: Package },
            { id: 'customers', label: 'Customers', icon: Users },
            { id: 'drivers', label: 'Drivers', icon: Truck },
            { id: 'profile', label: 'Profile', icon: User },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-2 rounded-xl transition-all flex flex-col items-center gap-1 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-md'
                    : 'text-gray-600'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && stats && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <StatCard
                icon={Package}
                title="Total Orders"
                value={stats.totalOrders}
                color="from-blue-500 to-blue-600"
              />
              <StatCard
                icon={CheckCircle}
                title="Completed"
                value={stats.completedOrders}
                color="from-green-500 to-green-600"
              />
              <StatCard
                icon={Clock}
                title="Active Orders"
                value={stats.activeOrders}
                color="from-orange-500 to-orange-600"
              />
              <StatCard
                icon={XCircle}
                title="Pending"
                value={stats.pendingOrders}
                color="from-purple-500 to-purple-600"
              />
              <StatCard
                icon={DollarSign}
                title="Total Revenue"
                value={`₹${stats.totalRevenue.toLocaleString()}`}
                color="from-green-500 to-teal-600"
              />
              <StatCard
                icon={Users}
                title="Total Users"
                value={stats.totalCustomers + stats.totalDrivers}
                color="from-pink-500 to-pink-600"
              />
            </div>

            {/* Recent Orders */}
            <div>
              <h3 className="text-gray-900 mb-4">Recent Orders</h3>
              <div className="space-y-3">
                {orders.slice(0, 5).map((order) => (
                  <OrderRow key={order.id} order={order} onView={setSelectedOrder} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search orders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
              <button className="p-3 bg-white border border-gray-200 rounded-xl">
                <Filter className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="space-y-3">
              {orders
                .filter(order => 
                  order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  order.customer.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((order) => (
                  <OrderRow key={order.id} order={order} onView={setSelectedOrder} />
                ))}
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === 'customers' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search customers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-3">
              {customers
                .filter(customer => 
                  customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  customer.email.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((customer, index) => (
                  <UserCard 
                    key={customer.id} 
                    user={customer} 
                    index={index} 
                    onDelete={handleDeleteUser}
                  />
                ))}
            </div>
          </div>
        )}

        {/* Drivers Tab */}
        {activeTab === 'drivers' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search drivers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-3">
              {drivers
                .filter(driver => 
                  driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  driver.email.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((driver, index) => (
                  <DriverCard 
                    key={driver.id} 
                    driver={driver} 
                    index={index}
                    onDelete={handleDeleteUser}
                  />
                ))}
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <AdminProfile user={user} onLogout={onLogout} />
        )}
      </div>

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <OrderDetailsModal
            order={selectedOrder}
            onClose={() => setSelectedOrder(null)}
          />
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <AdminBottomNav activeTab={activeTab} onNavigate={setActiveTab} />
    </div>
  );
}

// Stat Card Component
function StatCard({ icon: Icon, title, value, color }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`bg-gradient-to-br ${color} rounded-2xl p-4 shadow-md`}
    >
      <Icon className="w-8 h-8 text-white mb-2" />
      <p className="text-white/80 text-sm mb-1">{title}</p>
      <p className="text-white text-2xl">{value}</p>
    </motion.div>
  );
}

// Order Row Component
function OrderRow({ order, onView }: any) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'assigned': return 'bg-blue-100 text-blue-700';
      case 'pickup': return 'bg-purple-100 text-purple-700';
      case 'in-transit': return 'bg-orange-100 text-orange-700';
      case 'delivered': return 'bg-green-100 text-green-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-4 shadow-md"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-gray-900 mb-1">{order.id}</p>
          <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
            {order.status.toUpperCase()}
          </span>
        </div>
        <div className="text-right">
          <p className="text-gray-900 text-lg">{order.amount}</p>
          <p className="text-gray-500 text-xs mt-1">
            {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center gap-2 text-sm">
          <User className="w-4 h-4 text-gray-400" />
          <span className="text-gray-700">{order.customer}</span>
        </div>
        {order.driverName && (
          <div className="flex items-center gap-2 text-sm">
            <Truck className="w-4 h-4 text-gray-400" />
            <span className="text-gray-700">{order.driverName}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>{order.from}</span>
          <span>→</span>
          <span>{order.to}</span>
        </div>
      </div>

      <button
        onClick={() => onView(order)}
        className="w-full py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-gray-700 transition-colors flex items-center justify-center gap-2"
      >
        <Eye className="w-4 h-4" />
        View Details
      </button>
    </motion.div>
  );
}

// User Card Component
function UserCard({ user, index, onDelete }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-2xl p-4 shadow-md"
    >
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white text-xl">{user.name.charAt(0)}</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-gray-900 mb-1">{user.name}</p>
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
            <Mail className="w-3 h-3" />
            <span className="truncate">{user.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Phone className="w-3 h-3" />
            <span>{user.phone}</span>
          </div>
        </div>
        <button
          onClick={() => onDelete(user.id)}
          className="p-2 hover:bg-red-50 rounded-xl text-red-600 transition-colors"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 gap-2 text-center">
        <div>
          <p className="text-gray-600 text-xs">Total Orders</p>
          <p className="text-gray-900">{user.totalOrders || 0}</p>
        </div>
        <div>
          <p className="text-gray-600 text-xs">Joined</p>
          <p className="text-gray-900 text-sm">{new Date(user.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
    </motion.div>
  );
}

// Driver Card Component
function DriverCard({ driver, index, onDelete }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white rounded-2xl p-4 shadow-md"
    >
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white text-xl">{driver.name.charAt(0)}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="text-gray-900">{driver.name}</p>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              driver.status === 'online' 
                ? 'bg-green-100 text-green-700' 
                : 'bg-gray-100 text-gray-700'
            }`}>
              {driver.status || 'offline'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
            <Mail className="w-3 h-3" />
            <span className="truncate">{driver.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Phone className="w-3 h-3" />
            <span>{driver.phone}</span>
          </div>
        </div>
        <button
          onClick={() => onDelete(driver.id)}
          className="p-2 hover:bg-red-50 rounded-xl text-red-600 transition-colors"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
      <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-gray-600 text-xs">Deliveries</p>
          <p className="text-gray-900">{driver.totalOrders || 0}</p>
        </div>
        <div>
          <p className="text-gray-600 text-xs">Rating</p>
          <p className="text-gray-900">{driver.rating?.toFixed(1) || '5.0'} ⭐</p>
        </div>
        <div>
          <p className="text-gray-600 text-xs">Earnings</p>
          <p className="text-gray-900">₹{driver.earnings?.toLocaleString() || 0}</p>
        </div>
      </div>
    </motion.div>
  );
}

// Order Details Modal
function OrderDetailsModal({ order, onClose }: any) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-3xl">
          <h2 className="text-gray-900">Order Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <XCircle className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-4">
          <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-6 text-white">
            <p className="text-white/80 text-sm mb-2">Order ID</p>
            <p className="text-white text-xl mb-4">{order.id}</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-white/80 text-sm">Amount</p>
                <p className="text-white text-3xl">{order.amount}</p>
              </div>
              <span className="text-white/90 text-sm bg-white/20 px-3 py-1 rounded-lg">
                {order.status}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-gray-900 mb-2">Customer</h3>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-900">{order.customer}</p>
              <p className="text-gray-600 text-sm">{order.customerPhone}</p>
            </div>
          </div>

          {order.driverName && (
            <div>
              <h3 className="text-gray-900 mb-2">Driver</h3>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-gray-900">{order.driverName}</p>
                <p className="text-gray-600 text-sm">{order.driverPhone}</p>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-gray-900 mb-2">Locations</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 bg-green-600 rounded-full" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Pickup</p>
                  <p className="text-gray-900">{order.from}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Delivery</p>
                  <p className="text-gray-900">{order.to}</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-gray-900 mb-2">Items</h3>
            <div className="bg-gray-50 rounded-xl p-4">
              {order.items && order.items.length > 0 ? (
                order.items.map((item: any) => (
                  <div key={item.id} className="flex justify-between py-2">
                    <span className="text-gray-900">{item.name} × {item.quantity}</span>
                  </div>
                ))
              ) : (
                <p className="text-gray-900">{order.item} × {order.quantity}</p>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-gray-900 mb-2">Timeline</h3>
            <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Created</span>
                <span className="text-gray-900">{new Date(order.createdAt).toLocaleString()}</span>
              </div>
              {order.assignedAt && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Assigned</span>
                  <span className="text-gray-900">{new Date(order.assignedAt).toLocaleString()}</span>
                </div>
              )}
              {order.deliveredAt && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivered</span>
                  <span className="text-gray-900">{new Date(order.deliveredAt).toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}