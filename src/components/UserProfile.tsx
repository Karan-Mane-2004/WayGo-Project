import { Settings, Bell } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function UserProfile() {
  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-6 rounded-b-3xl shadow-lg">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
            alt="User profile"
            className="w-16 h-16 rounded-full border-4 border-white shadow-md"
          />
          <div>
            <h1 className="text-white">John Smith</h1>
            <p className="text-blue-100 text-sm">Member since 2024</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
          <p className="text-blue-100 text-xs mb-1">Total Orders</p>
          <p className="text-white">147</p>
        </div>
        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
          <p className="text-blue-100 text-xs mb-1">Active</p>
          <p className="text-white">2</p>
        </div>
        <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
          <p className="text-blue-100 text-xs mb-1">Points</p>
          <p className="text-white">850</p>
        </div>
      </div>
    </div>
  );
}
