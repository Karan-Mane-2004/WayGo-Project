import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Navigation, MapPin, Clock, Phone, User, 
  Truck, Target, ChevronDown, Settings, Zap
} from 'lucide-react';

interface GoogleMapTrackingProps {
  orderId: string;
  customerName: string;
  pickupLocation: string;
  dropLocation: string;
  isDriver?: boolean;
  onClose?: () => void;
}

export function GoogleMapTracking({ 
  orderId, 
  customerName, 
  pickupLocation, 
  dropLocation,
  isDriver = false,
  onClose 
}: GoogleMapTrackingProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<any>(null);
  const [driverMarker, setDriverMarker] = useState<any>(null);
  const [driverLocation, setDriverLocation] = useState({ lat: 28.6139, lng: 77.2090 });
  const [eta, setEta] = useState(15);
  const [distance, setDistance] = useState(4.2);
  const [currentSpeed, setCurrentSpeed] = useState(0);
  const [isTracking, setIsTracking] = useState(false);
  const [optimizedRoute, setOptimizedRoute] = useState<any>(null);
  const [trafficLevel, setTrafficLevel] = useState<'low' | 'medium' | 'high'>('low');

  // Google Maps API key placeholder - user needs to add their own
  const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY_HERE';

  // Initialize Google Map
  useEffect(() => {
    if (!mapRef.current) return;

    // Load Google Maps Script
    const loadGoogleMaps = () => {
      if (window.google) {
        initializeMap();
        return;
      }

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places,geometry,directions`;
      script.async = true;
      script.defer = true;
      script.onload = initializeMap;
      document.head.appendChild(script);
    };

    const initializeMap = () => {
      if (!window.google) return;

      const mapInstance = new window.google.maps.Map(mapRef.current!, {
        center: driverLocation,
        zoom: 14,
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }]
          }
        ],
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
      });

      setMap(mapInstance);

      // Add driver marker
      const marker = new window.google.maps.Marker({
        position: driverLocation,
        map: mapInstance,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: '#FF6B00',
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 3,
        },
        title: 'Driver Location',
      });

      setDriverMarker(marker);

      // Add pickup marker
      new window.google.maps.Marker({
        position: { lat: 28.6139, lng: 77.2090 },
        map: mapInstance,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: '#3B82F6',
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 2,
        },
        title: 'Pickup Location',
      });

      // Add drop-off marker
      new window.google.maps.Marker({
        position: { lat: 28.6289, lng: 77.2190 },
        map: mapInstance,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: '#10B981',
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 2,
        },
        title: 'Drop-off Location',
      });

      // Calculate and display route
      calculateOptimizedRoute(mapInstance);
    };

    loadGoogleMaps();
  }, []);

  // Calculate optimized route with Google Directions API
  const calculateOptimizedRoute = (mapInstance: any) => {
    if (!window.google) return;

    const directionsService = new window.google.maps.DirectionsService();
    const directionsRenderer = new window.google.maps.DirectionsRenderer({
      map: mapInstance,
      suppressMarkers: true,
      polylineOptions: {
        strokeColor: '#3B82F6',
        strokeWeight: 5,
        strokeOpacity: 0.8,
      },
    });

    const request = {
      origin: driverLocation,
      destination: { lat: 28.6289, lng: 77.2190 },
      waypoints: [
        { location: { lat: 28.6139, lng: 77.2090 }, stopover: true }
      ],
      optimizeWaypoints: true,
      travelMode: window.google.maps.TravelMode.DRIVING,
      drivingOptions: {
        departureTime: new Date(),
        trafficModel: window.google.maps.TrafficModel.BEST_GUESS,
      },
    };

    directionsService.route(request, (result: any, status: any) => {
      if (status === 'OK') {
        directionsRenderer.setDirections(result);
        setOptimizedRoute(result);
        
        // Extract route info
        const route = result.routes[0];
        const leg = route.legs[0];
        setDistance(leg.distance.value / 1000); // Convert to km
        setEta(Math.ceil(leg.duration.value / 60)); // Convert to minutes
      }
    });
  };

  // Real-time GPS tracking
  useEffect(() => {
    if (!isTracking) return;

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const newLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setDriverLocation(newLocation);
        setCurrentSpeed(Math.round((position.coords.speed || 0) * 3.6)); // m/s to km/h

        // Update marker position
        if (driverMarker && map) {
          driverMarker.setPosition(newLocation);
          map.panTo(newLocation);
        }
      },
      (error) => {
        console.error('GPS Error:', error);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [isTracking, driverMarker, map]);

  const startTracking = () => setIsTracking(true);
  const stopTracking = () => setIsTracking(false);

  return (
    <div className="fixed inset-0 bg-gray-900 z-50 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-4 shadow-lg relative z-10"
      >
        <div className="flex justify-between items-center mb-3">
          <div>
            <p className="text-xs text-white/80">Order {orderId}</p>
            <p className="text-white">Google Maps Tracking</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-lg"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        {/* Stats */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-yellow-300" />
            <div>
              <p className="text-xs text-white/80">ETA</p>
              <p className="text-white">{eta} mins</p>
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

        {/* Traffic indicator */}
        <div className="mt-2 flex items-center gap-2 text-xs">
          <Zap className={`w-4 h-4 ${
            trafficLevel === 'low' ? 'text-green-300' :
            trafficLevel === 'medium' ? 'text-yellow-300' :
            'text-red-300'
          }`} />
          <span className="text-white/80">
            Traffic: {trafficLevel === 'low' ? 'Light' : trafficLevel === 'medium' ? 'Moderate' : 'Heavy'}
          </span>
        </div>
      </motion.div>

      {/* Google Map */}
      <div ref={mapRef} className="flex-1 w-full" />

      {/* Bottom Controls */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="bg-white rounded-t-3xl shadow-2xl p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-gray-900">{customerName}</p>
              <p className="text-sm text-gray-500">{isDriver ? 'Customer' : 'Driver'}</p>
            </div>
          </div>
          <button className="p-3 bg-green-500 text-white rounded-full">
            <Phone className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-3">
          {!isTracking ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={startTracking}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl flex items-center justify-center gap-2"
            >
              <Navigation className="w-5 h-5" />
              <span>Start GPS Tracking</span>
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={stopTracking}
              className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-xl flex items-center justify-center gap-2"
            >
              <Navigation className="w-5 h-5" />
              <span>Stop Tracking</span>
            </motion.button>
          )}
        </div>

        {/* API Key Notice */}
        {GOOGLE_MAPS_API_KEY === 'YOUR_GOOGLE_MAPS_API_KEY_HERE' && (
          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-xl p-3">
            <p className="text-xs text-yellow-800">
              ⚠️ Add your Google Maps API key to enable real map functionality
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
