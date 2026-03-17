import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Download, HardDrive, MapPin, CheckCircle, AlertCircle, Trash2 } from 'lucide-react';

interface OfflineMapCacheProps {
  onClose: () => void;
}

interface CachedArea {
  id: string;
  name: string;
  bounds: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  size: number; // MB
  downloadDate: Date;
  lastUsed: Date;
}

export function OfflineMapCache({ onClose }: OfflineMapCacheProps) {
  const [cachedAreas, setCachedAreas] = useState<CachedArea[]>([]);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [totalStorage, setTotalStorage] = useState(0);
  const [availableStorage, setAvailableStorage] = useState(0);

  // Sample cached areas
  useEffect(() => {
    setCachedAreas([
      {
        id: '1',
        name: 'City Center',
        bounds: { north: 28.65, south: 28.55, east: 77.25, west: 77.15 },
        size: 45.2,
        downloadDate: new Date('2025-12-01'),
        lastUsed: new Date('2025-12-05'),
      },
      {
        id: '2',
        name: 'North District',
        bounds: { north: 28.75, south: 28.65, east: 77.25, west: 77.15 },
        size: 38.7,
        downloadDate: new Date('2025-12-03'),
        lastUsed: new Date('2025-12-04'),
      },
    ]);

    // Check storage
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      navigator.storage.estimate().then((estimate) => {
        const total = (estimate.quota || 0) / (1024 * 1024 * 1024); // Convert to GB
        const used = (estimate.usage || 0) / (1024 * 1024 * 1024);
        setTotalStorage(total);
        setAvailableStorage(total - used);
      });
    }
  }, []);

  // Download map area
  const downloadArea = async (areaName: string) => {
    setDownloading(areaName);

    // Simulate download
    await new Promise(resolve => setTimeout(resolve, 3000));

    const newArea: CachedArea = {
      id: Date.now().toString(),
      name: areaName,
      bounds: { north: 28.65, south: 28.55, east: 77.25, west: 77.15 },
      size: Math.random() * 50 + 20,
      downloadDate: new Date(),
      lastUsed: new Date(),
    };

    setCachedAreas([...cachedAreas, newArea]);
    setDownloading(null);
  };

  // Delete cached area
  const deleteArea = (id: string) => {
    setCachedAreas(cachedAreas.filter(area => area.id !== id));
  };

  const totalCachedSize = cachedAreas.reduce((sum, area) => sum + area.size, 0);

  return (
    <div className="fixed inset-0 bg-gray-50 z-50 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-4 py-6 shadow-lg"
      >
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-white mb-1">Offline Maps</h2>
            <p className="text-sm text-white/80">Download areas for offline use</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-lg"
          >
            ✕
          </button>
        </div>

        {/* Storage Info */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <HardDrive className="w-5 h-5" />
              <span className="text-sm">Storage Used</span>
            </div>
            <span className="text-sm">{totalCachedSize.toFixed(1)} MB</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <motion.div
              className="bg-white h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(totalCachedSize / 500) * 100}%` }}
            />
          </div>
          <p className="text-xs text-white/70 mt-2">
            {availableStorage.toFixed(1)} GB available
          </p>
        </div>
      </motion.div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {/* Download New Area */}
        <div className="bg-white rounded-2xl shadow-md p-5 mb-6">
          <h3 className="text-gray-900 mb-3">Download New Area</h3>
          <p className="text-sm text-gray-600 mb-4">
            Select an area to download for offline navigation
          </p>

          <div className="space-y-3">
            {['South District', 'East Zone', 'West Area', 'Airport Route'].map((area) => (
              <motion.button
                key={area}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => downloadArea(area)}
                disabled={downloading === area}
                className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl border border-cyan-200 hover:border-cyan-400 transition-colors disabled:opacity-50"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-cyan-600" />
                  <div className="text-left">
                    <p className="text-sm text-gray-900">{area}</p>
                    <p className="text-xs text-gray-500">~{Math.floor(Math.random() * 30 + 20)} MB</p>
                  </div>
                </div>
                {downloading === area ? (
                  <div className="w-5 h-5 border-2 border-cyan-600/30 border-t-cyan-600 rounded-full animate-spin" />
                ) : (
                  <Download className="w-5 h-5 text-cyan-600" />
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Downloaded Areas */}
        <h3 className="text-gray-900 mb-3">Downloaded Areas</h3>
        <div className="space-y-3">
          {cachedAreas.map((area) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-md p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-gray-900 mb-1">{area.name}</p>
                    <p className="text-xs text-gray-500">
                      Downloaded: {area.downloadDate.toLocaleDateString()}
                    </p>
                    <p className="text-xs text-gray-500">
                      Last used: {area.lastUsed.toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => deleteArea(area.id)}
                  className="p-2 bg-red-100 text-red-600 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </motion.button>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <span className="text-sm text-gray-600">Size</span>
                <span className="text-sm text-gray-900">{area.size.toFixed(1)} MB</span>
              </div>
            </motion.div>
          ))}
        </div>

        {cachedAreas.length === 0 && (
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <MapPin className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-600 mb-2">No offline maps downloaded</p>
            <p className="text-sm text-gray-500">
              Download areas above to use maps without internet
            </p>
          </div>
        )}

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-blue-900 mb-1">How Offline Maps Work</p>
              <p className="text-xs text-blue-700">
                • Download maps when connected to WiFi{'\n'}
                • Maps work without internet connection{'\n'}
                • Auto-updates when online{'\n'}
                • Delete unused areas to free space
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
