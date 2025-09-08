import { redirect } from "next/navigation";

export default async function RequireRole({ children, role }) {
  const r = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/Auth/me`, {
    credentials: "include",
    cache: "no-store",
  });
  if (!r.ok) redirect("/login");
  const me = await r.json();
  if (role && !me.roles?.includes(role)) redirect("/");
  return <>{children}</>;
}
