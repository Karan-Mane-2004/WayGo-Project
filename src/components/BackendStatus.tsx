import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, CheckCircle, RefreshCw, X, Database } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export function BackendStatus() {
  const [isChecking, setIsChecking] = useState(false);
  const [status, setStatus] = useState<'checking' | 'online' | 'offline' | null>(null);
  const [showStatus, setShowStatus] = useState(true);

  const checkBackend = async () => {
    setIsChecking(true);
    setStatus('checking');

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-47828790/health`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          signal: controller.signal,
        }
      );

      clearTimeout(timeoutId);

      if (response.ok) {
        setStatus('online');
        console.log('✅ Backend is online and responding');
        // Auto-hide after 3 seconds if online
        setTimeout(() => setShowStatus(false), 3000);
      } else {
        setStatus('offline');
        console.log('⚠️ Backend offline - Using localStorage');
      }
    } catch (error) {
      setStatus('offline');
      console.log('⚠️ Backend offline - Using localStorage fallback');
    } finally {
      setIsChecking(false);
    }
  };

  useEffect(() => {
    checkBackend();
  }, []);

  if (!showStatus) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 max-w-md px-4"
      >
        <div className={`rounded-2xl px-4 py-3 shadow-xl backdrop-blur-md flex items-center gap-3 ${
          status === 'online' ? 'bg-green-500/90' :
          status === 'offline' ? 'bg-orange-500/90' :
          'bg-blue-500/90'
        }`}>
          {status === 'checking' && (
            <>
              <RefreshCw className="w-5 h-5 text-white animate-spin flex-shrink-0" />
              <span className="text-white text-sm">Checking backend...</span>
            </>
          )}
          {status === 'online' && (
            <>
              <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
              <span className="text-white text-sm">Backend Connected ✓</span>
            </>
          )}
          {status === 'offline' && (
            <>
              <Database className="w-5 h-5 text-white flex-shrink-0" />
              <div className="text-white flex-1">
                <p className="font-medium text-sm">Using Local Storage Mode</p>
                <p className="text-xs opacity-90">All features working normally!</p>
              </div>
              <button
                onClick={checkBackend}
                disabled={isChecking}
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0"
                title="Retry connection"
              >
                <RefreshCw className={`w-4 h-4 text-white ${isChecking ? 'animate-spin' : ''}`} />
              </button>
            </>
          )}
          <button
            onClick={() => setShowStatus(false)}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}