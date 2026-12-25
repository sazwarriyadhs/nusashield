"use client";

import { usePathname } from "next/navigation";

const modules: Record<string, {
  id: string; en: string; subtitleId: string; subtitleEn: string;
  itemsId: string[]; itemsEn: string[];
}> = {
  "security-center": {
    id: "Pusat Keamanan", en: "Security Center",
    subtitleId: "Informasi dan panduan untuk meningkatkan keamanan perbankan Anda.",
    subtitleEn: "Information and guidance to strengthen your banking security.",
    itemsId: ["Panduan keamanan akun", "Pengenalan phishing dan social engineering", "Praktik aman menggunakan layanan digital"],
    itemsEn: ["Account security guidance", "Recognizing phishing and social engineering", "Safe digital banking practices"]
  },
  "transaction-alerts": {
    id: "Notifikasi Transaksi", en: "Transaction Alerts",
    subtitleId: "Informasi notifikasi aktivitas transaksi melalui integrasi resmi bank.",
    subtitleEn: "Transaction activity notifications through authorized bank integration.",
    itemsId: ["Notifikasi transaksi masuk dan keluar", "Peringatan aktivitas tidak biasa", "Riwayat notifikasi keamanan"],
    itemsEn: ["Incoming and outgoing transaction notifications", "Unusual activity alerts", "Security notification history"]
  },
  "fraud-reporting": {
    id: "Pelaporan Penipuan", en: "Fraud Reporting",
    subtitleId: "Pusat informasi untuk melaporkan dugaan penipuan kepada bank.",
    subtitleEn: "Information center for reporting suspected fraud to your bank.",
    itemsId: ["Pelaporan dugaan phishing", "Pelaporan transaksi yang tidak dikenali", "Informasi tindak lanjut laporan"],
    itemsEn: ["Report suspected phishing", "Report unrecognized transactions", "Report follow-up information"]
  },
  "trusted-devices": {
    id: "Perangkat Terpercaya", en: "Trusted Devices",
    subtitleId: "Informasi pengelolaan perangkat setelah autentikasi nasabah tersedia.",
    subtitleEn: "Device management information once customer authentication is available.",
    itemsId: ["Daftar perangkat terdaftar", "Informasi sesi aktif", "Panduan mengamankan perangkat"],
    itemsEn: ["Registered devices", "Active session information", "Device security guidance"]
  },
  "help-support": {
    id: "Bantuan dan Dukungan", en: "Help & Support",
    subtitleId: "Informasi bantuan dan panduan menghubungi kanal resmi bank.",
    subtitleEn: "Help information and guidance for contacting official bank channels.",
    itemsId: ["Panduan keamanan digital", "Langkah saat akun diduga disalahgunakan", "Hubungi layanan resmi bank Anda"],
    itemsEn: ["Digital security guidance", "What to do if your account may be compromised", "Contact your bank's official support"]
  }
};

export default function CustomerModulePage() {
  const pathname = usePathname();
  const slug = pathname.split("/").filter(Boolean)[0] ?? "";
  const module = modules[slug];

  if (!module) {
    return <section className="empty-state"><h1>Halaman tidak ditemukan</h1><p>Modul yang diminta belum tersedia.</p></section>;
  }

  return (
    <>
      <div className="eyebrow">CUSTOMER PROTECTION</div>
      <section className="module-header">
        <h1>{module.id}</h1>
        <p>{module.subtitleId}</p>
        <div className="translation">{module.en} — {module.subtitleEn}</div>
      </section>
      <section className="notice">
        <span className="notice-icon">ⓘ</span>
        <div>
          <strong>Integrasi belum diaktifkan / Integration not yet enabled</strong>
          <p>Konten ini merupakan fondasi informasi. Data nasabah, transaksi, perangkat, dan pengiriman laporan memerlukan autentikasi serta integrasi API resmi bank.</p>
        </div>
      </section>
      <section className="section-heading"><div><h2>Informasi Layanan</h2><p>Service information</p></div></section>
      <section className="module-list">
        {module.itemsId.map((item, index) => (
          <article className="module-row" key={item}>
            <span className="module-number">{String(index + 1).padStart(2, "0")}</span>
            <div><strong>{item}</strong><p>{module.itemsEn[index]}</p></div>
            <span className="module-arrow">›</span>
          </article>
        ))}
      </section>
    </>
  );
}