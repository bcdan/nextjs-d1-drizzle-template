import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { afterLoginUrl } from "@/app-config";

export default async function HomePage() {
  const user = await getCurrentUser();
  if (user) redirect(afterLoginUrl);

  return (
    <div className="flex flex-col items-center gap-4 pt-24 text-center">
      <h1 className="text-3xl font-bold">Welcome</h1>
      <div className="flex gap-3">
        <Link href="/sign-in" className="underline">Sign in</Link>
        <Link href="/sign-up" className="underline">Sign up</Link>
      </div>
    </div>
  );
}
