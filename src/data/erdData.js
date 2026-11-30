export const ERD_DATA = [
  {
    table: "users",
    color: "#6366f1",
    purpose: "Stores user accounts, authenticated credentials, company affiliations, and role-based permissions.",
    cardinality: "1 User can have many Shipments (as Customer) and many AuditLogs / TrackingEvents (as Actor).",
    fields: [
      { name: "id", type: "BIGINT UNSIGNED", key: "PK", notes: "Primary key auto-increment" },
      { name: "name", type: "VARCHAR(255)", key: "", notes: "Full user name" },
      { name: "email", type: "VARCHAR(255)", key: "UNIQUE", notes: "Unique login email address" },
      { name: "password", type: "VARCHAR(255)", key: "", notes: "Bcrypt hashed password" },
      { name: "role", type: "ENUM('admin', 'operator', 'customer')", key: "INDEX", notes: "System authorization role" },
      { name: "phone", type: "VARCHAR(50)", key: "", notes: "Phone/WhatsApp contact number" },
      { name: "company_name", type: "VARCHAR(255)", key: "", notes: "Customer corporate entity" },
      { name: "created_at / updated_at", type: "TIMESTAMP", key: "", notes: "Record audit timestamps" }
    ],
    relations: [
      { type: "hasMany", target: "shipments", foreignKey: "customer_id", desc: "Customer owns multiple consignments" },
      { type: "hasMany", target: "tracking_events", foreignKey: "created_by", desc: "Operator enters voyage checkpoints" },
      { type: "hasMany", target: "audit_logs", foreignKey: "user_id", desc: "User audit log trail" }
    ]
  },
  {
    table: "shipments",
    color: "#3b82f6",
    purpose: "Core cargo entity tracking voyage lifecycle status, routes, weight, scheduled arrival, and SLA compliance.",
    cardinality: "Each Shipment is owned by 1 Customer, hauled by 1 Carrier, originates from 1 Location, arrives at 1 Location, and contains many ShipmentItems, TrackingEvents, and Exceptions.",
    fields: [
      { name: "id", type: "BIGINT UNSIGNED", key: "PK", notes: "Primary key auto-increment" },
      { name: "shipment_number", type: "VARCHAR(50)", key: "UNIQUE", notes: "Unique consignment tracking code (e.g., TRC-2026-X892)" },
      { name: "customer_id", type: "BIGINT UNSIGNED", key: "FK -> users.id", notes: "Consignee/Customer account owner" },
      { name: "carrier_id", type: "BIGINT UNSIGNED", key: "FK -> carriers.id", notes: "Assigned shipping line or fleet" },
      { name: "origin_location_id", type: "BIGINT UNSIGNED", key: "FK -> locations.id", notes: "Origin port / loading terminal" },
      { name: "destination_location_id", type: "BIGINT UNSIGNED", key: "FK -> locations.id", notes: "Destination port / discharge terminal" },
      { name: "cargo_type", type: "VARCHAR(100)", key: "", notes: "Cargo classification (General / Perishable / Fragile / Hazard)" },
      { name: "total_weight_kg", type: "DECIMAL(10,2)", key: "", notes: "Gross consignment weight in kilograms" },
      { name: "total_volume_cbm", type: "DECIMAL(10,2)", key: "", notes: "Gross consignment volume in cubic meters" },
      { name: "status", type: "ENUM('CREATED','BOOKED','PICKED_UP','IN_TRANSIT','DELIVERED')", key: "INDEX", notes: "Current lifecycle state" },
      { name: "expected_departure", type: "DATETIME", key: "", notes: "Contracted departure timestamp" },
      { name: "expected_arrival", type: "DATETIME", key: "", notes: "Initial planned arrival timestamp" },
      { name: "estimated_arrival", type: "DATETIME", key: "", notes: "Dynamic estimated arrival timestamp (ETA)" },
      { name: "is_delayed", type: "BOOLEAN", key: "INDEX", notes: "Automated flag: TRUE if ETA > expected_arrival" },
      { name: "delay_hours", type: "INT", key: "", notes: "Calculated delay variance (0 if on-time)" },
      { name: "delay_severity", type: "ENUM('NONE','LOW','MEDIUM','HIGH')", key: "", notes: "Calculated delay impact level" },
      { name: "created_at / updated_at", type: "TIMESTAMP", key: "", notes: "Database record timestamps" }
    ],
    relations: [
      { type: "belongsTo", target: "users", foreignKey: "customer_id", desc: "Cargo consignee owner" },
      { type: "belongsTo", target: "carriers", foreignKey: "carrier_id", desc: "Contracted logistics carrier" },
      { type: "belongsTo", target: "locations (origin)", foreignKey: "origin_location_id", desc: "Port of loading" },
      { type: "belongsTo", target: "locations (dest)", foreignKey: "destination_location_id", desc: "Port of discharge" },
      { type: "hasMany", target: "shipment_items", foreignKey: "shipment_id", desc: "Manifest of containerized goods" },
      { type: "hasMany", target: "tracking_events", foreignKey: "shipment_id", desc: "Chronological journey checkpoints" },
      { type: "hasMany", target: "shipment_exceptions", foreignKey: "shipment_id", desc: "Operational disruption tickets" }
    ]
  },
  {
    table: "shipment_items",
    color: "#06b6d4",
    purpose: "Stores the detailed packing manifest of goods loaded within a specific consignment container.",
    cardinality: "Many items belong to 1 Shipment.",
    fields: [
      { name: "id", type: "BIGINT UNSIGNED", key: "PK", notes: "Primary key auto-increment" },
      { name: "shipment_id", type: "BIGINT UNSIGNED", key: "FK -> shipments.id", notes: "Reference to parent shipment" },
      { name: "item_name", type: "VARCHAR(255)", key: "", notes: "Commodity description / trade name" },
      { name: "quantity", type: "INT", key: "", notes: "Quantity / unit count" },
      { name: "weight_kg", type: "DECIMAL(8,2)", key: "", notes: "Item subtotal weight" },
      { name: "dimensions", type: "VARCHAR(100)", key: "", notes: "Dimensions (LxWxH cm)" },
      { name: "hs_code", type: "VARCHAR(50)", key: "", notes: "Harmonized System customs tariff code" }
    ],
    relations: [
      { type: "belongsTo", target: "shipments", foreignKey: "shipment_id", desc: "Parent cargo consignment" }
    ]
  },
  {
    table: "carriers",
    color: "#10b981",
    purpose: "Master data for maritime shipping lines, air cargo, and freight partner fleets.",
    cardinality: "1 Carrier can handle many Shipments.",
    fields: [
      { name: "id", type: "BIGINT UNSIGNED", key: "PK", notes: "Primary key auto-increment" },
      { name: "name", type: "VARCHAR(255)", key: "", notes: "Official corporate shipping line name" },
      { name: "code", type: "VARCHAR(20)", key: "UNIQUE", notes: "Carrier code (e.g., MAERSK, ANL, CMA-CGM)" },
      { name: "transport_mode", type: "ENUM('SEA','AIR','LAND','RAIL')", key: "", notes: "Primary freight transport mode" },
      { name: "contact_email", type: "VARCHAR(255)", key: "", notes: "Fleet operations liaison email" },
      { name: "is_active", type: "BOOLEAN", key: "", notes: "Active partnership status" }
    ],
    relations: [
      { type: "hasMany", target: "shipments", foreignKey: "carrier_id", desc: "Consignments assigned to carrier" }
    ]
  },
  {
    table: "locations",
    color: "#f59e0b",
    purpose: "Master geographical nodes for deepwater container ports, terminals, and transit hubs.",
    cardinality: "1 Location can serve as origin, destination, or waypoint for many Shipments.",
    fields: [
      { name: "id", type: "BIGINT UNSIGNED", key: "PK", notes: "Primary key auto-increment" },
      { name: "name", type: "VARCHAR(255)", key: "", notes: "Port or terminal name" },
      { name: "code", type: "VARCHAR(20)", key: "UNIQUE", notes: "UN/LOCODE standard code (e.g., IDSUB, AUMEL)" },
      { name: "country", type: "VARCHAR(100)", key: "", notes: "Sovereign jurisdiction" },
      { name: "latitude", type: "DECIMAL(10,7)", key: "", notes: "Latitude coordinate for Leaflet GIS" },
      { name: "longitude", type: "DECIMAL(10,7)", key: "", notes: "Longitude coordinate for Leaflet GIS" },
      { name: "timezone", type: "VARCHAR(50)", key: "", notes: "Standard local timezone (e.g., Australia/Melbourne)" }
    ],
    relations: [
      { type: "hasMany", target: "shipments (origin)", foreignKey: "origin_location_id", desc: "Port of departure" },
      { type: "hasMany", target: "shipments (dest)", foreignKey: "destination_location_id", desc: "Port of discharge" }
    ]
  },
  {
    table: "tracking_events",
    color: "#8b5cf6",
    purpose: "Append-only chronological audit ledger of maritime checkpoints, coastal transits, and port arrivals.",
    cardinality: "Many tracking events belong to 1 Shipment and are recorded by 1 Operator/Admin User.",
    fields: [
      { name: "id", type: "BIGINT UNSIGNED", key: "PK", notes: "Primary key auto-increment" },
      { name: "shipment_id", type: "BIGINT UNSIGNED", key: "FK -> shipments.id", notes: "Reference to tracked consignment" },
      { name: "status", type: "VARCHAR(50)", key: "", notes: "Milestone status event" },
      { name: "location_name", type: "VARCHAR(255)", key: "", notes: "Port, terminal, or maritime coordinates" },
      { name: "latitude", type: "DECIMAL(10,7)", key: "", notes: "GPS latitude coordinate at event time" },
      { name: "longitude", type: "DECIMAL(10,7)", key: "", notes: "GPS longitude coordinate at event time" },
      { name: "event_time", type: "DATETIME", key: "INDEX", notes: "Actual event timestamp (strictly chronological)" },
      { name: "description", type: "TEXT", key: "", notes: "Inspection remarks, marine pilot boarding, etc." },
      { name: "created_by", type: "BIGINT UNSIGNED", key: "FK -> users.id", notes: "Authorized operator who recorded event" }
    ],
    relations: [
      { type: "belongsTo", target: "shipments", foreignKey: "shipment_id", desc: "Associated cargo consignment" },
      { type: "belongsTo", target: "users", foreignKey: "created_by", desc: "Authorized operator actor" }
    ]
  },
  {
    table: "shipment_exceptions",
    color: "#ef4444",
    purpose: "Logs trade lane disruptions, biosecurity holds, adverse swells, or customs documentation issues.",
    cardinality: "Many exceptions attach to 1 Shipment.",
    fields: [
      { name: "id", type: "BIGINT UNSIGNED", key: "PK", notes: "Primary key auto-increment" },
      { name: "shipment_id", type: "BIGINT UNSIGNED", key: "FK -> shipments.id", notes: "Impacted cargo consignment" },
      { name: "exception_type", type: "ENUM('CUSTOMS_HOLD','WEATHER_DELAY','PORT_CONGESTION','DAMAGED','MISROUTED','DOCUMENTATION_ISSUE')", key: "INDEX", notes: "Operational incident category" },
      { name: "severity", type: "ENUM('LOW','MEDIUM','CRITICAL')", key: "", notes: "Disruption severity ranking" },
      { name: "status", type: "ENUM('OPEN','INVESTIGATING','RESOLVED')", key: "INDEX", notes: "Exception resolution lifecycle" },
      { name: "detected_at", type: "DATETIME", key: "", notes: "Timestamp when anomaly was detected" },
      { name: "resolved_at", type: "DATETIME", key: "", notes: "Timestamp when issue was formally cleared" },
      { name: "description", type: "TEXT", key: "", notes: "Incident narrative, DAFF hold, root cause, mitigation" }
    ],
    relations: [
      { type: "belongsTo", target: "shipments", foreignKey: "shipment_id", desc: "Impacted consignment" }
    ]
  },
  {
    table: "notifications",
    color: "#14b8a6",
    purpose: "Real-time in-app notifications and alerts dispatched to consignees upon voyage milestones or alerts.",
    cardinality: "Many notifications addressed to 1 User.",
    fields: [
      { name: "id", type: "BIGINT UNSIGNED", key: "PK", notes: "Primary key auto-increment" },
      { name: "user_id", type: "BIGINT UNSIGNED", key: "FK -> users.id", notes: "Recipient user ID" },
      { name: "title", type: "VARCHAR(255)", key: "", notes: "Alert notification headline" },
      { name: "message", type: "TEXT", key: "", notes: "Operational update or clearance notice" },
      { name: "type", type: "VARCHAR(50)", key: "", notes: "STATUS_CHANGE / DELAY_ALERT / EXCEPTION" },
      { name: "is_read", type: "BOOLEAN", key: "", notes: "Consignee acknowledgement flag" },
      { name: "created_at", type: "TIMESTAMP", key: "", notes: "Dispatch timestamp" }
    ],
    relations: [
      { type: "belongsTo", target: "users", foreignKey: "user_id", desc: "Alert recipient user" }
    ]
  },
  {
    table: "audit_logs",
    color: "#a855f7",
    purpose: "Immutable forensic audit trail recording every state change, status transition, and database mutation.",
    cardinality: "Records all actor activities across all entities in the platform.",
    fields: [
      { name: "id", type: "BIGINT UNSIGNED", key: "PK", notes: "Primary key auto-increment" },
      { name: "user_id", type: "BIGINT UNSIGNED", key: "FK -> users.id", notes: "Actor who triggered the transaction" },
      { name: "action", type: "VARCHAR(50)", key: "", notes: "CREATE / UPDATE / DELETE / STATUS_TRANSITION" },
      { name: "auditable_type", type: "VARCHAR(100)", key: "", notes: "Target Eloquent Model (e.g., App\\Models\\Shipment)" },
      { name: "auditable_id", type: "BIGINT UNSIGNED", key: "", notes: "Target record ID" },
      { name: "old_values", type: "JSON", key: "", notes: "Pre-mutation JSON state" },
      { name: "new_values", type: "JSON", key: "", notes: "Post-mutation JSON state" },
      { name: "ip_address", type: "VARCHAR(45)", key: "", notes: "Originating client IP address" },
      { name: "created_at", type: "TIMESTAMP", key: "INDEX", notes: "Immutable audit timestamp" }
    ],
    relations: [
      { type: "belongsTo", target: "users", foreignKey: "user_id", desc: "Actor executing mutation" }
    ]
  }
];
