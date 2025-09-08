import RequireRole from "../(guards)/RequireRole";
export default async function Employer() {
  return (
    <RequireRole role="Employer">
      <div className="p-8">Employer dashboard</div>
    </RequireRole>
  );
}