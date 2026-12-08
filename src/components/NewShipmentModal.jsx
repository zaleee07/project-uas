import React, { useState } from 'react';
import { 
  X, 
  PlusCircle, 
  Ship, 
  CreditCard,
  CheckCircle2,
  RefreshCw,
  Clock
} from 'lucide-react';
import { GROUP_C_CARRIERS, GROUP_C_PORTS, formatFreightAmount, CURRENCY_SYMBOLS } from '../data/groupCData';
import { firebaseEnabled } from '../lib/firebase';

export default function NewShipmentModal({ 
  onClose, 
  onCreateShipment, 
  currency = 'AUD',
  currentUser 
}) {
  const [shipmentNumber, setShipmentNumber] = useState(
    () => `TRC-2026-C${Math.floor(100 + Math.random() * 900)}`
  );

  const [formData, setFormData] = useState({
    customer_name: currentUser?.company || 'PT Agromakmur Sentosa',
    customer_email: firebaseEnabled ? '' : currentUser?.email || 'export@agromakmur.co.id',
    consignee_name: 'Australian Architectural Timbers Pty Ltd (Melbourne)',
    carrier_id: 4, // Evergreen Marine Corp
    origin_id: 1, // Port of Tanjung Perak, Surabaya
    destination_id: 4, // Port of Melbourne
    cargo_type: 'Kiln-Dried Bangkirai Timber Decking',
    weight_kg: 22400,
    volume_cbm: 52.0,
    expected_departure: '2026-12-01T08:00',
    expected_arrival: '2026-12-14T16:00',
    item_name: 'FSC Certified Decking Timber (240x14x2.5 cm)',
    item_qty: 1200
  });

  // 1. SHIPMENT LIFECYCLE (FSM) SELECTION
  const [lifecycleStatus, setLifecycleStatus] = useState('CREATED'); 
  // 'CREATED', 'BOOKED', 'PICKED_UP', 'IN_TRANSIT'

  const lifecycleStages = [
    { id: 'CREATED', label: '1. Created', desc: 'Order issued & AFAS declaration logged', badge: 'Draft Order' },
    { id: 'BOOKED', label: '2. Booked', desc: '40ft container & vessel slot confirmed', badge: 'Slot Reserved' },
    { id: 'PICKED_UP', label: '3. Picked Up', desc: 'Container gated in & loaded on vessel', badge: 'Port Loading' },
    { id: 'IN_TRANSIT', label: '4. In Transit', desc: 'Vessel underway sailing oceanic route', badge: 'Radar Active' }
  ];

  // 2. FINANCIAL & PAYMENT CONFIGURATION
  const [oceanFreight, setOceanFreight] = useState(4600);
  const [terminalHandling, setTerminalHandling] = useState(590);
  const [biosecurityFee, setBiosecurityFee] = useState(430);
  const [customsDuty, setCustomsDuty] = useState(720);
  const [paymentStatus, setPaymentStatus] = useState('PENDING'); // 'PENDING' or 'PAID'
  const [paymentMethod, setPaymentMethod] = useState('va'); // 'va', 'card', 'lc', 'escrow'

  const totalCalculatedUsd = Number(oceanFreight) + Number(terminalHandling) + Number(biosecurityFee) + Number(customsDuty);

  const handleRegenerateCode = () => {
    setShipmentNumber(`TRC-2026-C${Math.floor(100 + Math.random() * 900)}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedCarrier = GROUP_C_CARRIERS.find(c => c.id === Number(formData.carrier_id)) || GROUP_C_CARRIERS[0];
    const selectedOrigin = GROUP_C_PORTS.find(l => l.id === Number(formData.origin_id)) || GROUP_C_PORTS[0];
    const selectedDest = GROUP_C_PORTS.find(l => l.id === Number(formData.destination_id)) || GROUP_C_PORTS[3];

    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const invoiceNumber = `INV-2026-CT-${shipmentNumber.replace('TRC-2026-', '')}`;

    // Generate tracking events according to selected initial lifecycle stage (FSM rules)
    const trackingEvents = [
      {
        id: 1,
        status: 'CREATED',
        location: selectedOrigin.name,
        coords: selectedOrigin.coords,
        time: nowStr,
        desc: `Consignment created by ${currentUser?.name || 'Operator'} with AFAS biosecurity timber declaration.`
      }
    ];

    if (lifecycleStatus === 'BOOKED' || lifecycleStatus === 'PICKED_UP' || lifecycleStatus === 'IN_TRANSIT') {
      trackingEvents.push({
        id: 2,
        status: 'BOOKED',
        location: `${selectedCarrier.name} Booking Desk`,
        coords: selectedOrigin.coords,
        time: nowStr,
        desc: `Vessel slot confirmed on ${selectedCarrier.name} Southern Express.`
      });
    }

    if (lifecycleStatus === 'PICKED_UP' || lifecycleStatus === 'IN_TRANSIT') {
      trackingEvents.push({
        id: 3,
        status: 'PICKED_UP',
        location: `${selectedOrigin.name} Container Terminal`,
        coords: selectedOrigin.coords,
        time: nowStr,
        desc: 'Container gated in, phytosanitary fumigation audit passed, loaded on deck.'
      });
    }

    if (lifecycleStatus === 'IN_TRANSIT') {
      trackingEvents.push({
        id: 4,
        status: 'IN_TRANSIT',
        location: 'Lombok Strait Coastal Passage',
        coords: [-8.7492, 115.2166],
        time: nowStr,
        desc: 'Vessel unmoored, pilot dropped off, navigating south-east into Indian Ocean corridor at 19.2 knots.'
      });
    }

    const newShipment = {
      id: Date.now(),
      shipment_number: shipmentNumber,
      customer_id: 10,
      customer_name: formData.customer_name,
      customer_email: formData.customer_email,
      consignee_name: formData.consignee_name,
      carrier_id: selectedCarrier.id,
      carrier_name: selectedCarrier.name,
      carrier_code: selectedCarrier.code,
      vessel: `${selectedCarrier.name} Southern Express`,
      cargo_type: formData.cargo_type,
      weight_kg: Number(formData.weight_kg),
      volume_cbm: Number(formData.volume_cbm),
      status: lifecycleStatus, // Set from interactive FSM lifecycle selector!
      origin: { name: selectedOrigin.name, code: selectedOrigin.code, coords: selectedOrigin.coords, country: selectedOrigin.country },
      destination: { name: selectedDest.name, code: selectedDest.code, coords: selectedDest.coords, country: selectedDest.country },
      expected_departure: formData.expected_departure.replace('T', ' ') + ':00',
      expected_arrival: formData.expected_arrival.replace('T', ' ') + ':00',
      estimated_arrival: formData.expected_arrival.replace('T', ' ') + ':00',
      delay_hours: 0,
      delay_severity: 'NONE',
      is_delayed: false,
      speed_knots: lifecycleStatus === 'IN_TRANSIT' ? 19.2 : 0,
      heading_deg: lifecycleStatus === 'IN_TRANSIT' ? 142 : 0,
      weather: { temp: "27°C", condition: "Moderate Sea", wind: "12 knots SW", waves: "1.2m", baro: "1015 hPa" },
      current_location: lifecycleStatus === 'IN_TRANSIT' ? 'Indian Ocean Southern Route' : selectedOrigin.name,
      current_coords: lifecycleStatus === 'IN_TRANSIT' ? [-14.5000, 118.2000] : selectedOrigin.coords,
      
      // Financial and Payment Configuration
      financials: {
        oceanFreightUsd: Number(oceanFreight),
        terminalHandlingUsd: Number(terminalHandling),
        biosecurityFumigationUsd: Number(biosecurityFee),
        customsDutyUsd: Number(customsDuty),
        totalUsd: totalCalculatedUsd,
        paymentStatus: paymentStatus, // "PAID" or "PENDING"
        paymentMethod: paymentStatus === 'PAID' ? paymentMethod : null,
        invoiceNumber,
        paidAt: paymentStatus === 'PAID' ? nowStr : null
      },
      items: [
        { 
          id: Date.now(), 
          name: formData.item_name, 
          qty: Number(formData.item_qty), 
          weight: Number(formData.weight_kg), 
          dimensions: "240x14x2.5 cm",
          hs_code: "HS 4407.29.00" 
        }
      ],
      tracking_events: trackingEvents,
      exceptions: []
    };

    onCreateShipment(newShipment);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-4xl shadow-2xl p-6 sm:p-7 space-y-6 my-8 max-h-[92vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-cyan-500/20">
              <PlusCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
                  Group C Corridor
                </span>
                <span className="text-[10px] font-mono text-cyan-400">
                  Southeast Asia ➔ Australia
                </span>
              </div>
              <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                New Consignment Booking & Lifecycle Setup
              </h3>
              <p className="text-xs text-slate-400">
                Lengkapi rute maritim, tentukan status siklus kargo (FSM), dan konfigurasi rincian biaya finansial freight.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl transition cursor-pointer"
            title="Tutup Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 text-xs">
          
          {/* SECTION 1: SHIPMENT LIFECYCLE (FSM) STEPPER & SELECTION */}
          <div className="bg-slate-950/90 border border-cyan-900/40 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5 font-mono">
                <Clock className="w-4 h-4 text-cyan-400" />
                1. Tahapan Siklus Hidup Kargo (Shipment Lifecycle / FSM State)
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Finite State Machine (Slide 06)</span>
            </div>

            <p className="text-slate-400 text-[11px]">
              Tentukan tahapan awal konsinyasi ini dalam alur rantai pasok maritim. Event pelacakan akan dibuat secara otomatis sesuai tahapan yang dipilih:
            </p>

            {/* Stepper Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {lifecycleStages.map((stage) => {
                const isSelected = lifecycleStatus === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setLifecycleStatus(stage.id)}
                    className={`p-3 rounded-xl border text-left transition relative cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-950/80 border-cyan-500 ring-2 ring-cyan-500/30 text-white shadow-lg'
                        : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[10px] font-bold uppercase font-mono px-1.5 py-0.2 rounded ${
                        isSelected ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {stage.badge}
                      </span>
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />}
                    </div>
                    <h5 className="font-bold text-xs text-white mt-1">{stage.label}</h5>
                    <p className="text-[10px] text-slate-400 leading-tight mt-0.5">{stage.desc}</p>
                  </button>
                );
              })}
            </div>

            {/* Visual Stepper Breadcrumb */}
            <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-slate-800/80">
              <span className="flex items-center gap-1">
                Status Terpilih: <strong className="text-cyan-400 font-bold">{lifecycleStatus}</strong>
              </span>
              <span className="text-[10px] text-emerald-400">
                {lifecycleStatus === 'IN_TRANSIT' ? '⚡ Otomatis Mengaktifkan Radar Navigasi Kapal' : '✓ Siap Diterbitkan ke Antrean Port'}
              </span>
            </div>
          </div>

          {/* SECTION 2: CONSIGNMENT DETAILS & ROUTE */}
          <div className="space-y-4 bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 sm:p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 font-mono">
              <Ship className="w-4 h-4 text-blue-400" />
              2. Data Konsinyasi & Rute Pelayaran
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">
                  Nomor Referensi Konsinyasi:
                </label>
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    required
                    value={shipmentNumber}
                    onChange={(e) => setShipmentNumber(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 font-mono text-cyan-400 font-bold"
                  />
                  <button
                    type="button"
                    onClick={handleRegenerateCode}
                    className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition"
                    title="Generate Nomor Baru"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Shipping Line / Carrier:</label>
                <select
                  value={formData.carrier_id}
                  onChange={(e) => setFormData({ ...formData, carrier_id: Number(e.target.value) })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200"
                >
                  {GROUP_C_CARRIERS.map((c) => (
                    <option key={c.id} value={c.id}>{c.name} ({c.code}) - {c.country}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Shipper / Eksportir:</label>
                <input
                  type="text"
                  required
                  value={formData.customer_name}
                  onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Email akun Customer:</label>
                <input
                  type="email"
                  required
                  value={formData.customer_email}
                  onChange={(e) => setFormData({ ...formData, customer_email: e.target.value })}
                  placeholder="email akun Customer yang terdaftar"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200"
                />
                <p className="mt-1 text-[10px] text-slate-400">
                  Isi email akun berperan Customer yang sudah terdaftar, bukan email akun Operator/Admin.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Pelabuhan Muat Asal (Origin Port):</label>
                <select
                  value={formData.origin_id}
                  onChange={(e) => setFormData({ ...formData, origin_id: Number(e.target.value) })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200"
                >
                  {GROUP_C_PORTS.slice(0, 3).map((l) => (
                    <option key={l.id} value={l.id}>{l.name} ({l.code}) - {l.city}, {l.country}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Pelabuhan Bongkar Tujuan (Australia Port):</label>
                <select
                  value={formData.destination_id}
                  onChange={(e) => setFormData({ ...formData, destination_id: Number(e.target.value) })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200"
                >
                  {GROUP_C_PORTS.slice(2, 4).map((l) => (
                    <option key={l.id} value={l.id}>{l.name} ({l.code}) - {l.city}, {l.country}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="text-slate-300 font-semibold block mb-1">Komoditas Kargo / Deskripsi Kayu:</label>
                <input
                  type="text"
                  required
                  value={formData.cargo_type}
                  onChange={(e) => setFormData({ ...formData, cargo_type: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Consignee Penerima (Australia):</label>
                <input
                  type="text"
                  required
                  value={formData.consignee_name}
                  onChange={(e) => setFormData({ ...formData, consignee_name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Berat Kotor (kg):</label>
                <input
                  type="number"
                  required
                  value={formData.weight_kg}
                  onChange={(e) => setFormData({ ...formData, weight_kg: Number(e.target.value) })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 font-mono text-slate-200"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Volume (CBM):</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={formData.volume_cbm}
                  onChange={(e) => setFormData({ ...formData, volume_cbm: Number(e.target.value) })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 font-mono text-slate-200"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">ETD (Keberangkatan):</label>
                <input
                  type="datetime-local"
                  required
                  value={formData.expected_departure}
                  onChange={(e) => setFormData({ ...formData, expected_departure: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200 font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">ETA (Kedatangan):</label>
                <input
                  type="datetime-local"
                  required
                  value={formData.expected_arrival}
                  onChange={(e) => setFormData({ ...formData, expected_arrival: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200 font-mono text-[11px]"
                />
              </div>
            </div>

            {/* Manifest Item Detail */}
            <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl space-y-2">
              <span className="text-[11px] font-bold text-slate-400 block uppercase font-mono">
                Item Manifest (Tabel `shipment_items`):
              </span>
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <input
                    type="text"
                    placeholder="Nama item spesifik..."
                    value={formData.item_name}
                    onChange={(e) => setFormData({ ...formData, item_name: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-slate-200"
                  />
                </div>
                <div>
                  <input
                    type="number"
                    placeholder="Jumlah Pcs"
                    value={formData.item_qty}
                    onChange={(e) => setFormData({ ...formData, item_qty: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 font-mono text-slate-200"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* SECTION 3: PEMBAYARAN FINANSIAL & INVOICING */}
          <div className="bg-slate-950/90 border border-emerald-900/40 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 font-mono">
                <CreditCard className="w-4 h-4 text-emerald-400" />
                3. Pembayaran Finansial Freight & Konfigurasi Tagihan (Invoicing)
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                Multi-Currency: {currency} ({CURRENCY_SYMBOLS[currency]})
              </span>
            </div>

            {/* Tariff Breakdown Inputs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Ocean Freight ($USD):</label>
                <input
                  type="number"
                  value={oceanFreight}
                  onChange={(e) => setOceanFreight(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 font-mono text-white text-xs font-bold"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Terminal Handling / THC ($USD):</label>
                <input
                  type="number"
                  value={terminalHandling}
                  onChange={(e) => setTerminalHandling(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 font-mono text-white text-xs"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">DAFF Biosecurity & AFAS ($USD):</label>
                <input
                  type="number"
                  value={biosecurityFee}
                  onChange={(e) => setBiosecurityFee(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 font-mono text-amber-300 text-xs"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Customs & Port Levy ($USD):</label>
                <input
                  type="number"
                  value={customsDuty}
                  onChange={(e) => setCustomsDuty(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 font-mono text-white text-xs"
                />
              </div>
            </div>

            {/* Total Calculated Freight Display */}
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[11px] text-slate-400 block">Total Freight Landed Cost:</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-base font-mono font-bold text-white">
                    ${totalCalculatedUsd.toLocaleString()} USD
                  </span>
                  <span className="text-xs text-slate-400">≈</span>
                  <span className="text-lg font-mono font-black text-emerald-400">
                    {formatFreightAmount(totalCalculatedUsd, currency)}
                  </span>
                </div>
              </div>

              {/* Payment Status Selection Toggle */}
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-400 font-semibold">Status Bayar Awal:</span>
                <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setPaymentStatus('PENDING')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      paymentStatus === 'PENDING'
                        ? 'bg-amber-500 text-slate-950 shadow-md font-mono'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    PENDING (Tempo)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentStatus('PAID')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      paymentStatus === 'PAID'
                        ? 'bg-emerald-500 text-slate-950 shadow-md font-mono'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    PAID (Lunas Langsung)
                  </button>
                </div>
              </div>
            </div>

            {/* Payment Method Selector if PAID is chosen */}
            {paymentStatus === 'PAID' ? (
              <div className="space-y-2 bg-emerald-950/20 border border-emerald-800/40 p-3 rounded-xl animate-in fade-in duration-150">
                <span className="text-[11px] font-bold text-emerald-300 block">
                  Pilih Metode Pelunasan Langsung:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'va', label: 'Virtual Account', desc: 'BCA / Mandiri / ANZ' },
                    { id: 'card', label: 'Corporate Card', desc: 'Visa / Mastercard' },
                    { id: 'lc', label: 'Letter of Credit', desc: 'Westpac Banking Corp' },
                    { id: 'escrow', label: 'Maritime Escrow', desc: 'Trade Settlement' }
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`p-2 rounded-lg border text-left text-xs transition cursor-pointer ${
                        paymentMethod === m.id
                          ? 'bg-emerald-900 text-white border-emerald-500 font-bold'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      <span className="block">{m.label}</span>
                      <span className="text-[9px] text-slate-400 block">{m.desc}</span>
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-emerald-400 font-mono">
                  ✓ Kwitansi resmi lunas (Official Receipt) dan status karantina port clearance akan langsung dibuka.
                </p>
              </div>
            ) : (
              <div className="p-2.5 rounded-xl bg-amber-950/20 border border-amber-800/40 text-[11px] text-amber-300">
                Tagihan akan berstatus <strong>PENDING</strong>. Eksportir / Customer dapat melunasi tagihan sewaktu-waktu melalui tombol <strong>"Bayar"</strong> di Customer Dashboard atau Shipments Directory.
              </div>
            )}

          </div>

          {/* Action Submit Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition cursor-pointer font-semibold text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold rounded-xl transition shadow-lg shadow-cyan-500/25 flex items-center gap-2 cursor-pointer text-xs"
            >
              <Ship className="w-4 h-4" />
              <span>Terbitkan Konsinyasi ({lifecycleStatus} • {paymentStatus})</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
