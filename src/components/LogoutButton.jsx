"use client";

const BASE = process.env.NEXT_PUBLIC_BACKEND_BASE_URL;

export default function LogoutButton() {
  async function doLogout() {
    try {
      await fetch(`${BASE}/api/Auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch {}
    // Ladda om/dirigera till login
    window.location.href = "/login";
  }

  return (
    <button onClick={doLogout} className="text-sm underline">
      Logga ut
    </button>
  );
}
