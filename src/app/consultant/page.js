import RequireRole from "../(guards)/RequireRole";
export default async function Consultant() {
  return (
    <RequireRole role="Consultant">
      <div className="p-8">Consultant sida</div>
    </RequireRole>
  );
}