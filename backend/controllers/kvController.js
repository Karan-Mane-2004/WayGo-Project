import { KV } from "../models/KV.js";

// Low-level KV helpers (Mongo-backed)
export async function kvSet(key, value) {
  await KV.updateOne({ key }, { $set: { key, value } }, { upsert: true });
}

export async function kvGet(key) {
  const doc = await KV.findOne({ key }).lean();
  return doc ? doc.value : null;
}

export async function kvDel(key) {
  await KV.deleteOne({ key });
}

export async function kvMset(keys, values) {
  if (!Array.isArray(keys) || !Array.isArray(values) || keys.length !== values.length) {
    throw new Error("keys and values length mismatch");
  }
  const ops = keys.map((k, i) => ({
    updateOne: {
      filter: { key: k },
      update: { $set: { key: k, value: values[i] } },
      upsert: true,
    },
  }));
  if (ops.length) await KV.bulkWrite(ops, { ordered: true });
}

export async function kvMget(keys) {
  if (!Array.isArray(keys) || keys.length === 0) return [];
  const docs = await KV.find({ key: { $in: keys } }, { key: 1, value: 1, _id: 0 }).lean();
  const byKey = new Map(docs.map((d) => [d.key, d.value]));
  return keys.map((k) => byKey.get(k));
}

export async function kvGetByPrefix(prefix) {
  const re = new RegExp(`^${escapeRegex(prefix)}`);
  const docs = await KV.find({ key: re }, { key: 1, value: 1, _id: 0 }).lean();
  return docs;
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Express route handlers requested by you (generic KV API)
export const setHandler = async (req, res) => {
  try {
    const { key, value } = req.body ?? {};
    if (!key) return res.status(400).json({ success: false, error: "key is required" });
    await kvSet(key, value);
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, error: err?.message || "Failed to set" });
  }
};

export const getHandler = async (req, res) => {
  try {
    const key = req.params.key;
    const value = await kvGet(key);
    return res.json({ success: true, value });
  } catch (err) {
    return res.status(500).json({ success: false, error: err?.message || "Failed to get" });
  }
};

export const deleteHandler = async (req, res) => {
  try {
    const key = req.params.key;
    await kvDel(key);
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, error: err?.message || "Failed to delete" });
  }
};

export const msetHandler = async (req, res) => {
  try {
    const { keys, values } = req.body ?? {};
    await kvMset(keys, values);
    return res.json({ success: true });
  } catch (err) {
    return res.status(400).json({ success: false, error: err?.message || "Failed to mset" });
  }
};

export const mgetHandler = async (req, res) => {
  try {
    const { keys } = req.body ?? {};
    const values = await kvMget(keys);
    return res.json({ success: true, values });
  } catch (err) {
    return res.status(400).json({ success: false, error: err?.message || "Failed to mget" });
  }
};

export const getByPrefixHandler = async (req, res) => {
  try {
    const prefix = String(req.query.prefix ?? "");
    const data = await kvGetByPrefix(prefix);
    return res.json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ success: false, error: err?.message || "Failed to getByPrefix" });
  }
};

