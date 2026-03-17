import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Bell, CheckCircle, AlertCircle } from 'lucide-react';

interface GeofenceAlertProps {
  driverLocation: { lat: number; lng: number };
  targetLocation: { lat: number; lng: number };
  radius: number; // in meters
  onEnterZone?: () => void;
  onExitZone?: () => void;
}

export function GeofenceAlert({ 
  driverLocation, 
  targetLocation, 
  radius,
  onEnterZone,
  onExitZone 
}: GeofenceAlertProps) {
  const [isInZone, setIsInZone] = useState(false);
  const [distance, setDistance] = useState(0);
  const [showAlert, setShowAlert] = useState(false);

  // Calculate distance between two coordinates (Haversine formula)
  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 6371e3; // Earth's radius in meters
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lng2 - lng1) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // Distance in meters
  };

  // Check geofence
  useEffect(() => {
    const dist = calculateDistance(
      driverLocation.lat,
      driverLocation.lng,
      targetLocation.lat,
      targetLocation.lng
    );
    
    setDistance(dist);

    const wasInZone = isInZone;
    const nowInZone = dist <= radius;

    if (nowInZone && !wasInZone) {
      // Entered zone
      setIsInZone(true);
      setShowAlert(true);
      onEnterZone?.();
      
      // Send notification
      sendNotification('Driver Approaching', `Driver is ${Math.round(dist)}m away`);
      
      // Play sound
      playNotificationSound();
      
      // Auto-hide after 5 seconds
      setTimeout(() => setShowAlert(false), 5000);
    } else if (!nowInZone && wasInZone) {
      // Exited zone
      setIsInZone(false);
      onExitZone?.();
    }
  }, [driverLocation, targetLocation, radius, isInZone, onEnterZone, onExitZone]);

  // Send browser notification
  const sendNotification = (title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: '/truck-icon.png',
        badge: '/badge-icon.png',
        vibrate: [200, 100, 200],
      });
    }
  };

  // Play notification sound
  const playNotificationSound = () => {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTCJ0/DUejMGHm7A7+OZVA0OVa/n77RiHwU7k9v');
    audio.play().catch(() => console.log('Audio play failed'));
  };

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  return (
    <>
      <AnimatePresence>
        {showAlert && (
          <motion.div
            initial={{ opacity: 0, y: -100, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -100, scale: 0.3 }}
            className="fixed top-20 left-4 right-4 z-50"
          >
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
              className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl shadow-2xl p-4"
            >
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                  }}
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center"
                >
                  <Bell className="w-6 h-6" />
                </motion.div>
                <div className="flex-1">
                  <p className="mb-1">Driver Nearby!</p>
                  <p className="text-sm text-white/90">
                    {Math.round(distance)}m away • Arriving soon
                  </p>
                </div>
                <CheckCircle className="w-6 h-6" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Proximity indicator */}
      <div className="fixed bottom-24 right-4 z-40">
        <motion.div
          animate={{
            scale: isInZone ? [1, 1.1, 1] : 1,
          }}
          transition={{
            duration: 1,
            repeat: isInZone ? Infinity : 0,
          }}
          className={`w-16 h-16 rounded-full shadow-lg flex items-center justify-center ${
            distance <= radius * 0.3 ? 'bg-red-500' :
            distance <= radius * 0.6 ? 'bg-yellow-500' :
            distance <= radius ? 'bg-green-500' :
            'bg-gray-400'
          }`}
        >
          <div className="text-center text-white">
            <MapPin className="w-6 h-6 mx-auto mb-1" />
            <p className="text-xs">{Math.round(distance)}m</p>
          </div>
        </motion.div>
      </div>
    </>
  );
}

// Geofence zones configuration
export const GEOFENCE_ZONES = {
  PICKUP: 500, // 500 meters
  DELIVERY: 300, // 300 meters
  NEARBY: 1000, // 1 km
};
