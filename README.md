# CargoTrace — Global Shipment Visibility & Tracking Platform
> **Web Programming 2 • UAS Final Project Brief & Interactive System Portal**  
> *"Build a software portfolio project — not just a CRUD website."*

---

## 📌 Executive Summary
**CargoTrace** is an enterprise-grade shipment visibility and international tracking platform designed for logistics carriers, fleet operators, and global import/export customers. 

This repository and web platform faithfully encapsulate **100% of all 25 slides** from the **WEB PROGRAMMING 2 (UAS)** curriculum, providing both:
1. **An Interactive Presentation & Documentation Portal** (Slide 01 to 25 with real-time search, category filtering, and speaker notes).
2. **A Live Functional Prototype Sandbox** demonstrating:
   - Interactive global route mapping with **Leaflet.js + OpenStreetMap**.
   - **Finite State Machine (FSM)** shipment lifecycle validation (`CREATED` ➔ `BOOKED` ➔ `PICKED_UP` ➔ `IN_TRANSIT` ➔ `DELIVERED`).
   - Append-only chronological tracking timeline.
   - Deterministic **ETA & Delay Severity Calculator** (LOW 0-6h, MEDIUM >6-24h, HIGH >24h).
   - Operational **Exception Management** (`CUSTOMS_HOLD`, `WEATHER_DELAY`, `PORT_CONGESTION`, etc.).
   - Interactive **9-Table Relational ERD Explorer** with foreign keys, cardinality, and Laravel migration generators.
   - Interactive **RESTful API Playground** with 14+ endpoints, Sanctum auth, status codes, and Postman Collection exporter.
   - Interactive **100% UAS Assessment Rubric Calculator** with weighted scoring and letter grade projection.
   - **Milestones P8–P15 Roadmap** & persistent **Acceptance Criteria Checklist**.
   - **Code Ownership Oral Defense & Interview Simulator** with code solutions.

---

## 🚀 Live Demo & Local Setup

### Public Hosting
The frontend is configured for GitHub Pages at [https://zaleee07.github.io/project-uas/](https://zaleee07.github.io/project-uas/). Pushes to `main` deploy automatically through the `Deploy to GitHub Pages` workflow.

### System Prerequisites
- **Node.js**: v18.0+ or v20+ / v22+
- **PHP**: 8.2+ or 8.3+
- **Composer & MySQL**: 8.0+ (for backend deployment)

### Running the Web Platform
```bash
# 1. Clone or navigate to the project directory
cd cargotrace-uas-web

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Access the web platform in your browser:
# http://localhost:5173
```

### Production Build
```bash
npm run build
npm run preview
```

---

## 🗺️ System Architecture & Business Logic (Slides 14 & 15)

```mermaid
flowchart LR
    Client["Browser / Mobile Client / Postman"] --> Middleware["Routes + Middleware (Sanctum Auth & RBAC)"]
    Middleware --> Controllers["Controllers (HTTP Handling)"]
    Controllers --> ServiceLayer["Service Layer (Business Logic)"]
    ServiceLayer --> Services["ShipmentService<br/>TrackingService<br/>EtaService<br/>ExceptionService"]
    Services --> Eloquent["Models / Eloquent ORM"]
    Eloquent --> Database[("MySQL 8.0 Relational DB")]
    Services --> ExternalAPIs["External APIs (Leaflet OSM / Weather HTTP Client)"]
```

---

## 🗄️ Relational Database Schema — 9 Tables (Slide 11)

| Table | Purpose | Primary / Foreign Keys | Cardinality |
| :--- | :--- | :--- | :--- |
| `users` | User credentials, roles (`admin`, `operator`, `customer`) | PK: `id`, Unique: `email` | 1:N to `shipments`, `tracking_events`, `audit_logs` |
| `shipments` | Primary cargo transaction records | PK: `id`, FK: `customer_id`, `carrier_id`, `origin_id`, `dest_id` | BelongsTo Customer, Carrier, Origin/Dest Locations |
| `shipment_items` | Manifest item details (weight, dimensions, HS codes) | PK: `id`, FK: `shipment_id` | N:1 to `shipments` |
| `carriers` | Logistics freight partners (Maersk, CMA CGM, Evergreen) | PK: `id`, Unique: `code` | 1:N to `shipments` |
| `locations` | Origin/Destination ports, coordinates & UN/LOCODE | PK: `id`, Unique: `code` | 1:N to `shipments` (origin & dest) |
| `tracking_events` | Append-only chronological voyage checkpoints | PK: `id`, FK: `shipment_id`, `created_by` | N:1 to `shipments` |
| `shipment_exceptions` | Cargo disruptions (Customs, Weather, Damage) | PK: `id`, FK: `shipment_id` | N:1 to `shipments` |
| `notifications` | In-app alerts triggered on status/exception changes | PK: `id`, FK: `user_id` | N:1 to `users` |
| `audit_logs` | Forensic audit trail of system modifications | PK: `id`, FK: `user_id` | N:1 to `users` |

---

## 🔌 RESTful API Endpoints (Slides 12 & 13)

### Authentication
- `POST /api/register` — Register new customer account
- `POST /api/login` — Authenticate & generate Sanctum token
- `POST /api/logout` — Revoke active token
- `GET /api/user` — Fetch authenticated profile

### Shipments
- `GET /api/shipments` — Paginated list with multi-filters
- `POST /api/shipments` — Create new cargo record (Admin/Operator)
- `GET /api/shipments/{id}` — Full shipment details & manifest
- `PUT/PATCH /api/shipments/{id}` — Status transition / updates
- `DELETE /api/shipments/{id}` — Safe soft-delete
- `GET /api/shipments/{id}/tracking` — Chronological tracking timeline
- `POST /api/shipments/{id}/tracking` — Append new checkpoint event

### Related Master Data & Exceptions
- `GET/POST /api/carriers` — Manage freight carrier partners
- `GET/POST /api/locations` — Manage terminal/port master locations
- `GET /api/shipments/{id}/exceptions` — List disruptions for cargo
- `POST /api/shipments/{id}/exceptions` — Log new exception & flag delay
- `PATCH /api/exceptions/{id}` — Update exception resolution status

---

## 📊 Evaluation Rubric (100% Breakdown — Slide 21)

1. **Fungsionalitas & Business Rules**: **25%**
2. **Database Design & Laravel Architecture**: **15%**
3. **REST API & External/Map Integration**: **15%**
4. **Security & Authorization**: **10%**
5. **Testing & Reliability**: **10%**
6. **UI/UX & Dashboard**: **8%**
7. **Deployment & GitHub Workflow**: **7%**
8. **Documentation in English**: **5%**
9. **Code Ownership Interview**: **5%**

---

## 🛡️ License & Academic Attribution
Created for **Web Programming 2 (UAS Final Project)**. Built using Laravel architecture principles, Tailwind CSS, Leaflet.js, and Chart.js.


---

## Developer Notes & UAS Code Guide

- Baca [`docs/PANDUAN_PENJELASAN_KODE_UAS.md`](docs/PANDUAN_PENJELASAN_KODE_UAS.md) untuk penjelasan file, alur React, fungsi bisnis, batasan simulasi, dan urutan demo UAS.
- ZIP source bersih tidak menyertakan `node_modules` atau `dist`. Setelah ekstrak di Windows, jalankan `npm install`, lalu `npm run dev`.
- Aplikasi pada repository ini adalah frontend React + Vite. Data shipment contoh dan sebagian aksi operasional disimulasikan di state frontend. Backend Laravel/API dan database MySQL belum disertakan di folder ini.
- Styling motion/responsive global ditambahkan di `src/index.css`. Animasi menghormati pengaturan `prefers-reduced-motion` pada perangkat pengguna.
