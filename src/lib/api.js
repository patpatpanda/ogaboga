const BASE = "/api/backend"; // viktigt: anropa proxyn, inte Azure direkt

function build(path) {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${BASE}${p}`;
}

export async function apiGet(path) {
  const url = build(path);
  const r = await fetch(url, { credentials: "include", cache: "no-store" });
  if (!r.ok) {
    const text = await r.text().catch(() => "");
    console.error("apiGet FAILED", { url, status: r.status, text });
    throw new Error(`${r.status} ${r.statusText}`);
  }
  return r.headers.get("content-type")?.includes("json") ? r.json() : null;
}

export async function apiPost(path, data) {
  const url = build(path);
  const r = await fetch(url, {
    method: "POST",
    credentials: "include",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!r.ok) {
    const text = await r.text().catch(() => "");
    console.error("apiPost FAILED", { url, status: r.status, text });
    throw new Error(`${r.status} ${r.statusText}`);
  }
  return r.headers.get("content-type")?.includes("json") ? r.json() : null;
}
