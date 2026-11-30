import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MOCK_SHIPMENTS } from '../data/mockShipments';
import { UNIQUE_GROUP_SCENARIOS } from '../data/milestonesData';
import { 
  Ship, 
  MapPin, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  ArrowRight, 
  RotateCcw, 
  Play, 
  Calendar, 
  CloudRain, 
  ShieldCheck, 
  Layers,
  ChevronRight,
  TrendingUp,
  Sliders
} from 'lucide-react';

// Fix Leaflet's default icon paths
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function LiveSimulator() {
  const [shipments, setShipments] = useState(MOCK_SHIPMENTS);
  const [selectedId, setSelectedId] = useState(101);
  const [selectedGroup, setSelectedGroup] = useState('group-a');
  const [activeTab, setActiveTab] = useState('tracking'); // 'tracking', 'eta', 'exceptions', 'scenarios'
  
  // Interactive ETA Simulator Inputs
  const [etaExpected, setEtaExpected] = useState('2026-11-28T14:00');
  const [etaEstimated, setEtaEstimated] = useState('2026-11-29T02:00');
  const [thresholdHours, setThresholdHours] = useState(12);

  // New Exception Form State
  const [newExType, setNewExType] = useState('CUSTOMS_HOLD');
  const [newExSeverity, setNewExSeverity] = useState('MEDIUM');
  const [newExDesc, setNewExDesc] = useState('');
  const [showAddEx, setShowAddEx] = useState(false);

  // Status transition toast feedback
  const [toastMessage, setToastMessage] = useState(null);

  const mapRef = useRef(null);
  const leafletMapInstance = useRef(null);
  const markersRef = useRef([]);
  const polylineRef = useRef(null);

  const currentShipment = shipments.find((s) => s.id === selectedId) || shipments[0];

  const statusOrder = ['CREATED', 'BOOKED', 'PICKED_UP', 'IN_TRANSIT', 'DELIVERED'];

  // Trigger Toast Notification
  const notify = (msg, type = 'info') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Status Transition Logic
  const handleAdvanceStatus = () => {
    const currentIndex = statusOrder.indexOf(currentShipment.status);
    if (currentIndex === -1 || currentIndex >= statusOrder.length - 1) {
      notify('Status DELIVERED adalah terminal state! Tidak dapat maju kembali sesuai aturan bisnis Slide 06.', 'error');
      return;
    }

    const nextStatus = statusOrder[currentIndex + 1];
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);

    const newEvent = {
      id: Date.now(),
      status: nextStatus,
      location: nextStatus === 'DELIVERED' ? currentShipment.destination.name : 'Next Terminal Checkpoint',
      coords: nextStatus === 'DELIVERED' ? currentShipment.destination.coords : [currentShipment.origin.coords[0] + 5, currentShipment.origin.coords[1] + 15],
      time: nowStr,
      desc: `Status berhasil diperbarui ke ${nextStatus} melalui ShipmentService backend validation.`
    };

    const updatedShipments = shipments.map((s) => {
      if (s.id === currentShipment.id) {
        return {
          ...s,
          status: nextStatus,
          current_location: newEvent.location,
          tracking_events: [...s.tracking_events, newEvent]
        };
      }
      return s;
    });

    setShipments(updatedShipments);
    notify(`Transisi status berhasil: ${currentShipment.status} ➔ ${nextStatus}`, 'success');
  };

  // Reset demo data
  const handleResetDemo = () => {
    setShipments(MOCK_SHIPMENTS);
    notify('Data simulasi di-reset ke nilai default.', 'info');
  };

  // Exception Status Transition (OPEN -> INVESTIGATING -> RESOLVED)
  const handleCycleExceptionStatus = (exId) => {
    const updated = shipments.map((s) => {
      if (s.id === currentShipment.id) {
        const updatedExceptions = s.exceptions.map((ex) => {
          if (ex.id === exId) {
            const nextSt = ex.status === 'OPEN' ? 'INVESTIGATING' : ex.status === 'INVESTIGATING' ? 'RESOLVED' : 'OPEN';
            return { ...ex, status: nextSt };
          }
          return ex;
        });
        return { ...s, exceptions: updatedExceptions };
      }
      return s;
    });
    setShipments(updated);
    notify('Status Exception berhasil diubah.', 'success');
  };

  // Add Exception
  const handleAddException = (e) => {
    e.preventDefault();
    if (!newExDesc.trim()) return;

    const newEx = {
      id: Date.now(),
      type: newExType,
      severity: newExSeverity,
      status: 'OPEN',
      detected_at: new Date().toISOString().replace('T', ' ').substring(0, 19),
      desc: newExDesc
    };

    const updated = shipments.map((s) => {
      if (s.id === currentShipment.id) {
        return {
          ...s,
          is_delayed: true,
          delay_severity: newExSeverity === 'CRITICAL' ? 'HIGH' : newExSeverity,
          exceptions: [newEx, ...s.exceptions]
        };
      }
      return s;
    });

    setShipments(updated);
    setNewExDesc('');
    setShowAddEx(false);
    notify(`Exception ${newExType} berhasil dicatat dan memicu delay flag!`, 'error');
  };

  // Calculate dynamic ETA delay in the interactive calculator
  const calculateDelay = () => {
    const exp = new Date(etaExpected);
    const est = new Date(etaEstimated);
    const diffMs = est - exp;
    const diffHours = Math.round(diffMs / (1000 * 60 * 60));

    let severity = 'NONE';
    if (diffHours > 0) {
      if (diffHours <= 6) {
        severity = 'LOW';
      } else if (diffHours <= thresholdHours) {
        severity = 'MEDIUM';
      } else {
        severity = 'HIGH';
      }
    }

    return {
      hours: Math.max(0, diffHours),
      isDelayed: diffHours > 0,
      severity
    };
  };

  const calculatedResult = calculateDelay();

  // Leaflet Map Initialization & Updates
  useEffect(() => {
    if (!mapRef.current) return;

    // Create Map if not created
    if (!leafletMapInstance.current) {
      leafletMapInstance.current = L.map(mapRef.current, {
        center: [15, 60],
        zoom: 3,
        scrollWheelZoom: true
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(leafletMapInstance.current);
    }

    const map = leafletMapInstance.current;

    // Clear old markers and polyline
    markersRef.current.forEach((m) => map.removeLayer(m));
    markersRef.current = [];
    if (polylineRef.current) {
      map.removeLayer(polylineRef.current);
    }

    // Collect coordinates from shipment
    const points = [];

    // Origin Marker
    const originIcon = L.divIcon({
      className: 'custom-map-icon',
      html: `<div style="background-color: #10b981; width: 14px; height: 14px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px rgba(16,185,129,0.8);"></div>`,
      iconSize: [14, 14]
    });
    const originMarker = L.marker(currentShipment.origin.coords, { icon: originIcon })
      .bindPopup(`<b>Origin: ${currentShipment.origin.name}</b><br>Departed: ${currentShipment.expected_departure}`)
      .addTo(map);
    markersRef.current.push(originMarker);
    points.push(currentShipment.origin.coords);

    // Waypoints from tracking events
    currentShipment.tracking_events.forEach((evt, idx) => {
      if (evt.coords) {
        const isLatest = idx === currentShipment.tracking_events.length - 1;
        const color = isLatest ? '#3b82f6' : '#64748b';
        const checkpointIcon = L.divIcon({
          className: 'custom-map-icon',
          html: `<div style="background-color: ${color}; width: ${isLatest ? '16px' : '10px'}; height: ${isLatest ? '16px' : '10px'}; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 8px ${color};"></div>`,
          iconSize: [16, 16]
        });

        const checkpointMarker = L.marker(evt.coords, { icon: checkpointIcon })
          .bindPopup(`<b>Checkpoint: ${evt.location}</b><br>Status: ${evt.status}<br>Time: ${evt.time}<br><i>${evt.desc}</i>`)
          .addTo(map);
        markersRef.current.push(checkpointMarker);
        points.push(evt.coords);
      }
    });

    // Destination Marker
    const destIcon = L.divIcon({
      className: 'custom-map-icon',
      html: `<div style="background-color: #a855f7; width: 14px; height: 14px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px rgba(168,85,247,0.8);"></div>`,
      iconSize: [14, 14]
    });
    const destMarker = L.marker(currentShipment.destination.coords, { icon: destIcon })
      .bindPopup(`<b>Destination: ${currentShipment.destination.name}</b><br>Expected Arrival: ${currentShipment.expected_arrival}`)
      .addTo(map);
    markersRef.current.push(destMarker);
    points.push(currentShipment.destination.coords);

    // Draw Polyline Route
    if (points.length >= 2) {
      polylineRef.current = L.polyline(points, {
        color: '#38bdf8',
        weight: 3.5,
        opacity: 0.85,
        dashArray: '5, 8'
      }).addTo(map);

      // Fit bounds with smooth padding
      try {
        const bounds = L.latLngBounds(points);
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 6 });
      } catch (e) {
        // Fallback
      }
    }
  }, [currentShipment]);

  return (
    <div className="space-y-6 pb-16">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold flex items-center gap-2 border animate-in slide-in-from-bottom duration-200 ${
          toastMessage.type === 'error' ? 'bg-red-950/90 text-red-200 border-red-800' :
          toastMessage.type === 'success' ? 'bg-emerald-950/90 text-emerald-200 border-emerald-800' :
          'bg-blue-950/90 text-blue-200 border-blue-800'
        }`}>
          {toastMessage.type === 'error' ? <AlertTriangle className="w-4 h-4 text-red-400" /> : <CheckCircle className="w-4 h-4 text-emerald-400" />}
          <span>{toastMessage.msg}</span>
        </div>
      )}

      {/* Simulator Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              Live Prototype Sandbox
            </span>
            <span className="text-xs text-slate-400">Slide 06, 07, 08, 09, 10, 23</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Ship className="w-6 h-6 text-blue-400" />
            CargoTrace Operational Console
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Simulasi interaktif pemetaan rute Leaflet OSM, Finite State Machine lifecycle, kalkulasi ETA delay otomatis, dan penanganan exception.
          </p>
        </div>

        {/* Shipment Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <label className="text-xs text-slate-400 font-medium">Pilih Shipment:</label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(Number(e.target.value))}
            className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg px-3 py-2 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {shipments.map((s) => (
              <option key={s.id} value={s.id}>
                {s.shipment_number} ({s.cargo_type.substring(0, 20)}... - {s.status})
              </option>
            ))}
          </select>

          <button
            onClick={handleResetDemo}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition"
            title="Reset Data Simulasi"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Shipment Snapshot Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Status Saat Ini</span>
          <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded inline-block mt-1 ${
            currentShipment.status === 'DELIVERED' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
            currentShipment.status === 'IN_TRANSIT' ? 'bg-blue-950 text-blue-300 border border-blue-800' :
            'bg-amber-950 text-amber-300 border border-amber-800'
          }`}>
            {currentShipment.status}
          </span>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Carrier & Kapal</span>
          <span className="text-xs font-bold text-white block mt-1 truncate">{currentShipment.carrier.name}</span>
          <span className="text-[10px] text-slate-400 font-mono">{currentShipment.carrier.vessel}</span>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Rute Perjalanan</span>
          <span className="text-xs font-bold text-white block mt-1 truncate">{currentShipment.origin.code} ➔ {currentShipment.destination.code}</span>
          <span className="text-[10px] text-slate-400 truncate block">{currentShipment.destination.country}</span>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Muatan Kargo</span>
          <span className="text-xs font-bold text-white block mt-1 truncate">{(currentShipment.weight_kg / 1000).toFixed(1)} Ton</span>
          <span className="text-[10px] text-slate-400">{currentShipment.volume_cbm} CBM</span>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Kondisi Cuaca (API)</span>
          <span className="text-xs font-bold text-cyan-300 block mt-1">{currentShipment.weather.condition}</span>
          <span className="text-[10px] text-slate-400">{currentShipment.weather.temp} • {currentShipment.weather.wind}</span>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Delay & Severity</span>
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${
              !currentShipment.is_delayed ? 'bg-emerald-950 text-emerald-300' :
              currentShipment.delay_severity === 'HIGH' ? 'bg-red-950 text-red-300 border border-red-800' :
              'bg-amber-950 text-amber-300 border border-amber-800'
            }`}>
              {currentShipment.is_delayed ? `+${currentShipment.delay_hours} Jam (${currentShipment.delay_severity})` : 'ON-TIME'}
            </span>
          </div>
        </div>
      </div>

      {/* Lifecycle Finite State Machine Visualizer */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              Finite State Machine: Validated Status Transition (Slide 06)
            </h3>
            <p className="text-[11px] text-slate-400">
              Backend menolak lompatan status ilegal atau status mundur dari terminal state DELIVERED.
            </p>
          </div>

          <button
            onClick={handleAdvanceStatus}
            disabled={currentShipment.status === 'DELIVERED'}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold px-4 py-2 rounded-xl disabled:opacity-40 disabled:pointer-events-none transition shadow-md shadow-blue-500/20 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Majukan Status Lifecycle Berikutnya ➔</span>
          </button>
        </div>

        {/* Stepper Progress */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
          {statusOrder.map((step, idx) => {
            const currentIdx = statusOrder.indexOf(currentShipment.status);
            const isCompleted = idx < currentIdx;
            const isCurrent = idx === currentIdx;

            return (
              <div
                key={step}
                className={`p-3 rounded-xl border text-center transition ${
                  isCurrent
                    ? 'bg-blue-900/40 border-blue-500 ring-2 ring-blue-500/30'
                    : isCompleted
                    ? 'bg-emerald-950/30 border-emerald-800/60 text-slate-300'
                    : 'bg-slate-900/40 border-slate-800 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  {isCompleted ? (
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  ) : isCurrent ? (
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-slate-700" />
                  )}
                  <span className="text-[11px] font-mono font-bold">{step}</span>
                </div>
                <p className="text-[10px] text-slate-400">
                  {idx === 0 ? 'Draft Order' :
                   idx === 1 ? 'Carrier Booked' :
                   idx === 2 ? 'Origin Picked' :
                   idx === 3 ? 'Sea/Air Transit' : 'Final Received'}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Interactive Map + Timeline / Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Leaflet Map (7 Cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Leaflet.js + OpenStreetMap Global Route (Slide 09)
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Origin
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" /> Checkpoints
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500 inline-block" /> Destinasi
              </span>
            </div>
          </div>

          {/* Map Container */}
          <div 
            ref={mapRef} 
            className="w-full h-[420px] rounded-xl overflow-hidden border border-slate-800 z-10"
          />

          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
            <span>Posisi Terkini: <strong className="text-white">{currentShipment.current_location}</strong></span>
            <span>Tiles: © OpenStreetMap contributors</span>
          </div>
        </div>

        {/* Right Column: Tabbed Panels (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col space-y-4">
          
          {/* Sub Tabs */}
          <div className="flex items-center gap-1 border-b border-slate-800 pb-2">
            {[
              { id: 'tracking', label: 'Timeline Perjalanan', icon: Clock },
              { id: 'eta', label: 'Kalkulator ETA', icon: TrendingUp },
              { id: 'exceptions', label: `Exceptions (${currentShipment.exceptions.length})`, icon: AlertTriangle },
              { id: 'scenarios', label: 'Skenario Kelompok', icon: Sliders }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: Chronological Tracking Timeline (Slide 07) */}
          {activeTab === 'tracking' && (
            <div className="space-y-4 overflow-y-auto max-h-[380px] pr-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Riwayat Checkpoint Kronologis (Append-Only)</span>
                <span>{currentShipment.tracking_events.length} Titik</span>
              </div>

              <div className="relative pl-6 space-y-5 before:content-[''] before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
                {currentShipment.tracking_events.map((evt, idx) => (
                  <div key={evt.id} className="relative group">
                    {/* Bullet */}
                    <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-slate-800 border-2 border-blue-500 group-hover:scale-125 transition" />
                    
                    <div className="bg-slate-800/60 border border-slate-700/60 p-3 rounded-xl space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-xs text-blue-400">{evt.status}</span>
                        <span className="text-[10px] text-slate-400 font-mono">{evt.time}</span>
                      </div>
                      <span className="text-xs font-semibold text-white block">{evt.location}</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{evt.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: Dynamic ETA & Delay Calculator (Slide 08) */}
          {activeTab === 'eta' && (
            <div className="space-y-4 text-xs">
              <div className="bg-blue-950/40 border border-blue-800/40 p-3 rounded-xl text-blue-200">
                <span className="font-bold block mb-1">Formula Deterministik (Slide 08):</span>
                <span>Delay = max(0, Estimated Arrival - Expected Arrival)</span>
                <div className="mt-1 text-[11px] text-slate-300">
                  0-6 jam: <strong>LOW</strong> | 6-24 jam: <strong>MEDIUM</strong> | &gt;24 jam: <strong>HIGH</strong>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-slate-300 block mb-1 font-semibold">Expected Arrival (Jadwal Perjanjian Awal):</label>
                  <input
                    type="datetime-local"
                    value={etaExpected}
                    onChange={(e) => setEtaExpected(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200 font-mono text-xs focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="text-slate-300 block mb-1 font-semibold">Estimated Arrival (ETA Dinamis Real-Time):</label>
                  <input
                    type="datetime-local"
                    value={etaEstimated}
                    onChange={(e) => setEtaEstimated(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200 font-mono text-xs focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="text-slate-300 block mb-1 font-semibold">Ambang Batas Kelompok (Threshold): {thresholdHours} Jam</label>
                  <input
                    type="range"
                    min="6"
                    max="48"
                    step="6"
                    value={thresholdHours}
                    onChange={(e) => setThresholdHours(Number(e.target.value))}
                    className="w-full accent-blue-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>6 Jam</span>
                    <span>12 Jam (Gr. A)</span>
                    <span>18 Jam (Gr. B)</span>
                    <span>24 Jam (Gr. C)</span>
                    <span>48 Jam</span>
                  </div>
                </div>

                {/* Calculation Output Box */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Hasil Evaluasi Status:</span>
                    <span className={`font-bold px-2 py-0.5 rounded ${
                      !calculatedResult.isDelayed ? 'bg-emerald-950 text-emerald-300' : 'bg-red-950 text-red-300'
                    }`}>
                      {calculatedResult.isDelayed ? 'DELAY DETECTED' : 'ON TIME'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Durasi Keterlambatan:</span>
                    <span className="font-mono font-bold text-white text-sm">{calculatedResult.hours} Jam</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Tingkat Keparahan (Severity):</span>
                    <span className={`font-bold uppercase px-2 py-0.5 rounded ${
                      calculatedResult.severity === 'HIGH' ? 'bg-red-950 text-red-400 border border-red-800' :
                      calculatedResult.severity === 'MEDIUM' ? 'bg-amber-950 text-amber-300 border border-amber-800' :
                      calculatedResult.severity === 'LOW' ? 'bg-yellow-950 text-yellow-300 border border-yellow-800' :
                      'bg-slate-800 text-slate-400'
                    }`}>
                      {calculatedResult.severity}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Exception Management (Slide 08) */}
          {activeTab === 'exceptions' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Daftar Kendala & Gangguan Kargo</span>
                <button
                  onClick={() => setShowAddEx(!showAddEx)}
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300 cursor-pointer"
                >
                  {showAddEx ? 'Batal' : '+ Tambah Exception'}
                </button>
              </div>

              {/* Form to log new exception */}
              {showAddEx && (
                <form onSubmit={handleAddException} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Tipe Kendala</label>
                      <select
                        value={newExType}
                        onChange={(e) => setNewExType(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-slate-200"
                      >
                        <option value="CUSTOMS_HOLD">CUSTOMS_HOLD</option>
                        <option value="WEATHER_DELAY">WEATHER_DELAY</option>
                        <option value="PORT_CONGESTION">PORT_CONGESTION</option>
                        <option value="DAMAGED">DAMAGED</option>
                        <option value="MISROUTED">MISROUTED</option>
                        <option value="DOCUMENTATION_ISSUE">DOCUMENTATION_ISSUE</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Severity</label>
                      <select
                        value={newExSeverity}
                        onChange={(e) => setNewExSeverity(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-slate-200"
                      >
                        <option value="LOW">LOW</option>
                        <option value="MEDIUM">MEDIUM</option>
                        <option value="CRITICAL">CRITICAL</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Deskripsi Kendala</label>
                    <textarea
                      value={newExDesc}
                      onChange={(e) => setNewExDesc(e.target.value)}
                      placeholder="Jelaskan anomali yang terjadi di lapangan..."
                      rows={2}
                      className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-slate-200 placeholder-slate-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-1.5 rounded transition cursor-pointer"
                  >
                    Simpan Exception & Trigger Delay
                  </button>
                </form>
              )}

              {/* Exception Cards */}
              <div className="space-y-2.5 overflow-y-auto max-h-[300px]">
                {currentShipment.exceptions.length === 0 ? (
                  <div className="text-center py-8 text-xs text-slate-500">
                    Tidak ada anomali atau exception aktif pada kargo ini.
                  </div>
                ) : (
                  currentShipment.exceptions.map((ex) => (
                    <div key={ex.id} className="bg-slate-800/60 border border-slate-700/70 p-3 rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-xs text-red-400">{ex.type}</span>
                        <button
                          onClick={() => handleCycleExceptionStatus(ex.id)}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded cursor-pointer transition ${
                            ex.status === 'RESOLVED' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                            ex.status === 'INVESTIGATING' ? 'bg-amber-950 text-amber-300 border border-amber-800' :
                            'bg-red-950 text-red-300 border border-red-800'
                          }`}
                          title="Klik untuk ubah status: OPEN ➔ INVESTIGATING ➔ RESOLVED"
                        >
                          {ex.status} ↻
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-300">{ex.desc}</p>
                      <div className="text-[10px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-700/50">
                        <span>Severity: <strong className="text-amber-300">{ex.severity}</strong></span>
                        <span>Waktu: {ex.detected_at}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 4: Skenario Unik Kelompok (Slide 23) */}
          {activeTab === 'scenarios' && (
            <div className="space-y-3 text-xs">
              <span className="text-slate-400 block">Pilih Parameter Skenario Kelompok Anda (Slide 23):</span>
              <div className="space-y-2">
                {UNIQUE_GROUP_SCENARIOS.map((sc) => (
                  <div
                    key={sc.groupId}
                    onClick={() => {
                      setSelectedGroup(sc.groupId);
                      const matching = shipments.find((s) => s.group_scenario === sc.groupId);
                      if (matching) setSelectedId(matching.id);
                    }}
                    className={`p-3 rounded-xl border cursor-pointer transition ${
                      selectedGroup === sc.groupId
                        ? 'bg-blue-950/60 border-blue-500 ring-1 ring-blue-500'
                        : 'bg-slate-800/40 border-slate-700/60 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-white">{sc.name} ({sc.badge})</span>
                      <span className="font-mono text-[10px] bg-amber-950 text-amber-300 px-1.5 py-0.5 rounded">
                        Threshold: {sc.delayThreshold}h
                      </span>
                    </div>
                    <span className="text-[11px] text-blue-300 block mb-1">{sc.route}</span>
                    <p className="text-[10px] text-slate-400 leading-tight">{sc.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
