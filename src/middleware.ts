import { authMiddleware } from "@/lib/middleware";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  return authMiddleware(request);
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
