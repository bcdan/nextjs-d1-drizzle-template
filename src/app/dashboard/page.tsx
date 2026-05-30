import { assertAuthenticated } from "@/lib/auth";

export default async function DashboardPage() {
  const user = await assertAuthenticated();

  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-2 text-muted-foreground">Logged in as {user.username}</p>
    </div>
  );
}
