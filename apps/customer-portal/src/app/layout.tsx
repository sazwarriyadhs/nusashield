import type { Metadata } from "next";
import "./globals.css";
import { CustomerShell } from "@/components/layout/customer-shell";

export const metadata: Metadata = {
  title: "NusaShield | Customer Protection",
  description: "Banking cybersecurity and digital fraud protection for customers."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <CustomerShell>{children}</CustomerShell>
      </body>
    </html>
  );
}