"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center gap-4 pt-24 text-center">
      <h2 className="text-xl font-semibold">Something went wrong</h2>
      <button onClick={reset} className="underline">
        Try again
      </button>
    </div>
  );
}
