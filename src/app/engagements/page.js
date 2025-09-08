import { apiGet } from "@/lib/api";
import Link from "next/link";

export default async function EngagementsPage() {
  // OBS: versalt E – exakt som i Swagger: /api/Engagements
  const engagements = await apiGet("/api/Engagements");

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Engagements</h1>
      <Link href="/engagements/create" className="bg-green-600 text-white px-4 py-2 rounded">
        + New Engagement
      </Link>

      <ul className="mt-4 space-y-2">
        {engagements.map((e) => (
          <li key={e.id} className="border p-2 rounded">
            <Link href={`/engagements/${e.id}`} className="underline">
              {e.name}
            </Link>{" "}
            (Start: {new Date(e.startDate).toLocaleDateString()})
          </li>
        ))}
      </ul>
      {engagements.length === 0 && <p className="mt-4 text-gray-400">No engagements yet.</p>}
    </div>
  );
}
