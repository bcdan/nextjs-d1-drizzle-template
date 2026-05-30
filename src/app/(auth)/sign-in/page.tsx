import Link from "next/link";
import { SignInForm } from "./sign-in-form";

export default function SignInPage() {
  return (
    <div className="mx-auto mt-24 w-full max-w-sm">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold">Sign in</h1>
      </div>
      <SignInForm />
      <p className="mt-4 text-center text-sm text-muted-foreground">
        No account?{" "}
        <Link href="/sign-up" className="underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
