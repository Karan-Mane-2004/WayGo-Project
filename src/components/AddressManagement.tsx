import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, Plus, Home, Briefcase, Star, Edit2, 
  Trash2, CheckCircle, X, ArrowLeft, Navigation
} from 'lucide-react';

interface AddressManagementProps {
  onBack: () => void;
  userId?: string;
  initialAddresses?: Address[];
  onAddressesUpdate?: (addresses: Address[]) => void;
}

interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  label: string;
  address: string;
  landmark?: string;
  phone: string;
  isDefault: boolean;
}

export function AddressManagement({ onBack, userId, initialAddresses, onAddressesUpdate }: AddressManagementProps) {
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses || [
    {
      id: '1',
      type: 'home',
      label: 'Home',
      address: 'Apartment 402, Green Valley Residency, Koramangala 5th Block, Bangalore - 560095',
      landmark: 'Near Sony Signal',
      phone: '+91 98765 43210',
      isDefault: true,
    },
    {
      id: '2',
      type: 'work',
      label: 'Office',
      address: 'Tech Park, 3rd Floor, Whitefield Main Road, Bangalore - 560066',
      landmark: 'Opposite to Metro Station',
      phone: '+91 98765 43210',
      isDefault: false,
    },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [formData, setFormData] = useState({
    type: 'home' as 'home' | 'work' | 'other',
    label: '',
    address: '',
    landmark: '',
    phone: '',
  });

  const handleAddAddress = () => {
    const newAddress: Address = {
      id: Date.now().toString(),
      ...formData,
      isDefault: addresses.length === 0,
    };
    const updatedAddresses = [...addresses, newAddress];
    setAddresses(updatedAddresses);
    if (onAddressesUpdate) {
      onAddressesUpdate(updatedAddresses);
    }
    setShowAddForm(false);
    resetForm();
  };

  const handleUpdateAddress = () => {
    if (!editingAddress) return;
    const updatedAddresses = addresses.map(addr => 
      addr.id === editingAddress.id 
        ? { ...addr, ...formData }
        : addr
    );
    setAddresses(updatedAddresses);
    if (onAddressesUpdate) {
      onAddressesUpdate(updatedAddresses);
    }
    setEditingAddress(null);
    resetForm();
  };

  const handleDeleteAddress = (id: string) => {
    const updatedAddresses = addresses.filter(addr => addr.id !== id);
    setAddresses(updatedAddresses);
    if (onAddressesUpdate) {
      onAddressesUpdate(updatedAddresses);
    }
  };

  const handleSetDefault = (id: string) => {
    const updatedAddresses = addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id,
    }));
    setAddresses(updatedAddresses);
    if (onAddressesUpdate) {
      onAddressesUpdate(updatedAddresses);
    }
  };

  const resetForm = () => {
    setFormData({
      type: 'home',
      label: '',
      address: '',
      landmark: '',
      phone: '',
    });
  };

  const startEdit = (address: Address) => {
    setEditingAddress(address);
    setFormData({
      type: address.type,
      label: address.label,
      address: address.address,
      landmark: address.landmark || '',
      phone: address.phone,
    });
    setShowAddForm(true);
  };

  const getAddressIcon = (type: string) => {
    switch (type) {
      case 'home': return Home;
      case 'work': return Briefcase;
      default: return MapPin;
    }
  };

  const getAddressColor = (type: string) => {
    switch (type) {
      case 'home': return 'from-blue-500 to-blue-600';
      case 'work': return 'from-purple-500 to-purple-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-6 shadow-lg sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-xl"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </motion.button>
            <div>
              <h1 className="text-white">Saved Addresses</h1>
              <p className="text-white/80 text-sm">{addresses.length} address(es)</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setShowAddForm(true);
              setEditingAddress(null);
              resetForm();
            }}
            className="p-3 bg-white/20 backdrop-blur-sm rounded-xl"
          >
            <Plus className="w-5 h-5 text-white" />
          </motion.button>
        </div>
      </div>

      {/* Addresses List */}
      <div className="px-6 py-6 space-y-4">
        {addresses.length === 0 ? (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">No saved addresses</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAddForm(true)}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Address</span>
            </motion.button>
          </div>
        ) : (
          addresses.map((address, index) => {
            const Icon = getAddressIcon(address.type);
            return (
              <motion.div
                key={address.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-md overflow-hidden"
              >
                <div className="p-5">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 bg-gradient-to-br ${getAddressColor(address.type)} rounded-xl flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-gray-900">{address.label}</p>
                          {address.isDefault && (
                            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full flex items-center gap-1">
                              <Star className="w-3 h-3 fill-green-700" />
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-gray-500 text-sm capitalize">{address.type}</p>
                      </div>
                    </div>
                  </div>

                  {/* Address Details */}
                  <div className="mb-4 space-y-2">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <p className="text-gray-700 text-sm">{address.address}</p>
                    </div>
                    {address.landmark && (
                      <div className="flex items-start gap-2">
                        <Navigation className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                        <p className="text-gray-600 text-sm">{address.landmark}</p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-4 border-t">
                    {!address.isDefault && (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSetDefault(address.id)}
                        className="flex-1 py-2.5 bg-purple-50 text-purple-600 rounded-xl text-sm flex items-center justify-center gap-2"
                      >
                        <Star className="w-4 h-4" />
                        Set Default
                      </motion.button>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => startEdit(address)}
                      className="flex-1 py-2.5 bg-blue-50 text-blue-600 rounded-xl text-sm flex items-center justify-center gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleDeleteAddress(address.id)}
                      className="flex-1 py-2.5 bg-red-50 text-red-600 rounded-xl text-sm flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Add/Edit Address Modal */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setShowAddForm(false);
              setEditingAddress(null);
              resetForm();
            }}
            className="fixed inset-0 bg-black/50 flex items-end z-50"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-t-3xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
                <h2 className="text-gray-900">
                  {editingAddress ? 'Edit Address' : 'Add New Address'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingAddress(null);
                    resetForm();
                  }}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="px-6 py-6 space-y-5">
                {/* Address Type */}
                <div>
                  <label className="text-sm text-gray-600 mb-3 block">Address Type</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'home', label: 'Home', icon: Home },
                      { value: 'work', label: 'Work', icon: Briefcase },
                      { value: 'other', label: 'Other', icon: MapPin },
                    ].map((type) => (
                      <button
                        key={type.value}
                        onClick={() => setFormData({ ...formData, type: type.value as any })}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          formData.type === type.value
                            ? 'border-purple-600 bg-purple-50'
                            : 'border-gray-200 bg-white'
                        }`}
                      >
                        <type.icon className={`w-6 h-6 mx-auto mb-2 ${
                          formData.type === type.value ? 'text-purple-600' : 'text-gray-400'
                        }`} />
                        <span className={`text-sm ${
                          formData.type === type.value ? 'text-purple-600' : 'text-gray-600'
                        }`}>
                          {type.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Label */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">Label</label>
                  <input
                    type="text"
                    value={formData.label}
                    onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600 transition-colors"
                    placeholder="e.g., Home, Office, Mom's Place"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">Complete Address</label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600 transition-colors resize-none"
                    placeholder="Enter complete address"
                    rows={3}
                  />
                </div>

                {/* Landmark */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">Landmark (Optional)</label>
                  <input
                    type="text"
                    value={formData.landmark}
                    onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600 transition-colors"
                    placeholder="e.g., Near Metro Station"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 block">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600 transition-colors"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={editingAddress ? handleUpdateAddress : handleAddAddress}
                  disabled={!formData.label || !formData.address || !formData.phone}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>{editingAddress ? 'Update Address' : 'Save Address'}</span>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}