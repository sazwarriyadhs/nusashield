"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { key: "overview", href: "/", icon: "◈", id: "Ringkasan", en: "Overview" },
  { key: "security-center", href: "/security-center", icon: "◇", id: "Pusat Keamanan", en: "Security Center" },
  { key: "transaction-alerts", href: "/transaction-alerts", icon: "◎", id: "Notifikasi Transaksi", en: "Transaction Alerts" },
  { key: "fraud-reporting", href: "/fraud-reporting", icon: "⚑", id: "Laporkan Penipuan", en: "Report Fraud" },
  { key: "trusted-devices", href: "/trusted-devices", icon: "▣", id: "Perangkat Terpercaya", en: "Trusted Devices" },
  { key: "help-support", href: "/help-support", icon: "?", id: "Bantuan", en: "Help & Support" }
];

export function CustomerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [language, setLanguage] = useState<"id" | "en">("id");
  const [mobileOpen, setMobileOpen] = useState(false);
  const isId = language === "id";

  return (
    <div className="portal">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <Link href="/" className="brand" aria-label="NusaShield BANKGUARD AI">
          <img
            src="/customer/branding/nusashield-bankguard-gold.png"
            alt="NusaShield BANKGUARD AI"
          />
        </Link>

        <div className="nav-caption">{isId ? "LAYANAN NASABAH" : "CUSTOMER SERVICES"}</div>
        <nav className="navigation">
          {navigation.map((item) => {
            const active = item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`nav-link ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{isId ? item.id : item.en}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="security-note">
            <span className="security-symbol">◇</span>
            <strong>{isId ? "Perlindungan Nasabah" : "Customer Protection"}</strong>
            <p>{isId
              ? "Jaga kerahasiaan data dan jangan pernah membagikan PIN atau OTP."
              : "Protect your data. Never share your PIN or OTP."}</p>
          </div>
          <div className="sidebar-footer">NUSASHIELD BANKGUARD AI</div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >☰</button>
          <div className="topbar-label">
            {isId ? "PORTAL PERLINDUNGAN NASABAH" : "CUSTOMER PROTECTION PORTAL"}
          </div>
          <div className="topbar-actions">
            <span className="environment">{isId ? "LINGKUNGAN DEMO" : "DEMO ENVIRONMENT"}</span>
            <button className="language-button" onClick={() => setLanguage(isId ? "en" : "id")}>
              {isId ? "ID" : "EN"} <span>⌄</span>
            </button>
            <div className="profile-placeholder" title={isId ? "Belum masuk" : "Not signed in"}>♙</div>
          </div>
        </header>
        <div className="content">{children}</div>
        <footer className="main-footer">
          <span>© {new Date().getFullYear()} NusaShield BANKGUARD AI</span>
          <span>{isId ? "PERLINDUNGAN DIGITAL DIMULAI DARI KESADARAN" : "DIGITAL PROTECTION STARTS WITH AWARENESS"}</span>
        </footer>
      </main>
    </div>
  );
}