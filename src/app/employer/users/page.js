"use client";
import { useState, useEffect } from "react";
import { apiGet, apiPost } from "@/lib/api";

export default function UsersAdmin() {
  const [list, setList] = useState([]);
  const [email, setEmail] = useState("");
  const [tenant, setTenant] = useState("default");
  const [role, setRole] = useState("Consultant");
  const [pwd, setPwd] = useState("Temp123!");

  async function load() { setList(await apiGet("/api/Users")); }
  useEffect(() => { load(); }, []);

  async function create(e) {
    e.preventDefault();
    await apiPost("/api/Users", { email, password: pwd, tenantId: tenant, role });
    setEmail(""); load();
  }

  return (
    <div className="p-8 space-y-4">
      <form onSubmit={create} className="space-x-2">
        <input className="border p-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border p-2" placeholder="Tenant" value={tenant} onChange={e=>setTenant(e.target.value)} />
        <select className="border p-2" value={role} onChange={e=>setRole(e.target.value)}>
          <option>Consultant</option>
          <option>Customer</option>
        </select>
        <input className="border p-2" placeholder="Temp password" value={pwd} onChange={e=>setPwd(e.target.value)} />
        <button className="bg-blue-600 text-white px-3 py-2 rounded">Create</button>
      </form>

      <ul className="space-y-1">
        {list.map(u => <li key={u.id} className="border p-2 rounded">{u.email} — {u.tenantId}</li>)}
      </ul>
    </div>
  );
}
