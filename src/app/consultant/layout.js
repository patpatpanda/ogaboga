// src/app/consultant/layout.js
import { redirect } from "next/navigation";

export default async function ConsultantLayout({ children }) {
  const r = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/auth/me`, {
    cache: "no-store",
    credentials: "include",
  });
  if (!r.ok) redirect("/login");
  const me = await r.json();
  if (!me.roles?.includes("Consultant")) redirect("/");

  return <>{children}</>;
}
