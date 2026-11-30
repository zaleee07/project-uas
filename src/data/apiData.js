export const API_ENDPOINTS = [
  {
    group: "Authentication",
    badge: "Public & Sanctum",
    items: [
      {
        id: "auth-register",
        method: "POST",
        path: "/api/register",
        title: "Register New Customer",
        auth: "None",
        desc: "Registers a new customer account within the platform and issues an initial API bearer token.",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        requestBody: {
          name: "Budi Santoso",
          email: "budi@agromakmur.co.id",
          password: "password123",
          password_confirmation: "password123",
          company_name: "PT Agromakmur Sentosa",
          phone: "+6281234567890"
        },
        responseCode: 201,
        responseBody: {
          success: true,
          message: "User successfully registered",
          data: {
            user: {
              id: 14,
              name: "Budi Santoso",
              email: "budi@agromakmur.co.id",
              role: "customer",
              company_name: "PT Agromakmur Sentosa"
            },
            token: "14|aB987xyzSanctumTokenSecure..."
          }
        }
      },
      {
        id: "auth-login",
        method: "POST",
        path: "/api/login",
        title: "Authenticate User",
        auth: "None",
        desc: "Validates email and password credentials, returning a Sanctum Bearer Token.",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        requestBody: {
          email: "operator@cargotrace.com",
          password: "secret_password"
        },
        responseCode: 200,
        responseBody: {
          success: true,
          message: "Login successful",
          data: {
            token: "1|7bC901SanctumTokenForCargoTrace...",
            user: {
              id: 3,
              name: "Rian Logistics Operator",
              email: "operator@cargotrace.com",
              role: "operator"
            }
          }
        }
      },
      {
        id: "auth-logout",
        method: "POST",
        path: "/api/logout",
        title: "Revoke Current Token",
        auth: "Bearer Token",
        desc: "Invalidates and revokes the active Sanctum session token.",
        headers: { "Authorization": "Bearer 1|7bC901SanctumToken...", "Accept": "application/json" },
        requestBody: {},
        responseCode: 200,
        responseBody: {
          success: true,
          message: "Successfully logged out and token revoked"
        }
      },
      {
        id: "auth-user",
        method: "GET",
        path: "/api/user",
        title: "Get Authenticated Profile",
        auth: "Bearer Token",
        desc: "Retrieves authenticated profile information and associated RBAC role.",
        headers: { "Authorization": "Bearer 1|7bC901SanctumToken...", "Accept": "application/json" },
        requestBody: null,
        responseCode: 200,
        responseBody: {
          success: true,
          data: {
            id: 3,
            name: "Rian Logistics Operator",
            email: "operator@cargotrace.com",
            role: "operator",
            company_name: "CargoTrace Operations Hub"
          }
        }
      }
    ]
  },
  {
    group: "Shipments Management",
    badge: "Core Logistics",
    items: [
      {
        id: "shipment-list",
        method: "GET",
        path: "/api/shipments",
        title: "List Shipments (Paginated & Filtered)",
        auth: "Bearer Token",
        desc: "Retrieves list of shipments with filters (status, carrier, date range, pagination). Customers are isolated to their own records.",
        headers: { "Authorization": "Bearer Token", "Accept": "application/json" },
        queryParams: "?status=IN_TRANSIT&carrier_id=2&page=1&per_page=15",
        requestBody: null,
        responseCode: 200,
        responseBody: {
          success: true,
          data: [
            {
              id: 101,
              shipment_number: "TRC-2026-P771",
              cargo_type: "Processed Teak Timber & Furniture",
              status: "IN_TRANSIT",
              origin: { id: 1, name: "Port of Tanjung Perak, Surabaya", code: "IDSUB" },
              destination: { id: 4, name: "Port of Melbourne (Swanson Dock)", code: "AUMEL" },
              carrier: { id: 2, name: "ANL Container Line", code: "ANL" },
              expected_arrival: "2026-11-26 14:00:00",
              estimated_arrival: "2026-11-27 20:00:00",
              is_delayed: true,
              delay_hours: 30,
              delay_severity: "HIGH"
            }
          ],
          meta: {
            current_page: 1,
            per_page: 15,
            total: 12,
            last_page: 1
          }
        }
      },
      {
        id: "shipment-create",
        method: "POST",
        path: "/api/shipments",
        title: "Create Shipment",
        auth: "Bearer Token (Admin / Operator)",
        desc: "Registers a new cargo consignment. Validated via StoreShipmentRequest in Laravel backend.",
        headers: { "Authorization": "Bearer Token", "Content-Type": "application/json", "Accept": "application/json" },
        requestBody: {
          customer_id: 14,
          carrier_id: 2,
          origin_location_id: 1,
          destination_location_id: 4,
          cargo_type: "Precision Machinery",
          total_weight_kg: 18500.00,
          total_volume_cbm: 42.50,
          expected_departure: "2026-11-23 08:00:00",
          expected_arrival: "2026-12-05 18:00:00",
          items: [
            { item_name: "CNC Router Lathe", quantity: 2, weight_kg: 12000.00, dimensions: "300x200x220" },
            { item_name: "Servo Control Modules", quantity: 15, weight_kg: 6500.00, dimensions: "120x80x100" }
          ]
        },
        responseCode: 201,
        responseBody: {
          success: true,
          message: "Shipment successfully created with initial status CREATED",
          data: {
            id: 102,
            shipment_number: "TRC-2026-M419",
            status: "CREATED",
            created_at: "2026-11-22 14:50:00"
          }
        }
      },
      {
        id: "shipment-detail",
        method: "GET",
        path: "/api/shipments/{id}",
        title: "Get Shipment Detail",
        auth: "Bearer Token",
        desc: "Retrieves complete shipment details including packing manifest, carrier telemetry, and current status. Throws 403 if another customer attempts access.",
        headers: { "Authorization": "Bearer Token", "Accept": "application/json" },
        requestBody: null,
        responseCode: 200,
        responseBody: {
          success: true,
          data: {
            id: 101,
            shipment_number: "TRC-2026-P771",
            status: "IN_TRANSIT",
            customer: { id: 5, name: "PT Agromakmur Sentosa" },
            carrier: { id: 2, name: "ANL Container Line", transport_mode: "SEA" },
            origin: { id: 1, name: "Tanjung Perak, Surabaya", lat: -7.1994, lng: 112.7319 },
            destination: { id: 4, name: "Melbourne (Swanson Dock)", lat: -37.8136, lng: 144.9631 },
            current_checkpoint: "Bass Strait Approaching Melbourne",
            is_delayed: true,
            delay_hours: 30,
            delay_severity: "HIGH",
            items_count: 3
          }
        }
      },
      {
        id: "shipment-update",
        method: "PUT/PATCH",
        path: "/api/shipments/{id}",
        title: "Update Shipment / Status Transition",
        auth: "Bearer Token (Operator / Admin)",
        desc: "Updates shipment data or triggers valid finite state machine status transitions.",
        headers: { "Authorization": "Bearer Token", "Content-Type": "application/json", "Accept": "application/json" },
        requestBody: {
          status: "IN_TRANSIT",
          estimated_arrival: "2026-11-27 20:00:00"
        },
        responseCode: 200,
        responseBody: {
          success: true,
          message: "Shipment status transitioned to IN_TRANSIT successfully",
          data: {
            id: 101,
            shipment_number: "TRC-2026-P771",
            status: "IN_TRANSIT",
            updated_at: "2026-11-22 14:52:10"
          }
        }
      },
      {
        id: "shipment-delete",
        method: "DELETE",
        path: "/api/shipments/{id}",
        title: "Soft Delete Shipment",
        auth: "Bearer Token (Admin Only)",
        desc: "Soft deletes a shipment from active directory. Restricted strictly to Administrator role.",
        headers: { "Authorization": "Bearer Token", "Accept": "application/json" },
        requestBody: null,
        responseCode: 200,
        responseBody: {
          success: true,
          message: "Shipment TRC-2026-P771 safely archived"
        }
      },
      {
        id: "shipment-tracking-get",
        method: "GET",
        path: "/api/shipments/{id}/tracking",
        title: "Get Shipment Tracking Timeline",
        auth: "Bearer Token",
        desc: "Retrieves chronological tracking timeline events (ascending order) for Leaflet GIS polyline and milestones.",
        headers: { "Authorization": "Bearer Token", "Accept": "application/json" },
        requestBody: null,
        responseCode: 200,
        responseBody: {
          success: true,
          data: [
            {
              id: 501,
              status: "PICKED_UP",
              location_name: "Surabaya Container Yard",
              lat: -7.2100,
              lng: 112.7200,
              event_time: "2026-11-18 08:00:00",
              description: "Consignment sealed and loaded onto prime mover."
            },
            {
              id: 502,
              status: "IN_TRANSIT",
              location_name: "Port of Benoa, Bali",
              lat: -8.7450,
              lng: 115.2150,
              event_time: "2026-11-19 14:30:00",
              description: "Bunkering and domestic feeder manifest verified."
            },
            {
              id: 503,
              status: "IN_TRANSIT",
              location_name: "Fremantle Port Approach",
              lat: -32.0520,
              lng: 115.7420,
              event_time: "2026-11-22 16:00:00",
              description: "Pilot boarding; transiting Indian Ocean into Great Australian Bight."
            }
          ]
        }
      },
      {
        id: "shipment-tracking-post",
        method: "POST",
        path: "/api/shipments/{id}/tracking",
        title: "Add Tracking Event Checkpoint",
        auth: "Bearer Token (Operator / Admin)",
        desc: "Appends a new chronological tracking checkpoint. Strictly enforces append-only order.",
        headers: { "Authorization": "Bearer Token", "Content-Type": "application/json", "Accept": "application/json" },
        requestBody: {
          status: "IN_TRANSIT",
          location_name: "Bass Strait Maritime Corridor",
          latitude: -39.1500,
          longitude: 144.9000,
          event_time: "2026-11-24 11:00:00",
          description: "Entering Victorian pilot waters on heading 142° SE at 19.4 knots."
        },
        responseCode: 201,
        responseBody: {
          success: true,
          message: "Tracking event recorded successfully",
          data: {
            id: 504,
            event_time: "2026-11-24 11:00:00",
            location_name: "Bass Strait Maritime Corridor"
          }
        }
      }
    ]
  },
  {
    group: "Related Resources & Exceptions",
    badge: "Master Data & Operations",
    items: [
      {
        id: "carrier-crud",
        method: "GET/POST",
        path: "/api/carriers",
        title: "List & Create Carriers",
        auth: "Bearer Token",
        desc: "Retrieves active freight partner carriers or registers a new shipping fleet partner.",
        headers: { "Authorization": "Bearer Token", "Accept": "application/json" },
        requestBody: {
          name: "ANL Container Line",
          code: "ANL",
          transport_mode: "SEA",
          contact_email: "ops@anl.com.au"
        },
        responseCode: 201,
        responseBody: {
          success: true,
          message: "Carrier registered",
          data: { id: 7, name: "ANL Container Line", code: "ANL" }
        }
      },
      {
        id: "location-crud",
        method: "GET/POST",
        path: "/api/locations",
        title: "List & Create Locations",
        auth: "Bearer Token",
        desc: "Manages deepwater ports, container terminals, and geographic GIS coordinate nodes.",
        headers: { "Authorization": "Bearer Token", "Accept": "application/json" },
        requestBody: {
          name: "Port of Melbourne (Swanson Dock)",
          code: "AUMEL",
          country: "Australia",
          latitude: -37.8136,
          longitude: 144.9631,
          timezone: "Australia/Melbourne"
        },
        responseCode: 201,
        responseBody: {
          success: true,
          message: "Location created",
          data: { id: 12, name: "Port of Melbourne (Swanson Dock)", code: "AUMEL" }
        }
      },
      {
        id: "exception-list",
        method: "GET",
        path: "/api/shipments/{id}/exceptions",
        title: "List Shipment Exceptions",
        auth: "Bearer Token",
        desc: "Inspects incident history (customs hold, weather delay, port congestion, documentation issue).",
        headers: { "Authorization": "Bearer Token", "Accept": "application/json" },
        requestBody: null,
        responseCode: 200,
        responseBody: {
          success: true,
          data: [
            {
              id: 42,
              exception_type: "DOCUMENTATION_ISSUE",
              severity: "CRITICAL",
              status: "OPEN",
              detected_at: "2026-11-22 08:30:00",
              description: "Australian DAFF Biosecurity requires AFAS methyl bromide fumigation re-certification prior to vessel berth."
            }
          ]
        }
      },
      {
        id: "exception-create",
        method: "POST",
        path: "/api/shipments/{id}/exceptions",
        title: "Create Shipment Exception",
        auth: "Bearer Token (Operator / Admin)",
        desc: "Registers an operational disruption, auto-recalculating SLA delay severity and dispatching alerts.",
        headers: { "Authorization": "Bearer Token", "Content-Type": "application/json", "Accept": "application/json" },
        requestBody: {
          exception_type: "DOCUMENTATION_ISSUE",
          severity: "CRITICAL",
          description: "AFAS phytosanitary timber certificate expired during transit. Urgent re-issuance requested."
        },
        responseCode: 201,
        responseBody: {
          success: true,
          message: "Exception logged and delay flag triggered",
          data: { id: 43, exception_type: "DOCUMENTATION_ISSUE", status: "OPEN" }
        }
      },
      {
        id: "exception-patch",
        method: "PATCH",
        path: "/api/exceptions/{id}",
        title: "Update Exception Status / Resolution",
        auth: "Bearer Token (Operator / Admin)",
        desc: "Advances exception resolution workflow to INVESTIGATING or RESOLVED with resolution remarks.",
        headers: { "Authorization": "Bearer Token", "Content-Type": "application/json", "Accept": "application/json" },
        requestBody: {
          status: "RESOLVED",
          resolved_at: "2026-11-22 13:00:00",
          resolution_notes: "AFAS e-certificate verified by DAFF biosecurity officers; quarantine clearance granted."
        },
        responseCode: 200,
        responseBody: {
          success: true,
          message: "Exception resolved successfully"
        }
      }
    ]
  }
];
