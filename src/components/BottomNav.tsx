import { Home, Package, Clock, User } from 'lucide-react';

export function BottomNav() {
  const navItems = [
    { icon: Home, label: 'Home', active: false },
    { icon: Package, label: 'Orders', active: false },
    { icon: Clock, label: 'History', active: false },
    { icon: User, label: 'Profile', active: true }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 shadow-lg">
      <div className="flex justify-around items-center max-w-lg mx-auto">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
              item.active 
                ? 'text-blue-600 bg-blue-50' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-xs">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
