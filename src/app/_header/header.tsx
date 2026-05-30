import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { applicationName } from "@/app-config";
import { SignOutButton } from "./sign-out-button";

export async function Header() {
  const user = await getCurrentUser();

  return (
    <header className="border-b">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link href="/" className="font-semibold">
          {applicationName}
        </Link>
        {user && (
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user.username}</span>
            <SignOutButton />
          </div>
        )}
      </div>
    </header>
  );
}
