import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, Package, Calendar, Clock, DollarSign, 
  Truck, LogOut, ArrowRight, Tv, Sofa, Refrigerator,
  Home, Phone, User, ChevronRight, Navigation, Plus, Minus,
  CheckCircle, X, Settings, CreditCard, Wallet, Menu
} from 'lucide-react';
import { UserProfileEnhanced } from './UserProfileEnhanced';

interface CustomerBookingProps {
  onLogout: () => void;
  onNewBooking: (booking: any) => void;
  userName?: string;
}

interface SelectedItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export function CustomerBooking({ onLogout, onNewBooking, userName = 'User' }: CustomerBookingProps) {
  const [step, setStep] = useState(1);
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'upi' | null>(null);
  const [userData, setUserData] = useState<any>(null);

  const items = [
    { id: 'tv', name: 'Television', icon: Tv, price: 350, color: 'from-blue-500 to-blue-600' },
    { id: 'refrigerator', name: 'Refrigerator', icon: Refrigerator, price: 450, color: 'from-green-500 to-green-600' },
    { id: 'sofa', name: 'Sofa Set', icon: Sofa, price: 550, color: 'from-purple-500 to-purple-600' },
    { id: 'table', name: 'Dining Table', icon: Package, price: 500, color: 'from-orange-500 to-orange-600' },
    { id: 'bed', name: 'Bed', icon: Home, price: 600, color: 'from-pink-500 to-pink-600' },
    { id: 'other', name: 'Other Items', icon: Package, price: 300, color: 'from-gray-500 to-gray-600' },
  ];

  // Load user data from localStorage
  useEffect(() => {
    const storedData = localStorage.getItem('userData');
    if (storedData) {
      const data = JSON.parse(storedData);
      setUserData(data);
      setCustomerName(data.fullName || userName);
      setCustomerPhone(data.phone || '');
    } else {
      setCustomerName(userName);
    }
  }, [userName]);

  const toggleItemSelection = (item: typeof items[0]) => {
    const existingItem = selectedItems.find(i => i.id === item.id);
    if (existingItem) {
      setSelectedItems(selectedItems.filter(i => i.id !== item.id));
    } else {
      setSelectedItems([...selectedItems, { id: item.id, name: item.name, price: item.price, quantity: 1 }]);
    }
  };

  const updateItemQuantity = (itemId: string, delta: number) => {
    setSelectedItems(selectedItems.map(item => {
      if (item.id === itemId) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const calculatePrice = () => {
    return selectedItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleBooking = () => {
    if (selectedItems.length === 0 || !pickup || !dropoff || !date || !time || !customerName || !customerPhone || !paymentMethod) {
      alert('Please fill all fields, select items, and choose payment method');
      return;
    }

    const orderId = '#C' + Math.floor(Math.random() * 10000);
    const totalAmount = calculatePrice();

    const newBooking = {
      id: orderId,
      customer: customerName,
      customerPhone: customerPhone,
      item: selectedItems.map(i => `${i.name} (x${i.quantity})`).join(', '),
      items: selectedItems,
      quantity: selectedItems.reduce((sum, i) => sum + i.quantity, 0),
      from: pickup,
      to: dropoff,
      distance: '5.2 km',
      amount: `₹${totalAmount}`,
      paymentMethod: paymentMethod,
      status: 'confirmed' as const,
      time: time,
      date: date,
      bookingTime: new Date()
    };

    setBookingDetails(newBooking);
    setShowSuccessPopup(true);

    setTimeout(() => {
      onNewBooking(newBooking);
    }, 2000);
  };

  const resetForm = () => {
    setStep(1);
    setSelectedItems([]);
    setPickup('');
    setDropoff('');
    setDate('');
    setTime('');
    setPaymentMethod(null);
    setShowSuccessPopup(false);
    setBookingDetails(null);
  };

  const recentBookings = [
    { id: '#B1235', item: 'TV 55 inch', date: 'Dec 1', amount: '₹350', status: 'Delivered' },
    { id: '#B1236', item: 'Sofa Set', date: 'Nov 28', amount: '₹550', status: 'Delivered' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-6 shadow-lg sticky top-0 z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-white mb-1"
            >
              Book Delivery
            </motion.h1>
            <p className="text-white/80 text-sm">Quick & Reliable Service</p>
          </div>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowSidebar(true)}
              className="p-3 bg-white/20 backdrop-blur-sm rounded-xl text-white hover:bg-white/30 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl text-white hover:bg-white/30 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </motion.button>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-2">
          {[
            { num: 1, label: 'Select' },
            { num: 2, label: 'Details' },
            { num: 3, label: 'Payment' }
          ].map((s, idx) => (
            <div key={s.num} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  step >= s.num 
                    ? 'bg-white text-purple-600' 
                    : 'bg-white/20 text-white'
                }`}>
                  {step > s.num ? <CheckCircle className="w-5 h-5" /> : s.num}
                </div>
                <span className="text-xs text-white/80 mt-1">{s.label}</span>
              </div>
              {idx < 2 && (
                <div className={`h-1 flex-1 -mt-4 ${
                  step > s.num ? 'bg-white' : 'bg-white/20'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 max-w-4xl mx-auto">
        {/* Step 1: Item Selection */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h2 className="text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-6 h-6 text-purple-600" />
                Select Items
              </h2>
              <p className="text-gray-600 text-sm mb-4">Choose one or more items to deliver</p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {items.map((item) => {
                  const selected = selectedItems.find(i => i.id === item.id);
                  return (
                    <motion.button
                      key={item.id}
                      onClick={() => toggleItemSelection(item)}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className={`relative p-4 rounded-xl border-2 transition-all ${
                        selected 
                          ? 'border-purple-600 bg-purple-50' 
                          : 'border-gray-200 hover:border-purple-300 bg-white'
                      }`}
                    >
                      <div className={`w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                        <item.icon className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-sm mb-1 text-gray-900">{item.name}</p>
                      <p className="text-xs text-purple-600">₹{item.price}</p>
                      {selected && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Selected Items */}
              {selectedItems.length > 0 && (
                <div className="border-t pt-4">
                  <h3 className="text-sm text-gray-700 mb-3">Selected Items:</h3>
                  <div className="space-y-2 mb-4">
                    {selectedItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                        <span className="text-sm text-gray-900">{item.name}</span>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                updateItemQuantity(item.id, -1);
                              }}
                              className="w-7 h-7 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 border"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-6 text-center text-sm">{item.quantity}</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                updateItemQuantity(item.id, 1);
                              }}
                              className="w-7 h-7 bg-white rounded-lg flex items-center justify-center hover:bg-gray-100 border"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <span className="text-sm text-purple-600 min-w-[3rem] text-right">₹{item.price * item.quantity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t">
                    <span className="text-gray-900">Total:</span>
                    <span className="text-purple-600 text-xl">₹{calculatePrice()}</span>
                  </div>
                </div>
              )}
            </div>

            {selectedItems.length > 0 && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(2)}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Continue</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            )}
          </motion.div>
        )}

        {/* Step 2: Booking Details */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h2 className="text-gray-900 mb-4">Delivery Details</h2>

              <div className="space-y-4">
                {/* Pickup Location */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600 transition-colors"
                    placeholder="Enter pickup address"
                  />
                </div>

                {/* Dropoff Location */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                    <Navigation className="w-4 h-4" />
                    Delivery Location
                  </label>
                  <input
                    type="text"
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600 transition-colors"
                    placeholder="Enter delivery address"
                  />
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Time
                    </label>
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600 transition-colors"
                    />
                  </div>
                </div>

                {/* Customer Details */}
                <div>
                  <label className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600 transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600 mb-2 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600 transition-colors"
                    placeholder="Enter your phone"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(1)}
                className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl"
              >
                Back
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(3)}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Continue</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h2 className="text-gray-900 mb-4">Payment Method</h2>

              <div className="space-y-3 mb-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setPaymentMethod('cash')}
                  className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all ${
                    paymentMethod === 'cash' ? 'border-purple-600 bg-purple-50' : 'border-gray-200'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    paymentMethod === 'cash' ? 'bg-purple-600' : 'bg-gray-100'
                  }`}>
                    <DollarSign className={`w-6 h-6 ${paymentMethod === 'cash' ? 'text-white' : 'text-gray-600'}`} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-gray-900">Cash on Delivery</p>
                    <p className="text-sm text-gray-500">Pay when you receive</p>
                  </div>
                  {paymentMethod === 'cash' && <CheckCircle className="w-6 h-6 text-purple-600" />}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setPaymentMethod('card')}
                  className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all ${
                    paymentMethod === 'card' ? 'border-purple-600 bg-purple-50' : 'border-gray-200'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    paymentMethod === 'card' ? 'bg-purple-600' : 'bg-gray-100'
                  }`}>
                    <CreditCard className={`w-6 h-6 ${paymentMethod === 'card' ? 'text-white' : 'text-gray-600'}`} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-gray-900">Card Payment</p>
                    <p className="text-sm text-gray-500">Credit/Debit card</p>
                  </div>
                  {paymentMethod === 'card' && <CheckCircle className="w-6 h-6 text-purple-600" />}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setPaymentMethod('upi')}
                  className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all ${
                    paymentMethod === 'upi' ? 'border-purple-600 bg-purple-50' : 'border-gray-200'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    paymentMethod === 'upi' ? 'bg-purple-600' : 'bg-gray-100'
                  }`}>
                    <Wallet className={`w-6 h-6 ${paymentMethod === 'upi' ? 'text-white' : 'text-gray-600'}`} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-gray-900">UPI Payment</p>
                    <p className="text-sm text-gray-500">GPay, PhonePe, Paytm</p>
                  </div>
                  {paymentMethod === 'upi' && <CheckCircle className="w-6 h-6 text-purple-600" />}
                </motion.button>
              </div>

              {/* Order Summary */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="text-sm text-gray-700 mb-3">Order Summary</h3>
                {selectedItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">{item.name} × {item.quantity}</span>
                    <span className="text-gray-900">₹{item.price * item.quantity}</span>
                  </div>
                ))}
                <div className="border-t border-gray-200 mt-3 pt-3 flex justify-between">
                  <span className="text-gray-900">Total:</span>
                  <span className="text-purple-600 text-xl">₹{calculatePrice()}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(2)}
                className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl"
              >
                Back
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBooking}
                className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg"
              >
                <CheckCircle className="w-5 h-5" />
                <span>Confirm Booking</span>
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Recent Bookings */}
        {step === 1 && (
          <div className="mt-6">
            <h3 className="text-gray-700 mb-3">Recent Bookings</h3>
            <div className="space-y-2">
              {recentBookings.map((booking) => (
                <motion.div
                  key={booking.id}
                  whileHover={{ scale: 1.01 }}
                  className="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">{booking.item}</p>
                      <p className="text-xs text-gray-500">{booking.id} • {booking.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-purple-600">{booking.amount}</p>
                    <p className="text-xs text-green-600">{booking.status}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Success Popup */}
      <AnimatePresence>
        {showSuccessPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6"
            onClick={() => {
              setShowSuccessPopup(false);
              resetForm();
            }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 10 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-20 h-20 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center"
              >
                <CheckCircle className="w-12 h-12 text-white" />
              </motion.div>
              <h2 className="text-gray-900 text-center mb-2">Booking Confirmed!</h2>
              <p className="text-gray-600 text-center text-sm mb-4">
                Your delivery has been scheduled
              </p>
              {bookingDetails && (
                <div className="bg-blue-50 rounded-xl p-4 mb-4">
                  <p className="text-sm text-blue-900 text-center">
                    ✅ Driver will be assigned shortly
                  </p>
                  <p className="text-xs text-blue-700 text-center mt-2">
                    Payment: {paymentMethod?.toUpperCase()} • ₹{calculatePrice()}
                  </p>
                </div>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setShowSuccessPopup(false);
                  resetForm();
                }}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl"
              >
                Done
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Sidebar */}
      <AnimatePresence>
        {showSidebar && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSidebar(false)}
              className="fixed inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-50 overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-gray-900">My Profile</h2>
                  <button onClick={() => setShowSidebar(false)} className="text-gray-500 hover:text-gray-700">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Profile Photo */}
                <div className="text-center mb-6">
                  {userData?.profilePhoto ? (
                    <img 
                      src={userData.profilePhoto} 
                      alt="Profile" 
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-purple-100"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-purple-100 mx-auto mb-4 flex items-center justify-center">
                      <User className="w-12 h-12 text-purple-600" />
                    </div>
                  )}
                  <h3 className="text-gray-900 mb-1">{userData?.fullName || 'User'}</h3>
                  <p className="text-sm text-gray-500">{userData?.email || 'user@example.com'}</p>
                </div>

                {/* Profile Details */}
                <div className="space-y-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-xs text-gray-500 mb-1">Phone Number</p>
                    <p className="text-gray-900">{userData?.phone || 'Not provided'}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-xs text-gray-500 mb-1">Address</p>
                    <p className="text-gray-900">{userData?.address || 'Not provided'}</p>
                    {userData?.city && (
                      <p className="text-sm text-gray-600 mt-1">
                        {userData.city}, {userData.state} - {userData.pincode}
                      </p>
                    )}
                  </div>
                </div>

                {/* Logout Button */}
                <button
                  onClick={() => {
                    setShowSidebar(false);
                    onLogout();
                  }}
                  className="w-full bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition-all flex items-center justify-center gap-2"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}