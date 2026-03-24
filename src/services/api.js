const DEFAULT_BASE_URL = "http://localhost:8000";

function getBaseUrl() {
  const fromEnv = import.meta?.env?.VITE_API_BASE_URL;
  return (fromEnv && String(fromEnv)) || DEFAULT_BASE_URL;
}

async function request(path) {
  const url = `${getBaseUrl()}${path}`;
  const res = await fetch(url, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  let body;
  try {
    body = await res.json();
  } catch {
    body = null;
  }

  if (!res.ok) {
    const msg =
      (body && (body.error || body.message)) ||
      `Request failed (${res.status})`;
    throw new Error(msg);
  }

  return body;
}

export async function getHealth() {
  return await request("/health");
}

export async function testDatabase() {
  return await request("/test-db");
}

