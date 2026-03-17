import { CheckCircle, XCircle } from 'lucide-react';

export function DeliveryHistory() {
  const history = [
    {
      id: 'DLV-2889',
      item: 'Office Supplies',
      date: 'Dec 2, 2025',
      status: 'Delivered',
      amount: '$45.99'
    },
    {
      id: 'DLV-2888',
      item: 'Food Delivery',
      date: 'Dec 1, 2025',
      status: 'Delivered',
      amount: '$28.50'
    },
    {
      id: 'DLV-2887',
      item: 'Books Package',
      date: 'Nov 30, 2025',
      status: 'Delivered',
      amount: '$67.20'
    },
    {
      id: 'DLV-2886',
      item: 'Clothing',
      date: 'Nov 29, 2025',
      status: 'Cancelled',
      amount: '$89.99'
    }
  ];

  return (
    <div className="px-4 pb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-gray-900">Recent History</h2>
        <span className="text-sm text-blue-600">View All</span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {history.map((item, index) => (
          <div 
            key={item.id} 
            className={`p-4 flex items-center justify-between ${
              index !== history.length - 1 ? 'border-b border-gray-100' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              {item.status === 'Delivered' ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500" />
              )}
              <div>
                <h4 className="text-gray-900">{item.item}</h4>
                <p className="text-xs text-gray-500">{item.date} • {item.id}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-gray-900">{item.amount}</p>
              <p className={`text-xs ${
                item.status === 'Delivered' ? 'text-green-600' : 'text-red-600'
              }`}>
                {item.status}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
