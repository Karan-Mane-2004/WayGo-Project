import { Package, MapPin, Clock } from 'lucide-react';

export function ActiveDeliveries() {
  const activeOrders = [
    {
      id: 'DLV-2891',
      item: 'Electronics Package',
      status: 'In Transit',
      eta: '15 mins',
      location: '2.5 km away',
      driver: 'Michael Chen',
      progress: 75
    },
    {
      id: 'DLV-2890',
      item: 'Grocery Delivery',
      status: 'Processing',
      eta: '45 mins',
      location: 'Warehouse',
      driver: 'Sarah Johnson',
      progress: 25
    }
  ];

  return (
    <div className="px-4 py-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-gray-900">Active Deliveries</h2>
        <span className="text-sm text-blue-600">View All</span>
      </div>

      <div className="space-y-4">
        {activeOrders.map((order) => (
          <div key={order.id} className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Package className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-gray-900">{order.item}</h3>
                  <p className="text-xs text-gray-500">ID: {order.id}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs ${
                order.status === 'In Transit' 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-orange-100 text-orange-700'
              }`}>
                {order.status}
              </span>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>Progress</span>
                <span>{order.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${order.progress}%` }}
                />
              </div>
            </div>

            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="w-4 h-4 text-gray-400" />
                <span>{order.eta}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>{order.location}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gray-200 rounded-full" />
                <span className="text-sm text-gray-700">{order.driver}</span>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                Track Order
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
