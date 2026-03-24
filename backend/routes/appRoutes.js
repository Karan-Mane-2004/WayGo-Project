import { Router } from "express";
import {
  initHandler,
  registerHandler,
  loginHandler,
  getUserHandler,
  updateDriverStatusHandler,
  updateProfileHandler,
  updateAddressesHandler,
  createOrderHandler,
  getCustomerOrdersHandler,
  getPendingOrdersHandler,
  getDriverOrdersHandler,
  acceptOrderHandler,
  updateOrderStatusHandler,
  getOrderHandler,
  adminUsersByRoleHandler,
  adminAllOrdersHandler,
  adminStatsHandler,
  adminDeleteUserHandler,
} from "../controllers/appController.js";

const router = Router();

// Keep the SAME paths as the existing Deno backend
router.get("/health", (req, res) => res.json({ status: "ok" }));
router.post("/init", initHandler);

// Users
router.post("/users/register", registerHandler);
router.post("/users/login", loginHandler);
router.get("/users/:userId", getUserHandler);
router.put("/drivers/status", updateDriverStatusHandler);
router.put("/users/profile", updateProfileHandler);
router.put("/users/addresses", updateAddressesHandler);

// Orders
router.post("/orders/create", createOrderHandler);
router.get("/orders/customer/:customerId", getCustomerOrdersHandler);
router.get("/orders/pending", getPendingOrdersHandler);
router.get("/orders/driver/:driverId", getDriverOrdersHandler);
router.post("/orders/accept", acceptOrderHandler);
router.put("/orders/status", updateOrderStatusHandler);
router.get("/orders/:orderId", getOrderHandler);

// Admin
router.get("/admin/users/:role", adminUsersByRoleHandler);
router.get("/admin/orders", adminAllOrdersHandler);
router.get("/admin/stats", adminStatsHandler);
router.delete("/admin/users/:userId", adminDeleteUserHandler);

export default router;

