import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/layout/admin-shell";

const sections: Record<string, {
  title: string;
  description: string;
  capabilities: string[];
}> = {
  users: {
    title: "User Management",
    description: "Manage bank administrator and operator identities.",
    capabilities: ["User directory", "Account status", "Identity lifecycle", "User activity"],
  },
  roles: {
    title: "Roles & Permissions",
    description: "Govern role-based access and permission assignments.",
    capabilities: ["Role directory", "Permission matrix", "Role assignment", "Segregation of duties"],
  },
  "access-reviews": {
    title: "Access Reviews",
    description: "Review and certify access rights with accountable approval.",
    capabilities: ["Pending certifications", "Reviewer assignments", "Review decisions", "Review history"],
  },
  "security-policies": {
    title: "Security Policies",
    description: "Central administration of bank security policies.",
    capabilities: ["Policy catalogue", "Policy ownership", "Version management", "Policy approval"],
  },
  "audit-logs": {
    title: "Audit Trail",
    description: "Review administrative actions and security-relevant activity.",
    capabilities: ["Activity records", "Actor attribution", "Event filtering", "Audit exports"],
  },
  organizations: {
    title: "Organizations",
    description: "Manage tenant and organizational boundaries.",
    capabilities: ["Organization directory", "Tenant boundaries", "Organization settings", "Administrative scope"],
  },
  settings: {
    title: "Platform Settings",
    description: "Configure administration preferences and platform controls.",
    capabilities: ["General settings", "Language preferences", "Session policy", "Integration settings"],
  },
};

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const config = sections[section];

  if (!config) notFound();

  return (
    <AdminShell section={section}>
      <section className="welcome-section">
        <div>
          <div className="eyebrow">BANK SECURITY ADMINISTRATION</div>
          <h1>{config.title}</h1>
          <p>{config.description}</p>
        </div>
        <span className="status-pill">PREVIEW</span>
      </section>

      <section className="notice-panel">
        <span className="notice-icon">ⓘ</span>
        <div>
          <strong>Integration not configured</strong>
          <p>
            This module is a user-interface foundation. No live records,
            administrative changes or access decisions are being performed.
            Connect an authenticated and audited backend before enabling operations.
          </p>
        </div>
      </section>

      <section className="panel capability-panel">
        <div className="panel-heading">
          <div>
            <div className="eyebrow">MODULE CAPABILITIES</div>
            <h2>Available Functions</h2>
          </div>
          <span className="status-pill pending">PLANNED</span>
        </div>
        <div className="capability-list">
          {config.capabilities.map((capability, index) => (
            <div className="capability-row" key={capability}>
              <span className="capability-number">{String(index + 1).padStart(2, "0")}</span>
              <strong>{capability}</strong>
              <span className="connection-state">Not integrated</span>
            </div>
          ))}
        </div>
      </section>

      <Link href="/" className="back-link">← Back to Administration Overview</Link>
    </AdminShell>
  );
}