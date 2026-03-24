import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDb } from "./config/db.js";
import kvRoutes from "./routes/kvRoutes.js";
import appRoutes from "./routes/appRoutes.js";
import { initializeDemoAccounts } from "./controllers/appController.js";
import { kvSet, kvGet } from "./controllers/kvController.js";

dotenv.config();
// Allow using a root .env as well, without extra tooling.
dotenv.config({ path: "../.env" });

const app = express();

app.use(cors({ origin: "*", methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"] }));
app.use(express.json({ limit: "1mb" }));

// Root health + DB test (requested)
app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/test-db", async (req, res) => {
  const key = `test:${Date.now()}`;
  const payload = { ok: true, at: new Date().toISOString() };
  try {
    await kvSet(key, payload);
    const value = await kvGet(key);
    return res.json({ success: true, key, value });
  } catch (err) {
    console.error("DB test failed:", err);
    return res.status(500).json({ success: false, error: err?.message || "DB test failed" });
  }
});

// Requested KV endpoints (generic)
app.use("/", kvRoutes);

// Existing app endpoints used by the frontend (keep contract)
app.use("/make-server-47828790", appRoutes);

// Global error handler (requested)
app.use((err, req, res, next) => {
  console.error("Unhandled server error:", err);
  res.status(500).json({ success: false, error: err?.message || "Unknown server error" });
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 5000;

async function start() {
  await connectDb();

  // Startup DB verify (insert + read)
  try {
    const key = "__startup_sample__";
    const payload = { boot: true, at: new Date().toISOString() };
    await kvSet(key, payload);
    const value = await kvGet(key);
    console.log("✅ Database connection verified:", { key, value });
  } catch (err) {
    console.error("❌ Database connection verification failed:", err);
  }

  // Initialize demo accounts (same behavior as Deno)
  initializeDemoAccounts().catch(console.error);

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});

