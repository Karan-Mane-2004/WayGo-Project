import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, Package, Truck, CheckCircle, MapPin, 
  Phone, User, Clock, Calendar, Star, MessageSquare,
  Navigation, Home as HomeIcon, ChevronRight
} from 'lucide-react';

interface Order {
  id: string;
  customer: string;
  customerPhone: string;
  item: string;
  items?: { id: string; name: string; price: number; quantity: number; }[];
  quantity: number;
  from: string;
  to: string;
  distance: string;
  amount: string;
  status: 'pending' | 'assigned' | 'pickup' | 'confirmed' | 'in-transit' | 'delivered' | 'cancelled';
  time: string;
  date: string;
  bookingTime: Date;
  paymentMethod?: string;
  orderedDate?: string;
  rating?: number;
  driverName?: string;
  driverPhone?: string;
}

interface OrderTrackingScreenProps {
  order: Order;
  onClose: () => void;
}

interface TrackingStep {
  id: string;
  title: string;
  description: string;
  time: string;
  completed: boolean;
  active: boolean;
  icon: any;
}

export function OrderTrackingScreen({ order, onClose }: OrderTrackingScreenProps) {
  const [currentStatus, setCurrentStatus] = useState(() => {
    if (order.status === 'pending') return 'confirmed';
    if (order.status === 'assigned') return 'pickup';
    return order.status;
  });
  const [estimatedTime, setEstimatedTime] = useState('30-45 mins');

  // Simulate realistic status updates
  useEffect(() => {
    if (currentStatus === 'confirmed') {
      // After 3 seconds, driver picks up the order
      const timer1 = setTimeout(() => {
        setCurrentStatus('pickup');
        setEstimatedTime('25-35 mins');
      }, 3000);
      return () => clearTimeout(timer1);
    } else if (currentStatus === 'pickup') {
      // After 5 seconds, order is in transit
      const timer2 = setTimeout(() => {
        setCurrentStatus('in-transit');
        setEstimatedTime('15-20 mins');
      }, 5000);
      return () => clearTimeout(timer2);
    }
  }, [currentStatus]);

  const getTrackingSteps = (): TrackingStep[] => {
    const baseSteps = [
      {
        id: 'confirmed',
        title: 'Order Confirmed',
        description: 'Your order has been confirmed',
        time: order.orderedDate || 'Just now',
        completed: true,
        active: currentStatus === 'confirmed',
        icon: CheckCircle,
      },
      {
        id: 'pickup',
        title: 'Driver Assigned',
        description: `${order.driverName || 'Driver'} is picking up your order`,
        time: currentStatus !== 'confirmed' ? '2 mins ago' : 'Pending',
        completed: currentStatus === 'in-transit' || currentStatus === 'delivered',
        active: currentStatus === 'pickup',
        icon: User,
      },
      {
        id: 'in-transit',
        title: 'In Transit',
        description: 'Your order is on the way',
        time: currentStatus === 'in-transit' ? 'Now' : currentStatus === 'delivered' ? '15 mins ago' : 'Pending',
        completed: currentStatus === 'delivered',
        active: currentStatus === 'in-transit',
        icon: Truck,
      },
      {
        id: 'delivered',
        title: 'Delivered',
        description: 'Order delivered successfully',
        time: currentStatus === 'delivered' ? 'Completed' : `Est. ${estimatedTime}`,
        completed: currentStatus === 'delivered',
        active: false,
        icon: Package,
      },
    ];

    return baseSteps;
  };

  const trackingSteps = getTrackingSteps();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-6 shadow-lg sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-xl"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </motion.button>
          <div className="flex-1">
            <h1 className="text-white mb-1">Track Order</h1>
            <p className="text-white/80 text-sm">{order.id}</p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white text-sm">
              {currentStatus === 'confirmed' && 'Order Confirmed'}
              {currentStatus === 'pickup' && 'Driver Assigned'}
              {currentStatus === 'in-transit' && 'In Transit'}
              {currentStatus === 'delivered' && 'Delivered'}
            </span>
          </div>
          {currentStatus !== 'delivered' && (
            <span className="text-white/90 text-xs bg-white/20 px-2 py-1 rounded-lg">
              <Clock className="w-3 h-3 inline mr-1" />
              {estimatedTime}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6 pb-24">
        {/* Tracking Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-md"
        >
          <h2 className="text-gray-900 mb-6 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-purple-600" />
            Order Status
          </h2>

          <div className="relative">
            {trackingSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.id} className="relative flex gap-4 pb-8 last:pb-0">
                  {/* Timeline Line */}
                  {index < trackingSteps.length - 1 && (
                    <div className={`absolute left-6 top-12 w-0.5 h-full -ml-px ${
                      step.completed ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                  )}

                  {/* Icon */}
                  <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                    step.completed 
                      ? 'bg-green-500 shadow-lg shadow-green-200' 
                      : step.active 
                      ? 'bg-blue-500 shadow-lg shadow-blue-200 animate-pulse' 
                      : 'bg-gray-200'
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      step.completed || step.active ? 'text-white' : 'text-gray-400'
                    }`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className={`${
                        step.completed || step.active ? 'text-gray-900' : 'text-gray-400'
                      }`}>
                        {step.title}
                      </h3>
                      <span className={`text-xs ${
                        step.completed || step.active ? 'text-gray-600' : 'text-gray-400'
                      }`}>
                        {step.time}
                      </span>
                    </div>
                    <p className={`text-sm ${
                      step.completed || step.active ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Delivery Partner Details */}
        {currentStatus !== 'confirmed' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-md"
          >
            <h2 className="text-gray-900 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-purple-600" />
              Delivery Partner
            </h2>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">
                  {order.driverName?.charAt(0) || 'D'}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-gray-900 mb-1">{order.driverName || 'Suresh Kumar'}</p>
                <p className="text-gray-600 text-sm mb-2">{order.driverPhone || '+91 98765 12345'}</p>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm text-gray-700">4.8</span>
                  <span className="text-sm text-gray-500">(250+ deliveries)</span>
                </div>
              </div>
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 bg-green-100 rounded-xl hover:bg-green-200 transition-colors"
                >
                  <Phone className="w-5 h-5 text-green-600" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 bg-blue-100 rounded-xl hover:bg-blue-200 transition-colors"
                >
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-md"
        >
          <h2 className="text-gray-900 mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-purple-600" />
            Order Details
          </h2>

          <div className="space-y-4">
            {/* Items */}
            {order.items && order.items.length > 0 ? (
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <div className="flex-1">
                      <p className="text-gray-900">{item.name}</p>
                      <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-gray-900">₹{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-gray-900">{order.item}</p>
                  <p className="text-gray-500 text-sm">Quantity: {order.quantity}</p>
                </div>
                <p className="text-gray-900">{order.amount}</p>
              </div>
            )}

            {/* Total */}
            <div className="pt-3 border-t-2 border-gray-200">
              <div className="flex items-center justify-between">
                <p className="text-gray-900">Total Amount</p>
                <p className="text-gray-900 text-xl">{order.amount}</p>
              </div>
              <p className="text-gray-500 text-sm mt-1">
                Payment: {order.paymentMethod === 'cash' ? 'Cash on Delivery' : 
                          order.paymentMethod === 'card' ? 'Card Payment' :
                          order.paymentMethod === 'upi' ? 'UPI Payment' :
                          'Cash on Delivery'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Delivery Address */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-md"
        >
          <h2 className="text-gray-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-purple-600" />
            Delivery Address
          </h2>

          <div className="space-y-4">
            {/* Pickup */}
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              </div>
              <div className="flex-1">
                <p className="text-gray-600 text-sm mb-1">Pickup Location</p>
                <p className="text-gray-900">{order.from}</p>
              </div>
            </div>

            {/* Dashed Line */}
            <div className="ml-5 border-l-2 border-dashed border-gray-300 h-6"></div>

            {/* Dropoff */}
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <HomeIcon className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1">
                <p className="text-gray-600 text-sm mb-1">Delivery Location</p>
                <p className="text-gray-900">{order.to}</p>
              </div>
            </div>

            {/* Distance */}
            <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-gray-600 text-sm">Distance</span>
              <span className="text-gray-900">{order.distance}</span>
            </div>
          </div>
        </motion.div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100"
        >
          <h3 className="text-gray-900 mb-2">Need Help?</h3>
          <p className="text-gray-600 text-sm mb-4">
            Contact our support team for any assistance with your order
          </p>
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-3 bg-white border border-purple-200 rounded-xl text-purple-600 hover:bg-purple-50 transition-colors"
            >
              <Phone className="w-4 h-4 inline mr-2" />
              Call Support
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-3 bg-purple-600 rounded-xl text-white hover:bg-purple-700 transition-colors"
            >
              <MessageSquare className="w-4 h-4 inline mr-2" />
              Chat
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}