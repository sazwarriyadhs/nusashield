import Link from "next/link";
import { ExecutiveShell } from "@/components/layout/executive-shell";

const metrics = [
  { title: "Security Events", subtitle: "Events awaiting verified API data" },
  { title: "Active Alerts", subtitle: "Alert intelligence integration pending" },
  { title: "Critical Risks", subtitle: "Risk register integration pending" },
  { title: "Threat Indicators", subtitle: "Threat intelligence integration pending" },
];

const modules = [
  {
    href: "/risk-intelligence",
    icon: "◇",
    title: "Enterprise Risk Intelligence",
    description: "Risk exposure, risk register, and enterprise security posture.",
  },
  {
    href: "/threat-landscape",
    icon: "⬡",
    title: "Threat Landscape",
    description: "Threat indicators, intelligence trends, and external exposure.",
  },
  {
    href: "/incidents",
    icon: "◎",
    title: "Fraud & Incident Intelligence",
    description: "Security alerts, incident trends, and fraud investigation visibility.",
  },
  {
    href: "/compliance",
    icon: "▤",
    title: "Compliance & Governance",
    description: "Framework coverage, control status, and governance evidence.",
  },
  {
    href: "/reports",
    icon: "▦",
    title: "Executive Reporting",
    description: "Executive summaries and reporting capabilities.",
  },
];

export default function ExecutiveOverview() {
  return (
    <ExecutiveShell section="">
      <section className="welcome-section">
        <div>
          <div className="eyebrow">EXECUTIVE INTELLIGENCE CENTER</div>
          <h1>Executive Overview</h1>
          <p>
            Enterprise banking cybersecurity posture, threat exposure,
            operational risk, and strategic security intelligence.
          </p>
        </div>
        <div className="decision-label">
          <span className="status-dot" />
          HUMAN-CONTROLLED DECISION SUPPORT
        </div>
      </section>

      <section className="metrics-grid">
        {metrics.map((metric) => (
          <article className="metric-card" key={metric.title}>
            <div className="metric-heading">{metric.title}</div>
            <div className="metric-value">—</div>
            <div className="metric-subtitle">{metric.subtitle}</div>
          </article>
        ))}
      </section>

      <section className="section-heading">
        <div>
          <h2>Strategic Intelligence Modules</h2>
          <p>Executive visibility across the BankGuard security platform.</p>
        </div>
      </section>

      <section className="module-grid">
        {modules.map((module) => (
          <Link href={module.href} className="module-card" key={module.href}>
            <span className="module-icon">{module.icon}</span>
            <h3>{module.title}</h3>
            <p>{module.description}</p>
            <span className="module-link">Open module →</span>
          </Link>
        ))}
      </section>

      <section className="integration-panel">
        <div className="panel-heading">
          <div>
            <h2>Platform Integration Status</h2>
            <p>Connection status must be verified before executive reporting.</p>
          </div>
          <span className="status-badge">NOT VERIFIED</span>
        </div>
        <div className="integration-row">
          <span>API Gateway</span>
          <strong>Awaiting verification</strong>
        </div>
        <div className="integration-row">
          <span>Threat Intelligence</span>
          <strong>Awaiting verification</strong>
        </div>
        <div className="integration-row">
          <span>Risk & Compliance</span>
          <strong>Awaiting verification</strong>
        </div>
      </section>
    </ExecutiveShell>
  );
}