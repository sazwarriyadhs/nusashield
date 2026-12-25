# NusaShield BANKGUARD AI

**Banking Cybersecurity & Digital Fraud Protection Platform**

NusaShield BANKGUARD AI adalah platform keamanan siber perbankan dan perlindungan dari penipuan digital yang dirancang untuk membantu bank dan institusi keuangan memantau risiko, mendeteksi aktivitas mencurigakan, mengelola insiden, memperkuat kontrol identitas, serta meningkatkan kesiapan kepatuhan melalui satu ekosistem terpadu.

Platform ini menggabungkan security operations, fraud intelligence, threat intelligence, identity and access governance, vulnerability management, compliance management, reporting, dan AI-assisted analysis dalam arsitektur modular.

> **Prinsip utama:** AI adalah decision-support system. Keputusan berisiko tinggi, perubahan hak akses, pemblokiran, penutupan akun, dan tindakan operasional lain tetap berada di bawah kendali manusia serta kebijakan institusi.

**Tagline:** `BANKING CYBERSECURITY & DIGITAL FRAUD PROTECTION`  
**Security principle:** `HUMAN-CONTROLLED DECISION SUPPORT`

---

## Daftar Isi

- [1. Ringkasan Produk](#1-ringkasan-produk)
- [2. Tujuan dan Nilai Utama](#2-tujuan-dan-nilai-utama)
- [3. Fitur dan Modul](#3-fitur-dan-modul)
- [4. Aplikasi dalam Ekosistem](#4-aplikasi-dalam-ekosistem)
- [5. AI dan Intelligence Layer](#5-ai-dan-intelligence-layer)
- [6. Arsitektur Sistem](#6-arsitektur-sistem)
- [7. Teknologi](#7-teknologi)
- [8. Struktur Monorepo](#8-struktur-monorepo)
- [9. Persyaratan Sistem](#9-persyaratan-sistem)
- [10. Instalasi dan Menjalankan Project](#10-instalasi-dan-menjalankan-project)
- [11. Konfigurasi Environment](#11-konfigurasi-environment)
- [12. API Gateway](#12-api-gateway)
- [13. Database dan Data Management](#13-database-dan-data-management)
- [14. Keamanan dan Access Control](#14-keamanan-dan-access-control)
- [15. Integrasi Eksternal](#15-integrasi-eksternal)
- [16. Pelaporan dan Ekspor](#16-pelaporan-dan-ekspor)
- [17. Bahasa dan Pengalaman Pengguna](#17-bahasa-dan-pengalaman-pengguna)
- [18. Status Implementasi](#18-status-implementasi)
- [19. Prinsip Pengembangan](#19-prinsip-pengembangan)
- [20. Roadmap](#20-roadmap)
- [21. Kontribusi](#21-kontribusi)
- [22. Lisensi](#22-lisensi)

---

## 1. Ringkasan Produk

NusaShield BANKGUARD AI dikembangkan sebagai ekosistem terpadu yang menghubungkan tim keamanan, administrator bank, eksekutif, dan nasabah melalui aplikasi yang memiliki tanggung jawab dan hak akses berbeda.

Platform ditujukan untuk mendukung:

- Pemantauan keamanan dan aktivitas sistem.
- Pengumpulan serta analisis security events.
- Pengelolaan security alerts dan insiden.
- Deteksi anomali dan indikator potensi penipuan.
- Threat intelligence dan evaluasi indikator ancaman.
- Identity, role, dan access governance.
- Vulnerability dan asset risk management.
- Compliance controls, evidence, dan risk register.
- Executive risk visibility dan laporan manajemen.
- Portal perlindungan serta edukasi keamanan nasabah.
- Analisis berbantuan AI dengan proses persetujuan manusia.

NusaShield bukan core banking system dan tidak dimaksudkan untuk menggantikan sistem transaksi, ledger, payment switch, atau sistem otorisasi inti milik bank. Integrasi dengan sistem tersebut harus dilakukan melalui interface resmi yang diotorisasi, dibatasi, diaudit, dan mengikuti kebijakan institusi.

## 2. Tujuan dan Nilai Utama

### Tujuan

1. Menyatukan visibilitas keamanan dari berbagai sumber ke dalam platform yang terstruktur.
2. Membantu tim keamanan memprioritaskan alert berdasarkan tingkat risiko dan konteks.
3. Mempercepat investigasi melalui korelasi event, indikator ancaman, dan informasi aset.
4. Menyediakan tata kelola identitas dan akses yang dapat ditinjau.
5. Mendukung pengelolaan kerentanan, risiko, kontrol, dan bukti kepatuhan.
6. Menyajikan ringkasan risiko yang mudah dipahami manajemen.
7. Memberikan kanal informasi dan pelaporan keamanan bagi nasabah.
8. Menggunakan AI untuk membantu analisis tanpa menghilangkan akuntabilitas manusia.

### Prinsip desain

- **Security by design:** keamanan menjadi bagian dari desain sejak awal.
- **Least privilege:** akses diberikan sesuai kebutuhan pekerjaan.
- **Tenant isolation:** data setiap organisasi harus terisolasi.
- **Auditability:** aktivitas penting dapat ditelusuri.
- **Human oversight:** rekomendasi AI tidak otomatis menjadi keputusan operasional.
- **Data integrity:** data harus memiliki asal-usul dan status validasi yang jelas.
- **Fail safely:** kegagalan integrasi tidak boleh menghasilkan status seolah-olah sistem sehat.
- **No fabricated telemetry:** dashboard tidak boleh menampilkan data simulasi sebagai data produksi.

## 3. Fitur dan Modul

Bagian ini menjelaskan cakupan fungsional produk. Ketersediaan aktual tiap fitur mengikuti [Status Implementasi](#18-status-implementasi); modul yang tampil pada antarmuka belum tentu sudah terhubung ke layanan produksi.

### 3.1 Security Operations Center (SOC) Dashboard

Pusat pemantauan untuk tim keamanan.

Cakupan fitur:

- Ringkasan security events.
- Ringkasan security alerts.
- Pengelompokan alert berdasarkan severity.
- Tampilan aktivitas keamanan terbaru.
- Indikator kondisi layanan dan konektivitas.
- Navigasi ke modul investigasi.
- Ringkasan kondisi keamanan untuk operasional harian.

### 3.2 Security Event Management

Pengelolaan event keamanan dari sumber yang terhubung.

Cakupan fitur:

- Penerimaan event melalui jalur ingestion yang diotorisasi.
- Pencatatan event dengan metadata sumber.
- Klasifikasi severity dan kategori.
- Penyimpanan event untuk kebutuhan pencarian dan investigasi.
- Penggunaan event sebagai masukan proses deteksi.
- Dukungan korelasi dan analisis lanjutan sesuai integrasi yang tersedia.

### 3.3 Security Alert Management

Pengelolaan temuan yang membutuhkan perhatian analis.

Cakupan fitur yang dituju:

- Daftar alert keamanan.
- Severity dan konteks alert.
- Referensi event terkait.
- Prioritas investigasi.
- Riwayat penanganan dan audit.
- Alur triage, assignment, eskalasi, dan resolusi sesuai kebijakan organisasi.

### 3.4 SIEM Integration

Lapisan integrasi untuk menerima data dari platform keamanan dan sumber log.

Cakupan:

- Endpoint ingestion yang dilindungi API key.
- Validasi kredensial ingestion.
- Pemrosesan data melalui API Gateway.
- Pencatatan event ke database.
- Pemisahan kredensial ingestion dari kredensial pengguna.
- Dasar untuk integrasi SIEM dan sumber telemetri eksternal.

API key ingestion adalah kredensial antarsistem. Kredensial tersebut bukan pengganti autentikasi pengguna atau otorisasi administrator.

### 3.5 Detection Rules and Anomaly Analysis

Kerangka deteksi untuk mengevaluasi event terhadap aturan dan indikator.

Cakupan:

- Pengelolaan detection rules.
- Evaluasi event terhadap aturan deteksi.
- Klasifikasi hasil evaluasi.
- Pembuatan atau pengayaan temuan sesuai implementasi.
- Dasar pengembangan deteksi anomali berbantuan statistik dan AI.

Hasil deteksi harus dapat ditinjau analis. Model atau aturan tidak boleh melakukan tindakan berdampak tinggi tanpa otorisasi dan kontrol yang sesuai.

### 3.6 Threat Intelligence

Pengelolaan indikator ancaman dan evaluasinya.

Cakupan:

- Penyimpanan threat indicators.
- Klasifikasi tipe indikator.
- Pengelolaan konteks dan sumber indikator.
- Evaluasi indikator terhadap data yang diperiksa.
- Dukungan enrichment dan prioritisasi investigasi.
- Dasar integrasi threat intelligence feeds eksternal.

Kualitas indikator, masa berlaku, sumber, dan tingkat kepercayaan perlu diperhatikan agar indikator usang tidak menghasilkan kesimpulan yang keliru.

### 3.7 Identity and Access Governance

Pengelolaan identitas, role, dan proses peninjauan akses.

Cakupan:

- Data pengguna dalam lingkup tenant.
- Role dan permission.
- Ringkasan identitas.
- Access review.
- Dasar pemisahan tugas (separation of duties).
- Audit aktivitas autentikasi dan akses.
- Pengembangan proses provisioning, deprovisioning, dan recertification.

Fitur administrasi identitas harus menggunakan autentikasi yang kuat, otorisasi berbasis permission, dan pencatatan aktivitas.

### 3.8 Vulnerability Management

Pengelolaan aset dan temuan kerentanan.

Cakupan:

- Inventaris security assets.
- Pencatatan vulnerability findings.
- Ringkasan temuan kerentanan.
- Pengelompokan dan prioritas berdasarkan risiko.
- Pelacakan status remediasi sebagai pengembangan lanjutan.
- Dukungan evidence dan audit remediasi.

Prioritas remediasi sebaiknya mempertimbangkan tingkat keparahan, keterpaparan aset, nilai bisnis, dan konteks ancaman.

### 3.9 Compliance Management

Pengelolaan kerangka kerja, kontrol, risiko, dan bukti kepatuhan.

Cakupan:

- Compliance frameworks.
- Compliance controls.
- Risk register.
- Compliance evidence.
- Ringkasan status kontrol dan risiko.
- Keterkaitan bukti dengan kontrol.
- Dukungan proses assessment dan audit.

Platform menyediakan dukungan pencatatan dan pemantauan. Status kepatuhan resmi tetap harus ditentukan melalui proses assessment dan persetujuan pihak berwenang.

### 3.10 Executive Risk Intelligence

Tampilan ringkas untuk pimpinan dan pengambil keputusan.

Cakupan yang dituju:

- Ringkasan risiko keamanan.
- Lanskap ancaman.
- Ringkasan fraud dan insiden.
- Status compliance.
- Tren dan indikator kinerja.
- Laporan eksekutif.
- Informasi yang membantu penentuan prioritas dan alokasi sumber daya.

Tampilan eksekutif harus membedakan data aktual, data uji, data yang belum tersedia, dan status integrasi yang belum aktif.

### 3.11 Customer Security Portal

Portal yang berorientasi pada perlindungan dan edukasi nasabah.

Cakupan antarmuka:

- Customer overview.
- Security center.
- Transaction alerts.
- Fraud reporting.
- Trusted devices.
- Help and support.
- Edukasi praktik keamanan digital.

Akses terhadap data rekening, transaksi, perangkat, dan alert pribadi memerlukan integrasi identitas nasabah serta API bank yang sah. Antarmuka yang tersedia tidak berarti data nasabah sudah terhubung.

### 3.12 Reports and Audit Trail

Dukungan pelaporan dan keterlacakan aktivitas.

Cakupan:

- Ringkasan event dan alert.
- Laporan keamanan.
- Jejak audit.
- Ekspor PDF.
- Ekspor Excel (.xlsx).
- Format laporan profesional untuk kebutuhan operasional dan manajemen.

Ketersediaan jenis laporan mengikuti endpoint dan sumber data yang sudah terintegrasi.

### 3.13 Mobile Protection

Aplikasi mobile berbasis Flutter sebagai kanal perlindungan dan informasi keamanan.

Cakupan antarmuka yang direncanakan:

- Ringkasan perlindungan.
- Informasi keamanan.
- Pemberitahuan dan alert.
- Edukasi anti-fraud.
- Akses ke layanan bantuan.
- Dukungan bahasa Indonesia dan English.

Fitur yang memerlukan data pribadi atau notifikasi real-time bergantung pada integrasi backend dan layanan mobile yang sesuai.

---

## 4. Aplikasi dalam Ekosistem

NusaShield menggunakan beberapa aplikasi dengan target pengguna yang berbeda.

| Aplikasi | Port pengembangan | Fungsi |
|---|---:|---|
| Security Dashboard / Commander | `3002` | Pusat operasi dan pemantauan keamanan |
| Bank Admin | `3003` | Administrasi pengguna, role, access review, dan kebijakan |
| Executive Console | `3004` | Ringkasan risiko, ancaman, fraud, compliance, dan laporan |
| Customer Portal | `3005` | Kanal keamanan dan layanan perlindungan nasabah |
| Mobile Protection | Flutter | Kanal mobile untuk informasi dan perlindungan |
| API Gateway | `3010` | API terpusat untuk aplikasi dan integrasi |

Semua aplikasi web menggunakan identitas visual NusaShield yang konsisten: dark navy, gold, dan aksen emerald. Antarmuka dirancang untuk mendukung Bahasa Indonesia dan English.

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
- Analisis dokumen dan evidence sesuai kebutuhan.

### Human-in-the-loop

AI tidak boleh menjadi satu-satunya dasar untuk:

- Memblokir atau membuka rekening.
- Menolak transaksi.
- Mengubah limit atau hak akses.
- Menonaktifkan pengguna.
- Menghapus data atau evidence.
- Menetapkan keputusan kepatuhan final.
- Menjalankan tindakan respons yang berdampak tinggi.

Setiap tindakan tersebut harus mengikuti kebijakan bank, otorisasi yang sesuai, dan audit trail.

### Prinsip penggunaan AI

1. AI menerima data hanya melalui layanan dan interface yang diotorisasi.
2. AI tidak mendapatkan akses langsung ke database core banking.
3. Data sensitif harus diminimalkan dan dilindungi.
4. Hasil AI perlu menyertakan konteks dan keterbatasan.
5. Rekomendasi harus dapat ditinjau oleh petugas yang berwenang.
6. Model, prompt, dan hasil penting perlu dievaluasi serta diaudit.

## 6. Arsitektur Sistem

Arsitektur konseptual:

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

Diagram tersebut menggambarkan arah arsitektur dan batas tanggung jawab komponen. Tidak semua koneksi eksternal atau seluruh alur produksi telah diaktifkan.

### Prinsip arsitektur

- Monorepo untuk mengelola aplikasi dan package bersama.
- API Gateway sebagai pintu layanan backend.
- Domain modules untuk memisahkan tanggung jawab bisnis.
- PostgreSQL sebagai penyimpanan data aplikasi.
- Prisma sebagai ORM dan database client.
- SIEM ingestion menggunakan jalur antarsistem yang terproteksi.
- Autentikasi pengguna terpisah dari autentikasi ingestion.
- Tenant context diterapkan pada setiap operasi data tenant.
- Integrasi core banking melalui adapter resmi, bukan akses langsung dari AI.

## 7. Teknologi

Teknologi utama yang digunakan atau ditetapkan dalam workspace:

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

Versi aktual harus mengikuti `package.json`, `pnpm-lock.yaml`, dan konfigurasi masing-masing aplikasi.

## 8. Struktur Monorepo

Struktur utama:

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
│
├── apps/
│   ├── security-dashboard/
│   ├── bank-admin/
│   ├── executive-console/
│   ├── customer-portal/
│   └── mobile-protection/
│
├── assets/
│   └── branding/
│
├── docs/
│
├── integrations/
│
├── packages/
│   ├── database/
│   └── [shared domain packages]
│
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
│
├── .env.example
├── .gitignore
├── docker-compose.yml
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.base.json
└── turbo.json
```

Folder dan modul dapat bertambah seiring implementasi. Gunakan struktur aktual repository sebagai acuan ketika menambahkan package baru.

## 9. Persyaratan Sistem

### Perangkat lunak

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

Pastikan port yang dibutuhkan belum digunakan aplikasi lain.

## 10. Instalasi dan Menjalankan Project

### 10.1 Clone repository

```powershell
git clone https://github.com/sazwarriyadhs/nusashield.git
Set-Location nusashield
```

### 10.2 Aktifkan pnpm

Jika Corepack tersedia:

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

Isi `.env` menggunakan nilai lokal yang benar. Jangan menggunakan placeholder untuk menjalankan service.

### 10.5 Jalankan database

Periksa `docker-compose.yml`, kemudian jalankan:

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

Untuk migration, periksa status dan isi migration terlebih dahulu. Jalankan migration hanya pada environment yang benar dan setelah backup serta persetujuan perubahan database.

### 10.7 Jalankan aplikasi

Gunakan script yang tersedia di root `package.json`:

```powershell
pnpm dev
```

Jika ingin menjalankan aplikasi satu per satu, gunakan script `dev` dari package aplikasi masing-masing. Pastikan nama filter sesuai nama package pada `package.json`.

### 10.8 Pemeriksaan kualitas

```powershell
pnpm typecheck
pnpm lint
pnpm build
```

Tidak semua script harus tersedia pada setiap tahap pengembangan. Periksa `package.json` sebelum menjalankannya.

## 11. Konfigurasi Environment

Gunakan `.env.example` sebagai template dokumentasi konfigurasi. Simpan nilai asli hanya di `.env` lokal atau secret manager yang sesuai.

Contoh variabel:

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

Catatan:

- Nilai di atas adalah placeholder, bukan kredensial siap pakai.
- Buat secret acak yang kuat untuk setiap environment.
- Jangan commit `.env`.
- Jangan memasukkan secret ke variabel `NEXT_PUBLIC_*`.
- Jangan mencetak isi `.env` ke log atau terminal bersama output yang dibagikan.
- Rotasi secret jika pernah terungkap.

## 12. API Gateway

API Gateway menggunakan NestJS dan prefix:

```text
/api/v1
```

### Endpoint yang tersedia pada fondasi backend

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

Daftar di atas adalah inventaris endpoint pada fondasi backend saat dokumentasi ini disusun. Periksa controller aktual untuk HTTP method, query parameter, DTO, permission, dan status implementasi terkini.

### Health checks

Health endpoint digunakan untuk memeriksa kondisi service. Health status tidak boleh dianggap sebagai bukti bahwa semua integrasi eksternal telah aktif.

### SIEM ingestion

Endpoint ingestion menggunakan API key antarsistem melalui header:

```http
x-api-key: YOUR_INGESTION_KEY
```

Jangan mengirim API key dari browser atau aplikasi frontend. Integrasi harus dilakukan dari service tepercaya.

## 13. Database dan Data Management

PostgreSQL digunakan sebagai penyimpanan data aplikasi. Prisma digunakan untuk schema management, client generation, dan akses database.

Domain data yang telah memiliki tabel pada fondasi database meliputi:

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

Fondasi autentikasi menambahkan rancangan tabel:

- `auth_accounts`
- `auth_audit_logs`

Status migration autentikasi harus diverifikasi sebelum menganggap tabel tersebut sudah tersedia di database.

### Data integrity dan tenant isolation

- Query data organisasi harus dibatasi oleh tenant context yang tervalidasi.
- Jangan mempercayai `tenantId` dari query string atau header yang tidak tervalidasi.
- Relasi antarentitas harus diperiksa agar referensi lintas tenant tidak dapat digunakan.
- Data uji harus diberi identitas yang jelas.
- Data produksi harus memiliki sumber dan kontrol akses yang dapat ditelusuri.

## 14. Keamanan dan Access Control

Keamanan adalah persyaratan lintas modul, bukan fitur tambahan.

### Kontrol yang menjadi fondasi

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
- Kebijakan retensi serta penghapusan data.
- Review konfigurasi CORS, TLS, dan network exposure.

**Penting:** tersedianya endpoint login atau JWT guard belum otomatis berarti sistem autentikasi dan otorisasi sudah siap produksi.

## 15. Integrasi Eksternal

NusaShield dirancang untuk dapat terhubung dengan layanan eksternal melalui adapter terpisah.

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

Setiap integrasi harus memiliki:

1. Pemilik sistem dan persetujuan akses.
2. Dokumentasi API dan kontrak data.
3. Autentikasi antarsistem.
4. Pembatasan scope dan hak akses.
5. Validasi input dan output.
6. Timeout, retry, dan error handling.
7. Audit trail.
8. Pengelolaan secret.
9. Pengujian di sandbox atau environment terisolasi.
10. Prosedur pemutusan akses dan rotasi kredensial.

Tidak ada integrasi yang boleh diklaim aktif sebelum koneksi dan pertukaran data benar-benar diuji.

## 16. Pelaporan dan Ekspor

Sasaran pelaporan:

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

Laporan harus menampilkan rentang waktu, sumber data, waktu pembuatan, filter yang digunakan, dan keterangan jika ada data yang belum tersedia.

## 17. Bahasa dan Pengalaman Pengguna

Semua antarmuka yang ditujukan kepada pengguna mendukung:

- Bahasa Indonesia (`id`).
- English (`en`).
- Language switcher.
- Format tanggal dan angka yang sesuai locale.
- Pesan validasi dan error dalam bahasa aktif.
- Konsistensi navigasi dan istilah antar-aplikasi.

### Visual identity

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

Identitas visual harus konsisten pada dashboard, admin, executive console, customer portal, dan aplikasi mobile.

## 18. Status Implementasi

Status berikut membedakan fondasi yang sudah dibuat dari fitur yang masih membutuhkan integrasi atau penguatan.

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
| Auth database migration | Dibuat, status penerapan perlu diverifikasi |
| Bootstrap administrator | Belum tersedia pada fondasi yang tercatat |
| Integrasi core banking | Belum diklaim aktif |
| Integrasi SIEM eksternal | Memerlukan konfigurasi dan uji koneksi sumber |
| Data nasabah real-time | Belum diklaim aktif |
| Production deployment | Belum dinyatakan siap |

Status dapat berubah. Perbarui tabel ini setiap kali implementasi dan pengujian suatu fitur selesai. Jangan mengubah status menjadi “Production Ready” hanya karena halaman UI atau endpoint sudah dibuat.

## 19. Prinsip Pengembangan

### Workflow

1. Pahami struktur dan implementasi yang sudah ada.
2. Periksa package, schema, controller, service, dan kontrak API.
3. Buat backup sebelum perubahan yang berisiko.
4. Implementasikan perubahan secara modular.
5. Jalankan typecheck, lint, test, dan build yang relevan.
6. Uji endpoint dan alur lintas tenant.
7. Dokumentasikan perubahan dan keterbatasan.
8. Perbarui status implementasi.

### Database safety

- Jangan melakukan reset database untuk memperbaiki masalah aplikasi.
- Jangan menghapus Docker volume database.
- Review SQL migration sebelum diterapkan.
- Backup sebelum perubahan schema yang berisiko.
- Gunakan migration yang dapat ditinjau dan dilacak.
- Jangan memasukkan data produksi ke environment lokal tanpa izin dan perlindungan yang sesuai.

### Data and demo safety

- Gunakan synthetic data untuk pengembangan.
- Beri label jelas pada data simulasi.
- Jangan menampilkan data palsu sebagai telemetry live.
- Jangan mengarang status integrasi.
- Jangan mengekspos data pribadi atau rahasia pada log.

## 20. Roadmap

Roadmap berikut merupakan arah pengembangan, bukan klaim bahwa semua item sudah tersedia.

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

Kontribusi pengembangan harus mengikuti prinsip berikut:

- Gunakan branch terpisah untuk fitur atau perbaikan.
- Gunakan commit message yang jelas.
- Hindari commit secret, data pribadi, dan file environment.
- Sertakan test untuk perubahan fungsional.
- Perbarui dokumentasi API dan fitur.
- Jelaskan perubahan database beserta migration-nya.
- Jangan mengubah kontrak API tanpa mempertimbangkan aplikasi konsumen.
- Jangan menandai integrasi sebagai aktif sebelum diuji.

Contoh:

```bash
git checkout -b feat/alert-investigation
git add .
git commit -m "feat: add alert investigation foundation"
git push -u origin feat/alert-investigation
```

## 22. Lisensi

Lisensi project mengikuti file `LICENSE` apabila tersedia. Jika file lisensi belum ditambahkan, hak penggunaan dan distribusi tetap mengikuti ketentuan pemilik repository. Jangan mengasumsikan project ini open-source sebelum lisensinya ditentukan.

---

## Disclaimer

NusaShield BANKGUARD AI merupakan platform teknologi untuk membantu operasi keamanan, analisis risiko, dan perlindungan digital. Platform ini bukan pengganti kebijakan keamanan bank, sistem kontrol internal, penilaian profesional, kewajiban regulator, atau persetujuan pejabat yang berwenang.

Seluruh integrasi dengan sistem keuangan, data nasabah, dan infrastruktur pihak ketiga harus dilakukan dengan otorisasi tertulis, kontrol keamanan yang memadai, serta kepatuhan terhadap hukum dan regulasi yang berlaku.

**NusaShield BANKGUARD AI**  
*Banking Cybersecurity & Digital Fraud Protection*  
*Human-Controlled Decision Support*
