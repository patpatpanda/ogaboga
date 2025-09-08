import { apiGet } from "@/lib/api";

export default async function EngagementDetailPage({ params }) {
  const engagement = await apiGet(`/engagements/${params.id}`);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">{engagement.name}</h1>
      <p>
        <strong>Tenant:</strong> {engagement.tenantId}
      </p>
      <p>
        <strong>Start:</strong>{" "}
        {new Date(engagement.startDate).toLocaleDateString()}
      </p>
      {engagement.endDate && (
        <p>
          <strong>End:</strong>{" "}
          {new Date(engagement.endDate).toLocaleDateString()}
        </p>
      )}
    </div>
  );
}
