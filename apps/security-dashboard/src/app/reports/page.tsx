"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Language, getTranslations } from "../../i18n/translations";

const API =
  process.env.NEXT_PUBLIC_API_URL ??\n  (process.env.NODE_ENV === "production" ? "/api/v1" : "http://localhost:3010/api/v1");

export default function ReportsPage() {
  const pathname = usePathname();
  const [language, setLanguage] = useState<Language>("id");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [busy, setBusy] = useState("");

  const t = getTranslations(language);
  const isId = language === "id";

  useEffect(() => {
    const saved = localStorage.getItem("nusashield-language");
    if (saved === "id" || saved === "en") setLanguage(saved);
  }, []);

  function changeLanguage(value: Language) {
    setLanguage(value);
    localStorage.setItem("nusashield-language", value);
  }

  async function download(
    type: "events" | "alerts",
    format: "xlsx" | "pdf",
  ) {
    if (from && to && from > to) {
      window.alert(
        isId
          ? "Tanggal mulai harus sebelum tanggal akhir."
          : "Start date must be before end date.",
      );
      return;
    }

    const key = `${type}-${format}`;
    setBusy(key);

    try {
      const params = new URLSearchParams({ language });
      if (from) params.set("from", from);
      if (to) params.set("to", to);

      const filename = `nusashield-${type}-${Date.now()}.${format}`;
      const response = await fetch(
        `${API}/reports/security-${type}.${format}?${params.toString()}`,
      );

      if (!response.ok) {
        throw new Error(
          isId
            ? `Ekspor gagal. HTTP ${response.status}`
            : `Export failed. HTTP ${response.status}`,
        );
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      window.alert(
        error instanceof Error
          ? error.message
          : isId
            ? "Ekspor laporan gagal."
            : "Report export failed.",
      );
    } finally {
      setBusy("");
    }
  }

  const reports = [
    {
      type: "events" as const,
      title: t.events,
      description: t.eventReport,
      icon: "◈",
      code: "SECURITY EVENTS",
    },
    {
      type: "alerts" as const,
      title: t.alerts,
      description: t.alertReport,
      icon: "⬡",
      code: "SECURITY ALERTS",
    },
  ];

  return (
    <div className="app-shell reports-shell">
      <aside className="sidebar">
        <div className="brand">
          <Image
            src="/branding/nusashield-bankguard-gold.png"
            alt="NusaShield BANKGUARD AI"
            width={220}
            height={116}
            priority
            className="brand-logo"
          />
        </div>

        <div className="sidebar-label">
          {isId ? "MENU UTAMA" : "MAIN MENU"}
        </div>

        <nav className="navigation">
          <Link href="/" className={`nav-item${pathname === "/" ? " active" : ""}`}>
            <span className="nav-icon">⌂</span>
            <span>{isId ? "Ringkasan Eksekutif" : "Executive Overview"}</span>
          </Link>
          <Link href="/modules/siem" className="nav-item">
            <span className="nav-icon">◈</span>
            <span>{isId ? "Intelijen Operasional" : "Operational Intelligence"}</span>
          </Link>
          <Link href="/modules/incidents" className="nav-item">
            <span className="nav-icon">⬡</span>
            <span>{isId ? "Manajemen Insiden" : "Incident Management"}</span>
          </Link>
        </nav>

        <div className="sidebar-label management-label">
          {isId ? "MANAJEMEN" : "MANAGEMENT"}
        </div>

        <nav className="navigation">
          <Link href="/reports" className={`nav-item${pathname === "/reports" ? " active" : ""}`}>
            <span className="nav-icon">▤</span>
            <span>{isId ? "Laporan & Analitik" : "Reports & Analytics"}</span>
            <span className="active-indicator" />
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="security-status">
            <span className="status-dot" />
            <span>{isId ? "Sistem Dashboard Aktif" : "Dashboard System Active"}</span>
          </div>
          <div className="sidebar-version">NUSASHIELD BANKGUARD AI · V1.0</div>
          <div className="sidebar-tagline">
            BANKING CYBERSECURITY & DIGITAL FRAUD PROTECTION
          </div>
        </div>
      </aside>

      <div className="main-panel">
        <header className="topbar">
          <div className="breadcrumb">
            <Link href="/">{isId ? "Dashboard" : "Dashboard"}</Link>
            <span className="breadcrumb-separator">/</span>
            <strong>{t.reportingCenter}</strong>
          </div>

          <div className="topbar-right">
            <span className="environment-badge">
              {isId ? "PUSAT PELAPORAN" : "REPORTING CENTER"}
            </span>

            <select
              className="reports-language"
              aria-label={t.language}
              value={language}
              onChange={(event) =>
                changeLanguage(event.target.value as Language)
              }
            >
              <option value="id">🇮🇩 Bahasa Indonesia</option>
              <option value="en">🇬🇧 English</option>
            </select>

            <div className="user-profile">
              <div className="avatar">BG</div>
              <div className="user-info">
                <strong>BankGuard</strong>
                <span>{isId ? "Pusat Keamanan" : "Security Center"}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="dashboard-content reports-content">
          <section className="welcome-section reports-welcome">
            <div>
              <div className="eyebrow">
                NUSASHIELD BANKGUARD AI · SECURITY OPERATIONS
              </div>
              <h1>{t.reportingCenter}</h1>
              <p>{t.subtitle}</p>
            </div>

            <div className="date-display reports-date-display">
              <span className="date-label">
                {isId ? "MODUL" : "MODULE"}
              </span>
              <strong>▤ {isId ? "Laporan & Analitik" : "Reports & Analytics"}</strong>
              <span className="date-caption">
                {isId ? "Ekspor data keamanan" : "Security data exports"}
              </span>
            </div>
          </section>

          <section className="panel reports-filter-panel">
            <div className="panel-header">
              <div>
                <div className="panel-kicker">
                  {isId ? "KONFIGURASI LAPORAN" : "REPORT CONFIGURATION"}
                </div>
                <h2>{t.period}</h2>
                <p>
                  {isId
                    ? "Tentukan rentang waktu data yang akan dimasukkan ke laporan."
                    : "Select the time range of data to include in your report."}
                </p>
              </div>
              <span className="panel-icon">◷</span>
            </div>

            <div className="reports-filter-row">
              <label className="reports-field">
                <span>{t.from}</span>
                <input
                  type="date"
                  value={from}
                  onChange={(event) => setFrom(event.target.value)}
                />
              </label>

              <label className="reports-field">
                <span>{t.to}</span>
                <input
                  type="date"
                  value={to}
                  onChange={(event) => setTo(event.target.value)}
                />
              </label>

              <button
                type="button"
                className="reports-button reports-button-secondary"
                onClick={() => {
                  setFrom("");
                  setTo("");
                }}
              >
                ↺ {isId ? "Hapus Filter" : "Clear Filters"}
              </button>
            </div>
          </section>

          <div className="reports-section-heading">
            <div>
              <div className="panel-kicker">
                {isId ? "PUSAT EKSPOR DATA" : "DATA EXPORT CENTER"}
              </div>
              <h2>{isId ? "Jenis Laporan" : "Report Categories"}</h2>
            </div>
            <span className="environment-badge">
              XLSX · PDF
            </span>
          </div>

          <div className="reports-grid">
            {reports.map((report) => (
              <section className="panel reports-card" key={report.type}>
                <div className="reports-card-top">
                  <div className="reports-card-icon">{report.icon}</div>
                  <span className="reports-card-code">{report.code}</span>
                </div>

                <h2>{report.title}</h2>
                <p className="reports-description">{report.description}</p>

                <div className="reports-card-divider" />

                <div className="reports-format-label">
                  {isId ? "FORMAT TERSEDIA" : "AVAILABLE FORMATS"}
                </div>

                <div className="reports-actions">
                  <button
                    type="button"
                    disabled={!!busy}
                    className="reports-button reports-button-excel"
                    onClick={() => void download(report.type, "xlsx")}
                  >
                    <span>▦</span>
                    {busy === `${report.type}-xlsx`
                      ? (isId ? "Memproses..." : "Processing...")
                      : "Excel (.xlsx)"}
                  </button>

                  <button
                    type="button"
                    disabled={!!busy}
                    className="reports-button reports-button-pdf"
                    onClick={() => void download(report.type, "pdf")}
                  >
                    <span>▤</span>
                    {busy === `${report.type}-pdf`
                      ? (isId ? "Memproses..." : "Processing...")
                      : "PDF (.pdf)"}
                  </button>
                </div>
              </section>
            ))}
          </div>

          <section className="panel reports-note-panel">
            <span className="reports-note-icon">ⓘ</span>
            <div>
              <strong>
                {isId ? "Informasi Ekspor" : "Export Information"}
              </strong>
              <p>{t.note}</p>
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>© 2026 NUSASHIELD BANKGUARD AI</span>
            <span>HUMAN-CONTROLLED DECISION SUPPORT</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
