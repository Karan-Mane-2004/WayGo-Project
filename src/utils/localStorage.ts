// Fallback local storage implementation when backend is unavailable

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'customer' | 'driver' | 'admin';
  status?: string;
  totalOrders?: number;
  rating?: number;
  earnings?: number;
  createdAt: string;
}

interface Order {
  id: string;
  customerId: string;
  customer: string;
  customerPhone: string;
  customerEmail?: string;
  item: string;
  items?: any[];
  quantity: number;
  from: string;
  to: string;
  distance: string;
  amount: string;
  status: string;
  paymentMethod?: string;
  time: string;
  date: string;
  createdAt: string;
  updatedAt: string;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  assignedAt?: string;
  pickedUpAt?: string;
  inTransitAt?: string;
  deliveredAt?: string;
}

// Initialize demo users
export function initializeDemoData() {
  const users = localStorage.getItem('deliverease_users');
  if (!users) {
    const demoUsers: User[] = [
      {
        id: 'customer_1',
        name: 'Rajesh Kumar',
        email: 'customer@demo.com',
        phone: '+91 98765 43210',
        password: 'password',
        role: 'customer',
        totalOrders: 0,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'driver_1',
        name: 'Arjun Singh',
        email: 'driver@demo.com',
        phone: '+91 98765 43211',
        password: 'password',
        role: 'driver',
        status: 'offline',
        totalOrders: 0,
        rating: 5.0,
        earnings: 0,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'admin_1',
        name: 'Admin User',
        email: 'admin@demo.com',
        phone: '+91 98765 43212',
        password: 'password',
        role: 'admin',
        totalOrders: 0,
        createdAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem('deliverease_users', JSON.stringify(demoUsers));
    console.log('✅ Demo users initialized in localStorage');
  }

  // Initialize empty orders array if not exists
  const orders = localStorage.getItem('deliverease_orders');
  if (!orders) {
    localStorage.setItem('deliverease_orders', JSON.stringify([]));
  }
}

// User operations
export const localUserApi = {
  register: (userData: Omit<User, 'id' | 'createdAt'>) => {
    const users: User[] = JSON.parse(localStorage.getItem('deliverease_users') || '[]');
    
    // Check if user exists
    const existing = users.find(u => u.email === userData.email);
    if (existing) {
      return { success: false, error: 'User already exists with this email' };
    }

    const newUser: User = {
      ...userData,
      id: `${userData.role}_${Date.now()}`,
      totalOrders: 0,
      status: userData.role === 'driver' ? 'offline' : undefined,
      rating: userData.role === 'driver' ? 5.0 : undefined,
      earnings: userData.role === 'driver' ? 0 : undefined,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem('deliverease_users', JSON.stringify(users));

    const { password, ...userWithoutPassword } = newUser;
    return { success: true, data: { user: userWithoutPassword } };
  },

  login: (credentials: { email: string; password: string; role: string }) => {
    const users: User[] = JSON.parse(localStorage.getItem('deliverease_users') || '[]');
    
    const user = users.find(u => 
      u.email === credentials.email && 
      u.password === credentials.password &&
      u.role === credentials.role
    );

    if (!user) {
      return { success: false, error: 'Invalid credentials' };
    }

    const { password, ...userWithoutPassword } = user;
    return { success: true, data: { user: userWithoutPassword } };
  },

  getUser: (userId: string) => {
    const users: User[] = JSON.parse(localStorage.getItem('deliverease_users') || '[]');
    const user = users.find(u => u.id === userId);
    
    if (!user) {
      return { success: false, error: 'User not found' };
    }

    const { password, ...userWithoutPassword } = user;
    return { success: true, data: { user: userWithoutPassword } };
  },

  updateDriverStatus: (userId: string, status: 'online' | 'offline') => {
    const users: User[] = JSON.parse(localStorage.getItem('deliverease_users') || '[]');
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
      return { success: false, error: 'Driver not found' };
    }

    users[userIndex].status = status;
    localStorage.setItem('deliverease_users', JSON.stringify(users));

    const { password, ...userWithoutPassword } = users[userIndex];
    return { success: true, data: { user: userWithoutPassword } };
  },
};

// Order operations
export const localOrderApi = {
  create: (orderData: any) => {
    const orders: Order[] = JSON.parse(localStorage.getItem('deliverease_orders') || '[]');
    
    const orderId = `ORD${Date.now()}${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
    const newOrder: Order = {
      id: orderId,
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      driverId: null,
      driverName: null,
      driverPhone: null,
    };

    orders.unshift(newOrder);
    localStorage.setItem('deliverease_orders', JSON.stringify(orders));

    return { success: true, data: { order: newOrder } };
  },

  getCustomerOrders: (customerId: string) => {
    const orders: Order[] = JSON.parse(localStorage.getItem('deliverease_orders') || '[]');
    const customerOrders = orders.filter(o => o.customerId === customerId);
    
    return { success: true, data: { orders: customerOrders } };
  },

  getPendingOrders: () => {
    const orders: Order[] = JSON.parse(localStorage.getItem('deliverease_orders') || '[]');
    const pendingOrders = orders.filter(o => o.status === 'pending');
    
    return { success: true, data: { orders: pendingOrders } };
  },

  getDriverOrders: (driverId: string) => {
    const orders: Order[] = JSON.parse(localStorage.getItem('deliverease_orders') || '[]');
    const driverOrders = orders.filter(o => o.driverId === driverId);
    
    return { success: true, data: { orders: driverOrders } };
  },

  acceptOrder: (orderId: string, driverId: string, driverName: string, driverPhone: string) => {
    const orders: Order[] = JSON.parse(localStorage.getItem('deliverease_orders') || '[]');
    const orderIndex = orders.findIndex(o => o.id === orderId);
    
    if (orderIndex === -1) {
      return { success: false, error: 'Order not found' };
    }

    if (orders[orderIndex].status !== 'pending') {
      return { success: false, error: 'Order already assigned' };
    }

    orders[orderIndex].status = 'assigned';
    orders[orderIndex].driverId = driverId;
    orders[orderIndex].driverName = driverName;
    orders[orderIndex].driverPhone = driverPhone;
    orders[orderIndex].assignedAt = new Date().toISOString();
    orders[orderIndex].updatedAt = new Date().toISOString();

    localStorage.setItem('deliverease_orders', JSON.stringify(orders));

    return { success: true, data: { order: orders[orderIndex] } };
  },

  updateStatus: (orderId: string, status: string, driverId?: string) => {
    const orders: Order[] = JSON.parse(localStorage.getItem('deliverease_orders') || '[]');
    const orderIndex = orders.findIndex(o => o.id === orderId);
    
    if (orderIndex === -1) {
      return { success: false, error: 'Order not found' };
    }

    orders[orderIndex].status = status;
    orders[orderIndex].updatedAt = new Date().toISOString();

    if (status === 'pickup') {
      orders[orderIndex].pickedUpAt = new Date().toISOString();
    } else if (status === 'in-transit') {
      orders[orderIndex].inTransitAt = new Date().toISOString();
    } else if (status === 'delivered') {
      orders[orderIndex].deliveredAt = new Date().toISOString();
      
      // Update driver earnings
      if (orders[orderIndex].driverId) {
        const users: User[] = JSON.parse(localStorage.getItem('deliverease_users') || '[]');
        const driverIndex = users.findIndex(u => u.id === orders[orderIndex].driverId);
        if (driverIndex !== -1) {
          users[driverIndex].totalOrders = (users[driverIndex].totalOrders || 0) + 1;
          const orderAmount = parseFloat(orders[orderIndex].amount.replace('₹', '').replace(',', ''));
          users[driverIndex].earnings = (users[driverIndex].earnings || 0) + orderAmount;
          localStorage.setItem('deliverease_users', JSON.stringify(users));
        }
      }
    }

    localStorage.setItem('deliverease_orders', JSON.stringify(orders));

    return { success: true, data: { order: orders[orderIndex] } };
  },

  getOrder: (orderId: string) => {
    const orders: Order[] = JSON.parse(localStorage.getItem('deliverease_orders') || '[]');
    const order = orders.find(o => o.id === orderId);
    
    if (!order) {
      return { success: false, error: 'Order not found' };
    }

    return { success: true, data: { order } };
  },
};

// Admin operations
export const localAdminApi = {
  getUsersByRole: (role: string) => {
    const users: User[] = JSON.parse(localStorage.getItem('deliverease_users') || '[]');
    const filteredUsers = users.filter(u => u.role === role).map(({ password, ...user }) => user);
    
    return { success: true, data: { users: filteredUsers } };
  },

  getAllOrders: () => {
    const orders: Order[] = JSON.parse(localStorage.getItem('deliverease_orders') || '[]');
    return { success: true, data: { orders } };
  },

  getStats: () => {
    const users: User[] = JSON.parse(localStorage.getItem('deliverease_users') || '[]');
    const orders: Order[] = JSON.parse(localStorage.getItem('deliverease_orders') || '[]');

    const totalRevenue = orders.reduce((sum, order) => {
      if (order.status === 'delivered') {
        return sum + parseFloat(order.amount.replace('₹', '').replace(',', ''));
      }
      return sum;
    }, 0);

    const stats = {
      totalCustomers: users.filter(u => u.role === 'customer').length,
      totalDrivers: users.filter(u => u.role === 'driver').length,
      totalOrders: orders.length,
      pendingOrders: orders.filter(o => o.status === 'pending').length,
      activeOrders: orders.filter(o => ['assigned', 'pickup', 'in-transit'].includes(o.status)).length,
      completedOrders: orders.filter(o => o.status === 'delivered').length,
      cancelledOrders: orders.filter(o => o.status === 'cancelled').length,
      totalRevenue,
    };

    return { success: true, data: { stats } };
  },

  deleteUser: (userId: string) => {
    const users: User[] = JSON.parse(localStorage.getItem('deliverease_users') || '[]');
    const filteredUsers = users.filter(u => u.id !== userId);
    
    if (users.length === filteredUsers.length) {
      return { success: false, error: 'User not found' };
    }

    localStorage.setItem('deliverease_users', JSON.stringify(filteredUsers));
    return { success: true, data: { message: 'User deleted successfully' } };
  },
};
