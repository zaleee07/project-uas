export const RUBRIC_ITEMS = [
  {
    id: "func",
    title: "Core Functionality & Business Logic",
    weight: 25,
    category: "Core Engineering",
    description: "Strict status lifecycle validation (CREATED->BOOKED->PICKED_UP->IN_TRANSIT->DELIVERED), chronological timeline ledger, deterministic ETA delay calculation, and exception resolution.",
    criteria: [
      "Status transitions adhere to Finite State Machine rules; terminal DELIVERED state is strictly locked.",
      "Tracking events are append-only with chronological time validation.",
      "Deterministic delay calculation (ETA vs Expected Arrival) with calibrated severity thresholds (LOW/MED/HIGH).",
      "Exception management resolves tickets through OPEN -> INVESTIGATING -> RESOLVED cycles."
    ]
  },
  {
    id: "db_arch",
    title: "Database Relational Design & Clean Architecture",
    weight: 15,
    category: "Architecture",
    description: "Rigorous 9-table ERD relational schema, normalization, foreign key cascading constraints, automated migrations, seeders, and separation of Service Layer from Controllers.",
    criteria: [
      "9 relational tables properly normalized with Eloquent relationship bindings.",
      "Thin controllers delegating domain business logic to dedicated Service Layer classes.",
      "Database seeders generating realistic, consistent synthetic voyage datasets."
    ]
  },
  {
    id: "api_map",
    title: "RESTful API Standards & GIS Map Integration",
    weight: 15,
    category: "Integrations",
    description: "14+ standardized REST API endpoints, precise HTTP status codes, Sanctum tokens, animated Leaflet OpenStreetMap route polylines, and resilient external API integrations.",
    criteria: [
      "Uniform JSON envelope: { success, message, data, meta } and accurate HTTP response codes (200, 201, 401, 403, 404, 422).",
      "Leaflet.js interactive vessel markers, animated navigation telemetry, and reactive popups.",
      "Resilient HTTP client integrations with timeouts, retries, and fallback handling."
    ]
  },
  {
    id: "security",
    title: "Security, RBAC & Data Isolation",
    weight: 10,
    category: "Security",
    description: "Bcrypt password hashing, auth middleware, server-side authorization policies (not cosmetic UI hiding), CSRF protection, SQL injection prevention via PDO, and clean git secrets hygiene.",
    criteria: [
      "Multi-tenant customer data isolation strictly returning 403 Forbidden on unauthorized resource access.",
      "Role-based access control (Admin, Logistics Operator, Consignee Customer).",
      "No secrets, environment keys, or credentials committed to repository."
    ]
  },
  {
    id: "testing",
    title: "Automated Testing & Reliability",
    weight: 10,
    category: "Quality Assurance",
    description: "Comprehensive automated test suite (Feature & Unit tests) verifying authentication, CRUD operations, status state transitions, ETA calculations, and authorization rules.",
    criteria: [
      "Automated tests cover both positive happy paths and negative edge cases (e.g., invalid logins, unauthorized mutations).",
      "All test suites passing green with clear execution instructions documented in the README.",
      "Unit tests strictly verify business logic invariants and boundary rules."
    ]
  },
  {
    id: "ui_ux",
    title: "UI/UX, Role Dashboards & Multi-Currency",
    weight: 8,
    category: "User Experience",
    description: "Modern eye-catching logistics SaaS user experience, distinct role dashboards, live vessel radar, multi-currency conversions (AUD, IDR, SGD, USD), and responsive layout.",
    criteria: [
      "Distinct tailored dashboards for Administrator, Logistics Operator, and Consignee Customer.",
      "Live currency switching reflecting regional Group C trade corridor billing.",
      "Fast responsive search, status filtering, and intuitive status progression controls."
    ]
  },
  {
    id: "deploy_git",
    title: "Cloud Deployment & Git Workflow",
    weight: 7,
    category: "DevOps & Delivery",
    description: "Public live cloud deployment accessible to evaluators, structured GitHub commit history demonstrating incremental team collaboration over project milestones.",
    criteria: [
      "Live deployment URL accessible with working credentials for instant evaluation.",
      "Meaningful commit history reflecting iterative sprint progression.",
      "Strict exclusion of build artifacts, node_modules, and secrets."
    ]
  },
  {
    id: "docs",
    title: "English Technical Documentation",
    weight: 5,
    category: "Communication",
    description: "Professional industry-standard English README detailing architecture, ERD data dictionary, Postman API collections, and step-by-step setup instructions.",
    criteria: [
      "Structured README covering problem statement, architecture, setup guide, testing, and cloud deployment.",
      "Exportable Postman collection JSON for automated API evaluation.",
      "Proper attribution and references to engineering standards."
    ]
  },
  {
    id: "interview",
    title: "Code Ownership & Technical Defense",
    weight: 5,
    category: "Mastery",
    description: "Ability to explain design patterns, database relations, and security layers confidently, plus readiness to perform live code modifications during defense.",
    criteria: [
      "Articulate architectural rationale behind Service Layer separation and database design.",
      "Explain security implications of validation and authorization policies.",
      "Execute on-the-spot logic threshold modifications calmly and accurately."
    ]
  }
];
