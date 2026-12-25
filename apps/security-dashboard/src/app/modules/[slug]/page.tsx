"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { modules, ModuleLanguage } from "../catalog";

type Row = Record<string, unknown>;
type Bundle = {
  summary: Row;
  collections: Record<string, Row[]>;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??\n  (process.env.NODE_ENV === "production" ? "/api/v1" : "http://localhost:3010/api/v1");

const configs: Record<string, {
  summary: string;
  lists: { key: string; label: { id: string; en: string }; path: string }[];
}> = {
  "identity-access": {
    summary: "/identity/summary",
    lists: [
      { key: "users", label: { id: "Pengguna", en: "Users" }, path: "/identity/users" },
      { key: "roles", label: { id: "Role", en: "Roles" }, path: "/identity/roles" },
      { key: "accessReviews", label: { id: "Tinjauan Akses", en: "Access Reviews" }, path: "/identity/access-reviews" },
    ],
  },
  vulnerabilities: {
    summary: "/vulnerabilities/summary",
    lists: [
      { key: "assets", label: { id: "Inventaris Aset", en: "Asset Inventory" }, path: "/vulnerabilities/assets" },
      { key: "findings", label: { id: "Temuan Kerentanan", en: "Vulnerability Findings" }, path: "/vulnerabilities/findings" },
    ],
  },
  compliance: {
    summary: "/compliance/summary",
    lists: [
      { key: "frameworks", label: { id: "Framework Kepatuhan", en: "Compliance Frameworks" }, path: "/compliance/frameworks" },
      { key: "controls", label: { id: "Kontrol", en: "Controls" }, path: "/compliance/controls" },
      { key: "risks", label: { id: "Daftar Risiko", en: "Risk Register" }, path: "/compliance/risks" },
      { key: "evidence", label: { id: "Bukti Kepatuhan", en: "Compliance Evidence" }, path: "/compliance/evidence" },
    ],
  },
};

const ui = {
  id: {
    operations: "OPERASI KEAMANAN",
    management: "MANAJEMEN",
    overview: "Ringkasan Keamanan",
    siem: "SIEM & Pemantauan",
    threats: "Intelijen Ancaman",
    fraud: "Deteksi Fraud",
    incidents: "Manajemen Insiden",
    identity: "Identitas & Akses",
    vulnerabilities: "Pusat Kerentanan",
    compliance: "Kepatuhan & Risiko",
    reports: "Laporan & Analitik",
    settings: "Pengaturan Platform",
    command: "Pusat Komando",
    demo: "LINGKUNGAN DEMO",
    analyst: "Analis Keamanan",
    local: "Pengembangan Lokal",
    language: "Bahasa",
    back: "Kembali ke Dashboard",
    loading: "Memuat data...",
    refresh: "Muat Ulang",
    connected: "API TERHUBUNG",
    disconnected: "API TERPUTUS",
    planned: "DIRENCANAKAN",
    metrics: "Metrik Modul",
    noData: "Belum ada data",
    noDataDescription: "Belum ada record yang tersimpan untuk tenant ini.",
    error: "Tidak dapat mengambil data dari API Gateway.",
    lastUpdated: "Pembaruan terakhir",
    records: "record",
    notice: "Data ditampilkan dari API Gateway. Integrasi produksi memerlukan autentikasi, otorisasi, audit, dan persetujuan sesuai kebijakan bank.",
    human: "Human-controlled decision support",
    apiNote: "Status API tidak membuktikan bahwa integrasi eksternal seperti IdP, vulnerability scanner, atau GRC sudah aktif.",
    integration: "STATUS INTEGRASI",
    unavailable: "Belum dikonfigurasi",
    source: "SUMBER DATA",
    generic: "Kerangka pengembangan",
    footer: "DUKUNGAN KEPUTUSAN DALAM KENDALI MANUSIA",
  },
  en: {
    operations: "SECURITY OPERATIONS",
    management: "MANAGEMENT",
    overview: "Security Overview",
    siem: "SIEM & Monitoring",
    threats: "Threat Intelligence",
    fraud: "Fraud Detection",
    incidents: "Incident Management",
    identity: "Identity & Access",
    vulnerabilities: "Vulnerability Center",
    compliance: "Compliance & Risk",
    reports: "Reports & Analytics",
    settings: "Platform Settings",
    command: "Command Center",
    demo: "DEMO ENVIRONMENT",
    analyst: "Security Analyst",
    local: "Local Development",
    language: "Language",
    back: "Back to Dashboard",
    loading: "Loading data...",
    refresh: "Refresh",
    connected: "API CONNECTED",
    disconnected: "API DISCONNECTED",
    planned: "PLANNED",
    metrics: "Module Metrics",
    noData: "No data available",
    noDataDescription: "There are no records stored for this tenant.",
    error: "Unable to retrieve data from API Gateway.",
    lastUpdated: "Last updated",
    records: "records",
    notice: "Data is displayed from API Gateway. Production integration requires authentication, authorization, audit, and approval under bank policy.",
    human: "Human-controlled decision support",
    apiNote: "API availability does not confirm external IdP, vulnerability scanner, or GRC integrations are active.",
    integration: "INTEGRATION STATUS",
    unavailable: "Not configured",
    source: "DATA SOURCE",
    generic: "Development scaffold",
    footer: "HUMAN-CONTROLLED DECISION SUPPORT",
  },
};

const navItems = [
  { key: "overview", icon: "◈", href: "/" },
  { key: "siem", icon: "⌁", href: "/modules/siem" },
  { key: "threats", icon: "◎", href: "/modules/threat-intelligence" },
  { key: "fraud", icon: "◇", href: "/modules/fraud-detection" },
  { key: "incidents", icon: "▤", href: "/modules/incidents" },
  { key: "identity", icon: "◉", href: "/modules/identity-access" },
  { key: "vulnerabilities", icon: "⬡", href: "/modules/vulnerabilities" },
  { key: "compliance", icon: "▦", href: "/modules/compliance" },
] as const;

function valueText(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function metricsFor(slug: string, summary: Row) {
  if (slug === "identity-access") {
    return [
      { label: "Total Users", value: summary.totalUsers },
      { label: "Roles", value: summary.totalRoles },
      { label: "Access Reviews", value: summary.totalReviews },
    ];
  }

  if (slug === "vulnerabilities") {
    return [
      { label: "Total Assets", value: summary.totalAssets },
      { label: "Active Assets", value: summary.activeAssets },
      { label: "Total Findings", value: summary.totalFindings },
      { label: "Open Findings", value: summary.openFindings },
      { label: "Remediated", value: summary.remediated },
    ];
  }

  const controls = summary.controls as Row | undefined;
  const risks = summary.risks as Row | undefined;
  const evidence = summary.evidence as Row | undefined;

  return [
    { label: "Frameworks", value: summary.frameworks },
    { label: "Controls", value: controls?.total },
    { label: "Risks", value: risks?.total },
    { label: "Evidence", value: evidence?.total },
  ];
}

function ModuleTable({
  title,
  rows,
  language,
}: {
  title: string;
  rows: Row[];
  language: ModuleLanguage;
}) {
  const columns = rows.length
    ? Object.keys(rows[0]).filter((key) => key !== "tenantId").slice(0, 7)
    : [];

  return (
    <article className="panel module-table-panel">
      <div className="panel-header">
        <div>
          <div className="panel-kicker">BANKGUARD AI</div>
          <h2>{title}</h2>
        </div>
        <span className="module-record-count">
          {rows.length} {language === "id" ? "record" : "records"}
        </span>
      </div>

      {rows.length === 0 ? (
        <div className="module-empty">
          <span className="module-empty-icon">◈</span>
          <strong>{language === "id" ? "Belum ada data" : "No data available"}</strong>
          <p>
            {language === "id"
              ? "Belum ada record yang tersimpan untuk tenant ini."
              : "There are no stored records for this tenant."}
          </p>
        </div>
      ) : (
        <div className="incident-table-wrap">
          <table className="incident-table">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column}>{column.replace(/([A-Z])/g, " $1")}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={String(row.id ?? row.assetKey ?? row.code ?? index)}>
                  {columns.map((column) => (
                    <td key={column}>{valueText(row[column])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}

export default function ModulePage() {
  const pathname = usePathname();
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const [language, setLanguage] = useState<ModuleLanguage>("id");
  const [bundle, setBundle] = useState<Bundle | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  const t = ui[language];
  const module = modules.find((item) => item.slug === slug);
  const config = configs[slug];

  useEffect(() => {
    const saved = localStorage.getItem("nusashield-language");
    if (saved === "id" || saved === "en") setLanguage(saved);
  }, []);

  function changeLanguage(value: ModuleLanguage) {
    setLanguage(value);
    localStorage.setItem("nusashield-language", value);
  }

  const loadData = useCallback(async () => {
    if (!config) return;

    setLoading(true);
    setError("");

    try {
      const summaryResponse = await fetch(`${API_URL}${config.summary}`, {
        cache: "no-store",
      });

      if (!summaryResponse.ok) {
        throw new Error(`HTTP ${summaryResponse.status}`);
      }

      const summary = (await summaryResponse.json()) as Row;

      const results = await Promise.all(
        config.lists.map(async (item) => {
          const response = await fetch(`${API_URL}${item.path}`, {
            cache: "no-store",
          });
          if (!response.ok) throw new Error(`${item.path}: HTTP ${response.status}`);
          const data = await response.json();
          return [item.key, Array.isArray(data.items) ? data.items : []] as const;
        }),
      );

      setBundle({
        summary,
        collections: Object.fromEntries(results),
      });
      setLastUpdated(new Date().toLocaleTimeString(
        language === "id" ? "id-ID" : "en-US",
      ));
    } catch (err) {
      setError(err instanceof Error ? err.message : "API_ERROR");
      setBundle(null);
    } finally {
      setLoading(false);
    }
  }, [config, language]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  if (!module) {
    return (
      <main className="app-shell">
        <section className="main-panel">
          <div className="dashboard-content">
            <h1>Module not found</h1>
            <Link href="/">Back to Dashboard</Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <Link className="brand" href="/" aria-label="NusaShield home">
          <Image
            src="/branding/nusashield-bankguard-gold.png"
            alt="NusaShield BANKGUARD AI"
            width={520}
            height={220}
            priority
            className="brand-logo"
          />
        </Link>

        <div className="sidebar-label">{t.operations}</div>
        <nav className="navigation" aria-label={t.operations}>
          {navItems.map((item) => {
            const active =
              item.href === "/" ? false : item.href === `/modules/${slug}`;

            return (
              <Link
                className={`nav-item${active ? " active" : ""}`}
                href={item.href}
                key={item.key}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{t[item.key]}</span>
                {active && <span className="active-indicator" />}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-label management-label">{t.management}</div>
        <nav className="navigation" aria-label={t.management}>
          <Link className={`nav-item${pathname === "/reports" ? " active" : ""}`} href="/reports">
            <span className="nav-icon">▧</span>
            <span>{t.reports}</span>
          </Link>
          <Link className={`nav-item${pathname === "/modules/settings" ? " active" : ""}`} href="/modules/settings">
            <span className="nav-icon">⚙</span>
            <span>{t.settings}</span>
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="security-status">
            <span className="status-dot" />
            <span>{language === "id" ? "Antarmuka Platform Aktif" : "Platform Interface Online"}</span>
          </div>
          <div className="sidebar-version">BANKGUARD AI · v0.1.0</div>
          <div className="sidebar-tagline">INTELLIGENCE FOR A SAFER TOMORROW</div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="breadcrumb">
            <span>{t.operations}</span>
            <span className="breadcrumb-separator">/</span>
            <strong>{module.title[language]}</strong>
          </div>

          <div className="topbar-right">
            <Link className="environment-badge" href="/reports">
              {t.reports.toUpperCase()}
            </Link>
            <span className="environment-badge">{t.demo}</span>

            <select
              className="reports-language"
              aria-label={t.language}
              value={language}
              onChange={(event) => changeLanguage(event.target.value as ModuleLanguage)}
            >
              <option value="id">🇮🇩 Bahasa Indonesia</option>
              <option value="en">🇬🇧 English</option>
            </select>

            <div className="user-profile">
              <div className="avatar">SA</div>
              <div className="user-info">
                <strong>{t.analyst}</strong>
                <span>{t.local}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <div className="eyebrow">NUSASHIELD BANKGUARD AI</div>
              <h1>{module.title[language]}</h1>
              <p>{module.description[language]}</p>
            </div>

            <div className="date-display">
              <span className="date-label">MODULE STATUS</span>
              <strong>
                <span className="status-dot" />
                {config ? (error ? t.disconnected : t.connected) : t.planned}
              </strong>
              <span className="date-caption">
                {lastUpdated ? `${t.lastUpdated}: ${lastUpdated}` : t.loading}
              </span>
            </div>
          </section>

          <div className="panel module-notice-panel">
            <strong>{t.human}</strong>
            <p>{t.notice}</p>
          </div>

          {config ? (
            <>
              <div className="module-toolbar">
                <div>
                  <div className="panel-kicker">{t.metrics}</div>
                  <p>{t.apiNote}</p>
                </div>
                <button
                  className="text-link module-refresh"
                  type="button"
                  disabled={loading}
                  onClick={() => void loadData()}
                >
                  ↻ {loading ? t.loading : t.refresh}
                </button>
              </div>

              {error && (
                <div className="panel module-error" role="alert">
                  <strong>{t.error}</strong>
                  <p>{error}</p>
                  <button className="text-link" onClick={() => void loadData()}>
                    {t.refresh}
                  </button>
                </div>
              )}

              {loading && !bundle && (
                <div className="panel module-loading">{t.loading}</div>
              )}

              {bundle && (
                <>
                  <section className="metrics-grid module-metrics-grid">
                    {metricsFor(slug, bundle.summary).map((metric) => (
                      <article className="metric-card" key={metric.label}>
                        <div className="metric-top">
                          <span className="metric-label">{metric.label}</span>
                          <span className="metric-icon">◈</span>
                        </div>
                        <div className="metric-value">{valueText(metric.value)}</div>
                        <div className="metric-footer">
                          <span className="metric-note">
                            {language === "id" ? "Catatan database" : "Database records"}
                          </span>
                        </div>
                      </article>
                    ))}
                  </section>

                  {slug === "compliance" && (
                    <section className="content-grid module-status-grid">
                      {(["controls", "risks", "evidence"] as const).map((key) => {
                        const values = bundle.summary[key] as Row | undefined;
                        if (!values) return null;

                        return (
                          <article className="panel" key={key}>
                            <div className="panel-kicker">{key.toUpperCase()}</div>
                            <h2>{key}</h2>
                            {Object.entries(values).map(([name, count]) => (
                              <div className="module-status-line" key={name}>
                                <span>{name.replace(/([A-Z])/g, " $1")}</span>
                                <strong>{valueText(count)}</strong>
                              </div>
                            ))}
                          </article>
                        );
                      })}
                    </section>
                  )}

                  {config.lists.map((item) => (
                    <ModuleTable
                      key={item.key}
                      title={item.label[language]}
                      rows={bundle.collections[item.key] ?? []}
                      language={language}
                    />
                  ))}
                </>
              )}
            </>
          ) : (
            <>
              <div className="panel-kicker">{t.generic}</div>
              <section className="metrics-grid">
                {module.features.map((feature, index) => (
                  <article className="metric-card" key={feature.title.en}>
                    <div className="metric-top">
                      <span className="metric-label">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="metric-icon">{module.icon}</span>
                    </div>
                    <h3>{feature.title[language]}</h3>
                    <p>{feature.description[language]}</p>
                    <div className="metric-footer">
                      <span className="metric-note">{t.planned}</span>
                    </div>
                  </article>
                ))}
              </section>

              <section className="content-grid">
                <article className="panel">
                  <div className="panel-kicker">{t.integration}</div>
                  <h2>{t.unavailable}</h2>
                  <p>{module.integration[language]}</p>
                </article>
                <article className="panel">
                  <div className="panel-kicker">{t.source}</div>
                  <h2>{language === "id" ? "Transparansi Data" : "Data Transparency"}</h2>
                  <p>{module.dataSource[language]}</p>
                </article>
              </section>
            </>
          )}

          <footer className="dashboard-footer">
            <span>© 2026 NusaShield BANKGUARD AI</span>
            <span>{t.footer}</span>
            <span>Enterprise Security Platform · v0.1.0</span>
          </footer>
        </div>
      </section>
    </main>
  );
}