// Group C: Southeast Asia → Australia Corridor Data & Multi-Currency Engine

export const EXCHANGE_RATES = {
  USD: 1.0,
  AUD: 1.54,    // 1 USD = 1.54 AUD (approx 1 AUD = 10,270 IDR)
  IDR: 15820.0, // 1 USD = 15,820 IDR
  SGD: 1.34     // 1 USD = 1.34 SGD
};

export const CURRENCY_SYMBOLS = {
  USD: "$",
  AUD: "A$",
  IDR: "Rp ",
  SGD: "S$"
};

export function convertCurrency(amountInUSD, targetCurrency = 'AUD') {
  const rate = EXCHANGE_RATES[targetCurrency] || 1;
  const value = amountInUSD * rate;
  if (targetCurrency === 'IDR') {
    return Math.round(value).toLocaleString('id-ID');
  }
  return value.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatFreightAmount(amountInUSD, targetCurrency = 'AUD') {
  const sym = CURRENCY_SYMBOLS[targetCurrency] || '$';
  return `${sym}${convertCurrency(amountInUSD, targetCurrency)}`;
}

export const GROUP_C_SPEC = {
  groupId: "group-c",
  name: "Group C: Southeast Asia → Australia Trade Corridor",
  route: "Southeast Asia (Surabaya / Jakarta / Singapore) ➔ Australia (Melbourne / Sydney / Fremantle)",
  delayThresholdHours: 24, // Slide 23 rule
  primaryException: "DOCUMENTATION_ISSUE (Australian DAFF Biosecurity & AFAS Timber Fumigation Discrepancy)",
  targetKpi: "Exception Resolution Time (< 8.0 Hours) & Biosecurity Clearance Rate (> 95%)",
  carrierSla: "24-Hour Delay Tolerance Threshold (Deterministic ETA)",
  corridorDistanceNm: 3480
};

export const GROUP_C_PORTS = [
  {
    id: 1,
    name: "Port of Tanjung Perak",
    code: "IDSUB",
    city: "Surabaya",
    country: "Indonesia",
    currency: "IDR",
    coords: [-7.1994, 112.7303],
    role: "Origin Seaport (Timber & Agro Export)",
    timezone: "UTC+7"
  },
  {
    id: 2,
    name: "Benoa Port Terminal",
    code: "IDDPS",
    city: "Denpasar, Bali",
    country: "Indonesia",
    currency: "IDR",
    coords: [-8.7492, 115.2166],
    role: "Coastal Waypoint & Bunkering",
    timezone: "UTC+8"
  },
  {
    id: 3,
    name: "Port of Fremantle",
    code: "AUFRE",
    city: "Perth, WA",
    country: "Australia",
    currency: "AUD",
    coords: [-32.0538, 115.7428],
    role: "West Coast Australian Gateway",
    timezone: "UTC+8"
  },
  {
    id: 4,
    name: "Port of Melbourne",
    code: "AUMEL",
    city: "Melbourne, VIC",
    country: "Australia",
    currency: "AUD",
    coords: [-37.8497, 144.9125],
    role: "Destination Terminal (Swanson Dock)",
    timezone: "UTC+11"
  },
  {
    id: 5,
    name: "Port of Singapore (PSA)",
    code: "SGSIN",
    city: "Singapore",
    country: "Singapore",
    currency: "SGD",
    coords: [1.2644, 103.8220],
    role: "Regional Transshipment Hub",
    timezone: "UTC+8"
  },
  {
    id: 6,
    name: "Port of Tanjung Priok",
    code: "IDJKT",
    city: "Jakarta",
    country: "Indonesia",
    currency: "IDR",
    coords: [-6.1018, 106.8833],
    role: "Major Maritime Export Hub",
    timezone: "UTC+7"
  }
];

export const GROUP_C_SHIPMENTS = [
  {
    id: 301,
    shipment_number: "TRC-2026-P771",
    customer_id: 10,
    customer_name: "PT Agromakmur Sentosa",
    customer_email: "export@agromakmur.co.id",
    customer_company: "PT Agromakmur Timber Exports",
    consignee_name: "Melbourne Timber & Decking Pty Ltd",
    carrier_id: 4,
    carrier_name: "Evergreen Marine Corp",
    carrier_code: "EVERGREEN",
    vessel: "MV Ever Given (Voy. 26C)",
    cargo_type: "Kiln-Dried Teak Decking & Laminated Timber",
    weight_kg: 24600.0,
    volume_cbm: 54.0,
    status: "IN_TRANSIT",
    origin: { name: "Port of Tanjung Perak, Surabaya", code: "IDSUB", country: "Indonesia", coords: [-7.1994, 112.7303] },
    destination: { name: "Port of Melbourne, Swanson Dock", code: "AUMEL", country: "Australia", coords: [-37.8497, 144.9125] },
    expected_departure: "2026-11-20 08:00:00",
    expected_arrival: "2026-12-02 16:00:00",
    estimated_arrival: "2026-12-03 16:00:00",
    delay_hours: 24, // Exactly Group C Threshold (Slide 23)
    delay_severity: "HIGH",
    is_delayed: true,
    speed_knots: 19.4,
    heading_deg: 142,
    weather: { temp: "21°C", condition: "Moderate Swells", wind: "18 knots SW", waves: "2.1m", baro: "1016 hPa" },
    current_location: "Great Australian Bight Corridor",
    current_coords: [-35.2000, 131.5000],
    financials: {
      oceanFreightUsd: 4850,
      terminalHandlingUsd: 620,
      biosecurityFumigationUsd: 450,
      customsDutyUsd: 780,
      totalUsd: 6700,
      paymentStatus: "PAID"
    },
    items: [
      { id: 1, name: "Kiln-Dried Indonesian Teak Planks", qty: 1400, weight: 16800, dimensions: "240x14x2.5 cm", hs_code: "HS 4407.29.90" },
      { id: 2, name: "Finger-Joint Structural Beams", qty: 650, weight: 7800, dimensions: "360x20x10 cm", hs_code: "HS 4418.99.10" }
    ],
    tracking_events: [
      { id: 1, status: "CREATED", location: "Gresik Timber Depot", coords: [-7.1500, 112.6500], time: "2026-11-18 10:00", desc: "Cargo booking initiated by shipper." },
      { id: 2, status: "BOOKED", location: "Evergreen Surabaya Office", coords: [-7.2100, 112.7200], time: "2026-11-19 14:30", desc: "40ft High-Cube container assigned." },
      { id: 3, status: "PICKED_UP", location: "Jamrud Terminal, Surabaya", coords: [-7.1994, 112.7303], time: "2026-11-20 07:15", desc: "Container gated in and loaded on MV Ever Given." },
      { id: 4, status: "IN_TRANSIT", location: "Benoa Coastal Passage", coords: [-8.7492, 115.2166], time: "2026-11-21 21:00", desc: "Vessel cleared Lombok Strait southward into Indian Ocean." },
      { id: 5, status: "IN_TRANSIT", location: "Port of Fremantle Anchorage", coords: [-32.0538, 115.7428], time: "2026-11-26 11:30", desc: "WA pilot boarding complete, refueling bunker stop." },
      { id: 6, status: "IN_TRANSIT", location: "Great Australian Bight", coords: [-35.2000, 131.5000], time: "2026-11-29 08:45", desc: "Vessel sailing at 19.4 knots eastward towards Melbourne." }
    ],
    exceptions: [
      {
        id: 1,
        type: "DOCUMENTATION_ISSUE", // Group C primary exception (Slide 23)
        severity: "HIGH",
        status: "INVESTIGATING",
        detected_at: "2026-11-22 09:30:00",
        desc: "Discrepancy detected in AFAS (Australian Fumigation Accreditation Scheme) certificate serial number. DAFF inspection requested prior to berth."
      }
    ]
  },
  {
    id: 302,
    shipment_number: "TRC-2026-M884",
    customer_id: 10,
    customer_name: "PT Agromakmur Sentosa",
    customer_email: "export@agromakmur.co.id",
    customer_company: "PT Agromakmur Timber Exports",
    consignee_name: "Sydney Architectural Timbers Ltd",
    carrier_id: 2,
    carrier_name: "A.P. Moller - Maersk",
    carrier_code: "MAERSK",
    vessel: "MV Maersk Surabaya (Voy. 102S)",
    cargo_type: "Merbau Hardwood Flooring & Parquet",
    weight_kg: 21800.0,
    volume_cbm: 46.0,
    status: "IN_TRANSIT",
    origin: { name: "Port of Tanjung Perak, Surabaya", code: "IDSUB", country: "Indonesia", coords: [-7.1994, 112.7303] },
    destination: { name: "Port of Sydney (Port Botany)", code: "AUBOT", country: "Australia", coords: [-33.9700, 151.2150] },
    expected_departure: "2026-11-22 11:00:00",
    expected_arrival: "2026-12-05 14:00:00",
    estimated_arrival: "2026-12-05 14:00:00",
    delay_hours: 0,
    delay_severity: "NONE",
    is_delayed: false,
    speed_knots: 18.8,
    heading_deg: 160,
    weather: { temp: "24°C", condition: "Clear Skies", wind: "12 knots E", waves: "1.4m", baro: "1019 hPa" },
    current_location: "Timor Sea International Transit",
    current_coords: [-14.5000, 123.8000],
    financials: {
      oceanFreightUsd: 5120,
      terminalHandlingUsd: 580,
      biosecurityFumigationUsd: 420,
      customsDutyUsd: 810,
      totalUsd: 6930,
      paymentStatus: "PAID"
    },
    items: [
      { id: 3, name: "Merbau Engineered Floor Planks", qty: 1850, weight: 21800, dimensions: "180x12x1.8 cm", hs_code: "HS 4409.29.00" }
    ],
    tracking_events: [
      { id: 11, status: "CREATED", location: "Surabaya Industrial Estate", coords: [-7.2500, 112.7500], time: "2026-11-21 09:00", desc: "Cargo registered and sealed." },
      { id: 12, status: "BOOKED", location: "Maersk Tanjung Perak", coords: [-7.1994, 112.7303], time: "2026-11-21 16:00", desc: "Container booked on MV Maersk Surabaya." },
      { id: 13, status: "PICKED_UP", location: "Terminal Teluk Lamong", coords: [-7.2100, 112.6900], time: "2026-11-22 08:30", desc: "Loaded onto vessel." },
      { id: 14, status: "IN_TRANSIT", location: "Timor Sea Transit", coords: [-14.5000, 123.8000], time: "2026-11-24 18:00", desc: "Navigating Australian Economic Zone." }
    ],
    exceptions: []
  },
  {
    id: 303,
    shipment_number: "TRC-2026-S110",
    customer_id: 14,
    customer_name: "Trans-Tasman Freight Express",
    customer_email: "ops@transtasman.com.au",
    customer_company: "Trans-Tasman Pty",
    consignee_name: "Fremantle Industrial Supplies",
    carrier_id: 3,
    carrier_name: "Swire Shipping",
    carrier_code: "SWIRE",
    vessel: "MV Papuan Chief (Voy. 44A)",
    cargo_type: "Industrial Rubber & Conveyor Belt Modules",
    weight_kg: 17500.0,
    volume_cbm: 39.0,
    status: "PICKED_UP",
    origin: { name: "Port of Singapore (PSA)", code: "SGSIN", country: "Singapore", coords: [1.2644, 103.8220] },
    destination: { name: "Port of Fremantle", code: "AUFRE", country: "Australia", coords: [-32.0538, 115.7428] },
    expected_departure: "2026-11-24 10:00:00",
    expected_arrival: "2026-12-04 18:00:00",
    estimated_arrival: "2026-12-04 18:00:00",
    delay_hours: 0,
    delay_severity: "NONE",
    is_delayed: false,
    speed_knots: 0,
    heading_deg: 0,
    weather: { temp: "30°C", condition: "Fair", wind: "9 knots S", waves: "0.8m", baro: "1012 hPa" },
    current_location: "PSA Singapore Holding Berth 7",
    current_coords: [1.2644, 103.8220],
    financials: {
      oceanFreightUsd: 3950,
      terminalHandlingUsd: 490,
      biosecurityFumigationUsd: 380,
      customsDutyUsd: 590,
      totalUsd: 5410,
      paymentStatus: "PENDING"
    },
    items: [
      { id: 4, name: "Reinforced Conveyor Rubber Belt Rolls", qty: 12, weight: 17500, dimensions: "250x250x180 cm", hs_code: "HS 4010.12.00" }
    ],
    tracking_events: [
      { id: 21, status: "CREATED", location: "Jurong Logistics Terminal", coords: [1.3100, 103.7200], time: "2026-11-23 09:30", desc: "Shipment booked." },
      { id: 22, status: "BOOKED", location: "PSA Gate 14", coords: [1.2644, 103.8220], time: "2026-11-23 15:00", desc: "Vessel confirmed." },
      { id: 23, status: "PICKED_UP", location: "PSA Holding Berth 7", coords: [1.2644, 103.8220], time: "2026-11-24 07:00", desc: "Container gated in." }
    ],
    exceptions: []
  },
  {
    id: 304,
    shipment_number: "TRC-2026-D990",
    customer_id: 10,
    customer_name: "PT Agromakmur Sentosa",
    customer_email: "export@agromakmur.co.id",
    customer_company: "PT Agromakmur Timber Exports",
    consignee_name: "Brisbane Construction Hardwoods",
    carrier_id: 4,
    carrier_name: "Evergreen Marine Corp",
    carrier_code: "EVERGREEN",
    vessel: "MV Ever Glory (Voy. 88W)",
    cargo_type: "Certified Balsa Wood & Composite Core Materials",
    weight_kg: 8400.0,
    volume_cbm: 68.0,
    status: "DELIVERED",
    origin: { name: "Port of Tanjung Perak, Surabaya", code: "IDSUB", country: "Indonesia", coords: [-7.1994, 112.7303] },
    destination: { name: "Port of Melbourne, Swanson Dock", code: "AUMEL", country: "Australia", coords: [-37.8497, 144.9125] },
    expected_departure: "2026-11-08 09:00:00",
    expected_arrival: "2026-11-21 16:00:00",
    estimated_arrival: "2026-11-21 15:30:00",
    delay_hours: 0,
    delay_severity: "NONE",
    is_delayed: false,
    speed_knots: 0,
    heading_deg: 0,
    weather: { temp: "19°C", condition: "Sunny", wind: "10 knots W", waves: "N/A", baro: "1022 hPa" },
    current_location: "Melbourne Swanson Dock Yard 3",
    current_coords: [-37.8497, 144.9125],
    financials: {
      oceanFreightUsd: 4200,
      terminalHandlingUsd: 550,
      biosecurityFumigationUsd: 410,
      customsDutyUsd: 640,
      totalUsd: 5800,
      paymentStatus: "PAID"
    },
    items: [
      { id: 5, name: "End-Grain Balsa Core Sheets", qty: 3200, weight: 8400, dimensions: "122x61x2.5 cm", hs_code: "HS 4407.99.10" }
    ],
    tracking_events: [
      { id: 31, status: "CREATED", location: "Surabaya Depot", coords: [-7.1994, 112.7303], time: "2026-11-07 10:00", desc: "Order issued." },
      { id: 32, status: "BOOKED", location: "Evergreen Office", coords: [-7.1994, 112.7303], time: "2026-11-07 16:00", desc: "Vessel confirmed." },
      { id: 33, status: "PICKED_UP", location: "Jamrud Terminal", coords: [-7.1994, 112.7303], time: "2026-11-08 08:30", desc: "Loaded on vessel." },
      { id: 34, status: "IN_TRANSIT", location: "Fremantle Port", coords: [-32.0538, 115.7428], time: "2026-11-15 12:00", desc: "Transit checkpoint." },
      { id: 35, status: "DELIVERED", location: "Melbourne Swanson Dock", coords: [-37.8497, 144.9125], time: "2026-11-21 15:30", desc: "Cleared Australian DAFF biosecurity and released to consignee." }
    ],
    exceptions: []
  }
];

export const GROUP_C_CARRIERS = [
  { id: 4, name: "Evergreen Marine Corp", code: "EVERGREEN", fleet: "Trans-Tasman & Indo-Oz Service", vessels: 18, rating: 4.8, activeOnCorridor: 2 },
  { id: 2, name: "A.P. Moller - Maersk", code: "MAERSK", fleet: "Boomerang Australia Service", vessels: 24, rating: 4.9, activeOnCorridor: 2 },
  { id: 3, name: "Swire Shipping", code: "SWIRE", fleet: "South East Asia - Australia Direct (PAD)", vessels: 12, rating: 4.7, activeOnCorridor: 1 }
];

export const GROUP_C_AUDIT_LOGS = [
  { id: 401, user: "operator_sarah", role: "Logistics Operator", action: "UPDATE_EXCEPTION", model: "ShipmentException", model_id: "TRC-2026-P771", old_val: "OPEN", new_val: "INVESTIGATING (AFAS Verification)", ip: "192.168.1.42", time: "2026-11-22 10:14:02" },
  { id: 402, user: "admin_super", role: "Administrator", action: "VERIFY_POLICY", model: "DelayThreshold", model_id: "GROUP_C_RULE", old_val: "24 Hours", new_val: "Confirmed 24h Threshold (Slide 23)", ip: "127.0.0.1", time: "2026-11-22 09:00:00" },
  { id: 403, user: "operator_sarah", role: "Logistics Operator", action: "DISPATCH_CHECKPOINT", model: "TrackingEvent", model_id: "TRC-2026-P771", old_val: "Fremantle", new_val: "Great Australian Bight (-35.20, 131.50)", ip: "192.168.1.42", time: "2026-11-22 08:45:10" },
  { id: 404, user: "customer_budi", role: "Customer", action: "DOWNLOAD_INVOICE", model: "FreightBilling", model_id: "INV-2026-771AUD", old_val: "-", new_val: "AUD 10,318.00 Invoiced", ip: "180.252.14.9", time: "2026-11-22 11:30:20" }
];
