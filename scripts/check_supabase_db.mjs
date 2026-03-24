import { readFile } from "node:fs/promises";

function parseDotEnv(contents) {
  const env = {};
  for (const line of contents.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    let value = trimmed.slice(idx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    env[key] = value;
  }
  return env;
}

function requireEnv(env, name) {
  const v = env[name] || process.env[name];
  if (!v) {
    throw new Error(
      `Missing ${name}. Fill it in your root .env (or set it in your shell).`,
    );
  }
  return v;
}

async function main() {
  const dotEnvText = await readFile(new URL("../.env", import.meta.url), "utf8")
    .catch(() => "");
  const env = parseDotEnv(dotEnvText);

  const SUPABASE_URL = requireEnv(env, "SUPABASE_URL");
  const SUPABASE_SERVICE_ROLE_KEY = requireEnv(env, "SUPABASE_SERVICE_ROLE_KEY");

  const table = "kv_store_47828790";
  const key = `node_test:${Date.now()}`;
  const payload = { ok: true, at: new Date().toISOString(), via: "node" };

  const base = `${SUPABASE_URL.replace(/\/+$/, "")}/rest/v1/${table}`;
  const headers = {
    apikey: SUPABASE_SERVICE_ROLE_KEY,
    Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
    "Content-Type": "application/json",
    Prefer: "return=representation",
  };

  // Insert/upsert
  const upsertRes = await fetch(base, {
    method: "POST",
    headers,
    body: JSON.stringify([{ key, value: payload }]),
  });
  const upsertText = await upsertRes.text();
  if (!upsertRes.ok) {
    throw new Error(
      `Upsert failed (${upsertRes.status}): ${upsertText || upsertRes.statusText}`,
    );
  }

  // Select
  const selectUrl = `${base}?select=key,value&key=eq.${encodeURIComponent(key)}`;
  const selectRes = await fetch(selectUrl, { headers });
  const selectText = await selectRes.text();
  if (!selectRes.ok) {
    throw new Error(
      `Select failed (${selectRes.status}): ${selectText || selectRes.statusText}`,
    );
  }

  const rows = JSON.parse(selectText);
  console.log("✅ Supabase DB check OK");
  console.log({ inserted: { key, value: payload }, fetched: rows?.[0] ?? null });
}

main().catch((err) => {
  console.error("❌ Supabase DB check FAILED");
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

