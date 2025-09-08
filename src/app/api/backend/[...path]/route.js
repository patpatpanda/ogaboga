import { NextResponse } from "next/server";

const BASE = process.env.BACKEND_BASE_URL; // ex. https://consultfeedbackapi.azurewebsites.net

function joinUrl(base, path, search) {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}${search ? `?${search}` : ""}`;
}

/** Småhjälp: skapa cookie för vårt UI (localhost/app-domänen), inte för azurewebsites.net */
function createUiCookieFromBackend(setCookieHeader) {
  // Normalt: "cf.auth=...; Path=/; HttpOnly; SameSite=None; Secure; Domain=consultfeedbackapi.azurewebsites.net; ..."
  // Vi tar endast N-V (namn=värde) och sätter vår egen policy utan Domain => gäller localhost:3000
  if (!setCookieHeader) return null;

  const firstPart = setCookieHeader.split(";")[0]; // "cf.auth=xxxxx"
  if (!firstPart || !firstPart.includes("=")) return null;

  // För localhost är SameSite=Lax OK; vill du vara mer permissive: None + Secure
  const uiCookie = `${firstPart}; Path=/; HttpOnly; SameSite=Lax; Secure`;
  return uiCookie;
}

async function forward(req) {
  if (!BASE) {
    return NextResponse.json({ error: "BACKEND_BASE_URL not configured" }, { status: 500 });
  }

  const url = new URL(req.url);
  // ta bort vårt prefix /api/backend
  const backendPath = url.pathname.replace(/^\/api\/backend/, "");
  const backendUrl = joinUrl(BASE, backendPath, url.searchParams.toString());

  // headers att skicka vidare
  const headers = new Headers(req.headers);
  headers.delete("host");                // låt fetch sätta korrekt host
  headers.delete("content-length");      // låt fetch räkna om
  // Viktigt: skicka med cookies från klienten (de ligger på localhost:3000 nu)
  const cookie = req.headers.get("cookie");
  const init = {
    method: req.method,
    headers,
    credentials: "include",              // behövs för SSR-fetch
    // GET/HEAD ska inte ha body
    body: ["GET", "HEAD"].includes(req.method) ? undefined : await req.arrayBuffer(),
    cache: "no-store",
    redirect: "manual",
  };

  const res = await fetch(backendUrl, init);

  // Läs kroppen tidigt (vi ska bygga ett nytt NextResponse)
  const body = await res.arrayBuffer();

  // Bygg svar
  const out = new NextResponse(body, {
    status: res.status,
    headers: res.headers, // vi klonar strax för att justera Set-Cookie
  });

  // === Cookie-hantering ===
  // Om backend satte Set-Cookie vid login, skriv om cookie så den sparas för localhost:3000
  const isLogin = /\/api\/Auth\/login$/i.test(backendUrl);
  const isLogout = /\/api\/Auth\/logout$/i.test(backendUrl);

  const backendSetCookie = res.headers.get("set-cookie");

  if (isLogin && backendSetCookie) {
    const uiCookie = createUiCookieFromBackend(backendSetCookie);
    if (uiCookie) {
      out.headers.delete("set-cookie");             // ta bort originalet från azurewebsites
      out.headers.append("set-cookie", uiCookie);   // sätt cookie för vårt UI (localhost/domänen appen kör på)
    }
  }

  // Om logout: se till att vi även rensar UI-cookien
  if (isLogout) {
    out.headers.append(
      "set-cookie",
      `cf.auth=; Path=/; HttpOnly; Max-Age=0; SameSite=Lax; Secure`
    );
  }

  // Säkerställ content-type om saknas
  if (!out.headers.get("content-type")) {
    out.headers.set("content-type", "application/json; charset=utf-8");
  }

  return out;
}

export async function GET(req)    { return forward(req); }
export async function POST(req)   { return forward(req); }
export async function PUT(req)    { return forward(req); }
export async function DELETE(req) { return forward(req); }
