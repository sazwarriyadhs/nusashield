"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type Language = "id" | "en";

const navigation = [
  { key: "overview", href: "/", icon: "◈" },
  { key: "risk", href: "/risk-intelligence", icon: "◇" },
  { key: "threats", href: "/threat-landscape", icon: "⬡" },
  { key: "incidents", href: "/incidents", icon: "◎" },
  { key: "compliance", href: "/compliance", icon: "▤" },
  { key: "reports", href: "/reports", icon: "▦" },
] as const;

const labels = {
  id: {
    overview: "Executive Overview",
    risk: "Risk Intelligence",
    threats: "Threat Landscape",
    incidents: "Fraud & Incidents",
    compliance: "Compliance",
    reports: "Executive Reports",
    group: "EXECUTIVE INTELLIGENCE",
    online: "Executive Console Aktif",
    environment: "DEVELOPMENT",
    preview: "MODE PRATINJAU",
  },
  en: {
    overview: "Executive Overview",
    risk: "Risk Intelligence",
    threats: "Threat Landscape",
    incidents: "Fraud & Incidents",
    compliance: "Compliance",
    reports: "Executive Reports",
    group: "EXECUTIVE INTELLIGENCE",
    online: "Executive Console Online",
    environment: "DEVELOPMENT",
    preview: "PREVIEW MODE",
  },
};

const aliases: Record<string, keyof typeof labels.id> = {
  "": "overview",
  "risk-intelligence": "risk",
  "threat-landscape": "threats",
  incidents: "incidents",
  compliance: "compliance",
  reports: "reports",
};

export function ExecutiveShell({
  children,
  section = "",
}: {
  children: React.ReactNode;
  section?: string;
}) {
  const pathname = usePathname();
  const [language, setLanguage] = useState<Language>("id");
  const t = labels[language];
  const sectionKey = aliases[section] ?? "overview";

  return (
    <main className="executive-shell">
      <aside className="sidebar">
        <Link className="brand" href="/" aria-label="NusaShield Executive Console">
          <Image
            src="/executive/branding/nusashield-bankguard-gold.png"
            alt="NusaShield BANKGUARD AI"
            width={520}
            height={220}
            priority
            className="brand-logo"
          />
        </Link>

        <div className="sidebar-label">{t.group}</div>

        <nav className="navigation" aria-label={t.group}>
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
                <span className="nav-icon" aria-hidden="true">{item.icon}</span>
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
          <div className="sidebar-version">NUSASHIELD BANKGUARD AI · V1.0</div>
          <div className="sidebar-tagline">
            BANKING CYBERSECURITY & DIGITAL FRAUD PROTECTION
          </div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="breadcrumb">
            <Link href="/">EXECUTIVE CONSOLE</Link>
            <span>/</span>
            <strong>{t[sectionKey]}</strong>
          </div>

          <div className="topbar-right">
            <span className="environment-badge">{t.environment}</span>
            <span className="preview-badge">{t.preview}</span>
            <button
              className="language-button"
              type="button"
              onClick={() =>
                setLanguage((current) => current === "id" ? "en" : "id")
              }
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