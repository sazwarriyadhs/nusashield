"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { modules, ModuleLanguage } from "./catalog";

const labels = {
  id: {
    title: "Pusat Modul Keamanan",
    subtitle: "Akses terpadu untuk kapabilitas keamanan siber dan perlindungan perbankan.",
    back: "Kembali ke Dashboard",
    language: "Bahasa",
    status: "Kerangka Pengembangan",
    capabilities: "Kapabilitas",
    open: "Buka Modul",
    notice: "Status integrasi mengikuti konfigurasi sistem. Data operasional hanya ditampilkan setelah sumber data terhubung."
  },
  en: {
    title: "Security Module Center",
    subtitle: "Unified access to cybersecurity and banking protection capabilities.",
    back: "Back to Dashboard",
    language: "Language",
    status: "Development Scaffold",
    capabilities: "Capabilities",
    open: "Open Module",
    notice: "Integration status reflects system configuration. Operational data is displayed only after data sources are connected."
  }
};

export default function ModulesIndexPage() {
  const [language, setLanguage] = useState<ModuleLanguage>("id");

  useEffect(() => {
    const saved = localStorage.getItem("nusashield-language");
    if (saved === "id" || saved === "en") setLanguage(saved);
  }, []);

  function changeLanguage(value: ModuleLanguage) {
    setLanguage(value);
    localStorage.setItem("nusashield-language", value);
  }

  const t = labels[language];

  return (
    <main className="module-shell">
      <header className="module-header">
        <div>
          <div className="module-eyebrow">NUSASHIELD BANKGUARD AI</div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        <div className="module-header-actions">
          <label>
            {t.language}
            <select
              value={language}
              onChange={(event) => changeLanguage(event.target.value as ModuleLanguage)}
            >
              <option value="id">Bahasa Indonesia</option>
              <option value="en">English</option>
            </select>
          </label>
          <Link href="/">{t.back}</Link>
        </div>
      </header>

      <div className="module-notice">{t.notice}</div>

      <section className="module-grid">
        {modules.map((item) => (
          <article className="module-card" key={item.slug}>
            <div className="module-card-top">
              <span className="module-status">{t.status}</span>
            </div>

            <h2>{item.title[language]}</h2>
            <p>{item.description[language]}</p>

            <h3>{t.capabilities}</h3>
            <ul>
              {item.features.map((feature) => (
                <li key={feature.title[language]}>
                  <strong>{feature.title[language]}</strong>
                  <p>{feature.description[language]}</p>
                </li>
              ))}
            </ul>

            <Link className="module-open-link" href={`/modules/${item.slug}`}>
              {t.open} →
            </Link>
          </article>
        ))}
      </section>

      <footer className="module-footer">
        HUMAN-CONTROLLED DECISION SUPPORT · BANKING CYBERSECURITY
      </footer>
    </main>
  );
}