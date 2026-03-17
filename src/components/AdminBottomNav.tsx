import { motion } from 'motion/react';
import { TrendingUp, Package, Users, Truck, User } from 'lucide-react';

interface AdminBottomNavProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
}

export function AdminBottomNav({ activeTab, onNavigate }: AdminBottomNavProps) {
  const navItems = [
    { id: 'overview', icon: TrendingUp, label: 'Overview' },
    { id: 'orders', icon: Package, label: 'Orders' },
    { id: 'customers', icon: Users, label: 'Customers' },
    { id: 'drivers', icon: Truck, label: 'Drivers' },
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
                    ? 'bg-gradient-to-r from-orange-500 to-red-600' 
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
                isActive ? 'text-orange-600' : 'text-gray-500'
              }`}>
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeAdminTab"
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-orange-600 rounded-full"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
