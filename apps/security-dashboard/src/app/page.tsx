"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Language,
  getTranslations,
} from "../i18n/translations";

type Summary = {
  generatedAt: string;
  totalEvents: number;
  criticalEvents: number;
  activeAlerts: number;
  totalAlerts: number;
  totalUsers: number;
  severityBreakdown: Record<string, number>;
  alertStatusBreakdown: Record<string, number>;
};

type SecurityEvent = {
  id: string;
  source: string;
  eventType: string;
  severity: string;
  description: string;
  occurredAt: string;
};

type SecurityAlert = {
  id: string;
  title: string;
  description: string;
  severity: string;
  status: string;
  createdAt: string;
  resolvedAt: string | null;
};

type ApiList<T> = {
  count: number;
  items: T[];
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??\n  (process.env.NODE_ENV === "production" ? "/api/v1" : "http://localhost:3010/api/v1");

const messages = {
  id: {
    securityOperations: "OPERASI KEAMANAN",
    mainNavigation: "Navigasi Utama",
    securityOverview: "Ringkasan Keamanan",
    siem: "SIEM & Pemantauan",
    threats: "Intelijen Ancaman",
    fraud: "Deteksi Fraud",
    incidents: "Manajemen Insiden",
    identity: "Identitas & Akses",
    vulnerabilities: "Pusat Kerentanan",
    compliance: "Kepatuhan & Risiko",
    management: "MANAJEMEN",
    reports: "Laporan & Analitik",
    settings: "Pengaturan Platform",
    platformOnline: "Antarmuka Platform Aktif",
    commandCenter: "Pusat Komando",
    demo: "LINGKUNGAN DEMO",
    analyst: "Analis Keamanan",
    localDevelopment: "Pengembangan Lokal",
    platformEyebrow: "PLATFORM KEAMANAN SIBER PERBANKAN",
    dashboardTitle: "Pusat Komando Keamanan",
    dashboardDescription:
      "Visibilitas terpadu terhadap peristiwa keamanan, ancaman, risiko fraud, dan respons insiden.",
    environmentStatus: "STATUS LINGKUNGAN",
    apiDisconnected: "API Terputus",
    databaseDashboard: "Dashboard Database",
    lastUpdated: "Pembaruan terakhir",
    waitingApi: "Menunggu API",
    retry: "Coba Hubungkan Kembali",
    apiUnavailable: "API Dashboard Tidak Tersedia",
    metrics: "Metrik Keamanan",
    events: "Peristiwa Keamanan",
    critical: "kritis",
    criticalEvents: "peristiwa kritis",
    recordedDatabase: "Tercatat di database",
    analystReview: "Memerlukan tinjauan analis",
    resolved: "selesai",
    recordedAlerts: "Catatan peringatan tersimpan",
    registeredUsers: "Pengguna Terdaftar",
    databaseRecords: "Catatan database",
    notSessions: "Bukan sesi aktif",
    monitoring: "PEMANTAUAN KEAMANAN",
    recentEvents: "Peristiwa Keamanan Terbaru",
    eventsDescription: "Peristiwa terbaru yang diambil dari PostgreSQL.",
    liveData: "Data langsung",
    event: "PERISTIWA",
    severity: "TINGKAT RISIKO",
    source: "SUMBER",
    time: "WAKTU",
    noEvents: "Tidak ada peristiwa keamanan di database.",
    loadingEvents: "Memuat peristiwa keamanan...",
    distribution: "DISTRIBUSI ANCAMAN",
    severityDistribution: "Distribusi Tingkat Keparahan",
    severityDescription: "Distribusi dari peristiwa keamanan yang tersimpan.",
    databaseMetrics:
      "Metrik berdasarkan database · Bukan cakupan SIEM eksternal.",
    response: "RESPONS ANCAMAN",
    recentAlerts: "Peringatan Keamanan Terbaru",
    alertsDescription: "Catatan peringatan yang diambil dari PostgreSQL.",
    alert: "PERINGATAN",
    status: "STATUS",
    created: "DIBUAT",
    noAlerts: "Tidak ada peringatan keamanan di database.",
    loadingAlerts: "Memuat peringatan keamanan...",
    aiIntelligence: "INTELIJEN KEAMANAN AI",
    threatEngine: "Mesin Analisis Ancaman",
    threatDescription:
      "Analisis ancaman berbantuan AI, korelasi peristiwa, deteksi anomali, dan rekomendasi analis.",
    threatCorrelation: "Korelasi Ancaman",
    anomalyDetection: "Deteksi Anomali",
    riskScoring: "Penilaian Risiko",
    humanApproval: "Dukungan keputusan AI · Memerlukan persetujuan manusia",
    bankingProtection: "PERLINDUNGAN PERBANKAN DIGITAL",
    fraudIntelligence: "Intelijen Deteksi Fraud",
    fraudDescription:
      "Dirancang untuk mengidentifikasi pola transaksi mencurigakan, indikasi pengambilalihan akun, dan perilaku pelanggan yang tidak normal.",
    transactionRisk: "Risiko Transaksi",
    accountTakeover: "Pengambilalihan Akun",
    deviceIntelligence: "Intelijen Perangkat",
    syntheticData: "Data sintetis · Tidak ada akun pelanggan terhubung",
    footer: "DUKUNGAN KEPUTUSAN DALAM KENDALI MANUSIA",
    enterprise: "Platform Keamanan Enterprise",
    language: "Bahasa",
    retryError: "Tidak dapat menghubungkan ke API Gateway.",
    apiError: "API Dashboard memberikan respons yang tidak berhasil.",
    loading: "Memuat...",
    severityLabels: {
      CRITICAL: "KRITIS",
      HIGH: "TINGGI",
      MEDIUM: "SEDANG",
      LOW: "RENDAH",
      INFO: "INFORMASI",
    } as Record<string, string>,
    statusLabels: {
      NEW: "BARU",
      INVESTIGATING: "DIINVESTIGASI",
      ESCALATED: "DIEKSKALASI",
      RESOLVED: "SELESAI",
      FALSE_POSITIVE: "POSITIF PALSU",
    } as Record<string, string>,
  },
  en: {
    securityOperations: "SECURITY OPERATIONS",
    mainNavigation: "Main Navigation",
    securityOverview: "Security Overview",
    siem: "SIEM & Monitoring",
    threats: "Threat Intelligence",
    fraud: "Fraud Detection",
    incidents: "Incident Management",
    identity: "Identity & Access",
    vulnerabilities: "Vulnerability Center",
    compliance: "Compliance & Risk",
    management: "MANAGEMENT",
    reports: "Reports & Analytics",
    settings: "Platform Settings",
    platformOnline: "Platform Interface Online",
    commandCenter: "Command Center",
    demo: "DEMO ENVIRONMENT",
    analyst: "Security Analyst",
    localDevelopment: "Local Development",
    platformEyebrow: "BANKING CYBERSECURITY PLATFORM",
    dashboardTitle: "Security Command Center",
    dashboardDescription:
      "Unified visibility into security events, threats, fraud risks, and incident response.",
    environmentStatus: "ENVIRONMENT STATUS",
    apiDisconnected: "API Disconnected",
    databaseDashboard: "Database Dashboard",
    lastUpdated: "Last updated",
    waitingApi: "Waiting for API",
    retry: "Retry Connection",
    apiUnavailable: "Dashboard API Unavailable",
    metrics: "Security Metrics",
    events: "Security Events",
    critical: "critical",
    criticalEvents: "critical events",
    recordedDatabase: "Recorded in database",
    analystReview: "Require analyst review",
    resolved: "resolved",
    recordedAlerts: "Recorded alert records",
    registeredUsers: "Registered Users",
    databaseRecords: "Database records",
    notSessions: "Not active sessions",
    monitoring: "SECURITY MONITORING",
    recentEvents: "Recent Security Events",
    eventsDescription: "Latest events retrieved from PostgreSQL.",
    liveData: "Live data",
    event: "EVENT",
    severity: "SEVERITY",
    source: "SOURCE",
    time: "TIME",
    noEvents: "No security events found in database.",
    loadingEvents: "Loading security events...",
    distribution: "THREAT DISTRIBUTION",
    severityDistribution: "Event Severity",
    severityDescription: "Distribution from stored security events.",
    databaseMetrics:
      "Database-derived metrics · Not external SIEM coverage.",
    response: "THREAT RESPONSE",
    recentAlerts: "Recent Security Alerts",
    alertsDescription: "Alert records retrieved from PostgreSQL.",
    alert: "ALERT",
    status: "STATUS",
    created: "CREATED",
    noAlerts: "No security alerts found in database.",
    loadingAlerts: "Loading security alerts...",
    aiIntelligence: "AI SECURITY INTELLIGENCE",
    threatEngine: "Threat Analysis Engine",
    threatDescription:
      "AI-assisted threat analysis, event correlation, anomaly detection, and analyst recommendations.",
    threatCorrelation: "Threat Correlation",
    anomalyDetection: "Anomaly Detection",
    riskScoring: "Risk Scoring",
    humanApproval: "AI decision support · Human approval required",
    bankingProtection: "DIGITAL BANKING PROTECTION",
    fraudIntelligence: "Fraud Detection Intelligence",
    fraudDescription:
      "Designed to identify suspicious transaction patterns, account takeover signals, and abnormal customer behavior.",
    transactionRisk: "Transaction Risk",
    accountTakeover: "Account Takeover",
    deviceIntelligence: "Device Intelligence",
    syntheticData: "Synthetic data · No customer accounts connected",
    footer: "HUMAN-CONTROLLED DECISION SUPPORT",
    enterprise: "Enterprise Security Platform",
    language: "Language",
    retryError: "Unable to connect to API Gateway.",
    apiError: "Dashboard API returned an unsuccessful response.",
    loading: "Loading...",
    severityLabels: {
      CRITICAL: "CRITICAL",
      HIGH: "HIGH",
      MEDIUM: "MEDIUM",
      LOW: "LOW",
      INFO: "INFO",
    } as Record<string, string>,
    statusLabels: {
      NEW: "NEW",
      INVESTIGATING: "INVESTIGATING",
      ESCALATED: "ESCALATED",
      RESOLVED: "RESOLVED",
      FALSE_POSITIVE: "FALSE POSITIVE",
    } as Record<string, string>,
  },
};

const navigation = [
  { key: "securityOverview", icon: "◈", href: "/", active: true },
  { key: "siem", icon: "⌁", href: "/modules/siem" },
  { key: "threats", icon: "◎", href: "/modules/threat-intelligence" },
  { key: "fraud", icon: "◇", href: "/modules/fraud-detection" },
  { key: "incidents", icon: "▤", href: "/modules/incidents" },
  { key: "identity", icon: "◉", href: "/modules/identity-access" },
  { key: "vulnerabilities", icon: "⬡", href: "/modules/vulnerabilities" },
  { key: "compliance", icon: "▦", href: "/modules/compliance" },
] as const;

function formatNumber(value: number | undefined, language: Language): string {
  return new Intl.NumberFormat(language === "id" ? "id-ID" : "en-US").format(
    value ?? 0,
  );
}

function formatDate(value: string, language: Language): string {
  return new Date(value).toLocaleString(
    language === "id" ? "id-ID" : "en-US",
  );
}

function severityClass(value: string): string {
  return `severity ${value.toLowerCase()}`;
}

export default function DashboardPage() {
  const pathname = usePathname();
  const [language, setLanguage] = useState<Language>("id");
  const [summary, setSummary] = useState<Summary | null>(null);
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  const [alerts, setAlerts] = useState<SecurityAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  const t = getTranslations(language);
  const m = messages[language];

  useEffect(() => {
    const saved = localStorage.getItem("nusashield-language");
    if (saved === "id" || saved === "en") setLanguage(saved);
  }, []);

  function changeLanguage(value: Language) {
    setLanguage(value);
    localStorage.setItem("nusashield-language", value);
  }

  const loadDashboard = useCallback(async () => {
    try {
      const [summaryResponse, eventsResponse, alertsResponse] =
        await Promise.all([
          fetch(`${API_URL}/dashboard/summary`, { cache: "no-store" }),
          fetch(`${API_URL}/dashboard/events?limit=8`, { cache: "no-store" }),
          fetch(`${API_URL}/dashboard/alerts?limit=8`, { cache: "no-store" }),
        ]);

      if (!summaryResponse.ok || !eventsResponse.ok || !alertsResponse.ok) {
        throw new Error("API_ERROR");
      }

      const [summaryData, eventsData, alertsData] = await Promise.all([
        summaryResponse.json() as Promise<Summary>,
        eventsResponse.json() as Promise<ApiList<SecurityEvent>>,
        alertsResponse.json() as Promise<ApiList<SecurityAlert>>,
      ]);

      setSummary(summaryData);
      setEvents(eventsData.items);
      setAlerts(alertsData.items);
      setLastUpdated(new Date().toLocaleTimeString(
        language === "id" ? "id-ID" : "en-US",
      ));
      setError("");
    } catch {
      setError("API_ERROR");
    } finally {
      setLoading(false);
    }
  }, [language]);

  useEffect(() => {
    void loadDashboard();

    const interval = window.setInterval(() => {
      void loadDashboard();
    }, 15000);

    return () => window.clearInterval(interval);
  }, [loadDashboard]);

  const metrics = [
    {
      label: m.events,
      value: formatNumber(summary?.totalEvents, language),
      change: `${formatNumber(summary?.severityBreakdown?.CRITICAL, language)} ${m.critical}`,
      note: m.recordedDatabase,
      icon: "⌁",
    },
    {
      label: m.alert,
      value: formatNumber(summary?.activeAlerts, language),
      change: `${formatNumber(summary?.criticalEvents, language)} ${m.criticalEvents}`,
      note: m.analystReview,
      icon: "◎",
      alert: (summary?.activeAlerts ?? 0) > 0,
    },
    {
      label: language === "id" ? "Total Peringatan" : "Total Alerts",
      value: formatNumber(summary?.totalAlerts, language),
      change: `${formatNumber(summary?.alertStatusBreakdown?.RESOLVED, language)} ${m.resolved}`,
      note: m.recordedAlerts,
      icon: "◇",
    },
    {
      label: m.registeredUsers,
      value: formatNumber(summary?.totalUsers, language),
      change: m.databaseRecords,
      note: m.notSessions,
      icon: "◈",
      healthy: true,
    },
  ];

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="NusaShield home">
          <Image
            src="/branding/nusashield-bankguard-gold.png"
            alt="NusaShield BANKGUARD AI"
            width={520}
            height={220}
            priority
            className="brand-logo"
          />
        </a>

        <div className="sidebar-label">{m.securityOperations}</div>
        <nav className="navigation" aria-label={m.mainNavigation}>
          {navigation.map((item) => (
            <a
              className={`nav-item${pathname === item.href ? " active" : ""}`}
              href={item.href}
              key={item.key}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{m[item.key]}</span>
              {pathname === item.href && <span className="active-indicator" />}
            </a>
          ))}
        </nav>

        <div className="sidebar-label management-label">{m.management}</div>
        <nav className="navigation" aria-label={m.management}>
          <Link className="nav-item" href="/reports">
            <span className="nav-icon">▧</span>
            <span>{m.reports}</span>
          </Link>
          <Link className={`nav-item${pathname === "/modules/settings" ? " active" : ""}`} href="/modules/settings">
            <span className="nav-icon">⚙</span>
            <span>{m.settings}</span>
            {pathname === "/modules/settings" && <span className="active-indicator" />}
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="security-status">
            <span className="status-dot" />
            <span>{m.platformOnline}</span>
          </div>
          <div className="sidebar-version">BANKGUARD AI · v0.1.0</div>
          <div className="sidebar-tagline">
            INTELLIGENCE FOR A SAFER TOMORROW
          </div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="breadcrumb">
            <span>{m.securityOperations}</span>
            <span className="breadcrumb-separator">/</span>
            <strong>{m.commandCenter}</strong>
          </div>

          <div className="topbar-right">
            <Link className="environment-badge" href="/reports">
              {m.reports.toUpperCase()}
            </Link>
            <span className="environment-badge">{m.demo}</span>

            <select
              className="reports-language"
              aria-label={m.language}
              value={language}
              onChange={(event) =>
                changeLanguage(event.target.value as Language)
              }
            >
              <option value="id">🇮🇩 Bahasa Indonesia</option>
              <option value="en">🇬🇧 English</option>
            </select>

            <button className="icon-button" aria-label="Notifications">
              ♧
              <span className="notification-dot" />
            </button>

            <div className="user-profile">
              <div className="avatar">SA</div>
              <div className="user-info">
                <strong>{m.analyst}</strong>
                <span>{m.localDevelopment}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-content" id="overview">
          <section className="welcome-section">
            <div>
              <div className="eyebrow">{m.platformEyebrow}</div>
              <h1>{m.dashboardTitle}</h1>
              <p>{m.dashboardDescription}</p>
            </div>

            <div className="date-display">
              <span className="date-label">{m.environmentStatus}</span>
              <strong>
                <span className="status-dot" />
                {error ? m.apiDisconnected : m.databaseDashboard}
              </strong>
              <span className="date-caption">
                {lastUpdated
                  ? `${m.lastUpdated} ${lastUpdated}`
                  : m.waitingApi}
              </span>
            </div>
          </section>

          {error && (
            <div className="panel" role="alert">
              <strong>{m.apiUnavailable}</strong>
              <p>{m.apiError}</p>
              <button className="text-link" onClick={() => void loadDashboard()}>
                {m.retry}
              </button>
            </div>
          )}

          <section className="metrics-grid" aria-label={m.metrics}>
            {metrics.map((metric) => (
              <article className="metric-card" key={metric.label}>
                <div className="metric-top">
                  <span className="metric-label">{metric.label}</span>
                  <span className="metric-icon">{metric.icon}</span>
                </div>
                <div className="metric-value">
                  {loading && !summary ? "—" : metric.value}
                </div>
                <div className="metric-footer">
                  <span
                    className={`metric-change${metric.alert ? " danger" : metric.healthy ? " success" : ""}`}
                  >
                    {metric.change}
                  </span>
                  <span className="metric-note">{metric.note}</span>
                </div>
              </article>
            ))}
          </section>

          <section className="content-grid">
            <article className="panel incident-panel" id="incidents">
              <div className="panel-header">
                <div>
                  <div className="panel-kicker">{m.monitoring}</div>
                  <h2>{m.recentEvents}</h2>
                  <p>{m.eventsDescription}</p>
                </div>
                <a className="text-link" href="#all-events">
                  {m.liveData} <span>→</span>
                </a>
              </div>

              <div className="incident-table-wrap">
                <table className="incident-table">
                  <thead>
                    <tr>
                      <th>{m.event}</th>
                      <th>{m.severity}</th>
                      <th>{m.source}</th>
                      <th>{m.time}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((event) => (
                      <tr key={event.id}>
                        <td>
                          <strong>{event.eventType}</strong>
                          <span className="incident-id">{event.description}</span>
                        </td>
                        <td>
                          <span className={severityClass(event.severity)}>
                            {m.severityLabels[event.severity] ?? event.severity}
                          </span>
                        </td>
                        <td>{event.source}</td>
                        <td className="time-cell">
                          {formatDate(event.occurredAt, language)}
                        </td>
                      </tr>
                    ))}

                    {!loading && events.length === 0 && (
                      <tr>
                        <td colSpan={4}>{m.noEvents}</td>
                      </tr>
                    )}

                    {loading && events.length === 0 && (
                      <tr>
                        <td colSpan={4}>{m.loadingEvents}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="panel sources-panel" id="siem">
              <div className="panel-header">
                <div>
                  <div className="panel-kicker">{m.distribution}</div>
                  <h2>{m.severityDistribution}</h2>
                  <p>{m.severityDescription}</p>
                </div>
                <span className="panel-icon">◈</span>
              </div>

              <div className="source-list">
                {["CRITICAL", "HIGH", "MEDIUM", "LOW", "INFO"].map((level) => {
                  const count = summary?.severityBreakdown?.[level] ?? 0;
                  const total = summary?.totalEvents ?? 0;
                  const percent = total > 0 ? (count / total) * 100 : 0;

                  return (
                    <div className="source-item" key={level}>
                      <div className="source-meta">
                        <span>{m.severityLabels[level]}</span>
                        <strong>{formatNumber(count, language)}</strong>
                      </div>
                      <div className="progress-track">
                        <div
                          className="progress-value"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="coverage-note">
                <span className="status-dot" />
                {m.databaseMetrics}
              </div>
            </article>
          </section>

          <section className="panel" id="alerts">
            <div className="panel-header">
              <div>
                <div className="panel-kicker">{m.response}</div>
                <h2>{m.recentAlerts}</h2>
                <p>{m.alertsDescription}</p>
              </div>
            </div>

            <div className="incident-table-wrap">
              <table className="incident-table">
                <thead>
                  <tr>
                    <th>{m.alert}</th>
                    <th>{m.severity}</th>
                    <th>{m.status}</th>
                    <th>{m.created}</th>
                  </tr>
                </thead>
                <tbody>
                  {alerts.map((alert) => (
                    <tr key={alert.id}>
                      <td>
                        <strong>{alert.title}</strong>
                        <span className="incident-id">{alert.description}</span>
                      </td>
                      <td>
                        <span className={severityClass(alert.severity)}>
                          {m.severityLabels[alert.severity] ?? alert.severity}
                        </span>
                      </td>
                      <td>
                        <span className="incident-status">
                          {m.statusLabels[alert.status] ?? alert.status}
                        </span>
                      </td>
                      <td className="time-cell">
                        {formatDate(alert.createdAt, language)}
                      </td>
                    </tr>
                  ))}

                  {!loading && alerts.length === 0 && (
                    <tr>
                      <td colSpan={4}>{m.noAlerts}</td>
                    </tr>
                  )}

                  {loading && alerts.length === 0 && (
                    <tr>
                      <td colSpan={4}>{m.loadingAlerts}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="bottom-grid">
            <article className="panel intelligence-panel" id="threats">
              <div className="panel-kicker">{m.aiIntelligence}</div>
              <h2>{m.threatEngine}</h2>
              <p>{m.threatDescription}</p>
              <div className="feature-tags">
                <span>{m.threatCorrelation}</span>
                <span>{m.anomalyDetection}</span>
                <span>{m.riskScoring}</span>
              </div>
              <div className="module-footer">{m.humanApproval}</div>
            </article>

            <article className="panel fraud-panel" id="fraud">
              <div className="panel-kicker">{m.bankingProtection}</div>
              <h2>{m.fraudIntelligence}</h2>
              <p>{m.fraudDescription}</p>
              <div className="feature-tags">
                <span>{m.transactionRisk}</span>
                <span>{m.accountTakeover}</span>
                <span>{m.deviceIntelligence}</span>
              </div>
              <div className="module-footer">{m.syntheticData}</div>
            </article>
          </section>

          <footer className="dashboard-footer">
            <span>© 2026 NusaShield BANKGUARD AI</span>
            <span>{m.footer}</span>
            <span>{m.enterprise} · v0.1.0</span>
          </footer>
        </div>
      </section>
    </main>
  );
}

