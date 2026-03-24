import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Package, MapPin, Calendar, DollarSign, Star, 
  ChevronRight, CheckCircle, Truck, Clock, X,
  Phone, Navigation, MessageCircle, ArrowLeft
} from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onBack: () => void;
  onTrackOrder?: (order: any) => void;
  onRateOrder?: (orderId: string, rating: number) => void;
}

interface Order {
  id: string;
  items?: { id: string; name: string; price: number; quantity: number; }[];
  item?: string;
  from: string;
  to: string;
  date: string;
  time: string;
  amount: string;
  status: 'pending' | 'assigned' | 'pickup' | 'delivered' | 'cancelled' | 'in-transit' | 'confirmed';
  rating?: number;
  paymentMethod: string;
  driverName?: string;
  driverPhone?: string;
  orderedDate: string;
}

export function OrderHistory({ orders, onBack, onTrackOrder, onRateOrder }: OrderHistoryProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'delivered' | 'cancelled' | 'in-transit'>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);

  const filteredOrders = orders.filter(order => {
    if (selectedFilter === 'all') return true;
    return order.status === selectedFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-50';
      case 'cancelled': return 'text-red-600 bg-red-50';
      case 'in-transit': return 'text-blue-600 bg-blue-50';
      case 'confirmed': return 'text-purple-600 bg-purple-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return CheckCircle;
      case 'cancelled': return X;
      case 'in-transit': return Truck;
      case 'confirmed': return Clock;
      default: return Package;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-6 shadow-lg sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-xl"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </motion.button>
          <div>
            <h1 className="text-white">Order History</h1>
            <p className="text-white/80 text-sm">{orders.length} total orders</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          {[
          
          { key: 'all', label: 'All Orders' },
            { key: 'delivered', label: 'Delivered' },
            { key: 'cancelled', label: 'Cancelled' },
            { key: 'in-transit', label: 'In Transit' },
          ].map((filter) => (
            <motion.button
              key={filter.key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedFilter(filter.key as any)}
              className={`px-4 py-2 rounded-xl text-sm transition-all ${
                selectedFilter === filter.key
                  ? 'bg-white text-purple-600'
                  : 'bg-white/20 text-white'
              }`}
            >
              {filter.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      <div className="px-6 py-6 space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No orders found</p>
          </div>
        ) : (
          filteredOrders.map((order, index) => {
            const StatusIcon = getStatusIcon(order.status);
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.01 }}
                onClick={() => setSelectedOrder(order)}
                className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer"
              >
                <div className="p-5">
                  {/* Order Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-gray-900 mb-1">{order.id}</p>
                      <p className="text-gray-500 text-sm">{order.orderedDate}</p>
                    </div>
                    <div className={`px-3 py-1.5 rounded-full flex items-center gap-2 ${getStatusColor(order.status)}`}>
                      <StatusIcon className="w-4 h-4" />
                      <span className="text-sm capitalize">{order.status}</span>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="mb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                        <Package className="w-5 h-5 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-900 text-sm mb-1">{order.items ? order.items.map(item => item.name).join(', ') : order.item}</p>
                        <p className="text-gray-500 text-xs">{order.items ? order.items.length : 1} item(s)</p>
                      </div>
                    </div>
                  </div>

                  {/* Route */}
                  <div className="mb-4 bg-gray-50 rounded-xl p-3">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-xs text-gray-500 mb-1">Pickup</p>
                        <p className="text-sm text-gray-900">{order.from}</p>
                      </div>
                    </div>
                    <div className="w-0.5 h-4 bg-gray-300 ml-1 mb-2"></div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-1.5"></div>
                      <div className="flex-1">
                        <p className="text-xs text-gray-500 mb-1">Delivery</p>
                        <p className="text-sm text-gray-900">{order.to}</p>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <DollarSign className="w-4 h-4 text-purple-600" />
                        <span className="text-purple-600">{order.amount}</span>
                      </div>
                      {order.rating && (
                        <div className="flex items-center gap-1.5">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span className="text-gray-700 text-sm">{order.rating}</span>
                        </div>
                      )}
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedOrder(null)}
            className="fixed inset-0 bg-black/50 flex items-end z-50"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl w-full max-h-[85vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
                <h2 className="text-gray-900">Order Details</h2>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="px-6 py-6 space-y-6">
                {/* Order ID & Status */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-gray-900 text-lg">{selectedOrder.id}</p>
                    <div className={`px-3 py-1.5 rounded-full flex items-center gap-2 ${getStatusColor(selectedOrder.status)}`}>
                      {(() => {
                        const Icon = getStatusIcon(selectedOrder.status);
                        return <Icon className="w-4 h-4" />;
                      })()}
                      <span className="text-sm capitalize">{selectedOrder.status}</span>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm">{selectedOrder.orderedDate}</p>
                </div>

                {/* Items */}
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-gray-700 mb-3 flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    Items
                  </p>
                  <div className="space-y-2">
                    {selectedOrder.items ? selectedOrder.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-gray-900">{item.name}</span>
                        <span className="text-gray-500 text-sm">{item.quantity}x</span>
                      </div>
                    )) : (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-900">{selectedOrder.item}</span>
                        <span className="text-gray-500 text-sm">1x</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Delivery Details */}
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-gray-700 mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Delivery Route
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full mt-1"></div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Pickup Location</p>
                        <p className="text-sm text-gray-900">{selectedOrder.from}</p>
                      </div>
                    </div>
                    <div className="w-0.5 h-8 bg-gray-300 ml-1.5"></div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full mt-1"></div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Delivery Location</p>
                        <p className="text-sm text-gray-900">{selectedOrder.to}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Driver Info */}
                {selectedOrder.driverName && (
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-gray-700 mb-3 flex items-center gap-2">
                      <Truck className="w-5 h-5" />
                      Driver Information
                    </p>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-gray-900">{selectedOrder.driverName}</p>
                        <p className="text-gray-500 text-sm">{selectedOrder.driverPhone}</p>
                      </div>
                      {selectedOrder.rating && (
                        <div className="flex items-center gap-1">
                          <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                          <span className="text-gray-900">{selectedOrder.rating}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 py-2.5 bg-white border border-gray-200 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
                        <Phone className="w-4 h-4 text-gray-700" />
                        <span className="text-sm text-gray-700">Call</span>
                      </button>
                      <button className="flex-1 py-2.5 bg-white border border-gray-200 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
                        <MessageCircle className="w-4 h-4 text-gray-700" />
                        <span className="text-sm text-gray-700">Message</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Payment Details */}
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-gray-700 mb-3 flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Payment Details
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Delivery Charge</span>
                      <span className="text-gray-900">{selectedOrder.amount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Method</span>
                      <span className="text-gray-900">{selectedOrder.paymentMethod}</span>
                    </div>
                    <div className="pt-2 border-t flex justify-between">
                      <span className="text-gray-900">Total Amount</span>
                      <span className="text-purple-600 text-lg">{selectedOrder.amount}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                {selectedOrder.status === 'delivered' && !selectedOrder.rating && (
                  <button className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl flex items-center justify-center gap-2 shadow-lg">
                    <Star className="w-5 h-5" />
                    <span>Rate this delivery</span>
                  </button>
                )}

                {selectedOrder.status === 'in-transit' && (
                  <button 
                    onClick={() => onTrackOrder && onTrackOrder(selectedOrder)}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Navigation className="w-5 h-5" />
                    <span>Track Live</span>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rating Modal */}
      <AnimatePresence>
        {showRatingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowRatingModal(false)}
            className="fixed inset-0 bg-black/50 flex items-end z-50"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl w-full max-h-[85vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
                <h2 className="text-gray-900">Rate Your Delivery</h2>
                <button
                  onClick={() => setShowRatingModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="px-6 py-6 space-y-6">
                {/* Order ID & Status */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-gray-900 text-lg">{selectedOrder?.id}</p>
                    <div className={`px-3 py-1.5 rounded-full flex items-center gap-2 ${getStatusColor(selectedOrder?.status || 'delivered')}`}>
                      {(() => {
                        const Icon = getStatusIcon(selectedOrder?.status || 'delivered');
                        return <Icon className="w-4 h-4" />;
                      })()}
                      <span className="text-sm capitalize">{selectedOrder?.status}</span>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm">{selectedOrder?.orderedDate}</p>
                </div>

                {/* Rating */}
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-gray-700 mb-3 flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    Rate Your Experience
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-5 h-5 cursor-pointer ${
                            star <= selectedRating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-500'
                          }`}
                          onClick={() => setSelectedRating(star)}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <button
                  onClick={() => {
                    if (selectedOrder && onRateOrder) {
                      onRateOrder(selectedOrder.id, selectedRating);
                    }
                    setShowRatingModal(false);
                  }}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl flex items-center justify-center gap-2 shadow-lg"
                >
                  <Star className="w-5 h-5" />
                  <span>Submit Rating</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}