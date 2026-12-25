import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Executive Console | NusaShield BANKGUARD AI",
    template: "%s | NusaShield BANKGUARD AI",
  },
  description: "Executive Banking Cybersecurity Intelligence Console",
  applicationName: "NusaShield BANKGUARD AI",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}