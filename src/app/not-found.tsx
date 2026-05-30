import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 pt-24 text-center">
      <h2 className="text-xl font-semibold">Page not found</h2>
      <Link href="/" className="underline">Go home</Link>
    </div>
  );
}
