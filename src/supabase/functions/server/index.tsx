import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

function getRequiredEnv(name: "SUPABASE_URL" | "SUPABASE_SERVICE_ROLE_KEY"): string {
  const value = Deno.env.get(name);
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}. ` +
        `Create a root .env and run with: --allow-env --env-file=../../../../.env`,
    );
  }
  return value;
}

function validateEnv() {
  // Fail fast with a clear error before the server starts.
  getRequiredEnv("SUPABASE_URL");
  getRequiredEnv("SUPABASE_SERVICE_ROLE_KEY");
}

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

app.onError((err, c) => {
  console.error("Unhandled server error:", err);
  return c.json(
    {
      success: false,
      error: err instanceof Error ? err.message : "Unknown server error",
    },
    500,
  );
});

// Initialize demo accounts on server startup
async function initializeDemoAccounts() {
  console.log('🔄 Checking for demo accounts...');
  
  const demoAccounts = [
    {
      id: 'customer_demo_1',
      name: 'Rajesh Kumar',
      email: 'customer@demo.com',
      phone: '+91 98765 43210',
      password: 'password',
      role: 'customer',
      status: 'active',
      totalOrders: 0,
      addresses: [
        {
          id: '1',
          type: 'home',
          label: 'Home',
          address: 'Apartment 402, Green Valley Residency, Koramangala 5th Block, Bangalore - 560095',
          landmark: 'Near Sony Signal',
          phone: '+91 98765 43210',
          isDefault: true,
        }
      ],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'driver_demo_1',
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
      id: 'admin_demo_1',
      name: 'Admin User',
      email: 'admin@demo.com',
      phone: '+91 98765 43212',
      password: 'password',
      role: 'admin',
      status: 'active',
      totalOrders: 0,
      createdAt: new Date().toISOString(),
    },
  ];

  for (const account of demoAccounts) {
    const existing = await kv.get(`user:${account.email}`);
    if (!existing) {
      await kv.set(`user:${account.email}`, account);
      await kv.set(`user_by_id:${account.id}`, account);
      
      // Add to role-specific list
      const roleUsers = await kv.get(`users:${account.role}`) || [];
      if (!roleUsers.includes(account.id)) {
        roleUsers.push(account.id);
        await kv.set(`users:${account.role}`, roleUsers);
      }
      
      console.log(`✅ Created demo ${account.role}: ${account.email}`);
    } else {
      console.log(`✓ Demo ${account.role} already exists: ${account.email}`);
    }
  }
  
  console.log('✅ Demo accounts initialization complete');
}

// Initialize demo accounts
initializeDemoAccounts().catch(console.error);

// Root health check endpoint (local dev + generic monitoring)
app.get("/health", (c) => {
  return c.json({ status: "ok" });
});

// DB connectivity check endpoint
app.get("/test-db", async (c) => {
  const key = `test:${Date.now()}`;
  const payload = { ok: true, at: new Date().toISOString() };
  try {
    await kv.set(key, payload);
    const value = await kv.get(key);
    return c.json({ success: true, key, value });
  } catch (err) {
    console.error("DB test failed:", err);
    return c.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "DB test failed",
      },
      500,
    );
  }
});

// Health check endpoint
app.get("/make-server-47828790/health", (c) => {
  return c.json({ status: "ok" });
});

// Manual initialization endpoint (for debugging)
app.post("/make-server-47828790/init", async (c) => {
  try {
    await initializeDemoAccounts();
    return c.json({ success: true, message: "Demo accounts initialized" });
  } catch (error) {
    console.error("Error initializing demo accounts:", error);
    return c.json({ error: "Failed to initialize demo accounts" }, 500);
  }
});

// ==================== USER ROUTES ====================

// Register new user (customer, driver, or admin)
app.post("/make-server-47828790/users/register", async (c) => {
  try {
    const { name, email, phone, password, role } = await c.req.json();
    
    if (!name || !email || !phone || !password || !role) {
      return c.json({ error: "All fields are required" }, 400);
    }

    // Check if user already exists
    const existingUser = await kv.get(`user:${email}`);
    if (existingUser) {
      return c.json({ error: "User already exists with this email" }, 400);
    }

    const userId = `${role}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const user = {
      id: userId,
      name,
      email,
      phone,
      password, // In production, hash this!
      role, // customer, driver, admin
      status: role === 'driver' ? 'offline' : 'active',
      createdAt: new Date().toISOString(),
      totalOrders: 0,
      rating: role === 'driver' ? 5.0 : undefined,
      earnings: role === 'driver' ? 0 : undefined,
    };

    await kv.set(`user:${email}`, user);
    await kv.set(`user_by_id:${userId}`, user);
    
    // Add to role-specific list
    const roleUsers = await kv.get(`users:${role}`) || [];
    roleUsers.push(userId);
    await kv.set(`users:${role}`, roleUsers);

    console.log(`User registered successfully: ${email} as ${role}`);
    return c.json({ success: true, user: { ...user, password: undefined } });
  } catch (error) {
    console.error("Error in user registration:", error);
    return c.json({ error: "Failed to register user" }, 500);
  }
});

// User login
app.post("/make-server-47828790/users/login", async (c) => {
  try {
    const { email, password, role } = await c.req.json();
    
    if (!email || !password || !role) {
      return c.json({ error: "Email, password, and role are required" }, 400);
    }

    const user = await kv.get(`user:${email}`);
    
    if (!user) {
      return c.json({ error: "Invalid credentials" }, 401);
    }

    if (user.password !== password) {
      return c.json({ error: "Invalid credentials" }, 401);
    }

    if (user.role !== role) {
      return c.json({ error: `Please login as ${user.role}` }, 401);
    }

    console.log(`User logged in successfully: ${email} as ${role}`);
    return c.json({ success: true, user: { ...user, password: undefined } });
  } catch (error) {
    console.error("Error in user login:", error);
    return c.json({ error: "Failed to login" }, 500);
  }
});

// Get user by ID
app.get("/make-server-47828790/users/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const user = await kv.get(`user_by_id:${userId}`);
    
    if (!user) {
      return c.json({ error: "User not found" }, 404);
    }

    return c.json({ success: true, user: { ...user, password: undefined } });
  } catch (error) {
    console.error("Error fetching user:", error);
    return c.json({ error: "Failed to fetch user" }, 500);
  }
});

// Update driver status (online/offline)
app.put("/make-server-47828790/drivers/status", async (c) => {
  try {
    const { userId, status } = await c.req.json();
    
    const user = await kv.get(`user_by_id:${userId}`);
    if (!user || user.role !== 'driver') {
      return c.json({ error: "Driver not found" }, 404);
    }

    user.status = status;
    await kv.set(`user_by_id:${userId}`, user);
    await kv.set(`user:${user.email}`, user);

    console.log(`Driver status updated: ${userId} is now ${status}`);
    return c.json({ success: true, user: { ...user, password: undefined } });
  } catch (error) {
    console.error("Error updating driver status:", error);
    return c.json({ error: "Failed to update status" }, 500);
  }
});

// Update user profile
app.put("/make-server-47828790/users/profile", async (c) => {
  try {
    const { userId, name, phone, address } = await c.req.json();
    
    const user = await kv.get(`user_by_id:${userId}`);
    if (!user) {
      return c.json({ error: "User not found" }, 404);
    }

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (address) user.address = address;
    
    user.updatedAt = new Date().toISOString();
    
    await kv.set(`user_by_id:${userId}`, user);
    await kv.set(`user:${user.email}`, user);

    console.log(`User profile updated: ${userId}`);
    return c.json({ success: true, user: { ...user, password: undefined } });
  } catch (error) {
    console.error("Error updating user profile:", error);
    return c.json({ error: "Failed to update profile" }, 500);
  }
});

// Save user addresses
app.put("/make-server-47828790/users/addresses", async (c) => {
  try {
    const { userId, addresses } = await c.req.json();
    
    const user = await kv.get(`user_by_id:${userId}`);
    if (!user) {
      return c.json({ error: "User not found" }, 404);
    }

    user.addresses = addresses;
    user.updatedAt = new Date().toISOString();
    
    await kv.set(`user_by_id:${userId}`, user);
    await kv.set(`user:${user.email}`, user);

    console.log(`User addresses updated: ${userId}`);
    return c.json({ success: true, user: { ...user, password: undefined } });
  } catch (error) {
    console.error("Error updating user addresses:", error);
    return c.json({ error: "Failed to update addresses" }, 500);
  }
});

// ==================== ORDER ROUTES ====================

// Create new order (customer booking)
app.post("/make-server-47828790/orders/create", async (c) => {
  try {
    const orderData = await c.req.json();
    
    const orderId = `ORD${Date.now()}${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
    const order = {
      id: orderId,
      ...orderData,
      status: 'pending', // pending, assigned, pickup, in-transit, delivered, cancelled
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      driverId: null,
      driverName: null,
      driverPhone: null,
    };

    await kv.set(`order:${orderId}`, order);
    
    // Add to customer's orders
    const customerOrders = await kv.get(`customer_orders:${orderData.customerId}`) || [];
    customerOrders.unshift(orderId);
    await kv.set(`customer_orders:${orderData.customerId}`, customerOrders);
    
    // Add to pending orders list (for drivers to see)
    const pendingOrders = await kv.get(`orders:pending`) || [];
    pendingOrders.unshift(orderId);
    await kv.set(`orders:pending`, pendingOrders);

    console.log(`Order created successfully: ${orderId}`);
    return c.json({ success: true, order });
  } catch (error) {
    console.error("Error creating order:", error);
    return c.json({ error: "Failed to create order" }, 500);
  }
});

// Get customer orders
app.get("/make-server-47828790/orders/customer/:customerId", async (c) => {
  try {
    const customerId = c.req.param("customerId");
    const orderIds = await kv.get(`customer_orders:${customerId}`) || [];
    
    const orders = [];
    for (const orderId of orderIds) {
      const order = await kv.get(`order:${orderId}`);
      if (order) orders.push(order);
    }

    return c.json({ success: true, orders });
  } catch (error) {
    console.error("Error fetching customer orders:", error);
    return c.json({ error: "Failed to fetch orders" }, 500);
  }
});

// Get pending orders (for drivers)
app.get("/make-server-47828790/orders/pending", async (c) => {
  try {
    const orderIds = await kv.get(`orders:pending`) || [];
    
    const orders = [];
    for (const orderId of orderIds) {
      const order = await kv.get(`order:${orderId}`);
      if (order && order.status === 'pending') {
        orders.push(order);
      }
    }

    return c.json({ success: true, orders });
  } catch (error) {
    console.error("Error fetching pending orders:", error);
    return c.json({ error: "Failed to fetch pending orders" }, 500);
  }
});

// Get driver orders
app.get("/make-server-47828790/orders/driver/:driverId", async (c) => {
  try {
    const driverId = c.req.param("driverId");
    const orderIds = await kv.get(`driver_orders:${driverId}`) || [];
    
    const orders = [];
    for (const orderId of orderIds) {
      const order = await kv.get(`order:${orderId}`);
      if (order) orders.push(order);
    }

    return c.json({ success: true, orders });
  } catch (error) {
    console.error("Error fetching driver orders:", error);
    return c.json({ error: "Failed to fetch driver orders" }, 500);
  }
});

// Driver accepts order
app.post("/make-server-47828790/orders/accept", async (c) => {
  try {
    const { orderId, driverId, driverName, driverPhone } = await c.req.json();
    
    const order = await kv.get(`order:${orderId}`);
    if (!order) {
      return c.json({ error: "Order not found" }, 404);
    }

    if (order.status !== 'pending') {
      return c.json({ error: "Order already assigned" }, 400);
    }

    order.status = 'assigned';
    order.driverId = driverId;
    order.driverName = driverName;
    order.driverPhone = driverPhone;
    order.assignedAt = new Date().toISOString();
    order.updatedAt = new Date().toISOString();

    await kv.set(`order:${orderId}`, order);
    
    // Add to driver's orders
    const driverOrders = await kv.get(`driver_orders:${driverId}`) || [];
    driverOrders.unshift(orderId);
    await kv.set(`driver_orders:${driverId}`, driverOrders);
    
    // Remove from pending
    const pendingOrders = await kv.get(`orders:pending`) || [];
    const updatedPending = pendingOrders.filter(id => id !== orderId);
    await kv.set(`orders:pending`, updatedPending);

    console.log(`Order ${orderId} accepted by driver ${driverId}`);
    return c.json({ success: true, order });
  } catch (error) {
    console.error("Error accepting order:", error);
    return c.json({ error: "Failed to accept order" }, 500);
  }
});

// Update order status
app.put("/make-server-47828790/orders/status", async (c) => {
  try {
    const { orderId, status, driverId } = await c.req.json();
    
    const order = await kv.get(`order:${orderId}`);
    if (!order) {
      return c.json({ error: "Order not found" }, 404);
    }

    // Verify driver owns this order
    if (driverId && order.driverId !== driverId) {
      return c.json({ error: "Unauthorized" }, 403);
    }

    order.status = status;
    order.updatedAt = new Date().toISOString();

    if (status === 'pickup') {
      order.pickedUpAt = new Date().toISOString();
    } else if (status === 'in-transit') {
      order.inTransitAt = new Date().toISOString();
    } else if (status === 'delivered') {
      order.deliveredAt = new Date().toISOString();
      
      // Update driver earnings and total orders
      const driver = await kv.get(`user_by_id:${order.driverId}`);
      if (driver) {
        driver.totalOrders = (driver.totalOrders || 0) + 1;
        const orderAmount = parseFloat(order.amount.replace('₹', '').replace(',', ''));
        driver.earnings = (driver.earnings || 0) + orderAmount;
        await kv.set(`user_by_id:${order.driverId}`, driver);
        await kv.set(`user:${driver.email}`, driver);
      }
    }

    await kv.set(`order:${orderId}`, order);

    console.log(`Order ${orderId} status updated to ${status}`);
    return c.json({ success: true, order });
  } catch (error) {
    console.error("Error updating order status:", error);
    return c.json({ error: "Failed to update order status" }, 500);
  }
});

// Get single order
app.get("/make-server-47828790/orders/:orderId", async (c) => {
  try {
    const orderId = c.req.param("orderId");
    const order = await kv.get(`order:${orderId}`);
    
    if (!order) {
      return c.json({ error: "Order not found" }, 404);
    }

    return c.json({ success: true, order });
  } catch (error) {
    console.error("Error fetching order:", error);
    return c.json({ error: "Failed to fetch order" }, 500);
  }
});

// ==================== ADMIN ROUTES ====================

// Get all users by role
app.get("/make-server-47828790/admin/users/:role", async (c) => {
  try {
    const role = c.req.param("role");
    const userIds = await kv.get(`users:${role}`) || [];
    
    const users = [];
    for (const userId of userIds) {
      const user = await kv.get(`user_by_id:${userId}`);
      if (user) {
        users.push({ ...user, password: undefined });
      }
    }

    return c.json({ success: true, users });
  } catch (error) {
    console.error("Error fetching users:", error);
    return c.json({ error: "Failed to fetch users" }, 500);
  }
});

// Get all orders (admin)
app.get("/make-server-47828790/admin/orders", async (c) => {
  try {
    const allOrderKeys = await kv.getByPrefix(`order:`);
    const orders = allOrderKeys.map(item => item.value);
    
    // Sort by creation date (newest first)
    orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return c.json({ success: true, orders });
  } catch (error) {
    console.error("Error fetching all orders:", error);
    return c.json({ error: "Failed to fetch orders" }, 500);
  }
});

// Get dashboard statistics (admin)
app.get("/make-server-47828790/admin/stats", async (c) => {
  try {
    const customerIds = await kv.get(`users:customer`) || [];
    const driverIds = await kv.get(`users:driver`) || [];
    const allOrderKeys = await kv.getByPrefix(`order:`);
    const orders = allOrderKeys.map(item => item.value);

    const totalRevenue = orders.reduce((sum, order) => {
      if (order.status === 'delivered') {
        return sum + parseFloat(order.amount.replace('₹', '').replace(',', ''));
      }
      return sum;
    }, 0);

    const stats = {
      totalCustomers: customerIds.length,
      totalDrivers: driverIds.length,
      totalOrders: orders.length,
      pendingOrders: orders.filter(o => o.status === 'pending').length,
      activeOrders: orders.filter(o => ['assigned', 'pickup', 'in-transit'].includes(o.status)).length,
      completedOrders: orders.filter(o => o.status === 'delivered').length,
      cancelledOrders: orders.filter(o => o.status === 'cancelled').length,
      totalRevenue: totalRevenue,
    };

    return c.json({ success: true, stats });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return c.json({ error: "Failed to fetch statistics" }, 500);
  }
});

// Delete user (admin)
app.delete("/make-server-47828790/admin/users/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const user = await kv.get(`user_by_id:${userId}`);
    
    if (!user) {
      return c.json({ error: "User not found" }, 404);
    }

    await kv.del(`user:${user.email}`);
    await kv.del(`user_by_id:${userId}`);
    
    // Remove from role list
    const roleUsers = await kv.get(`users:${user.role}`) || [];
    const updatedRoleUsers = roleUsers.filter(id => id !== userId);
    await kv.set(`users:${user.role}`, updatedRoleUsers);

    console.log(`User deleted: ${userId}`);
    return c.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    return c.json({ error: "Failed to delete user" }, 500);
  }
});

async function verifyDbOnStartup() {
  const key = "__startup_sample__";
  const payload = { boot: true, at: new Date().toISOString() };
  try {
    await kv.set(key, payload);
    const value = await kv.get(key);
    console.log("✅ Database connection verified:", { key, value });
  } catch (err) {
    console.error(
      "❌ Database connection verification failed. Check Supabase env vars and table permissions.",
    );
    console.error(err);
  }
}

validateEnv();
await verifyDbOnStartup();

const PORT = 8000;
console.log(`Server running on http://localhost:${PORT}`);
Deno.serve({ port: PORT, hostname: "0.0.0.0" }, app.fetch);
