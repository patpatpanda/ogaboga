"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    const r = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/Auth/login`, {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    if (!r.ok) { setErr("Fel inloggning"); return; }
    router.push("/"); // el. /employer
  }

  return (
    <form onSubmit={submit} className="p-8 max-w-sm mx-auto space-y-3">
      <input className="border p-2 w-full" placeholder="E-post"
             value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="border p-2 w-full" placeholder="Lösenord" type="password"
             value={password} onChange={e=>setPassword(e.target.value)} />
      {err && <p className="text-red-500">{err}</p>}
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Logga in</button>
    </form>
  );
}
