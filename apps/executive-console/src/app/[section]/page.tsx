import { notFound } from "next/navigation";
import { ExecutiveShell } from "@/components/layout/executive-shell";

const sections: Record<string, { title: string; description: string; capabilities: string[] }> = {
  "risk-intelligence": {
    title: "Enterprise Risk Intelligence",
    description: "Executive visibility into enterprise security risk and exposure.",
    capabilities: [
      "Enterprise risk register",
      "Risk severity and exposure analysis",
      "Risk treatment and mitigation status",
      "Strategic risk trends",
    ],
  },
  "threat-landscape": {
    title: "Threat Landscape",
    description: "Strategic view of threat intelligence and external threat exposure.",
    capabilities: [
      "Threat indicator overview",
      "Threat severity distribution",
      "Indicator confidence and lifecycle",
      "Threat intelligence trends",
    ],
  },
  incidents: {
    title: "Fraud & Incident Intelligence",
    description: "Executive oversight of security events, alerts, and fraud incidents.",
    capabilities: [
      "Security alert overview",
      "Incident severity and prioritization",
      "Fraud investigation visibility",
      "Incident response performance",
    ],
  },
  compliance: {
    title: "Compliance & Governance",
    description: "Compliance posture and governance evidence across the organization.",
    capabilities: [
      "Compliance framework coverage",
      "Control implementation status",
      "Risk and control gaps",
      "Evidence readiness",
    ],
  },
  reports: {
    title: "Executive Reports",
    description: "Executive reporting and decision-support outputs.",
    capabilities: [
      "Executive security posture report",
      "Threat intelligence report",
      "Enterprise risk report",
      "Compliance and governance report",
      "Excel and PDF export readiness",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

export default async function ExecutiveSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const data = sections[section];

  if (!data) notFound();

  return (
    <ExecutiveShell section={section}>
      <section className="welcome-section">
        <div>
          <div className="eyebrow">EXECUTIVE INTELLIGENCE</div>
          <h1>{data.title}</h1>
          <p>{data.description}</p>
        </div>
        <span className="status-badge">PREVIEW · NOT INTEGRATED</span>
      </section>

      <section className="integration-panel">
        <h2>Module Capabilities</h2>
        <p>
          This module is a presentation foundation. Live data and operational
          functionality will be enabled after authorized API integration.
        </p>
        <div className="capability-list">
          {data.capabilities.map((capability) => (
            <div className="capability-item" key={capability}>
              <span className="capability-icon">◇</span>
              <span>{capability}</span>
              <span className="capability-status">PLANNED</span>
            </div>
          ))}
        </div>
      </section>

      <section className="integration-panel">
        <h2>Data Integration</h2>
        <p>
          No live data is displayed until the API connection, authorization,
          tenant scope, and data freshness have been verified.
        </p>
        <div className="integration-row">
          <span>Data source</span>
          <strong>Not connected</strong>
        </div>
        <div className="integration-row">
          <span>Last synchronization</span>
          <strong>—</strong>
        </div>
      </section>
    </ExecutiveShell>
  );
}