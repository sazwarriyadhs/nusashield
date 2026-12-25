import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NusaShield BANKGUARD AI | Security Command Center",
  description:
    "Enterprise Banking Cybersecurity and Digital Fraud Protection Platform.",
  applicationName: "NusaShield BANKGUARD AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
