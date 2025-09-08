"use client";
import { useEffect, useState } from "react";

const BASE = process.env.NEXT_PUBLIC_BACKEND_BASE_URL; // t.ex. https://localhost:7048 eller https://consultfeedbackapi.azurewebsites.net

export default function AuthStatus() {
  const [me, setMe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const r = await fetch(`${BASE}/api/Auth/me`, {
          credentials: "include",
          cache: "no-store",
        });
        if (!cancelled && r.ok) {
          const data = await r.json();
          setMe(data);
        }
      } catch {
        // ignoreras – visar login-länk
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  if (loading) return <span className="text-xs text-zinc-400">...</span>;

  if (!me) {
    return <LinkLike href="/login">Logga in</LinkLike>;
  }

  const roles = (me.roles || []).join(", ");
  return (
    <span className="text-sm text-zinc-300">
      {me.email} {roles && `(${roles})`}
    </span>
  );
}

function LinkLike({ href, children }) {
  return (
    <a href={href} className="underline text-sm">
      {children}
    </a>
  );
}
