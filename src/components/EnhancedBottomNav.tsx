import { motion } from 'motion/react';
import { Home, Package, Clock, User, Gift } from 'lucide-react';

interface EnhancedBottomNavProps {
  activeScreen: string;
  onNavigate: (screen: string) => void;
}

export function EnhancedBottomNav({ activeScreen, onNavigate }: EnhancedBottomNavProps) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'booking', icon: Package, label: 'Book' },
    { id: 'orders', icon: Clock, label: 'Orders' },
    { id: 'offers', icon: Gift, label: 'Offers' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 pb-6 pt-3 z-40">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = activeScreen === item.id;
          return (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center gap-1 relative"
            >
              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                }}
                className={`p-3 rounded-2xl transition-colors ${
                  isActive 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600' 
                    : 'bg-transparent'
                }`}
              >
                <item.icon 
                  className={`w-6 h-6 transition-colors ${
                    isActive ? 'text-white' : 'text-gray-400'
                  }`} 
                />
              </motion.div>
              <span className={`text-xs transition-colors ${
                isActive ? 'text-purple-600' : 'text-gray-500'
              }`}>
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-purple-600 rounded-full"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
