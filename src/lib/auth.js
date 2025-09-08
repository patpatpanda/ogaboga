import { cookies } from "next/headers";

const COOKIE_NAME = "cf.user";

export function getCurrentUser() {
  const raw = cookies().get(COOKIE_NAME)?.value;
  if (!raw) return null;
  try {
    const json = Buffer.from(raw, "base64").toString("utf8");
    return JSON.parse(json); // { id, email, role, tenantId }
  } catch {
    return null;
  }
}

export function setCurrentUser(user) {
  const encoded = Buffer.from(JSON.stringify(user), "utf8").toString("base64");
  // httpOnly false så client kan läsa via /api/auth/me; byt till true när vi kör JWT med server actions
  cookies().set(COOKIE_NAME, encoded, {
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 dagar
    httpOnly: false,
    sameSite: "lax",
  });
}

export function clearCurrentUser() {
  cookies().delete(COOKIE_NAME);
}
