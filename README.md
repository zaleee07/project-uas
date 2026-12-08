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
The public site remains on [GitHub Pages](https://zaleee07.github.io/project-uas/). Pushes to `main` deploy automatically through the `Deploy to GitHub Pages` workflow.

The web app is designed to open in mobile browsers, including Safari on iPhone and iPad. It is not a native App Store application.

### System Prerequisites
- **Node.js**: v20+ / v22+
- **Firebase project**: Firebase Authentication and Cloud Firestore (for database-backed deployment)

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

## 🗺️ Target Hosting Architecture

```mermaid
flowchart LR
    Client["Browser / iPhone / iPad Safari"] --> Pages["React + Vite on GitHub Pages"]
    Pages --> Auth["Firebase Authentication"]
    Pages --> Firestore["Cloud Firestore + Security Rules"]
    Pages --> Maps["Leaflet + OpenStreetMap"]
```

Create a Firebase project and configure its web-app settings before the hosted app can authenticate users or save shared data.

---

## 🗄️ Firebase Authentication & Cloud Firestore

The app uses Firebase Authentication for accounts and Firestore for shared data. Firestore is a document database: each shipment is one document, with its tracking events, exceptions, and billing details kept together under `appData`.

### Connect the app to Firebase

1. Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/) and add a Web app.
2. In **Authentication → Sign-in method**, enable **Email/Password**. Create a Cloud Firestore database.
3. In **Firestore Database → Rules**, publish the rules from [`database/firestore.rules`](database/firestore.rules). The rules keep customer shipments private and prevent users from changing their own role.
4. Copy `.env.example` to `.env.local` and fill in the six `VITE_FIREBASE_*` values from **Project settings → Your apps → SDK setup and configuration**.
5. For GitHub Pages, add those six values as repository **Settings → Secrets and variables → Actions** secrets with the same names, then deploy. For Vercel, add them under **Settings → Environment Variables** and redeploy.
6. In **Authentication → Settings → Authorized domains**, add the hostname used by the app (for GitHub Pages, `zaleee07.github.io`). This also allows password-reset links to return to the app.
7. New accounts can choose Customer, Operator, or Admin. Operator/Admin choices are saved as `requestedRole`; the account remains a Customer until an administrator approves it by changing `role` in Firestore. To bootstrap the first admin, copy the first account's UID from Firebase **Authentication → Users**, open `users/{uid}` in **Firestore Database → Data**, and change `role` from `customer` to `admin`.

The app creates four collections: `users`, `shipments`, `auditLogs`, and `notifications`. User documents are keyed by Firebase UID. Shipment documents include `customerUid` for access checks and an `appData` map for the complete shipment. Firestore rules are essential because the Firebase web configuration is used in the browser; never publish a Firebase Admin SDK private key.

The demo payment screen only saves a simulated payment status; it does not process a real payment. Firebase quotas still apply. Existing Supabase accounts and records are not automatically migrated or deleted; users must register again in Firebase, and the previous Supabase project remains untouched.

Without Firebase settings, the app stays in its clearly labelled local demo mode. Sample shipments are not automatically copied into Firestore; create records from an operator account after setup.

---

## 🔌 Prototype API Reference (Slides 12 & 13)

The endpoints below are documented examples used by the interactive prototype; they are not currently deployed API routes.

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
- Aplikasi pada repository ini adalah frontend React + Vite dengan integrasi Firebase Authentication dan Cloud Firestore yang diaktifkan melalui environment variables. Peta kapal dan pembayaran tetap simulasi.
- Aturan akses Firestore tersedia di [`database/firestore.rules`](database/firestore.rules). Project Firebase tetap harus dibuat dan dikonfigurasi oleh pemilik akun.
- Styling motion/responsive global ditambahkan di `src/index.css`. Animasi menghormati pengaturan `prefers-reduced-motion` pada perangkat pengguna.
