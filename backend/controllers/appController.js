import {
  kvGet,
  kvSet,
  kvDel,
  kvGetByPrefix,
} from "./kvController.js";

export async function initializeDemoAccounts() {
  console.log("🔄 Checking for demo accounts...");

  const demoAccounts = [
    {
      id: "customer_demo_1",
      name: "Rajesh Kumar",
      email: "customer@demo.com",
      phone: "+91 98765 43210",
      password: "password",
      role: "customer",
      status: "active",
      totalOrders: 0,
      addresses: [
        {
          id: "1",
          type: "home",
          label: "Home",
          address:
            "Apartment 402, Green Valley Residency, Koramangala 5th Block, Bangalore - 560095",
          landmark: "Near Sony Signal",
          phone: "+91 98765 43210",
          isDefault: true,
        },
      ],
      createdAt: new Date().toISOString(),
    },
    {
      id: "driver_demo_1",
      name: "Arjun Singh",
      email: "driver@demo.com",
      phone: "+91 98765 43211",
      password: "password",
      role: "driver",
      status: "offline",
      totalOrders: 0,
      rating: 5.0,
      earnings: 0,
      createdAt: new Date().toISOString(),
    },
    {
      id: "admin_demo_1",
      name: "Admin User",
      email: "admin@demo.com",
      phone: "+91 98765 43212",
      password: "password",
      role: "admin",
      status: "active",
      totalOrders: 0,
      createdAt: new Date().toISOString(),
    },
  ];

  for (const account of demoAccounts) {
    const existing = await kvGet(`user:${account.email}`);
    if (!existing) {
      await kvSet(`user:${account.email}`, account);
      await kvSet(`user_by_id:${account.id}`, account);

      const roleUsers = (await kvGet(`users:${account.role}`)) || [];
      if (!roleUsers.includes(account.id)) {
        roleUsers.push(account.id);
        await kvSet(`users:${account.role}`, roleUsers);
      }

      console.log(`✅ Created demo ${account.role}: ${account.email}`);
    } else {
      console.log(`✓ Demo ${account.role} already exists: ${account.email}`);
    }
  }

  console.log("✅ Demo accounts initialization complete");
}

// ====== API handlers matching existing Deno routes ======

export async function initHandler(req, res) {
  try {
    await initializeDemoAccounts();
    return res.json({ success: true, message: "Demo accounts initialized" });
  } catch (err) {
    console.error("Error initializing demo accounts:", err);
    return res.status(500).json({ error: "Failed to initialize demo accounts" });
  }
}

export async function registerHandler(req, res) {
  try {
    const { name, email, phone, password, role } = req.body ?? {};
    if (!name || !email || !phone || !password || !role) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const existingUser = await kvGet(`user:${email}`);
    if (existingUser) {
      return res.status(400).json({ error: "User already exists with this email" });
    }

    const userId = `${role}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const user = {
      id: userId,
      name,
      email,
      phone,
      password,
      role,
      status: role === "driver" ? "offline" : "active",
      createdAt: new Date().toISOString(),
      totalOrders: 0,
      rating: role === "driver" ? 5.0 : undefined,
      earnings: role === "driver" ? 0 : undefined,
    };

    await kvSet(`user:${email}`, user);
    await kvSet(`user_by_id:${userId}`, user);

    const roleUsers = (await kvGet(`users:${role}`)) || [];
    roleUsers.push(userId);
    await kvSet(`users:${role}`, roleUsers);

    console.log(`User registered successfully: ${email} as ${role}`);
    return res.json({ success: true, user: { ...user, password: undefined } });
  } catch (err) {
    console.error("Error in user registration:", err);
    return res.status(500).json({ error: "Failed to register user" });
  }
}

export async function loginHandler(req, res) {
  try {
    const { email, password, role } = req.body ?? {};
    if (!email || !password || !role) {
      return res.status(400).json({ error: "Email, password, and role are required" });
    }

    const user = await kvGet(`user:${email}`);
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    if (user.password !== password) return res.status(401).json({ error: "Invalid credentials" });
    if (user.role !== role) return res.status(401).json({ error: `Please login as ${user.role}` });

    console.log(`User logged in successfully: ${email} as ${role}`);
    return res.json({ success: true, user: { ...user, password: undefined } });
  } catch (err) {
    console.error("Error in user login:", err);
    return res.status(500).json({ error: "Failed to login" });
  }
}

export async function getUserHandler(req, res) {
  try {
    const userId = req.params.userId;
    const user = await kvGet(`user_by_id:${userId}`);
    if (!user) return res.status(404).json({ error: "User not found" });
    return res.json({ success: true, user: { ...user, password: undefined } });
  } catch (err) {
    console.error("Error fetching user:", err);
    return res.status(500).json({ error: "Failed to fetch user" });
  }
}

export async function updateDriverStatusHandler(req, res) {
  try {
    const { userId, status } = req.body ?? {};
    const user = await kvGet(`user_by_id:${userId}`);
    if (!user || user.role !== "driver") return res.status(404).json({ error: "Driver not found" });
    user.status = status;
    await kvSet(`user_by_id:${userId}`, user);
    await kvSet(`user:${user.email}`, user);
    console.log(`Driver status updated: ${userId} is now ${status}`);
    return res.json({ success: true, user: { ...user, password: undefined } });
  } catch (err) {
    console.error("Error updating driver status:", err);
    return res.status(500).json({ error: "Failed to update status" });
  }
}

export async function updateProfileHandler(req, res) {
  try {
    const { userId, name, phone, address } = req.body ?? {};
    const user = await kvGet(`user_by_id:${userId}`);
    if (!user) return res.status(404).json({ error: "User not found" });
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (address) user.address = address;
    user.updatedAt = new Date().toISOString();
    await kvSet(`user_by_id:${userId}`, user);
    await kvSet(`user:${user.email}`, user);
    console.log(`User profile updated: ${userId}`);
    return res.json({ success: true, user: { ...user, password: undefined } });
  } catch (err) {
    console.error("Error updating user profile:", err);
    return res.status(500).json({ error: "Failed to update profile" });
  }
}

export async function updateAddressesHandler(req, res) {
  try {
    const { userId, addresses } = req.body ?? {};
    const user = await kvGet(`user_by_id:${userId}`);
    if (!user) return res.status(404).json({ error: "User not found" });
    user.addresses = addresses;
    user.updatedAt = new Date().toISOString();
    await kvSet(`user_by_id:${userId}`, user);
    await kvSet(`user:${user.email}`, user);
    console.log(`User addresses updated: ${userId}`);
    return res.json({ success: true, user: { ...user, password: undefined } });
  } catch (err) {
    console.error("Error updating user addresses:", err);
    return res.status(500).json({ error: "Failed to update addresses" });
  }
}

export async function createOrderHandler(req, res) {
  try {
    const orderData = req.body;
    const orderId = `ORD${Date.now()}${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
    const order = {
      id: orderId,
      ...orderData,
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      driverId: null,
      driverName: null,
      driverPhone: null,
    };

    await kvSet(`order:${orderId}`, order);
    const customerOrders = (await kvGet(`customer_orders:${orderData.customerId}`)) || [];
    customerOrders.unshift(orderId);
    await kvSet(`customer_orders:${orderData.customerId}`, customerOrders);

    const pendingOrders = (await kvGet(`orders:pending`)) || [];
    pendingOrders.unshift(orderId);
    await kvSet(`orders:pending`, pendingOrders);

    console.log(`Order created successfully: ${orderId}`);
    return res.json({ success: true, order });
  } catch (err) {
    console.error("Error creating order:", err);
    return res.status(500).json({ error: "Failed to create order" });
  }
}

export async function getCustomerOrdersHandler(req, res) {
  try {
    const customerId = req.params.customerId;
    const orderIds = (await kvGet(`customer_orders:${customerId}`)) || [];
    const orders = [];
    for (const orderId of orderIds) {
      const order = await kvGet(`order:${orderId}`);
      if (order) orders.push(order);
    }
    return res.json({ success: true, orders });
  } catch (err) {
    console.error("Error fetching customer orders:", err);
    return res.status(500).json({ error: "Failed to fetch orders" });
  }
}

export async function getPendingOrdersHandler(req, res) {
  try {
    const orderIds = (await kvGet(`orders:pending`)) || [];
    const orders = [];
    for (const orderId of orderIds) {
      const order = await kvGet(`order:${orderId}`);
      if (order && order.status === "pending") orders.push(order);
    }
    return res.json({ success: true, orders });
  } catch (err) {
    console.error("Error fetching pending orders:", err);
    return res.status(500).json({ error: "Failed to fetch pending orders" });
  }
}

export async function getDriverOrdersHandler(req, res) {
  try {
    const driverId = req.params.driverId;
    const orderIds = (await kvGet(`driver_orders:${driverId}`)) || [];
    const orders = [];
    for (const orderId of orderIds) {
      const order = await kvGet(`order:${orderId}`);
      if (order) orders.push(order);
    }
    return res.json({ success: true, orders });
  } catch (err) {
    console.error("Error fetching driver orders:", err);
    return res.status(500).json({ error: "Failed to fetch driver orders" });
  }
}

export async function acceptOrderHandler(req, res) {
  try {
    const { orderId, driverId, driverName, driverPhone } = req.body ?? {};
    const order = await kvGet(`order:${orderId}`);
    if (!order) return res.status(404).json({ error: "Order not found" });
    if (order.status !== "pending") return res.status(400).json({ error: "Order already assigned" });

    order.status = "assigned";
    order.driverId = driverId;
    order.driverName = driverName;
    order.driverPhone = driverPhone;
    order.assignedAt = new Date().toISOString();
    order.updatedAt = new Date().toISOString();

    await kvSet(`order:${orderId}`, order);
    const driverOrders = (await kvGet(`driver_orders:${driverId}`)) || [];
    driverOrders.unshift(orderId);
    await kvSet(`driver_orders:${driverId}`, driverOrders);

    const pendingOrders = (await kvGet(`orders:pending`)) || [];
    const updatedPending = pendingOrders.filter((id) => id !== orderId);
    await kvSet(`orders:pending`, updatedPending);

    console.log(`Order ${orderId} accepted by driver ${driverId}`);
    return res.json({ success: true, order });
  } catch (err) {
    console.error("Error accepting order:", err);
    return res.status(500).json({ error: "Failed to accept order" });
  }
}

export async function updateOrderStatusHandler(req, res) {
  try {
    const { orderId, status, driverId } = req.body ?? {};
    const order = await kvGet(`order:${orderId}`);
    if (!order) return res.status(404).json({ error: "Order not found" });
    if (driverId && order.driverId !== driverId) return res.status(403).json({ error: "Unauthorized" });

    order.status = status;
    order.updatedAt = new Date().toISOString();

    if (status === "pickup") {
      order.pickedUpAt = new Date().toISOString();
    } else if (status === "in-transit") {
      order.inTransitAt = new Date().toISOString();
    } else if (status === "delivered") {
      order.deliveredAt = new Date().toISOString();
      const driver = await kvGet(`user_by_id:${order.driverId}`);
      if (driver) {
        driver.totalOrders = (driver.totalOrders || 0) + 1;
        const orderAmount = parseFloat(String(order.amount).replace("₹", "").replace(",", ""));
        driver.earnings = (driver.earnings || 0) + orderAmount;
        await kvSet(`user_by_id:${order.driverId}`, driver);
        await kvSet(`user:${driver.email}`, driver);
      }
    }

    await kvSet(`order:${orderId}`, order);
    console.log(`Order ${orderId} status updated to ${status}`);
    return res.json({ success: true, order });
  } catch (err) {
    console.error("Error updating order status:", err);
    return res.status(500).json({ error: "Failed to update order status" });
  }
}

export async function getOrderHandler(req, res) {
  try {
    const orderId = req.params.orderId;
    const order = await kvGet(`order:${orderId}`);
    if (!order) return res.status(404).json({ error: "Order not found" });
    return res.json({ success: true, order });
  } catch (err) {
    console.error("Error fetching order:", err);
    return res.status(500).json({ error: "Failed to fetch order" });
  }
}

export async function adminUsersByRoleHandler(req, res) {
  try {
    const role = req.params.role;
    const userIds = (await kvGet(`users:${role}`)) || [];
    const users = [];
    for (const userId of userIds) {
      const user = await kvGet(`user_by_id:${userId}`);
      if (user) users.push({ ...user, password: undefined });
    }
    return res.json({ success: true, users });
  } catch (err) {
    console.error("Error fetching users:", err);
    return res.status(500).json({ error: "Failed to fetch users" });
  }
}

export async function adminAllOrdersHandler(req, res) {
  try {
    const allOrderDocs = await kvGetByPrefix("order:");
    const orders = allOrderDocs.map((item) => item.value);
    orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return res.json({ success: true, orders });
  } catch (err) {
    console.error("Error fetching all orders:", err);
    return res.status(500).json({ error: "Failed to fetch orders" });
  }
}

export async function adminStatsHandler(req, res) {
  try {
    const customerIds = (await kvGet("users:customer")) || [];
    const driverIds = (await kvGet("users:driver")) || [];
    const allOrderDocs = await kvGetByPrefix("order:");
    const orders = allOrderDocs.map((item) => item.value);

    const totalRevenue = orders.reduce((sum, order) => {
      if (order.status === "delivered") {
        return sum + parseFloat(String(order.amount).replace("₹", "").replace(",", ""));
      }
      return sum;
    }, 0);

    const stats = {
      totalCustomers: customerIds.length,
      totalDrivers: driverIds.length,
      totalOrders: orders.length,
      pendingOrders: orders.filter((o) => o.status === "pending").length,
      activeOrders: orders.filter((o) => ["assigned", "pickup", "in-transit"].includes(o.status)).length,
      completedOrders: orders.filter((o) => o.status === "delivered").length,
      cancelledOrders: orders.filter((o) => o.status === "cancelled").length,
      totalRevenue: totalRevenue,
    };

    return res.json({ success: true, stats });
  } catch (err) {
    console.error("Error fetching stats:", err);
    return res.status(500).json({ error: "Failed to fetch statistics" });
  }
}

export async function adminDeleteUserHandler(req, res) {
  try {
    const userId = req.params.userId;
    const user = await kvGet(`user_by_id:${userId}`);
    if (!user) return res.status(404).json({ error: "User not found" });

    await kvDel(`user:${user.email}`);
    await kvDel(`user_by_id:${userId}`);

    const roleUsers = (await kvGet(`users:${user.role}`)) || [];
    const updatedRoleUsers = roleUsers.filter((id) => id !== userId);
    await kvSet(`users:${user.role}`, updatedRoleUsers);

    console.log(`User deleted: ${userId}`);
    return res.json({ success: true, message: "User deleted successfully" });
  } catch (err) {
    console.error("Error deleting user:", err);
    return res.status(500).json({ error: "Failed to delete user" });
  }
}

