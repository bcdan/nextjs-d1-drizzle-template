"use client";

import { signOutAction } from "@/app/(auth)/sign-out/actions";

export function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button type="submit" className="text-sm underline">
        Sign out
      </button>
    </form>
  );
}
