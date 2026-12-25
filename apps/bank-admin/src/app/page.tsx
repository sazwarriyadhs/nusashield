import Link from "next/link";\nimport { AdminShell } from "@/components/layout/admin-shell";

const metrics = [
  { label: "Managed Users", value: "—", detail: "Awaiting authorized API integration", icon: "◉" },
  { label: "Defined Roles", value: "—", detail: "Awaiting authorized API integration", icon: "♙" },
  { label: "Pending Reviews", value: "—", detail: "Awaiting authorized API integration", icon: "◎" },
  { label: "Security Policies", value: "—", detail: "Awaiting authorized API integration", icon: "⬡" },
];

const modules = [
  { name: "Identity & Users", description: "User identity administration", href: "/users", icon: "◉" },
  { name: "Roles & Permissions", description: "Role-based access governance", href: "/roles", icon: "♙" },
  { name: "Access Reviews", description: "Periodic access certification", href: "/access-reviews", icon: "◎" },
  { name: "Security Policies", description: "Security policy administration", href: "/security-policies", icon: "⬡" },
  { name: "Audit Trail", description: "Administrative activity records", href: "/audit-logs", icon: "▤" },
  { name: "Organizations", description: "Tenant and organization structure", href: "/organizations", icon: "▦" },
];

export default function BankAdminPage() {
  return (
    <AdminShell>
      <section className="welcome-section">
        <div>
          <div className="eyebrow">BANK SECURITY ADMINISTRATION</div>
          <h1>Administration Overview</h1>
          <p>Centralized identity, access management and security governance.</p>
        </div>
        <span className="status-pill">DEVELOPMENT PREVIEW</span>
      </section>

      <section className="notice-panel">
        <span className="notice-icon">ⓘ</span>
        <div>
          <strong>Authorized integration required</strong>
          <p>
            This administration interface is in preview mode. Live user,
            role and policy data will appear after authentication,
            authorization and audited API integration are configured.
          </p>
        </div>
      </section>

      <section className="metrics-grid">
        {metrics.map((metric) => (
          <article className="metric-card" key={metric.label}>
            <div className="metric-top">
              <span>{metric.label}</span>
              <span className="metric-icon">{metric.icon}</span>
            </div>
            <div className="metric-value">{metric.value}</div>
            <div className="metric-detail">{metric.detail}</div>
          </article>
        ))}
      </section>

      <section className="section-heading">
        <div>
          <div className="eyebrow">ADMINISTRATION MODULES</div>
          <h2>Security Management</h2>
        </div>
        <span className="section-count">06 MODULES</span>
      </section>

      <section className="module-grid">
        {modules.map((module) => (
          <Link className="module-card" href={module.href} key={module.href}>
            <span className="module-icon">{module.icon}</span>
            <div className="module-copy">
              <strong>{module.name}</strong>
              <p>{module.description}</p>
            </div>
            <span className="module-arrow">↗</span>
          </Link>
        ))}
      </section>

      <section className="panel integration-panel">
        <div className="panel-heading">
          <div>
            <div className="eyebrow">PLATFORM CONNECTIVITY</div>
            <h2>Integration Status</h2>
          </div>
          <span className="status-pill pending">NOT CONFIGURED</span>
        </div>
        <div className="integration-row">
          <div><strong>API Gateway</strong><span>Backend service connection</span></div>
          <span className="connection-state">Not verified</span>
        </div>
        <div className="integration-row">
          <div><strong>Identity Provider</strong><span>Authentication and authorization</span></div>
          <span className="connection-state">Not configured</span>
        </div>
        <div className="integration-row">
          <div><strong>Audit Service</strong><span>Administrative activity logging</span></div>
          <span className="connection-state">Not verified</span>
        </div>
      </section>
    </AdminShell>
  );
}