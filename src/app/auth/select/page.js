import { setCurrentUser } from "@/lib/auth";

async function fetchUsers() {
  const base = process.env.NEXT_PUBLIC_BACKEND_BASE_URL;
  const res = await fetch(`${base}/api/users`, { cache: "no-store" });
  if (!res.ok) throw new Error("Kunde inte hämta users");
  return res.json(); // [{ id, email, role, tenantId }, ...]
}

export default async function SelectUserPage() {
  const users = await fetchUsers();

  async function chooseUser(formData) {
    "use server";
    const id = Number(formData.get("id"));
    const email = formData.get("email");
    const role = formData.get("role");
    const tenantId = formData.get("tenantId");

    setCurrentUser({ id, email, role, tenantId });
    // redirect tillbaka
    return { ok: true };
  }

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">Välj användare</h1>
      {users.length === 0 ? (
        <p>Inga users ännu. Skapa en via Postman eller UI.</p>
      ) : (
        <ul className="space-y-2">
          {users.map(u => (
            <li key={u.id} className="border rounded p-3">
              <form action={chooseUser}>
                <div className="font-medium">{u.email} — {u.role}</div>
                <input type="hidden" name="id" value={u.id} />
                <input type="hidden" name="email" value={u.email} />
                <input type="hidden" name="role" value={u.role} />
                <input type="hidden" name="tenantId" value={u.tenantId} />
                <button className="mt-2 border rounded px-3 py-1">
                  Använd denna
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
