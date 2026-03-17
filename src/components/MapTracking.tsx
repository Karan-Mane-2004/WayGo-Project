import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Navigation, MapPin, Clock, Phone, User, 
  Truck, Target, ChevronDown, ChevronUp 
} from 'lucide-react';

interface MapTrackingProps {
  orderId: string;
  customerName: string;
  pickupLocation: string;
  dropLocation: string;
  isDriver?: boolean;
  onClose?: () => void;
}

export function MapTracking({ 
  orderId, 
  customerName, 
  pickupLocation, 
  dropLocation,
  isDriver = false,
  onClose 
}: MapTrackingProps) {
  const [driverLocation, setDriverLocation] = useState({ lat: 28.6139, lng: 77.2090 });
  const [destinationLocation] = useState({ lat: 28.6289, lng: 77.2190 });
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [eta, setEta] = useState(15);
  const [distance, setDistance] = useState(4.2);
  const [isTracking, setIsTracking] = useState(false);
  const [showDetails, setShowDetails] = useState(true);

  // Simulate real-time location updates
  useEffect(() => {
    if (!isTracking) return;

    const interval = setInterval(() => {
      setDriverLocation(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001
      }));

      setCurrentSpeed(Math.floor(Math.random() * 40) + 20);
      setEta(prev => Math.max(1, prev - 0.1));
      setDistance(prev => Math.max(0.1, prev - 0.05));
    }, 2000);

    return () => clearInterval(interval);
  }, [isTracking]);

  // Try to get real GPS location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setDriverLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log('GPS not available, using demo location');
        }
      );
    }
  }, []);

  const startTracking = () => {
    setIsTracking(true);
  };

  const stopTracking = () => {
    setIsTracking(false);
  };

  // Calculate progress percentage
  const progress = Math.max(0, Math.min(100, ((4.2 - distance) / 4.2) * 100));

  return (
    <div className="fixed inset-0 bg-gray-900 z-50 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-4 shadow-lg"
      >
        <div className="flex justify-between items-center mb-3">
          <div>
            <p className="text-xs text-white/80">Order {orderId}</p>
            <p className="text-white">Live Tracking</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-lg"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        {/* ETA Banner */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-yellow-300" />
            <div>
              <p className="text-xs text-white/80">Estimated Arrival</p>
              <p className="text-white">{Math.floor(eta)} mins</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Navigation className="w-5 h-5 text-green-300" />
            <div>
              <p className="text-xs text-white/80">Distance</p>
              <p className="text-white">{distance.toFixed(1)} km</p>
            </div>
          </div>
          {isTracking && (
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-orange-300" />
              <div>
                <p className="text-xs text-white/80">Speed</p>
                <p className="text-white">{currentSpeed} km/h</p>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Map Area */}
      <div className="flex-1 relative bg-gray-100">
        {/* Animated Map Simulation */}
        <div className="w-full h-full relative overflow-hidden bg-gradient-to-br from-blue-50 to-green-50">
          {/* Grid Pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#3b82f6" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Animated Route Line */}
          <svg className="absolute inset-0 w-full h-full">
            <motion.path
              d="M 100 400 Q 200 200, 300 150"
              stroke="#3b82f6"
              strokeWidth="4"
              fill="none"
              strokeDasharray="10 5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </svg>

          {/* Pickup Location */}
          <motion.div
            className="absolute"
            style={{ left: '25%', top: '70%' }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="relative">
              <div className="w-12 h-12 bg-blue-500 rounded-full shadow-lg flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-white px-2 py-1 rounded shadow-md text-xs">
                Pickup
              </div>
            </div>
          </motion.div>

          {/* Drop Location */}
          <motion.div
            className="absolute"
            style={{ left: '75%', top: '25%' }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          >
            <div className="relative">
              <div className="w-12 h-12 bg-green-500 rounded-full shadow-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-white px-2 py-1 rounded shadow-md text-xs">
                Drop-off
              </div>
            </div>
          </motion.div>

          {/* Driver Location (Moving) */}
          <motion.div
            className="absolute"
            animate={{
              left: [`${25 + (progress * 0.5)}%`],
              top: [`${70 - (progress * 0.45)}%`]
            }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              {/* Pulsing Circle */}
              <motion.div
                className="absolute inset-0 bg-orange-500 rounded-full"
                animate={{ scale: [1, 2, 2], opacity: [0.5, 0, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="relative w-16 h-16 bg-orange-500 rounded-full shadow-2xl flex items-center justify-center border-4 border-white">
                <Truck className="w-8 h-8 text-white" />
              </div>
              {isTracking && (
                <motion.div
                  className="absolute -top-2 -right-2 w-4 h-4 bg-green-400 rounded-full border-2 border-white"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
            </div>
          </motion.div>

          {/* Progress Overlay */}
          <div className="absolute top-4 left-4 right-4">
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-gray-600">Delivery Progress</span>
                <span className="text-xs text-gray-900">{progress.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>

          {/* Live Tracking Status */}
          {isTracking && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-20 left-4 right-4"
            >
              <div className="bg-green-500 text-white rounded-xl p-3 shadow-lg flex items-center gap-2">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-3 h-3 bg-white rounded-full"
                />
                <span className="text-sm">Live tracking active</span>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Bottom Details */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: showDetails ? 0 : 300 }}
        className="bg-white rounded-t-3xl shadow-2xl"
      >
        {/* Handle */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="w-full py-2 flex justify-center"
        >
          {showDetails ? (
            <ChevronDown className="w-6 h-6 text-gray-400" />
          ) : (
            <ChevronUp className="w-6 h-6 text-gray-400" />
          )}
        </button>

        <div className="px-6 pb-6">
          {/* Driver/Customer Info */}
          <div className="mb-4 pb-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-900">{customerName}</p>
                  <p className="text-sm text-gray-500">
                    {isDriver ? 'Customer' : 'Driver'}
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-green-500 text-white rounded-full shadow-lg"
              >
                <Phone className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Locations */}
          <div className="space-y-3 mb-4">
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Pickup Location</p>
                <p className="text-sm text-gray-900">{pickupLocation}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Target className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Drop Location</p>
                <p className="text-sm text-gray-900">{dropLocation}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {!isTracking ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={startTracking}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl shadow-lg flex items-center justify-center gap-2"
              >
                <Navigation className="w-5 h-5" />
                <span>Start Live Tracking</span>
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={stopTracking}
                className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white py-4 rounded-xl shadow-lg flex items-center justify-center gap-2"
              >
                <Navigation className="w-5 h-5" />
                <span>Stop Tracking</span>
              </motion.button>
            )}
          </div>

          {/* GPS Coordinates (for driver) */}
          {isDriver && isTracking && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 bg-gray-50 rounded-xl p-3"
            >
              <p className="text-xs text-gray-500 mb-2">Current Location</p>
              <div className="flex justify-between text-xs text-gray-700">
                <span>Lat: {driverLocation.lat.toFixed(4)}</span>
                <span>Lng: {driverLocation.lng.toFixed(4)}</span>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
