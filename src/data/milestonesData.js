export const MILESTONES = [
  {
    code: "P8",
    title: "Planning, Architecture & Repository Setup",
    duration: "Sprint 8",
    status: "done",
    tasks: [
      "Analyze functional requirements and core use cases for CargoTrace.",
      "Design 9-table normalized relational Entity Relationship Diagram (ERD).",
      "Establish Laravel Service Layer architecture and coding conventions.",
      "Initialize public GitHub repository with appropriate branch protection and .gitignore.",
      "Set up modern frontend stack (React 19, Tailwind CSS, Leaflet GIS) and Sanctum authentication."
    ]
  },
  {
    code: "P9",
    title: "Master Data, CRUD & Role-Based Access Control",
    duration: "Sprint 9",
    status: "done",
    tasks: [
      "Generate database migrations and Eloquent models: Users, Carriers, Locations, Shipments, Items.",
      "Implement multi-tenant role-based access control (Admin, Logistics Operator, Customer) via middleware.",
      "Develop consignment management forms and master port/carrier records.",
      "Enforce server-side FormRequest validation rules for robust data integrity."
    ]
  },
  {
    code: "P10",
    title: "Tracking Events & Lifecycle State Machine",
    duration: "Sprint 10",
    status: "done",
    tasks: [
      "Implement tracking_events table with strict chronological time validation.",
      "Establish valid status transitions (CREATED -> BOOKED -> PICKED_UP -> IN_TRANSIT -> DELIVERED).",
      "Encapsulate state machine invariants inside ShipmentService.",
      "Render interactive chronological voyage timeline on consignment details."
    ]
  },
  {
    code: "P11",
    title: "ETA Calculation, Exception Module & REST API",
    duration: "Sprint 11",
    status: "done",
    tasks: [
      "Develop EtaService to calculate dynamic arrival variance (Delay Hours = ETA - Expected).",
      "Implement deterministic delay severity classification (LOW, MEDIUM, HIGH) with 24h threshold.",
      "Build exception management desk: DOCUMENTATION_ISSUE, DAFF holds (OPEN -> INVESTIGATING -> RESOLVED).",
      "Expose 14+ standardized RESTful API endpoints with Sanctum authentication."
    ]
  },
  {
    code: "P12",
    title: "Interactive GIS Map & Animated Vessel Telemetry",
    duration: "Sprint 12",
    status: "done",
    tasks: [
      "Integrate Leaflet.js with high-contrast cartography tiles.",
      "Render dynamic vessel radar along the Surabaya ➔ Benoa ➔ Fremantle ➔ Melbourne corridor.",
      "Add interactive playback controls: speed multipliers (1x, 2x, 4x), scrub slider, and telemetry readouts.",
      "Implement resilient API client integration with timeout handling and fallback mock data.",
      "Ensure API credentials are strictly isolated via environment configurations."
    ]
  },
  {
    code: "P13",
    title: "Tailored Role Dashboards & Multi-Currency Engine",
    duration: "Sprint 13",
    status: "done",
    tasks: [
      "Build distinct dashboards for Administrator, Logistics Operator, and Consignee Customer.",
      "Implement live multi-currency switcher for Group C jurisdictions (AUD, IDR, SGD, USD).",
      "Integrate Chart.js analytics for transit status breakdowns and fleet metrics.",
      "Real-time consignment search, multi-filter attributes, and notification dispatch.",
      "Maintain immutable audit_logs tracking critical administrative and operational mutations."
    ]
  },
  {
    code: "P14",
    title: "Security Hardening & Automated Testing Suite",
    duration: "Sprint 14",
    status: "done",
    tasks: [
      "Conduct security review: CSRF protection, XSS output encoding, and PDO SQL injection prevention.",
      "Enforce server-side authorization policies: Customers are strictly isolated to own consignments (403).",
      "Write automated feature tests: Authentication, Consignment CRUD, Status Transitions, and Delay calculation.",
      "Verify 100% test pass rate with green test execution."
    ]
  },
  {
    code: "P15",
    title: "Cloud Deployment, Documentation & Oral Defense",
    duration: "Sprint 15",
    status: "done",
    tasks: [
      "Deploy live cloud application accessible to evaluators and recruiters.",
      "Provide synthetic seeders and preconfigured demo accounts (Admin, Operator, Customer).",
      "Produce comprehensive English technical README and API Postman collection.",
      "Conduct code ownership interview simulations to ensure oral defense readiness."
    ]
  }
];

export const ACCEPTANCE_CRITERIA = {
  application: [
    { id: "app-1", label: "All roles (Admin, Operator, Customer) enforce strict server-side permissions.", category: "Security & Roles" },
    { id: "app-2", label: "Shipment lifecycle and chronological tracking checkpoints validate finite state progression.", category: "Core Features" },
    { id: "app-3", label: "Deterministic ETA/delay rules calculate exact variance hours and severity levels.", category: "Business Rules" },
    { id: "app-4", label: "Leaflet GIS maps and external APIs handle timeouts, errors, and animations smoothly.", category: "Integrations" },
    { id: "app-5", label: "Consignment search, multi-currency conversions, and role filtering operate seamlessly.", category: "Data & UI" },
    { id: "app-6", label: "Tailored dashboards present live operational metrics and real-time telemetry.", category: "Dashboard" }
  ],
  engineering: [
    { id: "eng-1", label: "Database migrations and synthetic seeders execute without errors (`php artisan migrate --seed`).", category: "Database" },
    { id: "eng-2", label: "Automated test suites (Feature & Unit) pass with 100% success rate (`php artisan test`).", category: "Quality" },
    { id: "eng-3", label: "All REST API endpoints adhere to standardized JSON formats and Sanctum authentication.", category: "API" },
    { id: "eng-4", label: "Zero secrets, credentials, or `.env` files committed to Git repository.", category: "Security" },
    { id: "eng-5", label: "Live cloud deployment is publicly accessible for evaluation.", category: "Deployment" },
    { id: "eng-6", label: "Comprehensive English technical README provides clear setup and verification guides.", category: "Documentation" }
  ]
};

export const DEFINITION_OF_DONE = [
  {
    stage: "Build",
    color: "from-blue-500 to-indigo-600",
    badge: "Phase 1",
    desc: "Robust architecture, relational schema, and domain business logic foundation",
    checks: [
      "All mandatory logistics features fully implemented.",
      "Relational schema normalized with foreign key constraints and indexes.",
      "All business rules enforced server-side within the Service Layer.",
      "Modern, responsive, eye-catching UI across desktop and mobile screens."
    ]
  },
  {
    stage: "Verify",
    color: "from-purple-500 to-pink-600",
    badge: "Phase 2",
    desc: "Validation of reliability, security, and contract compliance",
    checks: [
      "Automated test suite passes with 100% green status.",
      "Role-based access control and multi-tenant customer isolation verified.",
      "RESTful API collection validated with Postman test runner.",
      "Security audit confirms zero secrets or sensitive keys in repository."
    ]
  },
  {
    stage: "Present",
    color: "from-emerald-500 to-teal-600",
    badge: "Phase 3",
    desc: "Portfolio delivery, live cloud accessibility, and oral defense readiness",
    checks: [
      "Live deployment online with instant demo credentials.",
      "Clean GitHub repository with comprehensive English documentation.",
      "Full architectural diagrams, ERD dictionary, and API specs available.",
      "All team members prepared to demonstrate code ownership and defend design choices."
    ]
  }
];

export const INTERVIEW_QUESTIONS = [
  {
    id: 1,
    question: "Why is the relationship between Shipment and TrackingEvent modeled as hasMany?",
    answer: "Because a single cargo shipment traverses multiple geographical checkpoints (tracking events) throughout its journey. Each event records a distinct timestamp, GPS coordinate, and status milestone. With a 1:N (hasMany) relationship, we maintain an immutable, append-only chronological ledger without overwriting prior checkpoint telemetry.",
    codeSnippet: `// In app/Models/Shipment.php
public function trackingEvents(): HasMany
{
    return $this->hasMany(TrackingEvent::class)->orderBy('event_time', 'asc');
}`
  },
  {
    id: 2,
    question: "What are the security and integrity risks if validation on StoreTrackingRequest is omitted?",
    answer: "Without strict validation, clients could submit corrupting payloads: event timestamps in the future or preceding earlier milestones, invalid GPS coordinates outside [-90, 90] latitude or [-180, 180] longitude, or non-existent foreign key references, causing unhandled 500 exceptions, broken GIS maps, and unreliable audit trails.",
    codeSnippet: `// In app/Http/Requests/StoreTrackingRequest.php
public function rules(): array
{
    return [
        'event_time' => ['required', 'date', 'before_or_equal:now'],
        'latitude' => ['nullable', 'numeric', 'between:-90,90'],
        'longitude' => ['nullable', 'numeric', 'between:-180,180'],
        'status' => ['required', Rule::in(['PICKED_UP', 'IN_TRANSIT', 'DELIVERED'])]
    ];
}`
  },
  {
    id: 3,
    question: "How does your architecture prevent invalid status transitions (e.g., from CREATED directly to DELIVERED)?",
    answer: "We implement a Finite State Machine within ShipmentService using an allowed transitions matrix. Before mutating state, the service verifies whether the requested target status is a valid successor. If an illegal transition is attempted, an InvalidStatusTransitionException is raised, returning HTTP 422 Unprocessable Content.",
    codeSnippet: `// In app/Services/ShipmentService.php
private array $validTransitions = [
    'CREATED'   => ['BOOKED'],
    'BOOKED'    => ['PICKED_UP'],
    'PICKED_UP' => ['IN_TRANSIT'],
    'IN_TRANSIT'=> ['DELIVERED'],
    'DELIVERED' => [] // Terminal state, locked permanently
];

public function transitionStatus(Shipment $shipment, string $nextStatus): void
{
    $allowed = $this->validTransitions[$shipment->status] ?? [];
    if (!in_array($nextStatus, $allowed)) {
        throw new InvalidStatusTransitionException("Cannot transition from {$shipment->status} to {$nextStatus}");
    }
    $shipment->update(['status' => $nextStatus]);
}`
  },
  {
    id: 4,
    question: "If an evaluator requests modifying the Group C delay threshold from 24 hours to 12 hours during the live defense, how do you perform it?",
    answer: "Because our system adheres to clean architecture principles, business thresholds are never hardcoded across controllers. Instead, the threshold is centralized in config/cargotrace.php and injected into EtaService. We simply update the configuration value or environment variable DELAY_THRESHOLD_HOURS=12, dynamically altering the delay calculation without touching core business logic.",
    codeSnippet: `// In config/cargotrace.php
'delay_threshold_hours' => env('DELAY_THRESHOLD_HOURS', 24),

// In app/Services/EtaService.php
public function evaluateDelay(Carbon $expected, Carbon $estimated): array
{
    $delayHours = max(0, $expected->diffInHours($estimated, false));
    $threshold = config('cargotrace.delay_threshold_hours', 24);
    
    $severity = match(true) {
        $delayHours == 0 => 'NONE',
        $delayHours <= 6 => 'LOW',
        $delayHours <= $threshold => 'MEDIUM',
        default => 'HIGH'
    };
    return ['is_delayed' => $delayHours > 0, 'delay_hours' => $delayHours, 'severity' => $severity];
}`
  }
];

export const UNIQUE_GROUP_SCENARIOS = [
  {
    groupId: "group-c",
    name: "Group C: Primary Corridor",
    badge: "Southeast Asia ➔ Australia Maritime Trade Lane",
    route: "Surabaya (IDSUB) / Jakarta / Singapore ➔ Fremantle / Melbourne (AUMEL)",
    origin: { name: "Port of Tanjung Perak, Surabaya", coords: [-7.1994, 112.7303] },
    destination: { name: "Port of Melbourne (Swanson Dock)", coords: [-37.8497, 144.9125] },
    waypoints: [
      { name: "Port of Benoa Bunkering Point, Bali", coords: [-8.7492, 115.2166], status: "IN_TRANSIT" },
      { name: "Fremantle Port Approach, Western Australia", coords: [-32.0538, 115.7428], status: "IN_TRANSIT" },
      { name: "Bass Strait Maritime Corridor, Victoria", coords: [-39.1500, 144.9000], status: "IN_TRANSIT" }
    ],
    delayThreshold: 24,
    primaryException: "DOCUMENTATION_ISSUE (Australian DAFF Biosecurity & AFAS timber fumigation verification)",
    targetKpi: "Exception Resolution Time (< 8.0 Hours)",
    carrier: "ANL Container Line (CMA CGM Group) / MV Ever Given",
    color: "#06b6d4",
    currencies: ["AUD", "IDR", "SGD", "USD"],
    description: "Deep-sea container transit connecting Southeast Asian export manufacturing to Australian ports, regulated by stringent Australian Department of Agriculture, Fisheries and Forestry (DAFF) biosecurity protocols."
  }
];
