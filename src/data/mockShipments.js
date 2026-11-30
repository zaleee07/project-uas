export const MASTER_CARRIERS = [
  { id: 1, name: "DHL Global Forwarding", code: "DHL-GF", mode: "AIR / MULTIMODAL", vesselCount: 42, email: "support@dhl-gf.com", activeShipments: 8, rating: 4.9 },
  { id: 2, name: "A.P. Moller - Maersk", code: "MAERSK", mode: "SEA FREIGHT", vesselCount: 730, email: "ops@maersk.com", activeShipments: 19, rating: 4.8 },
  { id: 3, name: "CMA CGM Group", code: "CMA-CGM", mode: "SEA FREIGHT", vesselCount: 590, email: "line@cma-cgm.com", activeShipments: 14, rating: 4.7 },
  { id: 4, name: "Evergreen Marine Corp", code: "EVERGREEN", mode: "SEA FREIGHT", vesselCount: 215, email: "dispatch@evergreen-line.com", activeShipments: 11, rating: 4.6 },
  { id: 5, name: "Mediterranean Shipping Co", code: "MSC", mode: "SEA FREIGHT", vesselCount: 760, email: "booking@msc.com", activeShipments: 16, rating: 4.8 }
];

export const MASTER_LOCATIONS = [
  { id: 1, name: "Port of Tanjung Priok", code: "IDJKT", country: "Indonesia", coords: [-6.1018, 106.8833], type: "Seaport Hub", timezone: "Asia/Jakarta" },
  { id: 2, name: "Port of Singapore (PSA)", code: "SGSIN", country: "Singapore", coords: [1.2644, 103.8220], type: "Transshipment Mega-Hub", timezone: "Asia/Singapore" },
  { id: 3, name: "Port of Rotterdam", code: "NLRTM", country: "Netherlands", coords: [51.9244, 4.4777], type: "Deepwater Seaport", timezone: "Europe/Amsterdam" },
  { id: 4, name: "Port of Los Angeles", code: "USLAX", country: "USA", coords: [33.7432, -118.2673], type: "Pacific Gateway", timezone: "America/Los_Angeles" },
  { id: 5, name: "Port of Tanjung Perak", code: "IDSUB", country: "Indonesia", coords: [-7.1994, 112.7303], type: "Seaport Terminal", timezone: "Asia/Jakarta" },
  { id: 6, name: "Port of Melbourne", code: "AUMEL", country: "Australia", coords: [-37.8497, 144.9125], type: "Container Port", timezone: "Australia/Melbourne" },
  { id: 7, name: "Frankfurt CargoCity South", code: "DEFRA", country: "Germany", coords: [50.0379, 8.5622], type: "Air Cargo Hub", timezone: "Europe/Berlin" },
  { id: 8, name: "Soekarno-Hatta Int'l Cargo", code: "IDCGK", country: "Indonesia", coords: [-6.1275, 106.6537], type: "Air Cargo Terminal", timezone: "Asia/Jakarta" }
];

export const INITIAL_SHIPMENTS = [
  {
    id: 101,
    shipment_number: "TRC-2026-X892",
    group_scenario: "group-a",
    customer_id: 10,
    customer_name: "PT Nusantara Import Mandiri",
    customer_email: "budi@nusantara.id",
    carrier_id: 2,
    carrier_name: "Maersk Line",
    vessel: "MV Maersk Seletar (Voy. 2611A)",
    cargo_type: "Precision Machinery & Sensors",
    weight_kg: 18450.00,
    volume_cbm: 48.20,
    status: "IN_TRANSIT",
    origin: { name: "Port of Tanjung Priok, Jakarta", code: "IDJKT", coords: [-6.1018, 106.8833], country: "Indonesia" },
    destination: { name: "Port of Rotterdam", code: "NLRTM", coords: [51.9244, 4.4777], country: "Netherlands" },
    expected_departure: "2026-11-18 08:00:00",
    expected_arrival: "2026-11-28 14:00:00",
    estimated_arrival: "2026-11-29 02:00:00",
    delay_hours: 12,
    delay_severity: "MEDIUM",
    is_delayed: true,
    weather: { temp: "28°C", condition: "Partly Cloudy", wind: "14 knots SW", waves: "1.2m" },
    current_location: "Port of Singapore (PSA Gateway)",
    items: [
      { id: 1, name: "CNC Milling Robotic Spindle", qty: 2, weight: 8200 },
      { id: 2, name: "Fiber Optic Sensor Arrays", qty: 45, weight: 4100 },
      { id: 3, name: "Hydraulic Power Units", qty: 4, weight: 6150 }
    ],
    tracking_events: [
      {
        id: 1,
        status: "CREATED",
        location: "Warehouse Jakarta Industrial Estate",
        coords: [-6.2000, 106.9000],
        time: "2026-11-17 10:00:00",
        desc: "Shipment order dibuat oleh Logistics Operator dan booking manifest disetujui."
      },
      {
        id: 2,
        status: "BOOKED",
        location: "Maersk Tanjung Priok Agency Office",
        coords: [-6.1100, 106.8850],
        time: "2026-11-17 16:30:00",
        desc: "Booking kargo dikonfirmasi pada kapal MV Maersk Seletar Voy. 2611A."
      },
      {
        id: 3,
        status: "PICKED_UP",
        location: "Port of Tanjung Priok Terminal 1",
        coords: [-6.1018, 106.8833],
        time: "2026-11-18 07:45:00",
        desc: "Peti kemas lolos scan gate-in pelabuhan dan dinaikkan ke geladak kapal."
      },
      {
        id: 4,
        status: "IN_TRANSIT",
        location: "Selat Bangka Passage",
        coords: [-2.1500, 105.1500],
        time: "2026-11-19 22:00:00",
        desc: "Kapal berlayar stabil menuju perairan internasional dengan kecepatan 19 knot."
      },
      {
        id: 5,
        status: "IN_TRANSIT",
        location: "Port of Singapore (PSA Gateway)",
        coords: [1.2644, 103.8220],
        time: "2026-11-22 08:30:00",
        desc: "Kapal bersandar di terminal transshipment Singapura untuk bongkar muat kontainer lanjutan."
      }
    ],
    exceptions: [
      {
        id: 1,
        type: "CUSTOMS_HOLD",
        severity: "MEDIUM",
        status: "INVESTIGATING",
        detected_at: "2026-11-22 09:15:00",
        desc: "Pemeriksaan karantina bea cukai transshipment memerlukan konfirmasi sertifikat COO elektronik tambahan."
      }
    ]
  },
  {
    id: 102,
    shipment_number: "TRC-2026-M419",
    group_scenario: "group-b",
    customer_id: 11,
    customer_name: "Apex Microelectronics Inc",
    customer_email: "procurement@apexmicro.com",
    carrier_id: 3,
    carrier_name: "CMA CGM Group",
    vessel: "CMA CGM Jacques Saadé (Voy. 990B)",
    cargo_type: "Semiconductor Wafers & Chips",
    weight_kg: 9200.00,
    volume_cbm: 26.50,
    status: "IN_TRANSIT",
    origin: { name: "Port of Singapore (PSA)", code: "SGSIN", coords: [1.2644, 103.8220], country: "Singapore" },
    destination: { name: "Port of Los Angeles", code: "USLAX", coords: [33.7432, -118.2673], country: "USA" },
    expected_departure: "2026-11-14 12:00:00",
    expected_arrival: "2026-11-27 10:00:00",
    estimated_arrival: "2026-11-28 04:00:00",
    delay_hours: 18,
    delay_severity: "MEDIUM",
    is_delayed: true,
    weather: { temp: "16°C", condition: "Heavy Swells & Rain", wind: "32 knots NW", waves: "4.5m" },
    current_location: "Mid-Pacific Navigation Corridor",
    items: [
      { id: 4, name: "Silicon Wafer Cartridges", qty: 80, weight: 6400 },
      { id: 5, name: "Cleanroom Micro-Sensors", qty: 120, weight: 2800 }
    ],
    tracking_events: [
      { id: 11, status: "CREATED", location: "Singapore Tech Hub", coords: [1.3000, 103.8000], time: "2026-11-13 09:00:00", desc: "Manifest pengiriman semikonduktor siap dijemput." },
      { id: 12, status: "BOOKED", location: "PSA Singapore Port Hub", coords: [1.2644, 103.8220], time: "2026-11-13 14:00:00", desc: "Kontainer berpendingin aktif dipesan di CMA CGM Jacques Saadé." },
      { id: 13, status: "PICKED_UP", location: "PSA Terminal Gate 4", coords: [1.2644, 103.8220], time: "2026-11-14 11:30:00", desc: "Kontainer di-crane ke dek kapal, sistem pendingin dipantau aktif." },
      { id: 14, status: "IN_TRANSIT", location: "Kaohsiung Harbor Sea Gate", coords: [22.6163, 120.2813], time: "2026-11-17 18:00:00", desc: "Singgah bunker bahan bakar di Taiwan sebelum menyeberangi Samudera Pasifik." },
      { id: 15, status: "IN_TRANSIT", location: "Mid-Pacific Navigation Corridor", coords: [28.5000, -170.0000], time: "2026-11-21 15:45:00", desc: "Kapal mengurangi kecepatan menjadi 14 knot untuk menghindari badai cuaca laut ganas." }
    ],
    exceptions: [
      {
        id: 2,
        type: "WEATHER_DELAY",
        severity: "HIGH",
        status: "OPEN",
        detected_at: "2026-11-21 12:00:00",
        desc: "Badai siklon tropis Pasifik memaksa deviasi rute sejauh 240 nautical miles ke arah selatan."
      }
    ]
  },
  {
    id: 103,
    shipment_number: "TRC-2026-P771",
    group_scenario: "group-c",
    customer_id: 10,
    customer_name: "PT Nusantara Import Mandiri",
    customer_email: "budi@nusantara.id",
    carrier_id: 4,
    carrier_name: "Evergreen Marine Corp",
    vessel: "Ever Given (Voy. 104A)",
    cargo_type: "Processed Hardwood & Teak Timber",
    weight_kg: 24600.00,
    volume_cbm: 54.00,
    status: "PICKED_UP",
    origin: { name: "Port of Tanjung Perak, Surabaya", code: "IDSUB", coords: [-7.1994, 112.7303], country: "Indonesia" },
    destination: { name: "Port of Melbourne", code: "AUMEL", coords: [-37.8497, 144.9125], country: "Australia" },
    expected_departure: "2026-11-22 10:00:00",
    expected_arrival: "2026-12-02 16:00:00",
    estimated_arrival: "2026-12-03 16:00:00",
    delay_hours: 24,
    delay_severity: "HIGH",
    is_delayed: true,
    weather: { temp: "29°C", condition: "Sunny & Clear", wind: "9 knots E", waves: "0.8m" },
    current_location: "Port of Tanjung Perak, Surabaya",
    items: [
      { id: 6, name: "Kiln-Dried Teak Decking Planks", qty: 1400, weight: 16800 },
      { id: 7, name: "Finger-Joint Laminated Beams", qty: 650, weight: 7800 }
    ],
    tracking_events: [
      { id: 21, status: "CREATED", location: "Gudang Agromakmur Gresik", coords: [-7.1500, 112.6500], time: "2026-11-20 11:00:00", desc: "Surat jalan dan permohonan ekspor diterbitkan." },
      { id: 22, status: "BOOKED", location: "Evergreen Surabaya Branch Office", coords: [-7.2100, 112.7200], time: "2026-11-21 09:30:00", desc: "Space kontainer 40ft High Cube disetujui kapal Ever Given." },
      { id: 23, status: "PICKED_UP", location: "Port of Tanjung Perak Jamrud Terminal", coords: [-7.1994, 112.7303], time: "2026-11-22 07:00:00", desc: "Muatan kayu telah masuk gate pelabuhan dan menunggu giliran muat." }
    ],
    exceptions: [
      {
        id: 3,
        type: "DOCUMENTATION_ISSUE",
        severity: "HIGH",
        status: "INVESTIGATING",
        detected_at: "2026-11-22 08:00:00",
        desc: "Sertifikat Fumigasi AFAS Australia tertinggal di kantor perwakilan dan sedang dalam proses submit ulang."
      }
    ]
  },
  {
    id: 104,
    shipment_number: "TRC-2026-D109",
    group_scenario: "group-a",
    customer_id: 12,
    customer_name: "Biofarmax Pharma Logistics",
    customer_email: "supplies@biofarmax.id",
    carrier_id: 1,
    carrier_name: "DHL Global Forwarding",
    vessel: "Boeing 777F Air Cargo (Flight D881)",
    cargo_type: "Pharmaceutical Vaccines (Cold Chain)",
    weight_kg: 3200.00,
    volume_cbm: 12.00,
    status: "DELIVERED",
    origin: { name: "Frankfurt CargoCity South", code: "DEFRA", coords: [50.0379, 8.5622], country: "Germany" },
    destination: { name: "Soekarno-Hatta Int'l Cargo", code: "IDCGK", coords: [-6.1275, 106.6537], country: "Indonesia" },
    expected_departure: "2026-11-19 14:00:00",
    expected_arrival: "2026-11-21 16:00:00",
    estimated_arrival: "2026-11-21 15:30:00",
    delay_hours: 0,
    delay_severity: "NONE",
    is_delayed: false,
    weather: { temp: "31°C", condition: "Scattered Clouds", wind: "7 knots N", waves: "N/A" },
    current_location: "Cold Storage Facility Soekarno-Hatta",
    items: [
      { id: 8, name: "Temperature-Controlled Vaccine Vials", qty: 10000, weight: 3200 }
    ],
    tracking_events: [
      { id: 31, status: "CREATED", location: "Frankfurt Hub", coords: [50.0379, 8.5622], time: "2026-11-18 10:00:00", desc: "Batch vaksin disiapkan dalam wadah cryo-cooler." },
      { id: 32, status: "BOOKED", location: "Frankfurt Airport Gate 22", coords: [50.0379, 8.5622], time: "2026-11-19 08:00:00", desc: "Penerbangan kargo terjadwal." },
      { id: 33, status: "PICKED_UP", location: "Frankfurt Air Tarmac", coords: [50.0379, 8.5622], time: "2026-11-19 13:30:00", desc: "Muatan dimuat ke ruang kargo pesawat B777F." },
      { id: 34, status: "IN_TRANSIT", location: "Dubai International Cargo Stop", coords: [25.2532, 55.3657], time: "2026-11-20 02:15:00", desc: "Pengisian bahan bakar dan validasi suhu cryo tetap stabil di -70°C." },
      { id: 35, status: "DELIVERED", location: "Soekarno-Hatta Cold Facility CGK", coords: [-6.1275, 106.6537], time: "2026-11-21 15:30:00", desc: "Vaksin sukses diserahterimakan ke gudang Biofarmax dengan suhu ideal." }
    ],
    exceptions: []
  },
  {
    id: 105,
    shipment_number: "TRC-2026-B882",
    group_scenario: "group-b",
    customer_id: 10,
    customer_name: "PT Nusantara Import Mandiri",
    customer_email: "budi@nusantara.id",
    carrier_id: 5,
    carrier_name: "Mediterranean Shipping Co",
    vessel: "MSC Gülsün (Voy. 2026)",
    cargo_type: "Solar Panel Photovoltaic Cells",
    weight_kg: 21500.00,
    volume_cbm: 62.00,
    status: "BOOKED",
    origin: { name: "Port of Singapore (PSA)", code: "SGSIN", coords: [1.2644, 103.8220], country: "Singapore" },
    destination: { name: "Port of Rotterdam", code: "NLRTM", coords: [51.9244, 4.4777], country: "Netherlands" },
    expected_departure: "2026-11-25 09:00:00",
    expected_arrival: "2026-12-10 18:00:00",
    estimated_arrival: "2026-12-10 18:00:00",
    delay_hours: 0,
    delay_severity: "NONE",
    is_delayed: false,
    weather: { temp: "29°C", condition: "Sunny", wind: "10 knots E", waves: "1.0m" },
    current_location: "PSA Singapore Holding Area",
    items: [
      { id: 9, name: "Bifacial Monocrystalline Solar Cells", qty: 240, weight: 21500 }
    ],
    tracking_events: [
      { id: 41, status: "CREATED", location: "Jurong Logistics Hub", coords: [1.3200, 103.7100], time: "2026-11-22 08:00:00", desc: "Draft kargo dibuat dalam sistem CargoTrace." },
      { id: 42, status: "BOOKED", location: "PSA Holding Gate 12", coords: [1.2644, 103.8220], time: "2026-11-22 14:00:00", desc: "Booking space kontainer 40ft HQ terkonfirmasi." }
    ],
    exceptions: []
  },
  {
    id: 106,
    shipment_number: "TRC-2026-C119",
    group_scenario: "group-a",
    customer_id: 13,
    customer_name: "Global Textilesindo Corp",
    customer_email: "export@globaltextile.com",
    carrier_id: 2,
    carrier_name: "Maersk Line",
    vessel: "Maersk Mc-Kinney Moller",
    cargo_type: "Raw Organic Cotton Bale",
    weight_kg: 28000.00,
    volume_cbm: 75.00,
    status: "CREATED",
    origin: { name: "Port of Tanjung Priok, Jakarta", code: "IDJKT", coords: [-6.1018, 106.8833], country: "Indonesia" },
    destination: { name: "Port of Hamburg", code: "DEHAM", coords: [53.5438, 9.9700], country: "Germany" },
    expected_departure: "2026-11-27 10:00:00",
    expected_arrival: "2026-12-18 12:00:00",
    estimated_arrival: "2026-12-18 12:00:00",
    delay_hours: 0,
    delay_severity: "NONE",
    is_delayed: false,
    weather: { temp: "30°C", condition: "Fair", wind: "8 knots N", waves: "0.6m" },
    current_location: "Cikarang Dry Port Storage",
    items: [
      { id: 10, name: "Grade-A Organic Cotton Bales", qty: 350, weight: 28000 }
    ],
    tracking_events: [
      { id: 51, status: "CREATED", location: "Cikarang Dry Port Storage", coords: [-6.2847, 107.1511], time: "2026-11-22 11:30:00", desc: "Order kargo dibuat, menunggu penugasan kapal." }
    ],
    exceptions: []
  }
];

export const INITIAL_AUDIT_LOGS = [
  { id: 101, user: "operator_rian", action: "STATUS_CHANGE", model: "Shipment", model_id: "TRC-2026-X892", old_val: "PICKED_UP", new_val: "IN_TRANSIT", ip: "192.168.1.103", time: "2026-11-22 08:30:15" },
  { id: 102, user: "operator_rian", action: "CREATE_EXCEPTION", model: "ShipmentException", model_id: "TRC-2026-X892", old_val: "NONE", new_val: "CUSTOMS_HOLD (OPEN)", ip: "192.168.1.103", time: "2026-11-22 09:15:22" },
  { id: 103, user: "admin_super", action: "UPDATE_CONFIG", model: "SystemConfig", model_id: "DELAY_THRESHOLD", old_val: "24", new_val: "12", ip: "192.168.1.1", time: "2026-11-22 10:00:00" },
  { id: 104, user: "operator_doni", action: "CREATE_EVENT", model: "TrackingEvent", model_id: "TRC-2026-P771", old_val: "BOOKED", new_val: "PICKED_UP (Tanjung Perak)", ip: "192.168.1.115", time: "2026-11-22 07:05:10" },
  { id: 105, user: "customer_budi", action: "READ_TIMELINE", model: "Shipment", model_id: "TRC-2026-X892", old_val: "-", new_val: "Customer Viewed Tracking", ip: "182.253.11.4", time: "2026-11-22 11:12:00" }
];

export const INITIAL_NOTIFICATIONS = [
  { id: 1, type: "EXCEPTION", title: "Customs Hold Detected", msg: "Kargo TRC-2026-X892 mengalami pemeriksaan karantina bea cukai di Singapura.", time: "2 jam lalu", read: false },
  { id: 2, type: "DELAY", title: "Keterlambatan +18 Jam", msg: "Kargo TRC-2026-M419 mengalami perlambatan akibat badai siklon Pasifik.", time: "5 jam lalu", read: false },
  { id: 3, type: "STATUS", title: "Status Kargo Berhasil DELIVERED", msg: "Peti kemas TRC-2026-D109 telah diterima di Cold Storage Soekarno-Hatta.", time: "1 hari lalu", read: true }
];

export const MOCK_SHIPMENTS = INITIAL_SHIPMENTS;

