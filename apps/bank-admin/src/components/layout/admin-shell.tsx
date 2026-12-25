"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type Language = "id" | "en";

const navigation = [
  { key: "dashboard", href: "/", icon: "◈" },
  { key: "users", href: "/users", icon: "◇" },
  { key: "roles", href: "/roles", icon: "▧" },
  { key: "reviews", href: "/access-reviews", icon: "◎" },
  { key: "policies", href: "/security-policies", icon: "⬡" },
  { key: "audit", href: "/audit-logs", icon: "▤" },
  { key: "organizations", href: "/organizations", icon: "▦" },
  { key: "settings", href: "/settings", icon: "⚙" },
] as const;

const labels = {
  id: {
    dashboard: "Ringkasan",
    users: "Manajemen Pengguna",
    roles: "Role & Permission",
    reviews: "Access Reviews",
    policies: "Kebijakan Keamanan",
    audit: "Audit Trail",
    organizations: "Organisasi",
    settings: "Pengaturan",
    administration: "ADMINISTRASI",
    online: "Antarmuka Admin Aktif",
    environment: "DEVELOPMENT",
    demo: "MODE PRATINJAU",
  },
  en: {
    dashboard: "Overview",
    users: "User Management",
    roles: "Roles & Permissions",
    reviews: "Access Reviews",
    policies: "Security Policies",
    audit: "Audit Trail",
    organizations: "Organizations",
    settings: "Settings",
    administration: "ADMINISTRATION",
    online: "Admin Interface Online",
    environment: "DEVELOPMENT",
    demo: "PREVIEW MODE",
  },
};

const sectionAliases: Record<string, keyof typeof labels.id> = {
  dashboard: "dashboard",
  users: "users",
  roles: "roles",
  "access-reviews": "reviews",
  reviews: "reviews",
  "security-policies": "policies",
  policies: "policies",
  "audit-logs": "audit",
  audit: "audit",
  organizations: "organizations",
  settings: "settings",
};

export function AdminShell({
  children,
  section = "dashboard",
}: {
  children: React.ReactNode;
  section?: string;
}) {
  const pathname = usePathname();
  const [language, setLanguage] = useState<Language>("id");
  const t = labels[language];
  const sectionTitle = sectionAliases[section] ?? "dashboard";

  return (
    <main className="admin-shell">
      <aside className="sidebar">
        <Link className="brand" href="/" aria-label="NusaShield Bank Admin">
          <Image
            src="/admin/branding/nusashield-bankguard-gold.png"
            alt="NusaShield BANKGUARD AI"
            width={520}
            height={220}
            priority
            className="brand-logo"
          />
        </Link>

        <div className="sidebar-label">{t.administration}</div>

        <nav className="navigation" aria-label={t.administration}>
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                href={item.href}
                key={item.key}
                className={`nav-item${active ? " active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <span className="nav-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{t[item.key]}</span>
                {active && <span className="active-indicator" />}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="security-status">
            <span className="status-dot" />
            <span>{t.online}</span>
          </div>
          <div className="sidebar-version">
            NUSASHIELD BANKGUARD AI · V1.0
          </div>
          <div className="sidebar-tagline">
            BANKING CYBERSECURITY & DIGITAL FRAUD PROTECTION
          </div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="breadcrumb">
            <Link href="/">BANK ADMIN</Link>
            <span>/</span>
            <strong>{t[sectionTitle]}</strong>
          </div>

          <div className="topbar-right">
            <span className="environment-badge">{t.environment}</span>
            <span className="preview-badge">{t.demo}</span>
            <button
              className="language-button"
              onClick={() =>
                setLanguage((current) => current === "id" ? "en" : "id")
              }
              type="button"
              aria-label="Switch language"
            >
              {language === "id" ? "ID / EN" : "EN / ID"}
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          {children}
          <footer className="dashboard-footer">
            <span>NusaShield BANKGUARD AI</span>
            <span>HUMAN-CONTROLLED DECISION SUPPORT</span>
          </footer>
        </div>
      </section>
    </main>
  );
}