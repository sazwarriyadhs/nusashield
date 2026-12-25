const cards = [
  { icon: "◇", title: "Account Protection", subtitle: "Perlindungan Akun", description: "Informasi dan panduan untuk menjaga keamanan akun perbankan Anda.", status: "Belum terhubung" },
  { icon: "◎", title: "Transaction Alerts", subtitle: "Notifikasi Transaksi", description: "Pantau notifikasi aktivitas transaksi melalui kanal resmi bank.", status: "Menunggu integrasi" },
  { icon: "▣", title: "Trusted Devices", subtitle: "Perangkat Terpercaya", description: "Kelola informasi perangkat setelah autentikasi tersedia.", status: "Menunggu integrasi" }
];

export default function CustomerOverview() {
  return (
    <>
      <section
        className="welcome"
        style={{
          position: "relative",
          overflow: "hidden",
          minHeight: "300px",
          display: "flex",
          alignItems: "center",
          backgroundColor: "#0B1424",
          backgroundImage:
            "linear-gradient(90deg, rgba(8,17,31,0.97) 0%, rgba(8,17,31,0.88) 42%, rgba(8,17,31,0.28) 100%), url('/customer/images/hero/customer-security-hero.png')",
          backgroundSize: "cover",
          backgroundPosition: "center right",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div style={{ position: "relative", zIndex: 1, maxWidth: "600px" }}>
          <div className="eyebrow">CUSTOMER SECURITY PORTAL</div>
          <h1>Selamat datang di NusaShield</h1>
          <p>
            Perlindungan digital dan keamanan perbankan dalam satu tempat.
          </p>
        </div>
      </section>

      <section className="notice">
        <span className="notice-icon">ⓘ</span>
        <div>
          <strong>Portal dalam lingkungan demonstrasi</strong>
          <p>Autentikasi nasabah dan koneksi ke sistem bank belum diaktifkan. Tidak ada informasi rekening atau transaksi nyata yang ditampilkan.</p>
        </div>
      </section>

      <section className="section-heading">
        <div>
          <div className="eyebrow">YOUR SECURITY</div>
          <h2>Ringkasan Perlindungan</h2>
          <p>Informasi layanan keamanan nasabah.</p>
        </div>
        <span className="status-chip">DATA BELUM TERHUBUNG</span>
      </section>

      <section className="service-grid">
        {cards.map((card) => (
          <article className="service-card" key={card.title}>
            <div className="service-icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <div className="translation">{card.subtitle}</div>
            <p>{card.description}</p>
            <span className="pending">{card.status}</span>
          </article>
        ))}
      </section>

      <section className="section-heading lower-heading">
        <div>
          <div className="eyebrow">STAY PROTECTED</div>
          <h2>Kenali Modus Penipuan</h2>
          <p>Ingat prinsip keamanan dasar berikut.</p>
        </div>
      </section>

      <section className="tips-grid">
        <article className="tip-card">
          <span>01</span>
          <div><strong>Jangan bagikan OTP</strong><p>Bank tidak akan meminta kode OTP, PIN, atau kata sandi Anda melalui telepon.</p></div>
        </article>
        <article className="tip-card">
          <span>02</span>
          <div><strong>Periksa tautan</strong><p>Jangan membuka tautan mencurigakan yang mengatasnamakan bank.</p></div>
        </article>
        <article className="tip-card">
          <span>03</span>
          <div><strong>Laporkan aktivitas</strong><p>Hubungi kanal resmi bank jika menemukan aktivitas yang tidak Anda kenali.</p></div>
        </article>
      </section>
    </>
  );
}