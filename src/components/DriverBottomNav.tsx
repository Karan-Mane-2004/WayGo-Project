import { motion } from 'motion/react';
import { Truck, Package, Clock, User, TrendingUp } from 'lucide-react';

interface DriverBottomNavProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
}

export function DriverBottomNav({ activeTab, onNavigate }: DriverBottomNavProps) {
  const navItems = [
    { id: 'available', icon: Package, label: 'Available' },
    { id: 'active', icon: Truck, label: 'Active' },
    { id: 'history', icon: Clock, label: 'History' },
    { id: 'earnings', icon: TrendingUp, label: 'Earnings' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 pb-6 pt-3 z-40">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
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
                    ? 'bg-gradient-to-r from-green-500 to-teal-600' 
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
                isActive ? 'text-green-600' : 'text-gray-500'
              }`}>
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeDriverTab"
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-green-600 rounded-full"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
