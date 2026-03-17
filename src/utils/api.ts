import { projectId, publicAnonKey } from './supabase/info';
import { 
  localUserApi, 
  localOrderApi, 
  localAdminApi,
  initializeDemoData 
} from './localStorage';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-47828790`;

// Track if backend is available
let backendAvailable: boolean | null = null;

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

// Check if backend is available
async function checkBackendHealth(): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 second timeout

    const response = await fetch(`${API_BASE_URL}/health`, {
      headers: { 'Authorization': `Bearer ${publicAnonKey}` },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    return response.ok;
  } catch (error) {
    return false;
  }
}

// Initialize
initializeDemoData();

// Helper function for API calls with fallback
async function apiCall<T = any>(
  endpoint: string,
  options: RequestInit = {},
  fallbackFn?: () => any
): Promise<ApiResponse<T>> {
  // Check backend on first call
  if (backendAvailable === null) {
    backendAvailable = await checkBackendHealth();
    console.log(`Backend status: ${backendAvailable ? '✅ Online' : '⚠️ Offline - Using localStorage'}`);
  }

  // If backend is not available, use fallback immediately
  if (!backendAvailable && fallbackFn) {
    console.log(`Using localStorage for: ${endpoint}`);
    return fallbackFn();
  }

  try {
    console.log(`API Call: ${endpoint}`);
    const url = `${API_BASE_URL}${endpoint}`;
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`,
        ...options.headers,
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);
    console.log(`Response status: ${response.status}`);
    
    const data = await response.json();

    if (!response.ok) {
      console.error(`API Error (${endpoint}):`, data.error || 'Unknown error');
      
      // Fallback to localStorage on error
      if (fallbackFn) {
        console.log(`Falling back to localStorage for: ${endpoint}`);
        return fallbackFn();
      }
      
      return { success: false, error: data.error || 'Request failed' };
    }

    return { success: true, data };
  } catch (error) {
    console.error(`Network Error (${endpoint}):`, error);
    
    // Mark backend as unavailable
    backendAvailable = false;
    
    // Use fallback if available
    if (fallbackFn) {
      console.log(`Using localStorage fallback for: ${endpoint}`);
      return fallbackFn();
    }
    
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Network error occurred'
    };
  }
}

// ==================== USER API ====================

export const userApi = {
  register: async (userData: {
    name: string;
    email: string;
    phone: string;
    password: string;
    role: 'customer' | 'driver' | 'admin';
  }) => {
    return apiCall('/users/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }, () => localUserApi.register(userData));
  },

  login: async (credentials: {
    email: string;
    password: string;
    role: 'customer' | 'driver' | 'admin';
  }) => {
    return apiCall('/users/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }, () => localUserApi.login(credentials));
  },

  getUser: async (userId: string) => {
    return apiCall(`/users/${userId}`, {}, () => localUserApi.getUser(userId));
  },

  updateDriverStatus: async (userId: string, status: 'online' | 'offline') => {
    return apiCall('/drivers/status', {
      method: 'PUT',
      body: JSON.stringify({ userId, status }),
    }, () => localUserApi.updateDriverStatus(userId, status));
  },

  updateProfile: async (userId: string, data: { name?: string; phone?: string; address?: string }) => {
    return apiCall('/users/profile', {
      method: 'PUT',
      body: JSON.stringify({ userId, ...data }),
    }, () => {
      const users = JSON.parse(localStorage.getItem('deliverease_users') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === userId);
      if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...data };
        localStorage.setItem('deliverease_users', JSON.stringify(users));
      }
      return { success: true, user: users[userIndex] };
    });
  },

  updateAddresses: async (userId: string, addresses: any[]) => {
    return apiCall('/users/addresses', {
      method: 'PUT',
      body: JSON.stringify({ userId, addresses }),
    }, () => {
      const users = JSON.parse(localStorage.getItem('deliverease_users') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === userId);
      if (userIndex !== -1) {
        users[userIndex].addresses = addresses;
        localStorage.setItem('deliverease_users', JSON.stringify(users));
      }
      return { success: true, user: users[userIndex] };
    });
  },
};

// ==================== ORDER API ====================

export const orderApi = {
  create: async (orderData: any) => {
    return apiCall('/orders/create', {
      method: 'POST',
      body: JSON.stringify(orderData),
    }, () => localOrderApi.create(orderData));
  },

  getCustomerOrders: async (customerId: string) => {
    return apiCall(`/orders/customer/${customerId}`, {}, () => localOrderApi.getCustomerOrders(customerId));
  },

  getPendingOrders: async () => {
    return apiCall('/orders/pending', {}, () => localOrderApi.getPendingOrders());
  },

  getDriverOrders: async (driverId: string) => {
    return apiCall(`/orders/driver/${driverId}`, {}, () => localOrderApi.getDriverOrders(driverId));
  },

  acceptOrder: async (orderId: string, driverId: string, driverName: string, driverPhone: string) => {
    return apiCall('/orders/accept', {
      method: 'POST',
      body: JSON.stringify({ orderId, driverId, driverName, driverPhone }),
    }, () => localOrderApi.acceptOrder(orderId, driverId, driverName, driverPhone));
  },

  updateStatus: async (orderId: string, status: string, driverId?: string) => {
    return apiCall('/orders/status', {
      method: 'PUT',
      body: JSON.stringify({ orderId, status, driverId }),
    }, () => localOrderApi.updateStatus(orderId, status, driverId));
  },

  getOrder: async (orderId: string) => {
    return apiCall(`/orders/${orderId}`, {}, () => localOrderApi.getOrder(orderId));
  },
};

// ==================== ADMIN API ====================

export const adminApi = {
  getUsersByRole: async (role: 'customer' | 'driver' | 'admin') => {
    return apiCall(`/admin/users/${role}`, {}, () => localAdminApi.getUsersByRole(role));
  },

  getAllOrders: async () => {
    return apiCall('/admin/orders', {}, () => localAdminApi.getAllOrders());
  },

  getStats: async () => {
    return apiCall('/admin/stats', {}, () => localAdminApi.getStats());
  },

  deleteUser: async (userId: string) => {
    return apiCall(`/admin/users/${userId}`, {
      method: 'DELETE',
    }, () => localAdminApi.deleteUser(userId));
  },
};