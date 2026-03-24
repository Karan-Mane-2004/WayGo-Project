import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { SplashScreen } from './components/SplashScreen';
import { LoginPage } from './components/LoginPage';
import { RegistrationPage } from './components/RegistrationPage';
import { CustomerBooking } from './components/CustomerBooking';
import { HomeScreen } from './components/HomeScreen';
import { OffersScreen } from './components/OffersScreen';
import { OrderHistory } from './components/OrderHistory';
import { AddressManagement } from './components/AddressManagement';
import { WalletScreen } from './components/WalletScreen';
import { HelpSupport } from './components/HelpSupport';
import { ProfileScreen } from './components/ProfileScreen';
import { EnhancedBottomNav } from './components/EnhancedBottomNav';
import { NotificationsScreen } from './components/NotificationsScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { OrderTrackingScreen } from './components/OrderTrackingScreen';
import { DriverDashboard } from './components/DriverDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { orderApi, userApi } from './utils/api';
import { getHealth } from './services/api';

interface Order {
  id: string;
  customer: string;
  customerPhone: string;
  customerId: string;
  customerEmail?: string;
  item: string;
  items?: { id: string; name: string; price: number; quantity: number; }[];
  quantity: number;
  from: string;
  to: string;
  distance: string;
  amount: string;
  status: 'pending' | 'assigned' | 'pickup' | 'in-transit' | 'delivered' | 'cancelled';
  time: string;
  date: string;
  bookingTime?: Date;
  paymentMethod?: string;
  orderedDate?: string;
  rating?: number;
  driverName?: string;
  driverPhone?: string;
  createdAt?: string;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showRegistration, setShowRegistration] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeScreen, setActiveScreen] = useState('home');
  const [trackingOrder, setTrackingOrder] = useState<Order | null>(null);
  const [serverHealth, setServerHealth] = useState<
    { status: 'ok' } | { status: 'error'; message: string } | null
  >(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await getHealth();
        if (!cancelled) setServerHealth(res?.status === 'ok' ? { status: 'ok' } : { status: 'error', message: 'Unexpected response' });
      } catch (err) {
        if (!cancelled) {
          setServerHealth({
            status: 'error',
            message: err instanceof Error ? err.message : 'Failed to reach backend',
          });
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Real-time order updates for customers
  useEffect(() => {
    if (currentUser?.role === 'customer' && isLoggedIn) {
      const interval = setInterval(() => {
        loadCustomerOrders(currentUser.id);
      }, 5000); // Poll every 5 seconds
      return () => clearInterval(interval);
    }
  }, [currentUser, isLoggedIn]);

  const handleLogin = (user: any) => {
    setIsLoggedIn(true);
    setCurrentUser(user);
    setActiveScreen('home');
    
    // Load customer orders if user is a customer
    if (user.role === 'customer') {
      loadCustomerOrders(user.id);
    }
  };

  const loadCustomerOrders = async (customerId: string) => {
    const result = await orderApi.getCustomerOrders(customerId);
    if (result.success && result.data?.orders) {
      setOrders(result.data.orders);
    }
  };

  const handleRegister = () => {
    setShowRegistration(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveScreen('home');
    setOrders([]);
    setCurrentUser(null);
  };

  const handleNewBooking = async (booking: any) => {
    // Create order in database
    const orderData = {
      customerId: currentUser.id,
      customer: booking.customer,
      customerPhone: booking.customerPhone,
      customerEmail: currentUser.email,
      item: booking.item,
      items: booking.items,
      quantity: booking.quantity,
      from: booking.from,
      to: booking.to,
      distance: booking.distance,
      amount: booking.amount,
      paymentMethod: booking.paymentMethod,
      time: booking.time,
      date: booking.date,
    };

    const result = await orderApi.create(orderData);
    
    if (result.success && result.data?.order) {
      console.log('Order created successfully:', result.data.order);
      const createdOrder = result.data.order;
      
      // Add to local orders array for tracking
      setOrders([createdOrder, ...orders]);
      
      // Show tracking screen
      setTrackingOrder(createdOrder);
    } else {
      console.error('Failed to create order:', result.error);
      alert('Failed to create order. Please try again.');
    }
  };

  const handleNavigate = (screen: string) => {
    setActiveScreen(screen);
  };

  const handleTrackOrder = (order: Order) => {
    setTrackingOrder(order);
  };

  const handleCloseTracking = () => {
    // When tracking is closed, update the order status to delivered
    if (trackingOrder) {
      setOrders(orders.map(order => 
        order.id === trackingOrder.id 
          ? { ...order, status: 'delivered' as const, rating: undefined }
          : order
      ));
    }
    setTrackingOrder(null);
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status } : order
    ));
  };

  const handleRateOrder = (orderId: string, rating: number) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, rating } : order
    ));
  };

  const handleUpdateProfile = async (data: { name?: string; phone?: string; address?: string }) => {
    if (!currentUser) return;
    
    const result = await userApi.updateProfile(currentUser.id, data);
    if (result.success && result.data?.user) {
      setCurrentUser(result.data.user);
    }
  };

  const handleUpdateAddresses = async (addresses: any[]) => {
    if (!currentUser) return;
    
    const result = await userApi.updateAddresses(currentUser.id, addresses);
    if (result.success && result.data?.user) {
      setCurrentUser(result.data.user);
    }
  };

  // Get default address for display
  const getDefaultAddress = () => {
    if (!currentUser?.addresses || currentUser.addresses.length === 0) {
      return "Select delivery address";
    }
    const defaultAddr = currentUser.addresses.find((a: any) => a.isDefault);
    return defaultAddr ? defaultAddr.address : currentUser.addresses[0].address;
  };

  return (
    <div className="min-h-screen">
      {serverHealth?.status === 'ok' ? (
        <div className="fixed top-3 right-3 z-50 rounded-full bg-emerald-600/90 px-3 py-1 text-xs font-semibold text-white shadow">
          Server Connected ✅
        </div>
      ) : serverHealth?.status === 'error' ? (
        <div className="fixed top-3 right-3 z-50 rounded-full bg-rose-600/90 px-3 py-1 text-xs font-semibold text-white shadow">
          Server Offline
        </div>
      ) : null}
      <AnimatePresence mode="wait">
        {showSplash ? (
          <SplashScreen key="splash" onComplete={() => setShowSplash(false)} />
        ) : showRegistration ? (
          <RegistrationPage 
            key="register" 
            onRegister={handleRegister}
            onBackToLogin={() => setShowRegistration(false)}
          />
        ) : !isLoggedIn ? (
          <LoginPage 
            key="login" 
            onLogin={handleLogin}
            onShowRegistration={() => setShowRegistration(true)}
          />
        ) : currentUser?.role === 'driver' ? (
          <DriverDashboard 
            key="driver-dashboard"
            user={currentUser}
            onLogout={handleLogout}
          />
        ) : currentUser?.role === 'admin' ? (
          <AdminDashboard 
            key="admin-dashboard"
            user={currentUser}
            onLogout={handleLogout}
          />
        ) : trackingOrder ? (
          <OrderTrackingScreen
            key="tracking"
            order={trackingOrder as any}
            onClose={handleCloseTracking}
          />
        ) : (
          <div key="main-app">
            {activeScreen === 'home' && (
              <HomeScreen 
                onNavigate={handleNavigate} 
                userName={currentUser?.name}
                userLocation={getDefaultAddress()}
              />
            )}
            {activeScreen === 'booking' && (
              <CustomerBooking 
                onLogout={handleLogout} 
                onNewBooking={handleNewBooking}
                userName={currentUser?.name}
              />
            )}
            {activeScreen === 'offers' && (
              <OffersScreen onBack={() => handleNavigate('home')} />
            )}
            {activeScreen === 'orders' && (
              <OrderHistory 
                orders={orders as any}
                onBack={() => handleNavigate('home')}
                onTrackOrder={handleTrackOrder}
                onRateOrder={handleRateOrder}
              />
            )}
            {activeScreen === 'address' && (
              <AddressManagement 
                onBack={() => handleNavigate('profile')} 
                userId={currentUser?.id}
                initialAddresses={currentUser?.addresses || []}
                onAddressesUpdate={handleUpdateAddresses}
              />
            )}
            {activeScreen === 'wallet' && (
              <WalletScreen onBack={() => handleNavigate('profile')} />
            )}
            {activeScreen === 'help' && (
              <HelpSupport onBack={() => handleNavigate('profile')} />
            )}
            {activeScreen === 'notifications' && (
              <NotificationsScreen onBack={() => handleNavigate('profile')} />
            )}
            {activeScreen === 'profile' && (
              <ProfileScreen 
                onNavigate={handleNavigate}
                onLogout={handleLogout}
                userName={currentUser?.name}
                userEmail={currentUser?.email}
                userPhone={currentUser?.phone}
                defaultAddress={getDefaultAddress()}
                onUpdateProfile={handleUpdateProfile}
                onUpdateAddresses={handleUpdateAddresses}
              />
            )}
            {activeScreen === 'settings' && (
              <SettingsScreen onBack={() => handleNavigate('profile')} />
            )}
            
            <EnhancedBottomNav 
              activeScreen={activeScreen}
              onNavigate={handleNavigate}
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}