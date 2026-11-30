# LAPORAN TUGAS AKHIR UAS — WEB PROGRAMMING 2
## SISTEM CARGOTRACE: GLOBAL SHIPMENT VISIBILITY & MARITIME TRACKING PLATFORM

---

<!-- ========================================== -->
<!-- HALAMAN 1 : PENDAHULUAN, SKENARIO & RBAC   -->
<!-- ========================================== -->
<div style="page-break-after: always; padding-bottom: 2rem;">

### BAGIAN 1: IDENTITAS PROYEK & RINGKASAN EKSEKUTIF

| Parameter | Keterangan |
| :--- | :--- |
| **Mata Kuliah** | Web Programming 2 (UAS Final Project) |
| **Nama Aplikasi** | **CargoTrace Maritime Network** (Trans-Oceanic Supply Chain Visibility) |
| **Skenario Kelompok** | **Group C Corridor: Southeast Asia ➔ Australia Trade Lane** (Slide 23) |
| **Tech Stack** | React 19, Tailwind CSS, Leaflet.js GIS, Chart.js, Vite, RESTful API, Sanctum Token Auth |
| **Repositori & Berkas** | `d:\cargotrace-uas-web` (Dokumentasi lengkap, API contract, skema 9 tabel ERD) |

#### 1.1 Latar Belakang Masalah & Solusi
Dalam industri logistik maritim internasional, pengiriman komoditas ekspor antarnegara kerap menghadapi tiga kendala kritis:
1. Informasi posisi kapal dan kargo tersebar di banyak pihak (*freight forwarder*, otoritas pelabuhan, agen kapal).
2. Keterlambatan (*delay*) akibat cuaca atau kendala dokumen kepabeanan tidak terdeteksi secara dini.
3. Eksportir dan pelanggan kesulitan memantau pembebasan karantina biosecurity serta pelunasan biaya pengapalan secara transparan.

**CargoTrace** hadir sebagai platform pelacakan maritim berbasis web yang menerapkan prinsip rekayasa perangkat lunak modern: mengendalikan siklus kargo menggunakan *Finite State Machine (FSM)*, memetakan rute pelayaran dengan radar spasial *Leaflet.js*, menerapkan deteksi delay deterministik dengan ambang batas 24 jam, serta menyediakan penyelesaian tagihan multi-mata uang (*multi-currency settlement*).

#### 1.2 Parameter Skenario Unik Kelompok (Group C — Slide 23)
Sesuai instruksi Slide 20 & 23, proyek ini mengimplementasikan parameter khusus Koridor Maritim Group C:
- **Rute Pelayaran Utama**: Pelabuhan Tanjung Perak (Surabaya) / Tanjung Priok (Jakarta) / Singapura ➔ Benoa ➔ Port of Fremantle ➔ Swanson Dock (Melbourne, Australia).
- **Ambang Batas Delay (Delay Threshold)**: **24 Jam** (Toleransi ketat rantai dingin dan jadwal sandar kapal).
- **Kendala Utama (Primary Exception)**: `DOCUMENTATION_ISSUE` (Verifikasi sertifikat fumigasi kayu ekspor standar *AFAS* dan inspeksi biosecurity *Australian DAFF*).
- **Mata Uang Regional**: Konversi kurs dinamis 4 mata uang (**AUD, IDR, SGD, USD**).

#### 1.3 Manajemen Hak Akses Pengguna (Role-Based Access Control / RBAC — Slide 05)
Sistem membatasi hak akses secara ketat melalui 3 peran pengguna:
1. **Administrator (`admin`)**:
   - Memiliki kontrol penuh atas konfigurasi platform, direktori seluruh kargo, ringkasan pendapatan freight global, penjelajah skema 9 tabel ERD, dan pemeriksaan **Forensic Audit Logs** (tidak dapat diakses oleh peran lain).
2. **Logistics Operator (`operator`)**:
   - Bertanggung jawab pada meja operasional pelabuhan: menerbitkan konsinyasi kargo baru (*New Consignment*), memajukan tahapan status perjalanan kapal (*Advance Status*), memperbarui koordinat pelacakan, dan menyelesaikan tiket komplain karantina pada *Exception Center*.
3. **Customer / Consignee (`customer`)**:
   - Portal khusus eksportir (PT Agromakmur Sentosa, ID #10). Hanya dapat melihat konsinyasi kargo miliknya sendiri (*data privacy rule*), memantau posisi radar kapal, memeriksa estimasi kedatangan (ETA), serta melunasi tagihan pengapalan freight.

</div>

---

<!-- ========================================== -->
<!-- HALAMAN 2 : FITUR-FITUR UTAMA SISTEM       -->
<!-- ========================================== -->
<div style="page-break-after: always; padding-bottom: 2rem;">

### BAGIAN 2: FITUR-FITUR UTAMA SISTEM & ATURAN BISNIS

#### 2.1 Siklus Hidup Kargo Deterministik (Finite State Machine / FSM — Slide 06)
Status kargo dikendalikan secara ketat oleh aturan bisnis FSM, bukan sekadar input teks bebas:
$$\text{CREATED} \xrightarrow{\text{Konfirmasi Slot}} \text{BOOKED} \xrightarrow{\text{Gate-In Port}} \text{PICKED\_UP} \xrightarrow{\text{Kapal Berlayar}} \text{IN\_TRANSIT} \xrightarrow{\text{Sandar Pelabuhan}} \text{DELIVERED}$$
- **Aturan Terminal**: Status `DELIVERED` bersifat final. Sistem menolak transisi lanjutan dengan peringatan validasi untuk menjamin integritas hukum dokumen pengapalan (*Bill of Lading*).
- **Riwayat Pelacakan Append-Only (Slide 07)**: Penambahan status baru tidak pernah menimpa riwayat sebelumnya, melainkan dicatat kronologis ke tabel `tracking_events` lengkap dengan lokasi, timestamp, deskripsi, dan koordinat GPS.

#### 2.2 Peta Radar Maritim & Integrasi Telemetri (Leaflet.js GIS — Slide 09)
- Visualisasi rute pelayaran interaktif Asia Tenggara ke Australia menggunakan layer peta OpenStreetMap.
- Menampilkan posisi kapal terkini, marker pelabuhan muat (*origin port*) dan bongkar (*discharge terminal*), polylines rute pelayaran, haluan kapal (*heading*), kecepatan (*knots*), serta telemetri kondisi ombak dan cuaca perairan samudra.

#### 2.3 Kalkulator Keterlambatan & Penanganan Kendala (Delay & Exceptions — Slide 08)
- **Kalkulasi Delay Deterministik**: Membandingkan *Estimated Time of Arrival (ETA)* dengan jadwal kontrak *Expected Arrival*. Keterlambatan diklasifikasikan menjadi:
  - **LOW**: Keterlambatan 0 s.d. 6 jam.
  - **MEDIUM**: Keterlambatan > 6 s.d. 24 jam.
  - **HIGH**: Keterlambatan > 24 jam (Melebihi ambang batas toleransi Group C).
- **Exception Center**: Mengelola tiket kendala operasional (`CUSTOMS_HOLD`, `WEATHER_DELAY`, `PORT_CONGESTION`, `DAMAGED`, `MISROUTED`, `DOCUMENTATION_ISSUE`). Setiap tiket memiliki alur kerja: `OPEN` ➔ `INVESTIGATING` ➔ `RESOLVED`.

#### 2.4 Sistem Penagihan & Pelunasan Finansial Freight (Invoicing Settlement — Fitur Nilai Tambah)
Meskipun transaksi nyata berada di luar scope wajib Slide 04, CargoTrace mengimplementasikan simulasi sistem pembayaran maritim terintegrasi:
- **Rincian Biaya Itemized**: Memisahkan komponen tarif *Ocean Freight*, *Terminal Handling Charge (THC)*, *DAFF Biosecurity Inspection Fee*, dan *Customs Duty*.
- **Konversi Kurs Otomatis**: Tarif otomatis dikonversi sesuai mata uang koridor aktif (AUD / IDR / SGD / USD).
- **4 Metode Pembayaran Internasional**: Virtual Account (BCA/Mandiri/ANZ), Corporate Credit Card (Visa/Mastercard), Irrevocable Letter of Credit (L/C), dan Maritime Escrow Trade Assurance.
- **Penerbitan Bukti Bayar**: Menghasilkan kwitansi resmi bernomor invoice unik (contoh: `INV-2026-CT-F402`), tanggal pelunasan, nomor otorisasi bank, serta fitur unduh/cetak (*Print Receipt*) yang membuka izin sandar (*port clearance*).

#### 2.5 Audit Forensik & Notifikasi Real-Time (Slide 10)
- **Forensic Audit Logs**: Mencatat jejak audit setiap mutasi data kritis (Aktor, Role, Aksi, Entitas, Nilai Lama, Nilai Baru, IP Address, dan Timestamp ISO).
- **In-App Live Notification**: Umpan notifikasi instan yang langsung memicu peringatan saat terdeteksi exception baru atau konfirmasi pembayaran freight.

#### 2.6 Kontrak RESTful API & Media Pembelajaran Interaktif (Slide 12, 13, 19)
- Mendokumentasikan 14+ endpoint standar (Autentikasi Sanctum, CRUD Shipment, Tracking, dan Exceptions) dengan kode respons HTTP (200, 201, 401, 403, 404, 422).
- Dilengkapi **API Explorer**, **Slide Viewer (Slide 01–25)**, **Rubric Calculator (Bobot Nilai 100%)**, dan **Interview Prep Simulator** untuk mempermudah evaluasi saat sidang tugas akhir.

</div>

---

<!-- ========================================== -->
<!-- HALAMAN 3 : SKEMA ERD & HOSTING DEPLOYMENT -->
<!-- ========================================== -->
<div style="padding-bottom: 1rem;">

### BAGIAN 3: SKEMA BASIS DATA (9 TABEL ERD) & PROSEDUR DEPLOYMENT

#### 3.1 Skema Basis Data Relasional — 9 Tabel Minimum (Slide 11)

```
┌──────────────┐       1:N       ┌────────────────────────┐       N:1       ┌──────────────┐
│    users     │────────────────<│       shipments        │>────────────────│   carriers   │
│ (Akun & Role)│                 │   (Konsinyasi Utama)   │                 │ (Shipping)   │
└──────────────┘                 └────────────────────────┘                 └──────────────┘
       │                                     │
       │ 1:N                                 │ 1:N
       ├────────────────┐                    ├────────────────────────┬──────────────────────┐
       │                │                    │                        │                      │
       ▼                ▼                    ▼                        ▼                      ▼
┌──────────────┐ ┌──────────────┐ ┌────────────────────┐ ┌────────────────────────┐ ┌──────────────┐
│  audit_logs  │ │notifications │ │   shipment_items   │ │    tracking_events     │ │  exceptions  │
│(Jejak Audit) │ │(Alert Notif) │ │ (Manifest Barang)  │ │   (Riwayat Checkpoint) │ │(Tiket Gangguan│
└──────────────┘ └──────────────┘ └────────────────────┘ └────────────────────────┘ └──────────────┘
```

| Nama Tabel | Fungsi Entitas | Primary Key (PK) & Foreign Key (FK) | Kardinalitas Relasi |
| :--- | :--- | :--- | :--- |
| **`users`** | Menyimpan identitas akun, password terenkripsi, peran RBAC (`admin`, `operator`, `customer`), dan afiliasi perusahaan. | **PK**: `id` • **Unique**: `email` | **1 : N** ke `shipments`, `audit_logs`, `notifications` |
| **`shipments`** | Entitas transaksi kargo utama (nomor resi, bobot, volume, status FSM, jadwal ETD/ETA, delay, dan rincian freight). | **PK**: `id` • **Unique**: `shipment_number`<br>**FK**: `customer_id`, `carrier_id`, `origin_id`, `dest_id` | **N : 1** ke `users`, `carriers`, `locations`<br>**1 : N** ke `items`, `events`, `exceptions` |
| **`shipment_items`** | Rincian manifest fisik kontainer (nama komoditas, kuantitas unit, berat kotor kg, dimensi, dan kode klasifikasi *HS Code*). | **PK**: `id`<br>**FK**: `shipment_id` (onDelete Cascade) | **N : 1** ke `shipments` |
| **`carriers`** | Data operator pelayaran internasional (Evergreen, Maersk, CMA CGM, ANL, Hapag-Lloyd) beserta kode armada. | **PK**: `id` • **Unique**: `code` | **1 : N** ke `shipments` |
| **`locations`** | Master pelabuhan laut internasional, kode UN/LOCODE, koordinat geospasial (*latitude/longitude*), dan mata uang lokal. | **PK**: `id` • **Unique**: `code` | **1 : N** ke `shipments` (sebagai origin port & destination) |
| **`tracking_events`**| Buku besar append-only riwayat perjalanan kargo maritim, status checkpoint, lokasi terminal, koordinat, dan waktu. | **PK**: `id`<br>**FK**: `shipment_id`, `created_by` (users.id) | **N : 1** ke `shipments` |
| **`shipment_exceptions`**| Pencatatan disrupsi logistik (biosecurity hold, cuaca buruk, delay dokumen), tingkat keparahan, dan waktu resolusi. | **PK**: `id`<br>**FK**: `shipment_id` | **N : 1** ke `shipments` |
| **`notifications`**| Pemberitahuan in-app ke pengguna mengenai perubahan status konsinyasi, tiket karantina, atau pelunasan tagihan. | **PK**: `id`<br>**FK**: `user_id` | **N : 1** ke `users` |
| **`audit_logs`** | Jejak forensik keamanan sistem (mencatat aktor, role, aksi, entitas target, nilai sebelum dan sesudah perubahan, serta IP). | **PK**: `id`<br>**FK**: `user_id` | **N : 1** ke `users` |

#### 3.2 Panduan Publikasi & Hosting Gratis (100% Free Deployment — Slide 14 & 18)

Aplikasi dibangun menggunakan **React 19 + Vite + Tailwind CSS**, sehingga dapat dipublikasikan secara instan dan gratis melalui dua metode berikut:

##### METODE 1: Hosting Instan Tanpa Terminal via Netlify Drop (30 Detik)
1. Buka terminal di folder project `d:\cargotrace-uas-web` dan jalankan build produksi:
   ```bash
   npm run build
   ```
   *(Perintah ini menghasilkan folder siap hosting bernama `dist`)*.
2. Buka browser dan kunjungi laman resmi: **[app.netlify.com/drop](https://app.netlify.com/drop)**.
3. Tarik (*drag-and-drop*) folder `dist` dari File Explorer Windows langsung ke area dropzone Netlify.
4. Aplikasi langsung aktif secara online dengan domain gratis bersertifikat SSL HTTPS (contoh: `https://cargotrace-uas.netlify.app`).

##### METODE 2: Hosting Otomatis Terhubung GitHub via Vercel (Rekomendasi UAS Slide 02)
1. Buat repositori baru di GitHub (misal: `cargotrace-uas-web`) dan upload source code proyek.
2. Login ke **[vercel.com](https://vercel.com)** menggunakan akun GitHub.
3. Klik tombol **"Add New Project"** ➔ pilih repositori `cargotrace-uas-web`.
4. Vercel otomatis mendeteksi Framework Preset **Vite** dengan Build Command `npm run build` dan Output Directory `dist`.
5. Klik **"Deploy"**. Dalam hitungan detik, aplikasi online dan setiap kali ada commit baru di GitHub, Vercel akan memperbarui website secara otomatis (*Continuous Deployment / CI-CD*).

---

### KESIMPULAN & PENUTUP
Platform **CargoTrace** telah memenuhi seluruh capaian pembelajaran matakuliah Web Programming 2:
- Memenuhi 100% spesifikasi silabus Slide 01–25 (FSM, Leaflet Map, 9 Tabel ERD, RESTful API, RBAC, dan skenario unik Group C).
- Memiliki keunggulan teknis tambahan berupa fitur simulasi pembayaran freight, multi-mata uang dinamis, serta media pembelajaran interaktif untuk presentasi sidang akhir.
</div>
