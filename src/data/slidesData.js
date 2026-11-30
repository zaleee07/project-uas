export const SLIDES_DATA = [
  {
    id: 1,
    slideNumber: "01",
    tag: "UAS • FINAL PROJECT",
    title: "CargoTrace",
    subtitle: "Global Shipment Visibility & Tracking Platform",
    category: "Overview",
    highlights: [
      "Final Project Brief",
      "Requirements",
      "Features",
      "REST API",
      "Tech Stack",
      "Assessment"
    ],
    quote: "Build a software portfolio project—not just a CRUD website.",
    content: {
      lead: "Proyek akhir mata kuliah Web Programming 2 berfokus pada pembangunan platform pelacakan kargo dan visibilitas pengiriman internasional berskala portfolio siap kerja.",
      course: "WEB PROGRAMMING 2",
      semester: "UAS / FINAL PROJECT",
      emphasis: "Bukan sekadar form CRUD biasa, melainkan sistem berbasis aturan bisnis (business rules), pelacakan kronologis, integrasi peta dan API eksternal, otorisasi ketat, serta pengujian terotomatisasi."
    }
  },
  {
    id: 2,
    slideNumber: "02",
    tag: "UAS • FINAL PROJECT",
    title: "Tujuan UAS & Learning Outcomes",
    subtitle: "UAS menilai kemampuan membangun, menjelaskan, menguji, dan mendemonstrasikan software.",
    category: "Overview",
    sections: [
      {
        heading: "Learning Outcomes",
        icon: "GraduationCap",
        items: [
          "Menerjemahkan kebutuhan bisnis logistik nyata menjadi fitur fungsional dan data model relasional yang tepat.",
          "Membangun aplikasi backend modern Laravel dengan database MySQL dan relasi Eloquent yang benar.",
          "Mengimplementasikan business rules yang ketat, REST API standar industri, dan integrasi layanan eksternal (Peta / Cuaca).",
          "Menguji aplikasi dengan automated test, mendokumentasikan secara profesional, dan melakukan live deployment di cloud."
        ]
      },
      {
        heading: "Portfolio Outcomes",
        icon: "Briefcase",
        items: [
          "Public GitHub repository dengan commit history yang rapi dan bermakna (mencerminkan proses rekayasa bertahap).",
          "Aplikasi online (live deployed) yang dapat diakses dan diuji langsung oleh calon recruiter atau reviewer industri.",
          "README dan dokumentasi teknis komprehensif berbahasa Inggris profesional.",
          "Sesi Live Demo dan Code Ownership Interview untuk menguji pemahaman mendalam mahasiswa terhadap setiap baris kode."
        ]
      },
      {
        heading: "Prinsip Penilaian",
        icon: "Award",
        items: [
          "Fungsi harus benar-benar berjalan di backend, bukan sekadar tampilan mock atau static frontend.",
          "Mahasiswa wajib menguasai dan memahami arsitektur kode yang diserahkan.",
          "Kualitas software engineering dinilai setara dengan kelengkapan fitur bisnis.",
          "Source code, pustaka, atau aset pihak lain wajib diatribusikan secara jujur dan transparan."
        ]
      }
    ]
  },
  {
    id: 3,
    slideNumber: "03",
    tag: "UAS • FINAL PROJECT",
    title: "Problem & Solution",
    subtitle: "Domain: Shipment visibility untuk perusahaan logistik dan customer.",
    category: "Problem & Solution",
    sections: [
      {
        heading: "Masalah yang Diselesaikan (The Problem)",
        icon: "AlertCircle",
        variant: "danger",
        items: [
          "Informasi shipment tersebar di banyak sistem terpisah dan sulit dipantau secara real-time.",
          "Customer tidak mengetahui status kepastian pengiriman dan riwayat perjalanan (milestone) terbaru.",
          "Keterlambatan (delays) dan gangguan perjalanan (exceptions) tidak terdeteksi secara terpusat.",
          "Operator logistik kesulitan memprioritaskan tindakan darurat tanpa adanya metrik operasional yang jelas."
        ]
      },
      {
        heading: "Solusi CargoTrace (The Solution)",
        icon: "CheckCircle2",
        variant: "success",
        items: [
          "Mengelola siklus lengkap shipment, carrier/armada, lokasi terminal/pelabuhan, dan tracking events.",
          "Menampilkan timeline perjalanan kronologis interaktif dan titik-titik koordinat pada peta Leaflet OSM.",
          "Mendeteksi dan mengkalkulasi keterlambatan (delay) secara deterministik sesuai aturan toleransi waktu.",
          "Mengelola penanganan exception (gangguan kargo) dan menampilkan metrik performa operasional pada dashboard."
        ]
      }
    ]
  },
  {
    id: 4,
    slideNumber: "04",
    tag: "UAS • FINAL PROJECT",
    title: "Scope dan Batasan Sistem (Scope & Boundaries)",
    subtitle: "MVP wajib tetap kompleks secara engineering; tidak perlu meniru sistem enterprise berskala penuh.",
    category: "Scope & Boundaries",
    sections: [
      {
        heading: "Termasuk Dalam Scope (In Scope)",
        icon: "CheckSquare",
        variant: "success",
        items: [
          "Shipment lifecycle management dengan transisi status yang tervalidasi ketat.",
          "Tracking timeline kronologis dan visualisasi rute perjalanan pada peta interaktif.",
          "Kalkulasi ETA/delay rule otomatis dan sistem exception management komprehensif.",
          "Role-based access control (RBAC) pada server-side middleware (Admin, Operator, Customer).",
          "RESTful API lengkap dengan token authentication (Sanctum), pagination, dan response standar.",
          "Integrasi external API (Geocoding/Weather), dashboard analitik, testing, dan deployment."
        ]
      },
      {
        heading: "Di Luar Scope Wajib (Out of Scope)",
        icon: "XCircle",
        variant: "muted",
        items: [
          "Integrasi langsung ke sistem pelabuhan resmi, bea cukai (customs) nyata, atau API komersial berbayar.",
          "Sistem pembayaran finansial / payment gateway komersial riil.",
          "Pelacakan perangkat keras fisik GPS tracker secara real-time hardware level.",
          "Model Machine Learning atau deep learning AI wajib (gunakan deterministic business logic).",
          "Arsitektur microservices yang terdistribusi rumit (arsitektur modular monolitik Laravel sudah memadai)."
        ]
      }
    ],
    note: "Data demonstrasi boleh sintetis / dummy data (seeder), namun harus konsisten, terdokumentasi rapi, dan realistis secara logistik."
  },
  {
    id: 5,
    slideNumber: "05",
    tag: "UAS • FINAL PROJECT",
    title: "User Roles & Permissions",
    subtitle: "Semua route, halaman, dan endpoint harus memeriksa otorisasi di server.",
    category: "Roles & Permissions",
    roles: [
      {
        name: "Administrator",
        badge: "Super Admin",
        color: "purple",
        description: "Memiliki kontrol penuh terhadap konfigurasi sistem, data master, dan pemantauan menyeluruh.",
        permissions: [
          "Kelola master user, penetapan role, dan konfigurasi sistem.",
          "Kelola master data carrier logistik dan daftar lokasi/pelabuhan/terminal.",
          "Akses melihat seluruh shipment kargo dan dashboard metrik global.",
          "Melihat jejak audit log menyeluruh untuk melacak setiap aktivitas perubahan data."
        ]
      },
      {
        name: "Logistics Operator",
        badge: "Staff Operasional",
        color: "blue",
        description: "Bertanggung jawab atas jalannya operasional pengiriman harian dan pembaruan data tracking.",
        permissions: [
          "Membuat draft shipment baru dan memperbarui data kargo operasional.",
          "Menambahkan checkpoint tracking event baru beserta koordinat dan waktu.",
          "Mencatat dan mengelola status exception (OPEN, INVESTIGATING, RESOLVED).",
          "Melihat dan menyaring daftar shipment operasional yang sedang aktif."
        ]
      },
      {
        name: "Customer",
        badge: "Pemilik Barang",
        color: "emerald",
        description: "Pengguna akhir yang melacak kiriman barang mereka secara mandiri dan transparan.",
        permissions: [
          "Hanya dapat melihat shipment yang didaftarkan atas akun miliknya (ownership rule).",
          "Melihat update status terkini, estimasi kedatangan (ETA), dan riwayat timeline perjalanan.",
          "Memantau rute dan posisi pos terakhir pada peta interaktif.",
          "Menerima in-app notification dan melihat catatan exception terkait kargonya."
        ]
      }
    ]
  },
  {
    id: 6,
    slideNumber: "06",
    tag: "UAS • FINAL PROJECT",
    title: "Fitur Wajib: Shipment Lifecycle",
    subtitle: "Status harus dikendalikan oleh business rules, bukan input bebas tanpa validasi.",
    category: "Core Features",
    flow: [
      { step: "CREATED", label: "Created", desc: "Shipment didaftarkan dalam sistem, menunggu pemesanan carrier." },
      { step: "BOOKED", label: "Booked", desc: "Carrier ditugaskan dan nomor reservasi kargo diterbitkan." },
      { step: "PICKED_UP", label: "Picked Up", desc: "Barang telah dijemput dari titik asal (origin) oleh kurir/truk." },
      { step: "IN_TRANSIT", label: "In Transit", desc: "Kargo sedang bergerak melewati pos pelabuhan/bandara transit." },
      { step: "DELIVERED", label: "Delivered", desc: "Kargo telah sampai di tujuan akhir dan diterima oleh customer." }
    ],
    rules: [
      "Transisi status divalidasi ketat di sisi backend (misalnya tidak boleh loncat langsung dari CREATED ke DELIVERED).",
      "Status terminal seperti DELIVERED tidak boleh diubah kembali ke status sebelumnya tanpa prosedur approval khusus.",
      "Setiap perubahan status wajib memicu pencatatan tracking_events dan audit_logs secara otomatis."
    ],
    minData: [
      "Shipment Number (Unik, e.g. TRC-2026-X892)",
      "Customer ID & Carrier ID",
      "Origin Location & Destination Location",
      "Cargo Type (General, Fragile, Perishable, Hazardous)",
      "Weight (kg) & Volume (cbm)",
      "Expected Departure & Expected Arrival Time",
      "Current Status (Lifecycle state)"
    ]
  },
  {
    id: 7,
    slideNumber: "07",
    tag: "UAS • FINAL PROJECT",
    title: "Fitur Wajib: Tracking & Timeline",
    subtitle: "Tracking event bersifat historis; jangan menimpa event lama ketika status baru ditambahkan.",
    category: "Core Features",
    sections: [
      {
        heading: "Spesifikasi Tracking Event",
        icon: "Clock",
        items: [
          "Relasi ke Shipment ID dan Event Type / Status update.",
          "Timestamp kejadian aktual dan nama lokasi/terminal pos.",
          "Koordinat geografis (Latitude & Longitude) jika tersedia.",
          "Deskripsi rinci mengenai kondisi kargo di titik checkpoint.",
          "ID User/Aktor yang menginput event tersebut.",
          "Validasi urutan waktu: waktu event tidak boleh lebih awal dari event sebelumnya."
        ]
      },
      {
        heading: "Shipment Timeline UI",
        icon: "GitCommit",
        items: [
          "Menampilkan riwayat perjalanan secara urut kronologis (waktu terlama ke terbaru).",
          "Setiap milestone menampilkan status, waktu terformat, nama lokasi, dan catatan operator.",
          "Membedakan visual antara event normal (hijau/biru) dan event exception (merah/oranye).",
          "Menampilkan 'Current Location' secara otomatis dari event valid paling mutakhir.",
          "Akses dibatasi: Customer hanya berhak melihat timeline dari shipment kepunyaan akunnya."
        ]
      }
    ]
  },
  {
    id: 8,
    slideNumber: "08",
    tag: "UAS • FINAL PROJECT",
    title: "Fitur Wajib: ETA, Delay & Exceptions",
    subtitle: "Gunakan aturan deterministik yang dapat diuji; AI/ML tidak wajib.",
    category: "Core Features",
    sections: [
      {
        heading: "Kalkulasi ETA & Delay",
        icon: "Hourglass",
        items: [
          "Bandingkan Estimated Arrival Time (ETA terbaru) dengan Expected Arrival (jadwal awal perjanjian).",
          "Kalkulasi selisih waktu keterlambatan: Delay Hours = ETA - Expected Arrival.",
          "Klasifikasi Threshold Severity Keterlambatan:",
          "  • 0 s/d 6 Jam: LOW Delay (Toleransi operasional wajar)",
          "  • >6 s/d 24 Jam: MEDIUM Delay (Perlu eskalasi operator)",
          "  • >24 Jam: HIGH Delay (Kritikal, butuh notifikasi prioritas)",
          "Threshold dapat dikonfigurasikan atau disesuaikan dengan parameter skenario kelompok."
        ]
      },
      {
        heading: "Exception Management",
        icon: "AlertTriangle",
        items: [
          "Kategori Gangguan Standar: CUSTOMS_HOLD, WEATHER_DELAY, PORT_CONGESTION, DAMAGED, MISROUTED, DOCUMENTATION_ISSUE.",
          "Tingkat Keparahan (Severity): LOW, MEDIUM, CRITICAL.",
          "Status Penanganan: OPEN -> INVESTIGATING -> RESOLVED.",
          "Menyimpan timestamp deteksi masalah, estimasi dampak, dan waktu penyelesaian tiket."
        ]
      }
    ]
  },
  {
    id: 9,
    slideNumber: "09",
    tag: "UAS • FINAL PROJECT",
    title: "Fitur Wajib: Map & External API",
    subtitle: "Integrasi harus mempunyai kegunaan bisnis dan menangani kegagalan layanan.",
    category: "Core Features",
    sections: [
      {
        heading: "Interactive Map (Leaflet.js)",
        icon: "MapPin",
        items: [
          "Menggunakan Leaflet.js + OpenStreetMap (OSM) tile layer gratis.",
          "Marker visual untuk Origin (Asal), Destination (Tujuan), dan Tracking Waypoints rute.",
          "Garis polyline yang menghubungkan riwayat perjalanan rute pengiriman.",
          "Popup interaktif pada setiap marker yang memuat status, waktu, dan nama checkpoint.",
          "Mencantumkan atribusi OpenStreetMap secara etis sesuai lisensi tile provider."
        ]
      },
      {
        heading: "External API Integration",
        icon: "CloudRain",
        items: [
          "Minimal mengintegrasikan 1 layanan eksternal (Geocoding atau Weather API); 2 layanan disarankan (e.g. OpenWeatherMap / Nominatim).",
          "Request HTTP dilakukan di backend menggunakan Laravel HTTP Client (bukan direct fetch di frontend yang mengekspos API key).",
          "Penanganan Error Tangguh: Timeout, response gagal (5xx/4xx), atau data kosong dengan fallback UI anggun.",
          "Keamanan Kredensial: Simpan API Key di file .env, jangan pernah dicommit ke GitHub!",
          "Penting: Jangan mengklaim data cuaca sebagai prediksi AI delay mutlak tanpa korelasi bisnis terukur."
        ]
      }
    ]
  },
  {
    id: 10,
    slideNumber: "10",
    tag: "UAS • FINAL PROJECT",
    title: "Dashboard, Search & Notification",
    subtitle: "Dashboard harus berasal dari data database aktual, bukan angka statis mock.",
    category: "Core Features",
    sections: [
      {
        heading: "Dashboard Metrik Aktual",
        icon: "LayoutDashboard",
        items: [
          "Total Keseluruhan Shipment.",
          "Statistik Real-time: In Transit, Delivered, Delayed count.",
          "Total Open Exceptions yang memerlukan tindakan segera.",
          "Visualisasi Grafik Chart.js: Distribusi shipment berdasarkan status dan carrier.",
          "KPI Operasional: Delay Rate (%) dan On-time Delivery Rate."
        ]
      },
      {
        heading: "Pencarian, Filter & Paginations",
        icon: "Search",
        items: [
          "Pencarian cepat nomor resi / shipment number / referensi.",
          "Multi-filter dinamis: Status, Carrier, Kota Origin, Kota Tujuan.",
          "Filter rentang tanggal (date range) dan status keterlambatan (delayed / on-time).",
          "Sorting kolom dan server-side pagination untuk menangani volume data besar."
        ]
      },
      {
        heading: "Notifikasi & Audit Log",
        icon: "Bell",
        items: [
          "In-app notification minimal untuk perubahan status dan exception baru.",
          "Email notification sebagai fitur advanced nilai tambah.",
          "Audit Log mencatat riwayat perubahan data: Aktor (User), Aksi (Created/Updated/Deleted), Timestamp, dan Entity terkait."
        ]
      }
    ]
  },
  {
    id: 11,
    slideNumber: "11",
    tag: "UAS • FINAL PROJECT",
    title: "Data Model Minimum (ERD)",
    subtitle: "Mahasiswa wajib membuat ERD sendiri dan menjelaskan cardinality serta keputusan desain.",
    category: "Architecture & Data",
    tables: [
      { name: "users", purpose: "Akun login, kredensial ter-hash, dan penetapan role (admin/operator/customer)." },
      { name: "shipments", purpose: "Entitas kargo utama (resiko, berat, volume, status, expected dates, foreign keys)." },
      { name: "shipment_items", purpose: "Detail manifest muatan barang dalam 1 shipment (nama item, qty, berat, dimensi)." },
      { name: "carriers", purpose: "Data perusahaan penyedia jasa angkut logistik (nama, kontak, SLA, armada)." },
      { name: "locations", purpose: "Master data terminal, pelabuhan, gudang, koordinat lat/long origin dan destinasi." },
      { name: "tracking_events", purpose: "Catatan riwayat titik checkpoint perjalanan yang bersifat kronologis append-only." },
      { name: "shipment_exceptions", purpose: "Pencatatan kendala kargo (hold bea cukai, cuaca buruk, kerusakan) dan resolusinya." },
      { name: "notifications", purpose: "Antrean pemberitahuan kepada customer dan operator atas peristiwa krusial." },
      { name: "audit_logs", purpose: "Jejak audit forensik atas manipulasi data penting demi integritas dan transparansi." }
    ],
    notes: [
      "Wajib mendefinisikan Foreign Key dengan onDelete cascade atau restrict yang rasional.",
      "Berikan Unique Constraints pada shipment_number dan email user.",
      "Terapkan Database Indexes pada kolom yang sering difilter (status, customer_id, carrier_id).",
      "Gunakan Timestamps (created_at, updated_at) dan Soft Delete jika ada kebutuhan proteksi data kargo."
    ]
  },
  {
    id: 12,
    slideNumber: "12",
    tag: "UAS • FINAL PROJECT",
    title: "REST API: Endpoint Wajib",
    subtitle: "Gunakan JSON, status code yang sesuai, validation, authentication, authorization, pagination, dan error format konsisten.",
    category: "Architecture & Data",
    endpoints: [
      {
        group: "Authentication",
        items: [
          { method: "POST", path: "/api/register", desc: "Pendaftaran customer baru" },
          { method: "POST", path: "/api/login", desc: "Autentikasi kredensial dan generate Sanctum Token" },
          { method: "POST", path: "/api/logout", desc: "Revoke token sesi saat ini" },
          { method: "GET", path: "/api/user", desc: "Mendapatkan profil user yang sedang login" }
        ]
      },
      {
        group: "Shipments Management",
        items: [
          { method: "GET", path: "/api/shipments", desc: "Daftar shipment dengan filter, search & pagination" },
          { method: "POST", path: "/api/shipments", desc: "Membuat shipment baru (Operator/Admin)" },
          { method: "GET", path: "/api/shipments/{id}", desc: "Detail shipment, kargo items, dan current status" },
          { method: "PUT/PATCH", path: "/api/shipments/{id}", desc: "Update data shipment (dengan otorisasi role)" },
          { method: "DELETE", path: "/api/shipments/{id}", desc: "Hapus/soft delete shipment (Admin only)" },
          { method: "GET", path: "/api/shipments/{id}/tracking", desc: "Riwayat kronologis tracking events shipment" },
          { method: "POST", path: "/api/shipments/{id}/tracking", desc: "Menambahkan checkpoint tracking baru" }
        ]
      },
      {
        group: "Related Resources & Exceptions",
        items: [
          { method: "GET/POST", path: "/api/carriers", desc: "List & buat data master carrier logistik" },
          { method: "GET/POST", path: "/api/locations", desc: "List & buat titik lokasi/terminal" },
          { method: "GET", path: "/api/shipments/{id}/exceptions", desc: "Daftar exception yang dialami shipment ini" },
          { method: "POST", path: "/api/shipments/{id}/exceptions", desc: "Mencatat exception baru pada kargo" },
          { method: "PATCH", path: "/api/exceptions/{id}", desc: "Memperbarui status exception (INVESTIGATING / RESOLVED)" }
        ]
      }
    ]
  },
  {
    id: 13,
    slideNumber: "13",
    tag: "UAS • FINAL PROJECT",
    title: "API Contract & Quality Rules",
    subtitle: "Daftar endpoint saja belum cukup: API harus konsisten, aman, dan dapat diuji.",
    category: "Architecture & Data",
    sections: [
      {
        heading: "Request & Response Standard",
        icon: "FileCode",
        items: [
          "Format Response JSON konsisten: { success, message, data, meta }.",
          "HTTP Status Codes yang tepat: 200/201 (Success), 401 (Unauthenticated), 403 (Unauthorized), 404 (Not Found), 422 (Validation Error).",
          "Server-side pagination dan query parameter filtering.",
          "Error handling anggun di production tanpa membocorkan database stack trace ke user.",
          "Sertakan file Postman Collection JSON yang siap diexport dan diuji langsung."
        ]
      },
      {
        heading: "Authorization Rules pada API",
        icon: "ShieldAlert",
        items: [
          "Customer hanya dapat melihat kargo miliknya (return 403 jika mengakses ID orang lain).",
          "Operator hanya dapat mengubah shipment sesuai izin wewenangnya.",
          "Admin berhak mengakses seluruh konfigurasi master data.",
          "Otorisasi TIDAK BOLEH hanya menyembunyikan tombol UI; endpoint API wajib memverifikasi permission di controller / policy.",
          "Wajib diuji dengan automated test untuk skenario akses ilegal tanpa izin."
        ]
      }
    ]
  },
  {
    id: 14,
    slideNumber: "14",
    tag: "UAS • FINAL PROJECT",
    title: "Tech Stack yang Disarankan",
    subtitle: "Gunakan satu stack utama; framework frontend tambahan tidak diwajibkan.",
    category: "Architecture & Data",
    stacks: [
      {
        category: "Application & UI",
        tech: [
          { name: "PHP 8.3+", desc: "Bahasa backend utama modern" },
          { name: "Laravel 12+ / 11", desc: "Framework backend PHP standar industri kampus" },
          { name: "Blade Templates", desc: "Server-side templating engine yang clean" },
          { name: "Tailwind CSS", desc: "Utility-first CSS framework untuk UI modern dan responsif" },
          { name: "Vanilla JS + Fetch API", desc: "Interaktivitas peta & pemanggilan asynchronous tanpa bloating" }
        ]
      },
      {
        category: "Data & Integrations",
        tech: [
          { name: "MySQL 8+", desc: "RDBMS relasional dengan indexing dan foreign keys" },
          { name: "Eloquent ORM", desc: "Model relationship, migrations, dan seeder data sintetis" },
          { name: "Laravel REST API", desc: "Resource controller & JSON response formatting" },
          { name: "Laravel Sanctum", desc: "Token authentication untuk endpoint API" },
          { name: "Leaflet.js + OSM", desc: "Library pemetaan interaktif open source" },
          { name: "Chart.js", desc: "Visualisasi metrik dashboard dan tren keterlambatan" }
        ]
      },
      {
        category: "Engineering & Delivery",
        tech: [
          { name: "Git & GitHub", desc: "Version control dengan commit history yang bermakna" },
          { name: "PHPUnit / Pest", desc: "Automated feature dan unit testing" },
          { name: "Postman", desc: "Koleksi uji API yang terdokumentasi" },
          { name: "Cloud / VPS Deploy", desc: "Deployment aktif (e.g. Railway, Render, VPS, Vercel/Fly.io)" }
        ]
      }
    ]
  },
  {
    id: 15,
    slideNumber: "15",
    tag: "UAS • FINAL PROJECT",
    title: "Architecture Guideline",
    subtitle: "Pisahkan HTTP handling dari business logic; jangan menaruh seluruh logika di controller.",
    category: "Architecture & Data",
    flowDiagram: [
      { step: "Browser / Client", desc: "Mengirimkan HTTP request atau form submission" },
      { step: "Routes + Middleware", desc: "Routing, throttle limit, auth check, role permission verification" },
      { step: "Controllers", desc: "Menangani input HTTP, delegasi tugas, dan mereturn view / JSON" },
      { step: "Service Layer", desc: "Business logic inti (ShipmentService, TrackingService, EtaService)" },
      { step: "Models / Eloquent", desc: "Query builder, relasi, mutators, dan persistensi database MySQL" }
    ],
    services: [
      { name: "ShipmentService", task: "Memvalidasi siklus status lifecycle, alur booking, dan kalkulasi berat/volume kargo." },
      { name: "TrackingService", task: "Merekam checkpoint event historis, validasi urutan waktu, dan update current location." },
      { name: "EtaService", task: "Menghitung selisih jam ETA vs jadwal, mendeteksi delay severity secara deterministik." },
      { name: "ExceptionService", task: "Mencatat kendala pengiriman, eskalasi tiket, dan resolusi hambatan kargo." }
    ]
  },
  {
    id: 16,
    slideNumber: "16",
    tag: "UAS • FINAL PROJECT",
    title: "Security & Testing Requirements",
    subtitle: "Security bukan fitur tambahan; ini bagian dari acceptance criteria.",
    category: "Security & Testing",
    sections: [
      {
        heading: "Security Wajib (Security Requirements)",
        icon: "Lock",
        items: [
          "Password Hashing kuat menggunakan algoritma Bcrypt/Argon2.",
          "Authentication Middleware di semua private route & controller.",
          "Authorization di backend menggunakan Laravel Gate / Policy (bukan hanya menyembunyikan tombol UI).",
          "Form & Request Validation ketat untuk semua input data pengguna.",
          "CSRF protection pada web routes, XSS escaping, dan proteksi SQL Injection melalui Eloquent PDO binding.",
          "Mass-assignment protection dengan definisi $fillable yang aman pada setiap model.",
          "File .env dan kunci rahasia API eksternal WAJIB masuk .gitignore dan dilarang di-push ke GitHub!"
        ]
      },
      {
        heading: "Testing Wajib (Automated Testing Suite)",
        icon: "CheckCircle",
        items: [
          "Authentication Test: Uji skenario login valid, kredensial salah, dan akses route tertutup tanpa login.",
          "Shipment CRUD Test: Validasi pembuatan kargo, otorisasi akses customer lain, dan response code.",
          "Tracking Event & Lifecycle Test: Pengujian status transition dan penolakan status invalid.",
          "ETA / Delay Rule Test: Uji unit untuk memverifikasi akurasi perhitungan delay dan penentuan severity.",
          "Minimal menyertakan beberapa Feature & Unit Automated Tests.",
          "Instruksi lengkap cara menjalankan test (e.g. `php artisan test`) wajib tertulis di README."
        ]
      }
    ]
  },
  {
    id: 17,
    slideNumber: "17",
    tag: "UAS • FINAL PROJECT",
    title: "Milestone Pengerjaan Mandiri",
    subtitle: "P8–P15 merupakan milestone kerja mandiri; tidak ada materi kuliah/konsultasi setelah UTS.",
    category: "Timeline & Delivery",
    milestones: [
      { week: "P8", topic: "Planning & Setup", desc: "Requirement analysis, Use Case diagram, ERD design, arsitektur dasar, inisialisasi repo GitHub, dan setup Auth/Sanctum." },
      { week: "P9", topic: "Core Master Data", desc: "CRUD Shipment, Carrier, Location/Terminal, dan penetapan Role & Permission middleware (Admin/Operator/Customer)." },
      { week: "P10", topic: "Tracking & Lifecycle", desc: "Tracking events historis, visualisasi timeline kronologis, dan penguncian validasi alur status pengiriman." },
      { week: "P11", topic: "ETA, Exception & REST API", desc: "Kalkulasi deterministik ETA/delay, modul penanganan exception, dan standarisasi REST API endpoints." },
      { week: "P12", topic: "Map & External API", desc: "Integrasi peta Leaflet.js dengan rute polyline dan integrasi layanan Geocoding / Weather API dengan error handling." },
      { week: "P13", topic: "Dashboard & Notification", desc: "Dashboard ringkasan metrik aktual, grafik Chart.js, search/filter/pagination server-side, dan in-app notification." },
      { week: "P14", topic: "Security & Testing", desc: "Hardening keamanan (CSRF/XSS/Auth checks) dan penulisan automated test suite komprehensif." },
      { week: "P15", topic: "Final QA & Deployment", desc: "Cloud live deployment, penyusunan English README & API docs, final regression testing, dan persiapan live demo." }
    ],
    note: "Milestone adalah panduan manajemen proyek agar tidak menumpuk pekerjaan di akhir periode."
  },
  {
    id: 18,
    slideNumber: "18",
    tag: "UAS • FINAL PROJECT",
    title: "Deliverables UAS (Hasil yang Harus Diserahkan)",
    subtitle: "Serahkan artefak yang dapat diverifikasi, bukan hanya file source code.",
    category: "Timeline & Delivery",
    deliverables: [
      {
        category: "Product & Repository",
        icon: "GitBranch",
        items: [
          "Public GitHub Repository dengan commit history yang rapi dan mencerminkan proses pengerjaan bertahap.",
          "Live Deployed Application aktif di cloud yang dapat diakses publik beserta akun demo untuk testing (Admin, Operator, Customer).",
          "English README lengkap: Penjelasan masalah bisnis, fitur unggulan, arsitektur, panduan instalasi lokal, cara run test, dan deployment link.",
          "File .env.example dan database seeder dengan dummy data yang realistis dan konsisten.",
          "Tangkapan layar (screenshots) dan video demo singkat pengoperasian sistem (opsional namun sangat dianjurkan)."
        ]
      },
      {
        category: "Technical Documentation",
        icon: "FileText",
        items: [
          "Diagram ERD (Entity Relationship Diagram) resmi dan kamus data (data dictionary).",
          "Diagram arsitektur sistem (flow data dan pembagian service layer).",
          "Koleksi Postman (JSON export) atau dokumentasi API interaktif.",
          "Bukti eksekusi Automated Test Suite yang lulus 100%.",
          "Catatan batasan sistem (known limitations) dan rencana pengembangan masa depan (future works).",
          "Halaman / catatan atribusi jujur untuk semua pustaka eksternal dan template yang digunakan."
        ]
      }
    ]
  },
  {
    id: 19,
    slideNumber: "19",
    tag: "UAS • FINAL PROJECT",
    title: "UAS Presentation & Code Ownership Interview",
    subtitle: "Demo membuktikan aplikasi berjalan; interview membuktikan mahasiswa memahami implementasinya.",
    category: "Assessment",
    sections: [
      {
        heading: "Sesi Live Demo",
        icon: "Play",
        items: [
          "Jalankan skenario lifecycle shipment dari awal hingga akhir.",
          "Tambahkan checkpoint tracking event baru di depan dosen penilai.",
          "Tunjukkan pergerakan rute pada peta Leaflet dan timeline kronologis.",
          "Picu kondisi keterlambatan (delay) dan catat exception masalah kargo.",
          "Demonstrasikan pemanggilan REST API via Postman dan pantau pembaruan angka dashboard."
        ]
      },
      {
        heading: "Sesi Code Interview (Tanya Jawab Kode)",
        icon: "UserCheck",
        items: [
          "Dosen memilih file atau fungsi tertentu secara acak di dalam kode program.",
          "Mahasiswa wajib menjelaskan alur logika, query database, dan alasan pemilihan desain kode.",
          "Menjelaskan mekanisme otorisasi keamanan dan validasi request di backend.",
          "Tantangan live code modification ringan secara langsung di hadapan dosen."
        ]
      }
    ],
    sampleQuestions: [
      "Mengapa relasi antara Shipment dan TrackingEvent dimodelkan sebagai hasMany?",
      "Apa dampak keamanan jika validasi pada StoreTrackingRequest dihapus?",
      "Bagaimana kode Anda mencegah transisi status yang tidak valid dari CREATED langsung ke DELIVERED?",
      "Ubah delay threshold dari 24 jam menjadi 12 jam pada service Anda sekarang juga."
    ]
  },
  {
    id: 20,
    slideNumber: "20",
    tag: "UAS • FINAL PROJECT",
    title: "Anti-Copy-Paste Policy & Skenario Unik",
    subtitle: "Menggunakan library/framework diperbolehkan; menyerahkan kode yang tidak dipahami tidak diperbolehkan.",
    category: "Assessment",
    sections: [
      {
        heading: "Aturan Source Code",
        icon: "ShieldAlert",
        items: [
          "Semua kelompok wajib mencatat sumber kode, template, atau pustaka eksternal yang diadaptasi.",
          "Dilarang keras mengklaim repository orang lain atau template utuh sebagai karya buatan sendiri.",
          "Commit history GitHub harus menunjukkan kontribusi bertahap dari masing-masing anggota kelompok.",
          "Setiap anggota wajib memahami seluruh alur modul yang dikerjakannya maupun keterkaitannya.",
          "Penggunaan AI coding assistant diperbolehkan jika diizinkan kebijakan dosen, namun kode wajib diverifikasi, dipahami, dan dapat dijelaskan secara mendalam saat interview."
        ]
      },
      {
        heading: "Unique Group Scenario",
        icon: "Sliders",
        items: [
          "Setiap kelompok mahasiswa mendapatkan kombinasi parameter bisnis dan skenario unik dari dosen.",
          "Contoh variasi parameter: Delay threshold 12 jam, 18 jam, atau 24 jam.",
          "Variasi jalur pelayaran (route), nama carrier, tipe exception spesifik, dan dataset seed yang berbeda.",
          "Dosen penguji berhak memberikan modifikasi requirement dadakan saat sesi interview untuk menguji ketangkasan adaptasi kode.",
          "Penilaian individu dapat berbeda dari nilai kelompok berdasarkan penguasaan materi saat interview."
        ]
      }
    ]
  },
  {
    id: 21,
    slideNumber: "21",
    tag: "UAS • FINAL PROJECT",
    title: "Rubrik Penilaian UAS (100%)",
    subtitle: "Bobot dapat disesuaikan dengan RPS; rubrik ini menekankan kemampuan software engineering.",
    category: "Assessment",
    rubricItems: [
      { name: "Fungsionalitas & Business Rules", weight: 25, desc: "Keandalan lifecycle status, tracking kronologis, kalkulasi delay, exception handling, dan rules backend." },
      { name: "Database Design & Laravel Architecture", weight: 15, desc: "Kualitas relasi ERD, normalisasi, foreign keys, migrations/seeders, dan pemisahan Service Layer dari Controller." },
      { name: "REST API & External/Map Integration", weight: 15, desc: "Kelengkapan endpoint REST API, status code HTTP, Sanctum auth, integrasi Leaflet OSM, dan external weather/geocoding API." },
      { name: "Security & Authorization", weight: 10, desc: "Bcrypt hash, proteksi CSRF/XSS/SQLi, middleware otorisasi server-side per role, dan pencegahan mass-assignment." },
      { name: "Testing & Reliability", weight: 10, desc: "Automated test suite (Feature & Unit tests) yang mencakup auth, CRUD, lifecycle, dan skenario error handling." },
      { name: "UI/UX & Dashboard", weight: 8, desc: "Desain antarmuka bersih dan responsif berbasis Tailwind CSS, kemudahan navigasi, serta dashboard interaktif Chart.js." },
      { name: "Deployment & GitHub Workflow", weight: 7, desc: "Aplikasi live deployed di cloud, repo publik dengan commit history bertahap, dan bebas dari file rahasia (.env)." },
      { name: "Documentation in English", weight: 5, desc: "README komprehensif berbahasa Inggris profesional, dokumentasi API (Postman), ERD dictionary, dan arsitektur." },
      { name: "Code Ownership Interview", weight: 5, desc: "Kemampuan mahasiswa menjelaskan arsitektur kode secara mandiri dan ketangkasan saat modifikasi kode langsung." }
    ]
  },
  {
    id: 22,
    slideNumber: "22",
    tag: "UAS • FINAL PROJECT",
    title: "Acceptance Criteria: Minimum untuk Lulus",
    subtitle: "Gunakan checklist ini sebagai panduan kesiapan sebelum maju ujian akhir semester.",
    category: "Assessment",
    sections: [
      {
        heading: "Checklist Kriteria Aplikasi (Application)",
        icon: "CheckSquare",
        items: [
          "Semua user role (Admin, Operator, Customer) dan hak aksesnya berfungsi dengan benar di server.",
          "Shipment lifecycle dan pencatatan tracking event kronologis berjalan sesuai urutan bisnis.",
          "Aturan kalkulasi ETA dan penentuan severity keterlambatan (delay rule) menghasilkan data yang akurat.",
          "Peta Leaflet dan pemanggilan API eksternal menangani situasi timeout atau error secara anggun.",
          "Fitur pencarian, filter status/carrier, dan server-side pagination bekerja optimal.",
          "Dashboard menyajikan ringkasan statistik yang bersumber langsung dari database aktual."
        ]
      },
      {
        heading: "Checklist Kriteria Rekayasa (Engineering)",
        icon: "Cpu",
        items: [
          "Database migration dan seeder data sintetis dapat dieksekusi dengan mulus tanpa kendala.",
          "Automated tests lulus 100% dan dapat dijalankan dengan perintah sederhana.",
          "Seluruh endpoint REST API memiliki validasi request dan proteksi otorisasi yang ketat.",
          "Tidak ada API key, token rahasia, atau kredensial database yang bocor di repository GitHub.",
          "Aplikasi sudah berhasil di-deploy di cloud server publik dan dapat diakses kapan saja.",
          "Dokumentasi instalasi dan arsitektur cukup jelas sehingga developer lain dapat menjalankan proyek secara mandiri."
        ]
      }
    ]
  },
  {
    id: 23,
    slideNumber: "23",
    tag: "UAS • FINAL PROJECT",
    title: "Contoh Skenario Unik Per Kelompok",
    subtitle: "Dosen membagikan konfigurasi kelompok secara terpisah agar hasil karya mahasiswa tidak identik.",
    category: "Assessment",
    scenarios: [
      {
        group: "Group A",
        route: "Southeast Asia → Europe (e.g. Tanjung Priok ke Port of Rotterdam)",
        delayThreshold: "12 Jam",
        primaryException: "CUSTOMS_HOLD (Pemeriksaan dokumen kepabeanan dan karantina kargo)",
        targetKpi: "On-Time Delivery Rate (%)",
        color: "blue"
      },
      {
        group: "Group B",
        route: "Asia → North America (e.g. Shanghai / Singapore ke Port of Los Angeles)",
        delayThreshold: "18 Jam",
        primaryException: "WEATHER_DELAY (Badai laut di Pasifik dan gelombang tinggi ekstrem)",
        targetKpi: "Average Delay Duration (Jam)",
        color: "emerald"
      },
      {
        group: "Group C",
        route: "Southeast Asia → Australia (e.g. Tanjung Perak ke Port of Melbourne)",
        delayThreshold: "24 Jam",
        primaryException: "DOCUMENTATION_ISSUE (Ketidaksesuaian bill of lading dan sertifikat muatan)",
        targetKpi: "Exception Resolution Time (Jam)",
        color: "amber"
      }
    ],
    note: "Parameter di atas adalah contoh acuan; dosen dapat membagikan rute, ambang batas, dan target KPI berbeda untuk kelompok Anda."
  },
  {
    id: 24,
    slideNumber: "24",
    tag: "UAS • FINAL PROJECT",
    title: "Definition of Done (DoD)",
    subtitle: "CargoTrace dianggap selesai jika dapat dijalankan, diuji, dijelaskan, dan diakses secara online.",
    category: "Assessment",
    steps: [
      {
        phase: "Build",
        badge: "Tahap 1",
        color: "blue",
        items: [
          "Seluruh fitur mandatory berjalan tanpa kendala teknis.",
          "Struktur relasi database konsisten dan berintegritas.",
          "Semua aturan bisnis tervalidasi dengan ketat di sisi backend.",
          "Tampilan antarmuka responsif dan nyaman digunakan di desktop maupun mobile."
        ]
      },
      {
        phase: "Verify",
        badge: "Tahap 2",
        color: "purple",
        items: [
          "Seluruh skenario automated unit & feature tests lulus 100%.",
          "Pembatasan otorisasi antar role user terverifikasi aman.",
          "Endpoint REST API dapat diuji secara lancar via Postman.",
          "Audit keamanan memastikan tidak ada credential atau secrets yang ter-commit ke GitHub."
        ]
      },
      {
        phase: "Present",
        badge: "Tahap 3",
        color: "emerald",
        items: [
          "Aplikasi memiliki live deployment URL aktif dan stabil.",
          "Repository GitHub publik rapi dengan English README berstandar industri.",
          "Dokumentasi teknis, ERD, dan diagram arsitektur lengkap.",
          "Seluruh anggota kelompok siap dan percaya diri menjelaskan implementasi kode saat interview."
        ]
      }
    ]
  },
  {
    id: 25,
    slideNumber: "25",
    tag: "UAS • FINAL PROJECT",
    title: "Build it. Test it. Explain it.",
    subtitle: "Tujuan akhir bukan hanya aplikasi yang berjalan, tetapi bukti kemampuan software engineering yang dapat diperiksa recruiter.",
    category: "Closing",
    brand: "CargoTrace",
    pillars: [
      { title: "Laravel 12+", desc: "Arsitektur Service Layer yang bersih dan maintainable" },
      { title: "MySQL & Relasi", desc: "Data model kargo yang terstruktur dengan ERD kuat" },
      { title: "REST API & Sanctum", desc: "API standar industri siap integrasi multi-klien" },
      { title: "External Integration", desc: "Peta Leaflet OSM dan layanan cuaca/geocoding" },
      { title: "Automated Testing", desc: "Kualitas dan keandalan kode terverifikasi secara teruji" },
      { title: "Live Cloud Deploy", desc: "Portfolio nyata yang dapat dicoba langsung di browser" }
    ],
    motto: "WEB PROGRAMMING 2 • UAS FINAL PROJECT BRIEF 2026",
    conclusion: "Selamat berkarya dan bangun software engineering portfolio terbaik Anda!"
  }
];
