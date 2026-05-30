import "@/app/globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { applicationName } from "@/app-config";
import { Header } from "./_header/header";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: applicationName,
  description: "Next.js + Cloudflare + Drizzle template",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={cn("min-h-screen bg-background antialiased", inter.variable)}>
        <Header />
        <main className="container mx-auto px-4 py-12">{children}</main>
      </body>
    </html>
  );
}
