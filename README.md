<!-- NUSASHIELD-README-HEADER -->
<p align="center">
  <img
    src="apps/security-dashboard/public/branding/nusashield-bankguard-gold.png"
    alt="NusaShield BANKGUARD AI"
    width="240"
  />
</p>

<h1 align="center">NusaShield BANKGUARD AI</h1>

<p align="center">
  <strong>Banking Cybersecurity & Digital Fraud Protection</strong>
</p>

<p align="center">
  Intelligent Security. Trusted Banking.
</p>

<p align="center">
  <strong>Bahasa Indonesia | English</strong>
</p>

---
# NusaShield BANKGUARD AI
## Banking Cybersecurity & Digital Fraud Protection Platform
### Dokumentasi Produk / Product Documentation

**Tagline:** `BANKING CYBERSECURITY & DIGITAL FRAUD PROTECTION`  
**Prinsip keamanan / Security principle:** `HUMAN-CONTROLLED DECISION SUPPORT`

---

# BAGIAN I — BAHASA INDONESIA

## 1. Ringkasan Produk

NusaShield BANKGUARD AI adalah platform keamanan siber perbankan dan perlindungan dari penipuan digital yang dirancang untuk membantu bank dan institusi keuangan memantau risiko, mendeteksi aktivitas mencurigakan, mengelola insiden, memperkuat kontrol identitas, serta meningkatkan kesiapan kepatuhan melalui satu ekosistem terpadu.

Platform menggabungkan security operations, fraud intelligence, threat intelligence, identity and access governance, vulnerability management, compliance management, reporting, dan analisis berbantuan AI dalam arsitektur modular.

> **Prinsip utama:** AI adalah sistem pendukung keputusan. Keputusan berisiko tinggi—seperti pemblokiran, perubahan hak akses, penonaktifan akun, atau tindakan operasional lainnya—tetap berada di bawah kendali manusia dan kebijakan institusi.

NusaShield bukan core banking system dan tidak menggantikan sistem transaksi, ledger, payment switch, atau sistem otorisasi inti bank. Integrasi harus dilakukan melalui interface resmi yang diotorisasi, dibatasi, dan diaudit.

## 2. Tujuan dan Nilai Utama

1. Menyatukan visibilitas keamanan dari berbagai sumber.
2. Membantu tim keamanan memprioritaskan alert berdasarkan risiko dan konteks.
3. Mempercepat investigasi melalui korelasi event, indikator ancaman, dan informasi aset.
4. Menyediakan tata kelola identitas dan akses yang dapat ditinjau.
5. Mendukung pengelolaan kerentanan, risiko, kontrol, dan bukti kepatuhan.
6. Menyajikan ringkasan risiko bagi manajemen.
7. Memberikan kanal informasi dan pelaporan keamanan bagi nasabah.
8. Menggunakan AI untuk membantu analisis tanpa menghilangkan akuntabilitas manusia.

### Prinsip desain

- **Security by design:** keamanan menjadi bagian dari desain sejak awal.
- **Least privilege:** akses diberikan sesuai kebutuhan pekerjaan.
- **Tenant isolation:** data setiap organisasi harus terisolasi.
- **Auditability:** aktivitas penting dapat ditelusuri.
- **Human oversight:** rekomendasi AI bukan keputusan operasional otomatis.
- **Data integrity:** data memiliki asal-usul dan status validasi yang jelas.
- **Fail safely:** kegagalan integrasi tidak boleh ditampilkan sebagai kondisi sehat.
- **No fabricated telemetry:** data simulasi tidak boleh ditampilkan sebagai data produksi.

## 3. Fitur dan Modul

Ketersediaan aktual setiap fitur mengikuti [Status Implementasi](#18-status-implementasi). Modul yang tersedia pada antarmuka belum tentu telah terhubung ke layanan produksi.

### 3.1 Security Operations Center (SOC) Dashboard

Pusat pemantauan bagi tim keamanan.

- Ringkasan security events dan security alerts.
- Pengelompokan alert berdasarkan severity.
- Aktivitas keamanan terbaru.
- Indikator kondisi layanan dan konektivitas.
- Navigasi menuju modul investigasi.
- Ringkasan kondisi keamanan operasional.

### 3.2 Security Event Management

Pengelolaan event keamanan dari sumber yang terhubung.

- Penerimaan event melalui jalur ingestion yang diotorisasi.
- Pencatatan event dan metadata sumber.
- Klasifikasi severity dan kategori.
- Penyimpanan event untuk pencarian dan investigasi.
- Penggunaan event sebagai masukan proses deteksi.
- Fondasi korelasi dan analisis lanjutan.

### 3.3 Security Alert Management

Pengelolaan temuan yang membutuhkan perhatian analis.

- Daftar alert keamanan.
- Severity dan konteks alert.
- Referensi event terkait.
- Prioritas investigasi.
- Riwayat penanganan dan audit.
- Fondasi triage, assignment, eskalasi, dan resolusi sesuai kebijakan.

### 3.4 SIEM Integration

Lapisan integrasi untuk menerima data dari platform keamanan dan sumber log.

- Endpoint ingestion yang dilindungi API key.
- Validasi kredensial ingestion.
- Pemrosesan melalui API Gateway.
- Pencatatan event ke database.
- Pemisahan kredensial ingestion dari kredensial pengguna.
- Fondasi integrasi SIEM dan sumber telemetri eksternal.

API key ingestion adalah kredensial antarsistem, bukan pengganti autentikasi pengguna atau otorisasi administrator.

### 3.5 Detection Rules and Anomaly Analysis

Kerangka deteksi untuk mengevaluasi event terhadap aturan dan indikator.

- Pengelolaan detection rules.
- Evaluasi event terhadap aturan deteksi.
- Klasifikasi hasil evaluasi.
- Pembuatan atau pengayaan temuan sesuai implementasi.
- Fondasi deteksi anomali berbantuan statistik dan AI.

Hasil deteksi harus dapat ditinjau analis. Aturan atau model tidak boleh menjalankan tindakan berdampak tinggi tanpa otorisasi yang sesuai.

### 3.6 Threat Intelligence

Pengelolaan indikator ancaman dan evaluasinya.

- Penyimpanan threat indicators.
- Klasifikasi tipe indikator.
- Pengelolaan konteks dan sumber indikator.
- Evaluasi indikator terhadap data yang diperiksa.
- Dukungan enrichment dan prioritisasi investigasi.
- Fondasi integrasi threat intelligence feeds eksternal.

Masa berlaku, sumber, dan tingkat kepercayaan indikator perlu diperhatikan agar indikator usang tidak menghasilkan kesimpulan keliru.

### 3.7 Identity and Access Governance

Pengelolaan identitas, role, dan peninjauan akses.

- Data pengguna dalam lingkup tenant.
- Role dan permission.
- Ringkasan identitas.
- Access review.
- Fondasi separation of duties.
- Audit aktivitas autentikasi dan akses.
- Pengembangan provisioning, deprovisioning, dan recertification.

### 3.8 Vulnerability Management

Pengelolaan aset dan temuan kerentanan.

- Inventaris security assets.
- Pencatatan vulnerability findings.
- Ringkasan temuan kerentanan.
- Pengelompokan dan prioritas berdasarkan risiko.
- Fondasi pelacakan remediasi.
- Dukungan evidence dan audit remediasi.

Prioritas remediasi sebaiknya mempertimbangkan tingkat keparahan, keterpaparan aset, nilai bisnis, dan konteks ancaman.

### 3.9 Compliance Management

Pengelolaan kerangka kerja, kontrol, risiko, dan bukti kepatuhan.

- Compliance frameworks.
- Compliance controls.
- Risk register.
- Compliance evidence.
- Ringkasan status kontrol dan risiko.
- Keterkaitan bukti dengan kontrol.
- Dukungan proses assessment dan audit.

Status kepatuhan resmi tetap ditentukan melalui proses assessment dan persetujuan pihak berwenang.

### 3.10 Executive Risk Intelligence

Tampilan ringkas bagi pimpinan dan pengambil keputusan.

- Ringkasan risiko keamanan.
- Lanskap ancaman.
- Ringkasan fraud dan insiden.
- Status compliance.
- Tren dan indikator kinerja.
- Laporan eksekutif.
- Informasi untuk membantu penentuan prioritas dan alokasi sumber daya.

Data aktual, data uji, data yang belum tersedia, dan integrasi yang belum aktif harus dibedakan dengan jelas.

### 3.11 Customer Security Portal

Portal yang berorientasi pada perlindungan dan edukasi nasabah.

- Customer overview.
- Security center.
- Transaction alerts.
- Fraud reporting.
- Trusted devices.
- Help and support.
- Edukasi praktik keamanan digital.

Akses terhadap rekening, transaksi, perangkat, dan alert pribadi memerlukan integrasi identitas nasabah serta API bank yang sah. Antarmuka yang tersedia tidak berarti data nasabah sudah terhubung.

### 3.12 Reports and Audit Trail

Dukungan pelaporan dan keterlacakan aktivitas.

- Laporan security events dan alerts.
- Laporan keamanan dan audit trail.
- Laporan operasional dan manajemen.
- Ekspor PDF.
- Ekspor Excel (.xlsx).
- Format laporan profesional.

Ketersediaan jenis laporan mengikuti endpoint dan sumber data yang sudah terintegrasi.

### 3.13 Mobile Protection

Aplikasi mobile berbasis Flutter sebagai kanal perlindungan dan informasi keamanan.

- Ringkasan perlindungan.
- Informasi keamanan.
- Pemberitahuan dan alert.
- Edukasi anti-fraud.
- Akses layanan bantuan.
- Dukungan Bahasa Indonesia dan English.

Fitur yang memerlukan data pribadi atau notifikasi real-time bergantung pada integrasi backend dan layanan mobile.

## 4. Aplikasi dalam Ekosistem

| Aplikasi | Port pengembangan | Fungsi |
|---|---:|---|
| Security Dashboard / Commander | `3002` | Pusat operasi dan pemantauan keamanan |
| Bank Admin | `3003` | Administrasi pengguna, role, access review, dan kebijakan |
| Executive Console | `3004` | Ringkasan risiko, ancaman, fraud, compliance, dan laporan |
| Customer Portal | `3005` | Kanal keamanan dan layanan perlindungan nasabah |
| Mobile Protection | Flutter | Kanal mobile untuk informasi dan perlindungan |
| API Gateway | `3010` | API terpusat untuk aplikasi dan integrasi |

## 5. AI dan Intelligence Layer

AI digunakan untuk membantu analis memahami data dan memprioritaskan pekerjaan.

Kapabilitas yang menjadi arah pengembangan:

- Event enrichment.
- Anomaly analysis.
- Fraud pattern analysis.
- Threat intelligence enrichment.
- Risk scoring assistance.
- Alert prioritization.
- Investigation summaries.
- Executive summaries.
- Rekomendasi tindak lanjut.
- Analisis dokumen dan evidence.

### Human-in-the-loop

AI tidak boleh menjadi satu-satunya dasar untuk memblokir atau membuka rekening, menolak transaksi, mengubah limit atau hak akses, menonaktifkan pengguna, menghapus evidence, menetapkan keputusan kepatuhan final, atau menjalankan respons berdampak tinggi.

Tindakan tersebut harus mengikuti kebijakan bank, otorisasi yang sesuai, dan audit trail.

### Prinsip penggunaan AI

1. AI menerima data hanya melalui layanan dan interface yang diotorisasi.
2. AI tidak mendapatkan akses langsung ke database core banking.
3. Data sensitif diminimalkan dan dilindungi.
4. Hasil AI menyertakan konteks dan keterbatasan.
5. Rekomendasi ditinjau petugas berwenang.
6. Model, prompt, dan hasil penting dievaluasi serta diaudit.

## 6. Arsitektur Sistem

```text
                         NUSASHIELD BANKGUARD AI
                                  |
             +--------------------+--------------------+
             |                    |                    |
      Security Dashboard     Bank Admin         Executive Console
          :3002                :3003                  :3004
             |                    |                    |
             +--------------------+--------------------+
                                  |
                           Customer Portal
                               :3005
                                  |
                         Mobile Protection
                              Flutter
                                  |
                           API Gateway
                             :3010
                                  |
       +--------------------------+---------------------------+
       |              |           |            |              |
   Authentication  Dashboard   Detection   Threat Intel   Reports
       |              |           |            |              |
       +--------------+-----------+------------+--------------+
                                  |
                         Domain Services
                                  |
                           Prisma Client
                                  |
                         PostgreSQL Database
                                  |
                    Authorized External Integrations
```

Diagram ini menggambarkan arsitektur konseptual. Tidak semua koneksi eksternal atau alur produksi telah diaktifkan.

### Prinsip arsitektur

- Monorepo untuk mengelola aplikasi dan package bersama.
- API Gateway sebagai pintu layanan backend.
- Domain modules memisahkan tanggung jawab bisnis.
- PostgreSQL sebagai penyimpanan data aplikasi.
- Prisma sebagai ORM dan database client.
- SIEM ingestion melalui jalur antarsistem yang terproteksi.
- Autentikasi pengguna terpisah dari autentikasi ingestion.
- Tenant context diterapkan pada setiap operasi data tenant.
- Integrasi core banking melalui adapter resmi, bukan akses langsung AI.

## 7. Teknologi

| Area | Teknologi |
|---|---|
| Runtime | Node.js 24.x |
| Package manager | pnpm 8.15.x |
| Monorepo orchestration | Turborepo |
| Language | TypeScript 5.9.x |
| Web framework | Next.js 16.x |
| UI library | React 19.x |
| Backend framework | NestJS 11.x |
| ORM | Prisma 6.19.x |
| Database | PostgreSQL |
| Container | Docker / Docker Compose |
| Mobile | Flutter |
| Authentication foundation | JWT dan Argon2 |
| Reporting | PDFKit dan ExcelJS |

Versi aktual mengikuti `package.json`, `pnpm-lock.yaml`, dan konfigurasi masing-masing aplikasi.

## 8. Struktur Monorepo

```text
NUSASHIELD-BANKGUARD-AI/
├── ai/
│   ├── core/
│   ├── document-ai/
│   ├── evaluation/
│   ├── rag/
│   ├── reporting-ai/
│   ├── speech-ai/
│   └── statistical-ai/
├── apps/
│   ├── security-dashboard/
│   ├── bank-admin/
│   ├── executive-console/
│   ├── customer-portal/
│   └── mobile-protection/
├── assets/
│   └── branding/
├── docs/
├── integrations/
├── packages/
│   ├── database/
│   └── [shared domain packages]
├── services/
│   └── api-gateway/
│       └── src/
│           ├── auth/
│           ├── compliance/
│           ├── dashboard/
│           ├── database/
│           ├── detection/
│           ├── health/
│           ├── identity/
│           ├── reports/
│           ├── siem/
│           ├── threat-intelligence/
│           └── vulnerabilities/
├── .env.example
├── .gitignore
├── docker-compose.yml
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.base.json
└── turbo.json
```

Folder dan modul dapat bertambah seiring implementasi. Struktur aktual repository menjadi acuan ketika menambahkan package baru.

## 9. Persyaratan Sistem

- Windows 10/11, Linux, atau macOS.
- Node.js `>=24.0.0`.
- pnpm `8.15.0`.
- Docker Desktop atau Docker Engine.
- Git.
- Flutter SDK untuk pengembangan mobile.
- Editor seperti Visual Studio Code.

### Port pengembangan

| Service | Port |
|---|---:|
| Security Dashboard | `3002` |
| Bank Admin | `3003` |
| Executive Console | `3004` |
| Customer Portal | `3005` |
| API Gateway | `3010` |
| PostgreSQL host mapping | `15433` |

## 10. Instalasi dan Menjalankan Project

### 10.1 Clone repository

```powershell
git clone https://github.com/sazwarriyadhs/nusashield.git
Set-Location nusashield
```

### 10.2 Aktifkan pnpm

```powershell
corepack enable
corepack prepare pnpm@8.15.0 --activate
pnpm --version
node --version
```

### 10.3 Install dependencies

```powershell
pnpm install
```

### 10.4 Siapkan environment

```powershell
Copy-Item .env.example .env
notepad .env
```

Isi `.env` menggunakan nilai lokal yang benar. Jangan gunakan placeholder untuk menjalankan service.

### 10.5 Jalankan database

Periksa `docker-compose.yml`, kemudian:

```powershell
docker compose up -d
docker compose ps
```

Jangan menghapus volume database untuk mengatasi masalah startup. Periksa log container dan konfigurasi terlebih dahulu.

### 10.6 Prisma

Perintah Prisma harus dijalankan dengan environment yang sudah tersedia.

```powershell
pnpm --filter <database-package> exec prisma generate
```

Periksa status dan isi migration sebelum menerapkannya. Jalankan migration hanya pada environment yang benar setelah backup dan persetujuan perubahan database.

### 10.7 Jalankan aplikasi

```powershell
pnpm dev
```

Untuk menjalankan aplikasi satu per satu, gunakan script `dev` dari package aplikasi masing-masing. Pastikan nama filter sesuai `package.json`.

### 10.8 Pemeriksaan kualitas

```powershell
pnpm typecheck
pnpm lint
pnpm build
```

Periksa `package.json` karena tidak semua script harus tersedia pada setiap tahap pengembangan.

## 11. Konfigurasi Environment

Gunakan `.env.example` sebagai template. Simpan nilai asli hanya di `.env` lokal atau secret manager.

```env
# Database
DATABASE_URL="postgresql://USER:PASSWORD@localhost:15433/nusashield_bankguard"

# API
API_PORT=3010
DASHBOARD_ORIGIN="http://localhost:3002"

# Authentication
AUTH_JWT_SECRET="REPLACE_WITH_A_RANDOM_SECRET_AT_LEAST_32_BYTES"

# SIEM ingestion
SIEM_INGESTION_API_KEY="REPLACE_WITH_A_SECURE_INGESTION_KEY"
```

- Nilai di atas adalah placeholder, bukan kredensial siap pakai.
- Buat secret acak yang kuat untuk setiap environment.
- Jangan commit `.env`.
- Jangan masukkan secret ke variabel `NEXT_PUBLIC_*`.
- Jangan cetak isi `.env` ke log atau terminal yang dibagikan.
- Rotasi secret jika pernah terungkap.

## 12. API Gateway

API Gateway menggunakan NestJS dengan prefix:

```text
/api/v1
```

### Endpoint pada fondasi backend

| Domain | Endpoint |
|---|---|
| Health | `/api/v1/health` |
| Dashboard | `/api/v1/dashboard/summary` |
| Dashboard | `/api/v1/dashboard/events` |
| Dashboard | `/api/v1/dashboard/alerts` |
| Detection | `/api/v1/siem/detection/rules` |
| Detection | `/api/v1/siem/detection/evaluate` |
| Threat Intelligence | `/api/v1/threat-intelligence/indicators` |
| Threat Intelligence | `/api/v1/threat-intelligence/evaluate` |
| Identity | `/api/v1/identity/summary` |
| Identity | `/api/v1/identity/users` |
| Identity | `/api/v1/identity/roles` |
| Identity | `/api/v1/identity/access-reviews` |
| Vulnerabilities | `/api/v1/vulnerabilities/summary` |
| Vulnerabilities | `/api/v1/vulnerabilities/assets` |
| Vulnerabilities | `/api/v1/vulnerabilities/findings` |
| Compliance | `/api/v1/compliance/summary` |
| Compliance | `/api/v1/compliance/frameworks` |
| Compliance | `/api/v1/compliance/controls` |
| Compliance | `/api/v1/compliance/risks` |
| Compliance | `/api/v1/compliance/evidence` |
| Authentication | `/api/v1/auth/login` |
| Authentication | `/api/v1/auth/me` |

Daftar ini adalah inventaris endpoint pada fondasi backend saat dokumentasi disusun. Periksa controller aktual untuk HTTP method, parameter, DTO, permission, dan status implementasi terkini.

### SIEM ingestion

Endpoint ingestion menggunakan API key antarsistem melalui header:

```http
x-api-key: YOUR_INGESTION_KEY
```

Jangan mengirim API key dari browser atau frontend. Integrasi harus dilakukan dari service tepercaya.

## 13. Database dan Data Management

PostgreSQL menjadi penyimpanan data aplikasi. Prisma digunakan untuk schema management, client generation, dan akses database.

Domain data yang telah memiliki tabel pada fondasi database:

- Users.
- Security events.
- Security alerts.
- Audit logs.
- Threat indicators.
- Identity roles.
- Identity access reviews.
- Security assets.
- Vulnerability findings.
- Compliance frameworks.
- Compliance controls.
- Risk register.
- Compliance evidence.

Fondasi autentikasi menambahkan rancangan tabel `auth_accounts` dan `auth_audit_logs`. Status migration harus diverifikasi sebelum menganggap tabel tersebut tersedia di database.

### Integritas data dan isolasi tenant

- Query organisasi harus dibatasi oleh tenant context yang tervalidasi.
- Jangan mempercayai `tenantId` dari query string atau header yang tidak tervalidasi.
- Periksa relasi agar referensi lintas tenant tidak dapat digunakan.
- Beri identitas yang jelas pada data uji.
- Data produksi harus memiliki sumber dan kontrol akses yang dapat ditelusuri.

## 14. Keamanan dan Access Control

Keamanan adalah persyaratan lintas modul.

### Fondasi kontrol

- JWT-based user authentication.
- Password hashing menggunakan Argon2.
- API key guard untuk SIEM ingestion.
- Permission-based authorization foundation.
- Tenant-scoped data access sebagai persyaratan desain.
- Audit logging.
- Environment-based secrets.
- Human approval untuk tindakan sensitif.

### Kontrol yang harus diselesaikan sebelum produksi

- RBAC menyeluruh pada seluruh endpoint.
- Validasi permission dan role secara ketat.
- Tenant isolation pada semua query dan operasi.
- Rate limiting dan perlindungan brute-force.
- MFA untuk akun dengan hak istimewa.
- Session dan token revocation.
- Password reset dan account recovery yang aman.
- Monitoring kegagalan audit logging.
- Pengelolaan secret dan rotasi kunci.
- Security testing dan penetration testing.
- Backup, restore, dan disaster recovery.
- Kebijakan retensi dan penghapusan data.
- Review CORS, TLS, dan network exposure.

Tersedianya endpoint login atau JWT guard belum otomatis berarti sistem autentikasi dan otorisasi siap produksi.

## 15. Integrasi Eksternal

Kategori integrasi yang dapat dikembangkan:

- SIEM dan log management.
- Threat intelligence feeds.
- Vulnerability scanners.
- Identity providers dan directory services.
- Email dan notification gateways.
- Fraud detection data sources.
- Core banking dan payment systems melalui API resmi.
- Security orchestration tools.
- Data warehouse dan business intelligence.

Setiap integrasi memerlukan pemilik sistem dan persetujuan akses, dokumentasi API, autentikasi antarsistem, pembatasan scope, validasi data, timeout dan retry, audit trail, pengelolaan secret, pengujian sandbox, serta prosedur pencabutan akses.

Jangan mengklaim integrasi aktif sebelum koneksi dan pertukaran data benar-benar diuji.

## 16. Pelaporan dan Ekspor

Jenis laporan yang dituju:

- Security event reports.
- Security alert reports.
- Threat intelligence reports.
- Vulnerability reports.
- Identity access review reports.
- Compliance status reports.
- Risk register reports.
- Executive security summaries.
- Audit trail reports.

Format ekspor:

- **PDF** untuk dokumen formal dan distribusi.
- **Excel (.xlsx)** untuk analisis dan pengolahan data.

Laporan harus mencantumkan rentang waktu, sumber data, waktu pembuatan, filter, serta keterangan jika data belum tersedia.

## 17. Bahasa dan Pengalaman Pengguna

Semua antarmuka pengguna mendukung:

- Bahasa Indonesia (`id`).
- English (`en`).
- Language switcher.
- Format tanggal dan angka sesuai locale.
- Pesan validasi dan error dalam bahasa aktif.
- Konsistensi navigasi dan istilah antar-aplikasi.

### Identitas visual

| Elemen | Nilai |
|---|---|
| Deep Midnight Navy | `#0B1424` |
| Sidebar Navy | `#08111F` |
| Surface | `#111D30` |
| Raised Surface | `#15243A` |
| Metallic Champagne Gold | `#C8A96B` |
| Emerald Green | `#087F5B` |
| Primary Text | `#F5F7FA` |
| Muted Text | `#A8B3C5` |

## 18. Status Implementasi

Tabel ini membedakan fondasi yang sudah dibuat dari fitur yang masih memerlukan integrasi atau penguatan.

| Area | Status berdasarkan fondasi project |
|---|---|
| Monorepo dan workspace | Tersedia |
| API Gateway NestJS | Tersedia; build sebelumnya berhasil |
| PostgreSQL dan Prisma foundation | Tersedia |
| Health endpoint | Tersedia dan pernah diuji |
| Dashboard API foundation | Tersedia |
| SIEM API-key guard | Tersedia |
| Detection API foundation | Tersedia |
| Threat intelligence API foundation | Tersedia |
| Identity read API foundation | Tersedia |
| Vulnerability API foundation | Tersedia |
| Compliance API foundation | Tersedia |
| PDF dan Excel reporting foundation | Tersedia |
| Security Dashboard UI | Tersedia; build sebelumnya berhasil |
| Bank Admin UI | Fondasi UI dibuat; build perlu diverifikasi ulang |
| Executive Console UI | Fondasi UI dibuat; build perlu diverifikasi |
| Customer Portal UI | Fondasi UI dibuat; build perlu diverifikasi |
| Flutter Mobile UI | Fondasi dibuat; analisis dan test perlu diverifikasi |
| JWT authentication | Fondasi kode dibuat; hardening dan pengujian lanjutan diperlukan |
| RBAC menyeluruh | Belum boleh dianggap lengkap |
| Auth database migration | Dibuat; status penerapan perlu diverifikasi |
| Bootstrap administrator | Belum tersedia pada fondasi yang tercatat |
| Integrasi core banking | Belum diklaim aktif |
| Integrasi SIEM eksternal | Memerlukan konfigurasi dan uji koneksi sumber |
| Data nasabah real-time | Belum diklaim aktif |
| Production deployment | Belum dinyatakan siap |

Perbarui tabel ini setiap kali implementasi dan pengujian fitur selesai. Jangan mengubah status menjadi “Production Ready” hanya karena halaman UI atau endpoint telah dibuat.

## 19. Prinsip Pengembangan

1. Pahami struktur dan implementasi yang sudah ada.
2. Periksa package, schema, controller, service, dan kontrak API.
3. Buat backup sebelum perubahan berisiko.
4. Implementasikan perubahan secara modular.
5. Jalankan typecheck, lint, test, dan build yang relevan.
6. Uji endpoint dan alur lintas tenant.
7. Dokumentasikan perubahan dan keterbatasan.
8. Perbarui status implementasi.

### Keamanan database

- Jangan reset database untuk memperbaiki masalah aplikasi.
- Jangan hapus Docker volume database.
- Review SQL migration sebelum diterapkan.
- Backup sebelum perubahan schema yang berisiko.
- Gunakan migration yang dapat ditinjau dan dilacak.
- Jangan masukkan data produksi ke environment lokal tanpa izin dan perlindungan.

### Data dan demo

- Gunakan synthetic data untuk pengembangan.
- Beri label jelas pada data simulasi.
- Jangan tampilkan data palsu sebagai telemetry live.
- Jangan mengarang status integrasi.
- Jangan mengekspos data pribadi atau rahasia pada log.

## 20. Roadmap

Roadmap ini adalah arah pengembangan, bukan klaim bahwa semua item sudah tersedia.

### Phase 1 — Platform Foundation

- [x] Monorepo workspace.
- [x] Fondasi aplikasi web utama.
- [x] API Gateway.
- [x] PostgreSQL dan Prisma foundation.
- [x] Health endpoint.
- [ ] Standardisasi konfigurasi dan observability.

### Phase 2 — Identity and Security Foundation

- [x] Fondasi kode autentikasi JWT.
- [x] Fondasi Argon2 password verification.
- [x] Fondasi permission guard.
- [ ] RBAC per modul dan endpoint.
- [ ] Tenant isolation menyeluruh.
- [ ] Bootstrap administrator yang aman.
- [ ] Rate limiting, MFA, dan session lifecycle.
- [ ] Integration tests dan security tests.

### Phase 3 — Security Operations

- [x] Dashboard API foundation.
- [x] SIEM ingestion guard foundation.
- [x] Detection API foundation.
- [ ] Integrasi SIEM eksternal.
- [ ] Detection rule lifecycle.
- [ ] Alert triage dan incident workflow.
- [ ] Correlation dan investigation timeline.

### Phase 4 — Intelligence and Risk

- [x] Threat intelligence API foundation.
- [x] Vulnerability API foundation.
- [x] Compliance API foundation.
- [ ] External threat feed integration.
- [ ] Risk scoring and enrichment.
- [ ] AI-assisted investigation.
- [ ] Model evaluation and governance.

### Phase 5 — Application Integration

- [ ] Centralized authentication untuk seluruh aplikasi.
- [ ] Integrasi Bank Admin dengan API.
- [ ] Integrasi Executive Console dengan API.
- [ ] Integrasi Customer Portal dengan identity dan layanan yang sah.
- [ ] Mobile backend integration.
- [ ] End-to-end tests.

### Phase 6 — Enterprise Readiness

- [ ] Deployment architecture.
- [ ] Centralized logging and monitoring.
- [ ] Secrets management.
- [ ] Backup and disaster recovery drills.
- [ ] Performance and load testing.
- [ ] Security assessment and penetration testing.
- [ ] Operational runbooks.
- [ ] Production readiness review.

## 21. Kontribusi

- Gunakan branch terpisah untuk fitur atau perbaikan.
- Gunakan commit message yang jelas.
- Hindari commit secret, data pribadi, dan file environment.
- Sertakan test untuk perubahan fungsional.
- Perbarui dokumentasi API dan fitur.
- Jelaskan perubahan database beserta migration-nya.
- Jangan mengubah kontrak API tanpa mempertimbangkan aplikasi konsumen.
- Jangan menandai integrasi aktif sebelum diuji.

Contoh:

```bash
git checkout -b feat/alert-investigation
git add .
git commit -m "feat: add alert investigation foundation"
git push -u origin feat/alert-investigation
```

## 22. Lisensi

Lisensi project mengikuti file `LICENSE` apabila tersedia. Jika file lisensi belum ditambahkan, hak penggunaan dan distribusi tetap mengikuti ketentuan pemilik repository. Jangan mengasumsikan project ini open-source sebelum lisensinya ditentukan.

## Disclaimer

NusaShield BANKGUARD AI adalah platform teknologi untuk membantu operasi keamanan, analisis risiko, dan perlindungan digital. Platform ini bukan pengganti kebijakan keamanan bank, sistem kontrol internal, penilaian profesional, kewajiban regulator, atau persetujuan pejabat berwenang.

Seluruh integrasi dengan sistem keuangan, data nasabah, dan infrastruktur pihak ketiga harus dilakukan dengan otorisasi tertulis, kontrol keamanan memadai, serta kepatuhan terhadap hukum dan regulasi yang berlaku.

---

# PART II — ENGLISH

## 1. Product Overview

NusaShield BANKGUARD AI is a banking cybersecurity and digital fraud protection platform designed to help banks and financial institutions monitor risk, detect suspicious activity, manage incidents, strengthen identity controls, and improve compliance readiness through an integrated ecosystem.

The platform brings together security operations, fraud intelligence, threat intelligence, identity and access governance, vulnerability management, compliance management, reporting, and AI-assisted analysis in a modular architecture.

> **Core principle:** AI is a decision-support system. High-impact decisions—such as blocking activity, changing access rights, disabling accounts, or taking other operational actions—remain under human control and institutional policy.

NusaShield is not a core banking system and does not replace a bank's transaction processing, ledger, payment switch, or core authorization systems. Integrations must use officially authorized, scoped, and audited interfaces.

## 2. Objectives and Core Values

1. Consolidate security visibility from multiple sources.
2. Help security teams prioritize alerts based on risk and context.
3. Accelerate investigations through event, threat indicator, and asset correlation.
4. Provide reviewable identity and access governance.
5. Support vulnerability, risk, control, and compliance evidence management.
6. Deliver risk summaries for management.
7. Provide customers with security information and reporting channels.
8. Use AI to assist analysis without removing human accountability.

### Design principles

- **Security by design:** security is built into the system from the start.
- **Least privilege:** access is granted according to job requirements.
- **Tenant isolation:** each organization's data must remain isolated.
- **Auditability:** important activities must be traceable.
- **Human oversight:** AI recommendations are not automatic operational decisions.
- **Data integrity:** data must have clear provenance and validation status.
- **Fail safely:** integration failures must not be presented as healthy states.
- **No fabricated telemetry:** simulated data must never be represented as production telemetry.

## 3. Features and Modules

Actual availability is governed by the [Implementation Status](#18-implementation-status). A module visible in the user interface is not necessarily connected to a production service.

### 3.1 Security Operations Center (SOC) Dashboard

A monitoring workspace for security teams.

- Security event and alert summaries.
- Alert grouping by severity.
- Recent security activity.
- Service health and connectivity indicators.
- Navigation to investigation modules.
- Operational security overview.

### 3.2 Security Event Management

Management of security events from connected sources.

- Event ingestion through authorized channels.
- Event and source metadata recording.
- Severity and category classification.
- Event storage for search and investigation.
- Event input for detection workflows.
- Foundation for correlation and advanced analysis.

### 3.3 Security Alert Management

Management of findings requiring analyst attention.

- Security alert listings.
- Alert severity and context.
- Related event references.
- Investigation prioritization.
- Handling history and audit trail.
- Foundation for triage, assignment, escalation, and resolution workflows under institutional policy.

### 3.4 SIEM Integration

An integration layer for receiving data from security platforms and log sources.

- API-key-protected ingestion endpoint.
- Ingestion credential validation.
- Processing through the API Gateway.
- Event persistence in the database.
- Separation of machine ingestion credentials from user credentials.
- Foundation for SIEM and external telemetry integration.

An ingestion API key is a machine-to-machine credential. It does not replace user authentication or administrator authorization.

### 3.5 Detection Rules and Anomaly Analysis

A detection framework for evaluating events against rules and indicators.

- Detection rule management.
- Event evaluation against detection rules.
- Evaluation result classification.
- Finding creation or enrichment, subject to implementation.
- Foundation for statistics- and AI-assisted anomaly detection.

Detection results must remain reviewable by analysts. Rules and models must not execute high-impact actions without appropriate authorization.

### 3.6 Threat Intelligence

Management and evaluation of threat indicators.

- Threat indicator storage.
- Indicator type classification.
- Indicator source and context management.
- Evaluation of indicators against inspected data.
- Enrichment and investigation prioritization support.
- Foundation for external threat intelligence feed integration.

Indicator freshness, source, and confidence must be considered to prevent outdated intelligence from producing misleading conclusions.

### 3.7 Identity and Access Governance

Management of identities, roles, and access reviews.

- Tenant-scoped user records.
- Roles and permissions.
- Identity summaries.
- Access reviews.
- Separation-of-duties foundation.
- Authentication and access activity auditing.
- Future provisioning, deprovisioning, and recertification workflows.

### 3.8 Vulnerability Management

Management of assets and vulnerability findings.

- Security asset inventory.
- Vulnerability finding records.
- Vulnerability summaries.
- Risk-based grouping and prioritization.
- Remediation tracking foundation.
- Remediation evidence and audit support.

Remediation priorities should consider severity, asset exposure, business value, and threat context.

### 3.9 Compliance Management

Management of frameworks, controls, risks, and compliance evidence.

- Compliance frameworks.
- Compliance controls.
- Risk register.
- Compliance evidence.
- Control and risk status summaries.
- Evidence-to-control mapping.
- Assessment and audit workflow support.

Formal compliance status must be determined through authorized assessment and approval processes.

### 3.10 Executive Risk Intelligence

A consolidated view for executives and decision-makers.

- Security risk summaries.
- Threat landscape.
- Fraud and incident summaries.
- Compliance status.
- Trends and performance indicators.
- Executive reports.
- Information supporting prioritization and resource allocation.

Actual data, test data, unavailable data, and inactive integrations must be clearly distinguished.

### 3.11 Customer Security Portal

A customer-oriented portal for protection and security education.

- Customer overview.
- Security center.
- Transaction alerts.
- Fraud reporting.
- Trusted devices.
- Help and support.
- Digital security education.

Access to personal account, transaction, device, and alert data requires customer identity integration and authorized bank APIs. A user interface does not imply that customer data is already connected.

### 3.12 Reports and Audit Trail

Reporting and activity traceability support.

- Security event and alert reports.
- Security and audit trail reports.
- Operational and management reports.
- PDF export.
- Excel (.xlsx) export.
- Professional report formatting.

Available report types depend on implemented endpoints and connected data sources.

### 3.13 Mobile Protection

A Flutter-based mobile application for security information and protection.

- Protection overview.
- Security information.
- Notifications and alerts.
- Anti-fraud education.
- Access to support services.
- Indonesian and English language support.

Features requiring personal data or real-time notifications depend on backend and mobile service integrations.

## 4. Applications in the Ecosystem

| Application | Development port | Purpose |
|---|---:|---|
| Security Dashboard / Commander | `3002` | Security operations and monitoring center |
| Bank Admin | `3003` | User, role, access review, and policy administration |
| Executive Console | `3004` | Risk, threat, fraud, compliance, and reporting overview |
| Customer Portal | `3005` | Customer security and protection services |
| Mobile Protection | Flutter | Mobile security information and protection |
| API Gateway | `3010` | Central API for applications and integrations |

## 5. AI and Intelligence Layer

AI is intended to help analysts understand data and prioritize work.

Planned capabilities include:

- Event enrichment.
- Anomaly analysis.
- Fraud pattern analysis.
- Threat intelligence enrichment.
- Risk scoring assistance.
- Alert prioritization.
- Investigation summaries.
- Executive summaries.
- Recommended follow-up actions.
- Document and evidence analysis.

### Human-in-the-loop

AI must not be the sole basis for blocking or unblocking accounts, declining transactions, changing limits or access rights, disabling users, deleting evidence, making final compliance decisions, or executing high-impact response actions.

Such actions must follow bank policy, appropriate authorization, and audit requirements.

### AI usage principles

1. AI receives data only through authorized services and interfaces.
2. AI does not receive direct access to core banking databases.
3. Sensitive data is minimized and protected.
4. AI outputs include context and limitations.
5. Recommendations are reviewed by authorized personnel.
6. Models, prompts, and important outputs are evaluated and audited.

## 6. System Architecture

```text
                         NUSASHIELD BANKGUARD AI
                                  |
             +--------------------+--------------------+
             |                    |                    |
      Security Dashboard     Bank Admin         Executive Console
          :3002                :3003                  :3004
             |                    |                    |
             +--------------------+--------------------+
                                  |
                           Customer Portal
                               :3005
                                  |
                         Mobile Protection
                              Flutter
                                  |
                           API Gateway
                             :3010
                                  |
       +--------------------------+---------------------------+
       |              |           |            |              |
   Authentication  Dashboard   Detection   Threat Intel   Reports
       |              |           |            |              |
       +--------------+-----------+------------+--------------+
                                  |
                         Domain Services
                                  |
                           Prisma Client
                                  |
                         PostgreSQL Database
                                  |
                    Authorized External Integrations
```

This diagram represents the conceptual architecture. Not all external connections or production workflows have been enabled.

### Architecture principles

- A monorepo manages applications and shared packages.
- The API Gateway is the backend service entry point.
- Domain modules separate business responsibilities.
- PostgreSQL stores application data.
- Prisma provides ORM and database client capabilities.
- SIEM ingestion uses protected machine-to-machine channels.
- User authentication is separate from ingestion authentication.
- Tenant context is enforced for tenant data operations.
- Core banking integration uses official adapters, never direct AI access.

## 7. Technology Stack

| Area | Technology |
|---|---|
| Runtime | Node.js 24.x |
| Package manager | pnpm 8.15.x |
| Monorepo orchestration | Turborepo |
| Language | TypeScript 5.9.x |
| Web framework | Next.js 16.x |
| UI library | React 19.x |
| Backend framework | NestJS 11.x |
| ORM | Prisma 6.19.x |
| Database | PostgreSQL |
| Container | Docker / Docker Compose |
| Mobile | Flutter |
| Authentication foundation | JWT and Argon2 |
| Reporting | PDFKit and ExcelJS |

Actual versions are governed by each application's `package.json`, `pnpm-lock.yaml`, and configuration.

## 8. Monorepo Structure

```text
NUSASHIELD-BANKGUARD-AI/
├── ai/
│   ├── core/
│   ├── document-ai/
│   ├── evaluation/
│   ├── rag/
│   ├── reporting-ai/
│   ├── speech-ai/
│   └── statistical-ai/
├── apps/
│   ├── security-dashboard/
│   ├── bank-admin/
│   ├── executive-console/
│   ├── customer-portal/
│   └── mobile-protection/
├── assets/
│   └── branding/
├── docs/
├── integrations/
├── packages/
│   ├── database/
│   └── [shared domain packages]
├── services/
│   └── api-gateway/
│       └── src/
│           ├── auth/
│           ├── compliance/
│           ├── dashboard/
│           ├── database/
│           ├── detection/
│           ├── health/
│           ├── identity/
│           ├── reports/
│           ├── siem/
│           ├── threat-intelligence/
│           └── vulnerabilities/
├── .env.example
├── .gitignore
├── docker-compose.yml
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.base.json
└── turbo.json
```

Folders and modules may grow as implementation progresses. Use the actual repository structure as the source of truth when adding packages.

## 9. System Requirements

- Windows 10/11, Linux, or macOS.
- Node.js `>=24.0.0`.
- pnpm `8.15.0`.
- Docker Desktop or Docker Engine.
- Git.
- Flutter SDK for mobile development.
- An editor such as Visual Studio Code.

### Development ports

| Service | Port |
|---|---:|
| Security Dashboard | `3002` |
| Bank Admin | `3003` |
| Executive Console | `3004` |
| Customer Portal | `3005` |
| API Gateway | `3010` |
| PostgreSQL host mapping | `15433` |

## 10. Installation and Running the Project

### 10.1 Clone the repository

```powershell
git clone https://github.com/sazwarriyadhs/nusashield.git
Set-Location nusashield
```

### 10.2 Activate pnpm

```powershell
corepack enable
corepack prepare pnpm@8.15.0 --activate
pnpm --version
node --version
```

### 10.3 Install dependencies

```powershell
pnpm install
```

### 10.4 Configure the environment

```powershell
Copy-Item .env.example .env
notepad .env
```

Set valid local values. Do not use placeholders when running services.

### 10.5 Start the database

Review `docker-compose.yml`, then run:

```powershell
docker compose up -d
docker compose ps
```

Do not delete database volumes to troubleshoot startup issues. Inspect container logs and configuration first.

### 10.6 Prisma

Run Prisma commands with the required environment variables available.

```powershell
pnpm --filter <database-package> exec prisma generate
```

Review migration status and SQL before applying migrations. Apply migrations only to the intended environment after backup and approval.

### 10.7 Run the applications

```powershell
pnpm dev
```

To run an individual application, use its package-level `dev` script. Confirm the package filter name in `package.json`.

### 10.8 Quality checks

```powershell
pnpm typecheck
pnpm lint
pnpm build
```

Check `package.json`; not every script is necessarily available at every development stage.

## 11. Environment Configuration

Use `.env.example` as the configuration template. Store real values only in local `.env` files or an appropriate secrets manager.

```env
# Database
DATABASE_URL="postgresql://USER:PASSWORD@localhost:15433/nusashield_bankguard"

# API
API_PORT=3010
DASHBOARD_ORIGIN="http://localhost:3002"

# Authentication
AUTH_JWT_SECRET="REPLACE_WITH_A_RANDOM_SECRET_AT_LEAST_32_BYTES"

# SIEM ingestion
SIEM_INGESTION_API_KEY="REPLACE_WITH_A_SECURE_INGESTION_KEY"
```

- These values are placeholders, not ready-to-use credentials.
- Generate strong random secrets for each environment.
- Never commit `.env`.
- Never expose secrets through `NEXT_PUBLIC_*` variables.
- Do not print `.env` contents into shared logs or terminal output.
- Rotate any secret that may have been exposed.

## 12. API Gateway

The API Gateway uses NestJS with the prefix:

```text
/api/v1
```

### Endpoints in the backend foundation

| Domain | Endpoint |
|---|---|
| Health | `/api/v1/health` |
| Dashboard | `/api/v1/dashboard/summary` |
| Dashboard | `/api/v1/dashboard/events` |
| Dashboard | `/api/v1/dashboard/alerts` |
| Detection | `/api/v1/siem/detection/rules` |
| Detection | `/api/v1/siem/detection/evaluate` |
| Threat Intelligence | `/api/v1/threat-intelligence/indicators` |
| Threat Intelligence | `/api/v1/threat-intelligence/evaluate` |
| Identity | `/api/v1/identity/summary` |
| Identity | `/api/v1/identity/users` |
| Identity | `/api/v1/identity/roles` |
| Identity | `/api/v1/identity/access-reviews` |
| Vulnerabilities | `/api/v1/vulnerabilities/summary` |
| Vulnerabilities | `/api/v1/vulnerabilities/assets` |
| Vulnerabilities | `/api/v1/vulnerabilities/findings` |
| Compliance | `/api/v1/compliance/summary` |
| Compliance | `/api/v1/compliance/frameworks` |
| Compliance | `/api/v1/compliance/controls` |
| Compliance | `/api/v1/compliance/risks` |
| Compliance | `/api/v1/compliance/evidence` |
| Authentication | `/api/v1/auth/login` |
| Authentication | `/api/v1/auth/me` |

This is an inventory of endpoints in the backend foundation at the time this document was prepared. Check the actual controllers for HTTP methods, parameters, DTOs, permissions, and current implementation status.

### SIEM ingestion

The ingestion endpoint uses a machine-to-machine API key in this header:

```http
x-api-key: YOUR_INGESTION_KEY
```

Never send the ingestion key from a browser or frontend. Integrations must run from a trusted service.

## 13. Database and Data Management

PostgreSQL is the application's data store. Prisma is used for schema management, client generation, and database access.

Domains with tables in the database foundation include:

- Users.
- Security events.
- Security alerts.
- Audit logs.
- Threat indicators.
- Identity roles.
- Identity access reviews.
- Security assets.
- Vulnerability findings.
- Compliance frameworks.
- Compliance controls.
- Risk register.
- Compliance evidence.

The authentication foundation adds the planned `auth_accounts` and `auth_audit_logs` tables. Verify migration status before assuming these tables exist in the database.

### Data integrity and tenant isolation

- Organization queries must be scoped by validated tenant context.
- Never trust an unvalidated `tenantId` from a query string or header.
- Validate relationships to prevent cross-tenant references.
- Clearly identify test data.
- Production data must have traceable sources and access controls.

## 14. Security and Access Control

Security is a cross-module requirement.

### Control foundations

- JWT-based user authentication.
- Argon2 password hashing.
- API key guard for SIEM ingestion.
- Permission-based authorization foundation.
- Tenant-scoped data access as a design requirement.
- Audit logging.
- Environment-based secrets.
- Human approval for sensitive actions.

### Controls required before production

- Complete RBAC coverage across endpoints.
- Strict role and permission validation.
- Tenant isolation across all queries and operations.
- Rate limiting and brute-force protection.
- MFA for privileged accounts.
- Session and token revocation.
- Secure password reset and account recovery.
- Monitoring for audit logging failures.
- Secret management and key rotation.
- Security testing and penetration testing.
- Backup, restore, and disaster recovery.
- Data retention and deletion policies.
- CORS, TLS, and network exposure review.

The existence of a login endpoint or JWT guard does not automatically mean authentication and authorization are production-ready.

## 15. External Integrations

Potential integration categories include:

- SIEM and log management.
- Threat intelligence feeds.
- Vulnerability scanners.
- Identity providers and directory services.
- Email and notification gateways.
- Fraud detection data sources.
- Core banking and payment systems through official APIs.
- Security orchestration tools.
- Data warehouses and business intelligence.

Each integration requires an accountable system owner and approved access, API documentation, machine authentication, scoped permissions, data validation, timeout and retry handling, audit trails, secret management, sandbox testing, and an access revocation procedure.

Do not claim an integration is active until connectivity and data exchange have been tested.

## 16. Reporting and Exports

Target report types:

- Security event reports.
- Security alert reports.
- Threat intelligence reports.
- Vulnerability reports.
- Identity access review reports.
- Compliance status reports.
- Risk register reports.
- Executive security summaries.
- Audit trail reports.

Export formats:

- **PDF** for formal documents and distribution.
- **Excel (.xlsx)** for analysis and data processing.

Reports should include the time range, data source, generation time, applied filters, and a note when data is unavailable.

## 17. Language and User Experience

All user-facing interfaces support:

- Indonesian (`id`).
- English (`en`).
- A language switcher.
- Locale-aware date and number formatting.
- Validation and error messages in the active language.
- Consistent navigation and terminology across applications.

### Visual identity

| Element | Value |
|---|---|
| Deep Midnight Navy | `#0B1424` |
| Sidebar Navy | `#08111F` |
| Surface | `#111D30` |
| Raised Surface | `#15243A` |
| Metallic Champagne Gold | `#C8A96B` |
| Emerald Green | `#087F5B` |
| Primary Text | `#F5F7FA` |
| Muted Text | `#A8B3C5` |

## 18. Implementation Status

This table distinguishes existing foundations from features that still require integration or hardening.

| Area | Status based on project foundation |
|---|---|
| Monorepo and workspace | Available |
| NestJS API Gateway | Available; previous build succeeded |
| PostgreSQL and Prisma foundation | Available |
| Health endpoint | Available and previously tested |
| Dashboard API foundation | Available |
| SIEM API-key guard | Available |
| Detection API foundation | Available |
| Threat intelligence API foundation | Available |
| Identity read API foundation | Available |
| Vulnerability API foundation | Available |
| Compliance API foundation | Available |
| PDF and Excel reporting foundation | Available |
| Security Dashboard UI | Available; previous build succeeded |
| Bank Admin UI | UI foundation created; build requires re-verification |
| Executive Console UI | UI foundation created; build requires verification |
| Customer Portal UI | UI foundation created; build requires verification |
| Flutter Mobile UI | Foundation created; analysis and tests require verification |
| JWT authentication | Code foundation created; further hardening and testing required |
| Complete RBAC | Must not yet be considered complete |
| Auth database migration | Created; application status requires verification |
| Administrator bootstrap | Not available in the recorded foundation |
| Core banking integration | Not claimed as active |
| External SIEM integration | Requires source configuration and connectivity testing |
| Real-time customer data | Not claimed as active |
| Production deployment | Not declared production-ready |

Update this table whenever implementation and testing are completed. Do not mark a feature “Production Ready” merely because a UI page or endpoint has been created.

## 19. Development Principles

1. Understand the existing structure and implementation.
2. Inspect packages, schemas, controllers, services, and API contracts.
3. Back up before risky changes.
4. Implement changes in modular steps.
5. Run relevant typecheck, lint, test, and build commands.
6. Test endpoints and cross-tenant access paths.
7. Document changes and limitations.
8. Update implementation status.

### Database safety

- Do not reset the database to fix application issues.
- Do not delete database Docker volumes.
- Review SQL migrations before applying them.
- Back up before risky schema changes.
- Use reviewable and traceable migrations.
- Never place production data in local environments without authorization and appropriate safeguards.

### Data and demo safety

- Use synthetic data for development.
- Clearly label simulated data.
- Never present fabricated data as live telemetry.
- Never invent integration status.
- Never expose personal or secret data in logs.

## 20. Roadmap

This roadmap describes planned development direction; it does not claim that every item is currently available.

### Phase 1 — Platform Foundation

- [x] Monorepo workspace.
- [x] Main web application foundations.
- [x] API Gateway.
- [x] PostgreSQL and Prisma foundation.
- [x] Health endpoint.
- [ ] Configuration and observability standardization.

### Phase 2 — Identity and Security Foundation

- [x] JWT authentication code foundation.
- [x] Argon2 password verification foundation.
- [x] Permission guard foundation.
- [ ] Module- and endpoint-level RBAC.
- [ ] Complete tenant isolation.
- [ ] Secure administrator bootstrap.
- [ ] Rate limiting, MFA, and session lifecycle.
- [ ] Integration and security tests.

### Phase 3 — Security Operations

- [x] Dashboard API foundation.
- [x] SIEM ingestion guard foundation.
- [x] Detection API foundation.
- [ ] External SIEM integration.
- [ ] Detection rule lifecycle.
- [ ] Alert triage and incident workflow.
- [ ] Correlation and investigation timeline.

### Phase 4 — Intelligence and Risk

- [x] Threat intelligence API foundation.
- [x] Vulnerability API foundation.
- [x] Compliance API foundation.
- [ ] External threat feed integration.
- [ ] Risk scoring and enrichment.
- [ ] AI-assisted investigation.
- [ ] Model evaluation and governance.

### Phase 5 — Application Integration

- [ ] Centralized authentication across applications.
- [ ] Bank Admin API integration.
- [ ] Executive Console API integration.
- [ ] Customer Portal integration with authorized identity and services.
- [ ] Mobile backend integration.
- [ ] End-to-end tests.

### Phase 6 — Enterprise Readiness

- [ ] Deployment architecture.
- [ ] Centralized logging and monitoring.
- [ ] Secrets management.
- [ ] Backup and disaster recovery drills.
- [ ] Performance and load testing.
- [ ] Security assessment and penetration testing.
- [ ] Operational runbooks.
- [ ] Production readiness review.

## 21. Contributing

- Use separate branches for features and fixes.
- Write clear commit messages.
- Never commit secrets, personal data, or environment files.
- Include tests for functional changes.
- Update API and feature documentation.
- Explain database changes and their migrations.
- Consider consuming applications before changing API contracts.
- Do not mark integrations active before testing them.

Example:

```bash
git checkout -b feat/alert-investigation
git add .
git commit -m "feat: add alert investigation foundation"
git push -u origin feat/alert-investigation
```

## 22. License

The project license is governed by the `LICENSE` file, if present. If no license file has been added, usage and distribution remain subject to the repository owner's terms. Do not assume this project is open source until a license has been selected.

## Disclaimer

NusaShield BANKGUARD AI is a technology platform intended to support security operations, risk analysis, and digital protection. It does not replace bank security policies, internal controls, professional judgment, regulatory obligations, or approval by authorized officers.

All integrations with financial systems, customer data, and third-party infrastructure must be performed with written authorization, appropriate security controls, and compliance with applicable laws and regulations.

---

**NusaShield BANKGUARD AI**  
*Banking Cybersecurity & Digital Fraud Protection*  
*Human-Controlled Decision Support*
