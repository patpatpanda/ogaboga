import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";

export default function CustomerPage() {
  const me = getCurrentUser();
  if (!me || me.role !== "Customer") {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-2">Åtkomst nekad</h1>
        <p>Denna vy är för <strong>Customer</strong>.</p>
        <Link href="/auth/select" className="underline">Välj användare</Link>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">Kundvy</h1>
      <p className="text-gray-600">Tenant: <code>{me.tenantId}</code></p>

      <ul className="list-disc list-inside">
        <li>Lämna check-in på konsultens prestation/samarbete</li>
        <li>Se konsultens senaste check-ins (aggregerat)</li>
        <li>Föreslå eller godkänn åtgärder</li>
      </ul>

      <div className="pt-4">
        <Link href="/engagements" className="px-3 py-2 border rounded">
          Öppna aktuella uppdrag
        </Link>
      </div>
    </div>
  );
}
