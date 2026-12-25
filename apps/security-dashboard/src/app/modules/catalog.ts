export type ModuleLanguage = "id" | "en";

export type ModuleDefinition = {
  slug: string;
  icon: string;
  title: Record<ModuleLanguage, string>;
  description: Record<ModuleLanguage, string>;
  features: Array<{
    title: Record<ModuleLanguage, string>;
    description: Record<ModuleLanguage, string>;
  }>;
  integration: Record<ModuleLanguage, string>;
  dataSource: Record<ModuleLanguage, string>;
};

export const modules: ModuleDefinition[] = [
  {
    slug: "siem",
    icon: "◈",
    title: {
      id: "SIEM & Monitoring",
      en: "SIEM & Monitoring",
    },
    description: {
      id: "Pemantauan terpusat atas peristiwa dan aktivitas keamanan.",
      en: "Centralized monitoring of security events and activities.",
    },
    features: [
      {
        title: { id: "Event Explorer", en: "Event Explorer" },
        description: {
          id: "Penelusuran dan penyaringan peristiwa keamanan.",
          en: "Search and filter security events.",
        },
      },
      {
        title: { id: "Log Monitoring", en: "Log Monitoring" },
        description: {
          id: "Pemantauan log dari sumber yang terintegrasi.",
          en: "Monitor logs from connected sources.",
        },
      },
      {
        title: { id: "Severity Analysis", en: "Severity Analysis" },
        description: {
          id: "Analisis distribusi tingkat keparahan.",
          en: "Analyze security severity distribution.",
        },
      },
      {
        title: { id: "Source Management", en: "Source Management" },
        description: {
          id: "Inventaris sumber data keamanan.",
          en: "Security data source inventory.",
        },
      },
    ],
    integration: {
      id: "API event dan alert tersedia. Integrasi sumber eksternal belum dikonfigurasi.",
      en: "Event and alert APIs are available. External source integrations are not configured.",
    },
    dataSource: {
      id: "Database SecurityEvent dan SecurityAlert.",
      en: "SecurityEvent and SecurityAlert database records.",
    },
  },
  {
    slug: "threat-intelligence",
    icon: "◎",
    title: {
      id: "Threat Intelligence",
      en: "Threat Intelligence",
    },
    description: {
      id: "Pengelolaan intelijen ancaman dan indikator kompromi.",
      en: "Threat intelligence and indicators of compromise management.",
    },
    features: [
      {
        title: { id: "Threat Feed", en: "Threat Feed" },
        description: {
          id: "Katalog feed intelijen ancaman.",
          en: "Threat intelligence feed catalog.",
        },
      },
      {
        title: { id: "IOC Management", en: "IOC Management" },
        description: {
          id: "Pengelolaan IP, domain, URL, dan hash berisiko.",
          en: "Manage suspicious IPs, domains, URLs, and hashes.",
        },
      },
      {
        title: { id: "Threat Analysis", en: "Threat Analysis" },
        description: {
          id: "Analisis dan korelasi indikator ancaman.",
          en: "Threat indicator analysis and correlation.",
        },
      },
      {
        title: { id: "Threat Reports", en: "Threat Reports" },
        description: {
          id: "Ringkasan dan dokumentasi intelijen ancaman.",
          en: "Threat intelligence summaries and documentation.",
        },
      },
    ],
    integration: {
      id: "Konektor threat intelligence belum dikonfigurasi.",
      en: "Threat intelligence connectors are not configured.",
    },
    dataSource: {
      id: "Belum tersedia. Tidak ada feed ancaman yang dikarang.",
      en: "Not available. No fabricated threat feeds are displayed.",
    },
  },
  {
    slug: "fraud-detection",
    icon: "⌁",
    title: {
      id: "Fraud Detection",
      en: "Fraud Detection",
    },
    description: {
      id: "Pemantauan risiko fraud dan aktivitas perbankan mencurigakan.",
      en: "Fraud risk monitoring and suspicious banking activity detection.",
    },
    features: [
      {
        title: { id: "Fraud Monitoring", en: "Fraud Monitoring" },
        description: {
          id: "Pemantauan indikator dan laporan risiko fraud.",
          en: "Monitor fraud indicators and risk reports.",
        },
      },
      {
        title: { id: "Risk Scoring", en: "Risk Scoring" },
        description: {
          id: "Kerangka penilaian risiko transaksi.",
          en: "Transaction risk scoring framework.",
        },
      },
      {
        title: { id: "Account Takeover", en: "Account Takeover" },
        description: {
          id: "Deteksi pola pengambilalihan akun.",
          en: "Account takeover pattern detection.",
        },
      },
      {
        title: { id: "Device Intelligence", en: "Device Intelligence" },
        description: {
          id: "Analisis risiko perangkat dan sesi.",
          en: "Device and session risk analysis.",
        },
      },
    ],
    integration: {
      id: "Adapter transaksi dan sistem perbankan belum dikonfigurasi.",
      en: "Transaction and banking system adapters are not configured.",
    },
    dataSource: {
      id: "Belum ada data transaksi. Tidak ada transaksi nasabah yang disimulasikan.",
      en: "No transaction data is available. No customer transactions are simulated.",
    },
  },
  {
    slug: "incidents",
    icon: "◉",
    title: {
      id: "Incident Management",
      en: "Incident Management",
    },
    description: {
      id: "Pengelolaan siklus hidup insiden keamanan.",
      en: "Security incident lifecycle management.",
    },
    features: [
      {
        title: { id: "Incident Queue", en: "Incident Queue" },
        description: {
          id: "Antrean dan prioritas penanganan insiden.",
          en: "Incident queue and response prioritization.",
        },
      },
      {
        title: { id: "Investigation", en: "Investigation" },
        description: {
          id: "Dokumentasi investigasi dan bukti.",
          en: "Investigation and evidence documentation.",
        },
      },
      {
        title: { id: "Assignment", en: "Assignment" },
        description: {
          id: "Penugasan dan eskalasi petugas.",
          en: "Analyst assignment and escalation.",
        },
      },
      {
        title: { id: "Response Workflow", en: "Response Workflow" },
        description: {
          id: "Alur respons dengan persetujuan manusia.",
          en: "Response workflow with human approval.",
        },
      },
    ],
    integration: {
      id: "Workflow insiden belum dikonfigurasi.",
      en: "Incident workflows are not configured.",
    },
    dataSource: {
      id: "Belum tersedia. Alert yang ada tetap dikelola melalui API dashboard.",
      en: "Not available. Existing alerts remain accessible through the dashboard API.",
    },
  },
  {
    slug: "identity-access",
    icon: "◇",
    title: {
      id: "Identity & Access",
      en: "Identity & Access",
    },
    description: {
      id: "Pengelolaan identitas, hak akses, dan pengawasan akun.",
      en: "Identity, access permissions, and account oversight.",
    },
    features: [
      {
        title: { id: "User Management", en: "User Management" },
        description: {
          id: "Inventaris dan pengelolaan akun pengguna.",
          en: "User account inventory and management.",
        },
      },
      {
        title: { id: "Role Management", en: "Role Management" },
        description: {
          id: "Kerangka role dan pemisahan tugas.",
          en: "Role framework and segregation of duties.",
        },
      },
      {
        title: { id: "Access Review", en: "Access Review" },
        description: {
          id: "Peninjauan hak akses berkala.",
          en: "Periodic access reviews.",
        },
      },
      {
        title: { id: "Session Monitoring", en: "Session Monitoring" },
        description: {
          id: "Pengawasan sesi dan aktivitas autentikasi.",
          en: "Session and authentication activity monitoring.",
        },
      },
    ],
    integration: {
      id: "Identity provider dan autentikasi belum dikonfigurasi.",
      en: "Identity provider and authentication are not configured.",
    },
    dataSource: {
      id: "Tabel User tersedia, tetapi belum ada data pengguna.",
      en: "User table exists, but no user records are available.",
    },
  },
  {
    slug: "vulnerabilities",
    icon: "△",
    title: {
      id: "Vulnerability Center",
      en: "Vulnerability Center",
    },
    description: {
      id: "Inventaris aset dan pengelolaan kerentanan keamanan.",
      en: "Asset inventory and security vulnerability management.",
    },
    features: [
      {
        title: { id: "Asset Inventory", en: "Asset Inventory" },
        description: {
          id: "Inventaris sistem dan aset yang diawasi.",
          en: "Inventory of monitored systems and assets.",
        },
      },
      {
        title: { id: "Vulnerability Tracking", en: "Vulnerability Tracking" },
        description: {
          id: "Pencatatan dan klasifikasi kerentanan.",
          en: "Vulnerability recording and classification.",
        },
      },
      {
        title: { id: "Risk Prioritization", en: "Risk Prioritization" },
        description: {
          id: "Prioritas berdasarkan tingkat risiko.",
          en: "Prioritization based on risk level.",
        },
      },
      {
        title: { id: "Remediation", en: "Remediation" },
        description: {
          id: "Pelacakan perbaikan dan verifikasi.",
          en: "Remediation tracking and verification.",
        },
      },
    ],
    integration: {
      id: "Scanner dan inventaris aset belum dikonfigurasi.",
      en: "Vulnerability scanners and asset inventory are not configured.",
    },
    dataSource: {
      id: "Belum tersedia. Tidak ada hasil pemindaian fiktif.",
      en: "Not available. No fabricated scan results are displayed.",
    },
  },
  {
    slug: "compliance",
    icon: "▤",
    title: {
      id: "Compliance & Risk",
      en: "Compliance & Risk",
    },
    description: {
      id: "Pengawasan risiko, kontrol keamanan, dan kepatuhan.",
      en: "Risk oversight, security controls, and compliance management.",
    },
    features: [
      {
        title: { id: "Risk Register", en: "Risk Register" },
        description: {
          id: "Pencatatan risiko dan rencana mitigasi.",
          en: "Risk register and mitigation plans.",
        },
      },
      {
        title: { id: "Control Framework", en: "Control Framework" },
        description: {
          id: "Pemetaan kontrol keamanan.",
          en: "Security control framework mapping.",
        },
      },
      {
        title: { id: "Compliance Review", en: "Compliance Review" },
        description: {
          id: "Peninjauan dan bukti kepatuhan.",
          en: "Compliance reviews and evidence.",
        },
      },
      {
        title: { id: "Audit Readiness", en: "Audit Readiness" },
        description: {
          id: "Persiapan dokumentasi audit.",
          en: "Audit documentation readiness.",
        },
      },
    ],
    integration: {
      id: "Framework dan kontrol kepatuhan belum dikonfigurasi.",
      en: "Compliance frameworks and controls are not configured.",
    },
    dataSource: {
      id: "Belum ada hasil penilaian kepatuhan.",
      en: "No compliance assessment records are available.",
    },
  },
  {
    slug: "settings",
    icon: "⚙",
    title: {
      id: "Platform Settings",
      en: "Platform Settings",
    },
    description: {
      id: "Konfigurasi dan pengaturan platform.",
      en: "Platform configuration and settings.",
    },
    features: [
      {
        title: { id: "General Settings", en: "General Settings" },
        description: {
          id: "Informasi dan preferensi platform.",
          en: "Platform information and preferences.",
        },
      },
      {
        title: { id: "Language", en: "Language" },
        description: {
          id: "Bahasa antarmuka Indonesia dan Inggris.",
          en: "Indonesian and English interface language.",
        },
      },
      {
        title: { id: "Integrations", en: "Integrations" },
        description: {
          id: "Status dan konfigurasi integrasi.",
          en: "Integration status and configuration.",
        },
      },
      {
        title: { id: "Audit Trail", en: "Audit Trail" },
        description: {
          id: "Pencatatan aktivitas administratif.",
          en: "Administrative activity logging.",
        },
      },
    ],
    integration: {
      id: "Pengaturan administratif lanjutan belum dikonfigurasi.",
      en: "Advanced administrative settings are not configured.",
    },
    dataSource: {
      id: "Preferensi bahasa disimpan pada browser.",
      en: "Language preference is stored in the browser.",
    },
  },
];
