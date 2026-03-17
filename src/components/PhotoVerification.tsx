import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, MapPin, Clock, CheckCircle, X, Image as ImageIcon, Upload } from 'lucide-react';

interface PhotoVerificationProps {
  orderId: string;
  onPhotoSubmit: (photo: string, location: any, timestamp: Date) => void;
  onClose: () => void;
}

export function PhotoVerification({ orderId, onPhotoSubmit, onClose }: PhotoVerificationProps) {
  const [photo, setPhoto] = useState<string | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [timestamp, setTimestamp] = useState<Date>(new Date());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Get current location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        console.error('Location error:', error);
        alert('Please enable location access for delivery verification');
      }
    );
  }, []);

  // Start camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }, // Use back camera on mobile
        audio: false,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setCameraActive(true);
      }
    } catch (error) {
      console.error('Camera error:', error);
      alert('Please enable camera access');
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setCameraActive(false);
    }
  };

  // Capture photo from camera
  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        
        // Add timestamp and location watermark
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(0, canvas.height - 80, canvas.width, 80);
        
        ctx.fillStyle = 'white';
        ctx.font = '16px Arial';
        ctx.fillText(`Order: ${orderId}`, 10, canvas.height - 55);
        ctx.fillText(`Time: ${timestamp.toLocaleString()}`, 10, canvas.height - 35);
        if (location) {
          ctx.fillText(`Location: ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`, 10, canvas.height - 15);
        }

        const photoData = canvas.toDataURL('image/jpeg', 0.8);
        setPhoto(photoData);
        stopCamera();
        setTimestamp(new Date());
      }
    }
  };

  // Upload photo from gallery
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPhoto(event.target?.result as string);
        setTimestamp(new Date());
      };
      reader.readAsDataURL(file);
    }
  };

  // Submit photo with GPS data
  const handleSubmit = async () => {
    if (!photo || !location) {
      alert('Please capture a photo and enable location');
      return;
    }

    setIsSubmitting(true);

    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    onPhotoSubmit(photo, location, timestamp);
    setIsSubmitting(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 z-50 flex flex-col"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-4">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-white/80">Order {orderId}</p>
            <p className="text-white">Delivery Verification</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-white/20 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Camera/Photo Area */}
      <div className="flex-1 relative bg-black flex items-center justify-center">
        {!photo ? (
          <>
            {cameraActive ? (
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                playsInline
              />
            ) : (
              <div className="text-center text-white p-6">
                <Camera className="w-20 h-20 mx-auto mb-4 text-white/50" />
                <p className="text-lg mb-2">Take Delivery Photo</p>
                <p className="text-sm text-white/70 mb-6">
                  Photo will include GPS location and timestamp
                </p>
                <div className="space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={startCamera}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 py-3 rounded-xl flex items-center justify-center gap-2"
                  >
                    <Camera className="w-5 h-5" />
                    <span>Open Camera</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full bg-white/10 backdrop-blur-sm py-3 rounded-xl flex items-center justify-center gap-2"
                  >
                    <Upload className="w-5 h-5" />
                    <span>Upload from Gallery</span>
                  </motion.button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            )}

            {cameraActive && (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={capturePhoto}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl"
              >
                <div className="w-16 h-16 bg-white border-4 border-gray-300 rounded-full" />
              </motion.button>
            )}
          </>
        ) : (
          <div className="relative w-full h-full">
            <img
              src={photo}
              alt="Delivery proof"
              className="w-full h-full object-contain"
            />
            <button
              onClick={() => setPhoto(null)}
              className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </div>

      {/* Info Bar */}
      <div className="bg-gray-900 text-white px-4 py-3 flex items-center justify-around border-t border-gray-700">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-400" />
          <div>
            <p className="text-xs text-gray-400">Time</p>
            <p className="text-sm">{timestamp.toLocaleTimeString()}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className={`w-5 h-5 ${location ? 'text-green-400' : 'text-red-400'}`} />
          <div>
            <p className="text-xs text-gray-400">GPS</p>
            <p className="text-sm">{location ? 'Active' : 'Waiting...'}</p>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      {photo && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="bg-white p-4"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSubmit}
            disabled={isSubmitting || !location}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5" />
                <span>Submit Delivery Proof</span>
              </>
            )}
          </motion.button>

          {location && (
            <p className="text-xs text-center text-gray-500 mt-2">
              Location: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
            </p>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
