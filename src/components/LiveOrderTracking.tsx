import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, MapPin, Navigation, Phone, MessageCircle,
  CheckCircle, Clock, Package, Truck, Star, User,
  Home, AlertCircle, Camera, X
} from 'lucide-react';

interface LiveOrderTrackingProps {
  onBack: () => void;
  orderId: string;
}

export function LiveOrderTracking({ onBack, orderId }: LiveOrderTrackingProps) {
  const [currentStatus, setCurrentStatus] = useState(1);
  const [estimatedTime, setEstimatedTime] = useState(15);
  const [showCallOptions, setShowCallOptions] = useState(false);

  // Simulate progress
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStatus(prev => {
        if (prev < 4) return prev + 1;
        return prev;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const statuses = [
    {
      id: 1,
      label: 'Order Confirmed',
      description: 'Your order has been confirmed',
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-100',
      time: '10:30 AM',
    },
    {
      id: 2,
      label: 'Driver Assigned',
      description: 'Rajesh is on the way to pickup',
      icon: User,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
      time: '10:35 AM',
    },
    {
      id: 3,
      label: 'Picked Up',
      description: 'Item picked up from location',
      icon: Package,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
      time: '10:50 AM',
    },
    {
      id: 4,
      label: 'In Transit',
      description: 'On the way to delivery location',
      icon: Truck,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
      time: '11:05 AM',
    },
    {
      id: 5,
      label: 'Delivered',
      description: 'Successfully delivered',
      icon: Home,
      color: 'text-green-600',
      bg: 'bg-green-100',
      time: '11:30 AM',
    },
  ];

  const driver = {
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    rating: 4.8,
    vehicle: 'Auto Rickshaw',
    vehicleNumber: 'KA 01 AB 1234',
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 pt-6 pb-12 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-xl"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </motion.button>
          <div className="text-center flex-1">
            <h1 className="text-white">Track Order</h1>
            <p className="text-white/80 text-sm">{orderId}</p>
          </div>
          <div className="w-10"></div>
        </div>

        {/* ETA Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/20"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm mb-1">Estimated Arrival</p>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-white" />
                <p className="text-white text-2xl">{estimatedTime} mins</p>
              </div>
            </div>
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1
              }}
              className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center"
            >
              <Navigation className="w-8 h-8 text-white" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Driver Info */}
      <div className="px-6 -mt-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-5 shadow-xl"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-gray-900">{driver.name}</p>
                <div className="flex items-center gap-1 bg-green-100 px-2 py-0.5 rounded-full">
                  <Star className="w-3 h-3 text-green-600 fill-green-600" />
                  <span className="text-xs text-green-700">{driver.rating}</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm">{driver.vehicle}</p>
              <p className="text-gray-500 text-xs">{driver.vehicleNumber}</p>
            </div>
          </div>

          {/* Contact Buttons */}
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowCallOptions(true)}
              className="flex-1 py-3 bg-green-50 text-green-600 rounded-xl flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              <span>Call</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-3 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Message</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Order Timeline */}
      <div className="px-6 mb-6">
        <h2 className="text-gray-900 mb-4">Order Status</h2>
        <div className="bg-white rounded-2xl p-5 shadow-md">
          <div className="space-y-6">
            {statuses.map((status, index) => {
              const isCompleted = currentStatus > status.id;
              const isCurrent = currentStatus === status.id;
              const isPending = currentStatus < status.id;

              return (
                <div key={status.id} className="relative">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className="relative">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          isCompleted || isCurrent
                            ? status.bg
                            : 'bg-gray-100'
                        }`}
                      >
                        <status.icon 
                          className={`w-6 h-6 ${
                            isCompleted || isCurrent
                              ? status.color
                              : 'text-gray-400'
                          }`} 
                        />
                      </motion.div>

                      {/* Connecting Line */}
                      {index < statuses.length - 1 && (
                        <div className={`absolute left-6 top-12 w-0.5 h-6 ${
                          isCompleted ? 'bg-green-500' : 'bg-gray-200'
                        }`} />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className={`text-sm mb-1 ${
                            isCompleted || isCurrent
                              ? 'text-gray-900 font-medium'
                              : 'text-gray-500'
                          }`}>
                            {status.label}
                          </p>
                          <p className={`text-xs ${
                            isCompleted || isCurrent
                              ? 'text-gray-600'
                              : 'text-gray-400'
                          }`}>
                            {status.description}
                          </p>
                        </div>
                        {(isCompleted || isCurrent) && (
                          <p className="text-xs text-gray-500">{status.time}</p>
                        )}
                      </div>

                      {/* Current Status Animation */}
                      {isCurrent && (
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2"
                        />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Order Details */}
      <div className="px-6 mb-6">
        <h2 className="text-gray-900 mb-4">Order Details</h2>
        <div className="bg-white rounded-2xl p-5 shadow-md space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 mb-1">Pickup Location</p>
              <p className="text-sm text-gray-900">Electronics Store, MG Road, Bangalore</p>
            </div>
          </div>

          <div className="w-0.5 h-8 bg-gray-200 ml-5" />

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Home className="w-5 h-5 text-red-600" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 mb-1">Delivery Location</p>
              <p className="text-sm text-gray-900">Apartment 402, Koramangala 5th Block, Bangalore</p>
            </div>
          </div>
        </div>
      </div>

      {/* Important Info */}
      <div className="px-6 mb-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-gray-900 mb-1">Safety First</p>
            <p className="text-xs text-gray-600">
              Please verify the OTP before accepting the delivery. Take photos if needed for insurance claims.
            </p>
          </div>
        </div>
      </div>

      {/* Call Options Modal */}
      <AnimatePresence>
        {showCallOptions && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCallOptions(false)}
            className="fixed inset-0 bg-black/50 flex items-end z-50"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl w-full p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900">Contact Driver</h3>
                <button
                  onClick={() => setShowCallOptions(false)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="space-y-3">
                <a
                  href={`tel:${driver.phone}`}
                  className="w-full p-4 bg-green-50 border-2 border-green-200 rounded-xl flex items-center gap-3"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm">Call Directly</p>
                    <p className="text-gray-600 text-xs">{driver.phone}</p>
                  </div>
                </a>

                <button className="w-full p-4 bg-blue-50 border-2 border-blue-200 rounded-xl flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-gray-900 text-sm">Send Message</p>
                    <p className="text-gray-600 text-xs">Chat with driver</p>
                  </div>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
