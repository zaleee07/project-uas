import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { GROUP_C_SHIPMENTS, GROUP_C_PORTS, formatFreightAmount, convertCurrency } from '../data/groupCData';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Navigation, 
  Compass, 
  Wind, 
  Anchor, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  ArrowRight,
  DollarSign,
  Maximize2,
  ChevronRight,
  Zap,
  Activity
} from 'lucide-react';

// Fix Leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Polyline route coordinates for Southeast Asia → Australia Corridor (Group C)
const CORRIDOR_WAYPOINTS = [
  { name: "Port of Tanjung Perak (Surabaya, ID)", coords: [-7.1994, 112.7303], milestone: "Origin Berth" },
  { name: "Madura Strait Exit Point", coords: [-7.1500, 113.2000], milestone: "Pilotage Out" },
  { name: "Bali Sea & Benoa Passage", coords: [-8.7492, 115.2166], milestone: "Lombok Strait Outbound" },
  { name: "Eastern Indian Ocean Passage", coords: [-14.5000, 114.8000], milestone: "Deep Ocean Transit" },
  { name: "North West Cape, WA", coords: [-21.8000, 114.1000], milestone: "Australian Waters Entry" },
  { name: "Port of Fremantle Approaches", coords: [-32.0538, 115.7428], milestone: "WA Bunkering Stop" },
  { name: "Cape Leeuwin Southwest Pass", coords: [-34.8000, 115.1000], milestone: "Southern Ocean Corridor" },
  { name: "Great Australian Bight Mid-Run", coords: [-36.2000, 126.5000], milestone: "High Seas Transit" },
  { name: "Bass Strait Western Entrance", coords: [-39.1000, 143.5000], milestone: "Port Phillip Approaching" },
  { name: "Port of Melbourne (Swanson Dock)", coords: [-37.8497, 144.9125], milestone: "Final Container Berth" }
];

export default function LiveTrackingMapView({
  shipments = GROUP_C_SHIPMENTS,
  useDemoFallback = true,
  currency = 'AUD',
  onAdvanceStatus,
  currentUserRole
}) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [animProgress, setAnimProgress] = useState(65); // percentage 0 - 100%
  const [simSpeed, setSimSpeed] = useState(1);

  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const movingMarkerRef = useRef(null);
  const polylineRef = useRef(null);
  const staticMarkersRef = useRef([]);

  const shipment = shipments[0] || (useDemoFallback ? GROUP_C_SHIPMENTS[0] : null);

  // Interpolate coordinates along the waypoints path based on percentage
  const getInterpolatedPosition = (progress) => {
    const totalSegments = CORRIDOR_WAYPOINTS.length - 1;
    const scaled = (progress / 100) * totalSegments;
    const segIndex = Math.min(Math.floor(scaled), totalSegments - 1);
    const segT = scaled - segIndex;

    const p1 = CORRIDOR_WAYPOINTS[segIndex].coords;
    const p2 = CORRIDOR_WAYPOINTS[segIndex + 1].coords;

    const lat = p1[0] + (p2[0] - p1[0]) * segT;
    const lng = p1[1] + (p2[1] - p1[1]) * segT;

    return { lat, lng, currentWaypoint: CORRIDOR_WAYPOINTS[segIndex].name };
  };

  // Animation Loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setAnimProgress((prev) => {
        if (prev >= 100) return 0; // loop voyage
        return Math.min(100, prev + 0.35 * simSpeed);
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, simSpeed]);

  // Map Setup & Marker Updates
  useEffect(() => {
    if (!mapRef.current) return;

    if (!mapInstance.current) {
      mapInstance.current = L.map(mapRef.current, {
        center: [-24.0, 126.0],
        zoom: 4,
        scrollWheelZoom: true
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors | CargoTrace Australia Corridor'
      }).addTo(mapInstance.current);

      // Draw corridor polyline with high-contrast glowing neon cyan
      const pathCoords = CORRIDOR_WAYPOINTS.map(w => w.coords);
      polylineRef.current = L.polyline(pathCoords, {
        color: '#06b6d4',
        weight: 4,
        opacity: 0.9,
        dashArray: '8, 8'
      }).addTo(mapInstance.current);

      // Add static port markers
      staticMarkersRef.current.forEach(m => mapInstance.current.removeLayer(m));
      staticMarkersRef.current = [];

      CORRIDOR_WAYPOINTS.forEach((pt, idx) => {
        const isOrigin = idx === 0;
        const isDest = idx === CORRIDOR_WAYPOINTS.length - 1;

        if (isOrigin || isDest || idx === 2 || idx === 5) {
          const color = isOrigin ? '#10b981' : isDest ? '#a855f7' : '#3b82f6';
          const icon = L.divIcon({
            className: 'custom-port-marker',
            html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 2.5px solid white; box-shadow: 0 0 12px ${color};"></div>`,
            iconSize: [14, 14]
          });

          const m = L.marker(pt.coords, { icon })
            .bindPopup(`<b>${pt.name}</b><br><span style="color:${color}; font-weight:bold">${pt.milestone}</span>`)
            .addTo(mapInstance.current);
          staticMarkersRef.current.push(m);
        }
      });
    }

    const map = mapInstance.current;
    const { lat, lng, currentWaypoint } = getInterpolatedPosition(animProgress);

    // Update or Create Animated Vessel Marker with pulsing radar ring
    if (!movingMarkerRef.current) {
      const vesselIcon = L.divIcon({
        className: 'moving-vessel-marker',
        html: `
          <div style="position: relative; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;">
            <div style="position: absolute; width: 34px; height: 34px; border-radius: 50%; background: rgba(6, 182, 212, 0.3); border: 2px solid #06b6d4; animation: ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
            <div style="position: relative; width: 22px; height: 22px; border-radius: 50%; background: #0891b2; border: 2px solid white; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 16px #06b6d4;">
              <span style="font-size: 11px;">🚢</span>
            </div>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });

      movingMarkerRef.current = L.marker([lat, lng], { icon: vesselIcon })
        .bindPopup(`<b>MV Ever Given (Voy. 26C)</b><br>Speed: 19.4 knots<br>Position: ${currentWaypoint}`)
        .addTo(map);
    } else {
      movingMarkerRef.current.setLatLng([lat, lng]);
      movingMarkerRef.current.setPopupContent(
        `<b>MV Ever Given (Voy. 26C)</b><br>Current: ${currentWaypoint}<br>Coords: [${lat.toFixed(2)}, ${lng.toFixed(2)}]<br>Speed: 19.4 knots`
      );
    }
  }, [animProgress]);

  const currentPos = getInterpolatedPosition(animProgress);
  const remainingNm = Math.round(3480 * (1 - animProgress / 100));

  if (!shipment) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center text-sm text-slate-300">
        Belum ada shipment di database untuk ditampilkan di peta.
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      
      {/* Eye-Catching Header Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-cyan-950 to-slate-900 border border-cyan-800/50 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Live Vessel Telemetry (Group C Corridor)
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Surabaya, Indonesia ➔ Melbourne, Australia
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
            <Navigation className="w-6 h-6 text-cyan-400" />
            Trans-Tasman & Indo-Oz Live Voyage Radar
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Real-time coordinate progression, vessel speed monitoring, and DAFF biosecurity clearance checks.
          </p>
        </div>

        {/* Currency & Vessel Selector */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-slate-900/90 border border-slate-700 px-3 py-1.5 rounded-xl text-xs flex items-center gap-2">
            <span className="text-slate-400 font-semibold">Freight Billing:</span>
            <span className="font-mono font-bold text-emerald-400">
              {formatFreightAmount(6700, currency)} ({currency})
            </span>
          </div>

          <button
            onClick={() => {
              setAnimProgress(0);
              setIsPlaying(true);
            }}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 transition"
            title="Reset Voyage to Surabaya"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Interactive Map & Animation Controller */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Animated Leaflet Map (8 cols) */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl flex flex-col space-y-3">
          
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block shadow-sm shadow-emerald-500" />
                <span>Tanjung Perak (ID)</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-purple-400 inline-block shadow-sm shadow-purple-500" />
                <span>Melbourne (AU)</span>
              </div>
            </div>

            {/* Animation Controls */}
            <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition ${
                  isPlaying 
                    ? 'bg-amber-600 text-white shadow-sm' 
                    : 'bg-cyan-600 text-white shadow-sm'
                }`}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                <span>{isPlaying ? 'Pause' : 'Play Live Motion'}</span>
              </button>

              <button
                onClick={() => setAnimProgress(0)}
                className="p-1.5 text-slate-400 hover:text-white"
                title="Rewind to Port of Origin"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <select
                value={simSpeed}
                onChange={(e) => setSimSpeed(Number(e.target.value))}
                className="bg-slate-800 border border-slate-700 text-slate-200 text-[11px] rounded px-2 py-0.5 font-mono"
              >
                <option value={1}>1x Speed</option>
                <option value={2}>2x Speed</option>
                <option value={4}>4x Speed</option>
              </select>
            </div>
          </div>

          {/* Leaflet Map DOM Canvas */}
          <div
            ref={mapRef}
            className="w-full h-[450px] rounded-xl overflow-hidden border border-slate-800 z-10 shadow-inner"
          />

          {/* Voyage Progress Slider */}
          <div className="space-y-1.5 pt-1">
            <div className="flex justify-between text-xs text-slate-300 font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>Voyage Progress: <strong>{animProgress.toFixed(1)}%</strong></span>
              </span>
              <span>Remaining: <strong className="text-cyan-400">{remainingNm} nm</strong></span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="0.5"
              value={animProgress}
              onChange={(e) => setAnimProgress(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Telemetry Footer */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400">
            <div>
              <span className="text-[10px] text-slate-500 block">COORDINATES:</span>
              <span className="text-white font-bold">[{currentPos.lat.toFixed(2)}, {currentPos.lng.toFixed(2)}]</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">VESSEL SPEED:</span>
              <span className="text-cyan-300 font-bold">19.4 knots (Steady)</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">COURSE HEADING:</span>
              <span className="text-amber-300 font-bold">142° South-East</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">WEATHER / SWELL:</span>
              <span className="text-emerald-300 font-bold">2.1m waves • 21°C</span>
            </div>
          </div>
        </div>

        {/* Right: Corridor Specifications & Status Controls (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Active Vessel Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase text-slate-400">Active Consignment</span>
              <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                {shipment.shipment_number}
              </span>
            </div>

            <h3 className="font-bold text-white text-base leading-snug">{shipment.cargo_type}</h3>
            <p className="text-xs text-slate-400">
              Vessel: <strong className="text-slate-200">{shipment.vessel}</strong> ({shipment.carrier_name})
            </p>

            {/* Finite State Machine Progression */}
            <div className="pt-2 border-t border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">FSM Status:</span>
                <span className="font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                  {shipment.status}
                </span>
              </div>

              {currentUserRole !== 'customer' && shipment.status !== 'DELIVERED' && (
                <button
                  onClick={() => onAdvanceStatus(shipment.id)}
                  className="w-full py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs rounded-xl transition shadow-md shadow-cyan-500/20 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Advance Status Lifecycle ➔</span>
                </button>
              )}
            </div>
          </div>

          {/* Group C 24-Hour Delay Rule (Slide 23) */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-400" />
                Group C Delay Rule (Slide 23)
              </span>
              <span className="font-mono text-[10px] text-amber-300 bg-amber-950 px-2 py-0.5 rounded border border-amber-800">
                Threshold: 24h
              </span>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-400">Expected Arrival:</span>
                <span className="text-slate-200">{shipment.expected_arrival}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Estimated Arrival (ETA):</span>
                <span className="text-amber-400 font-bold">{shipment.estimated_arrival}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-slate-800">
                <span className="text-slate-400">Calculated Delay:</span>
                <span className="text-red-400 font-bold">+{shipment.delay_hours} Hours ({shipment.delay_severity})</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              Delay evaluated using deterministic logic: 0-6h LOW, 6-24h MEDIUM, &gt;24h HIGH.
            </p>
          </div>

          {/* Multi-Currency Corridor Freight Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-2 text-xs">
            <span className="font-bold text-white flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              Regional Tariff in {currency}
            </span>

            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between text-slate-300">
                <span>Ocean Freight:</span>
                <span className="text-white font-bold">{formatFreightAmount(4850, currency)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>AFAS Fumigation Audit:</span>
                <span className="text-amber-400 font-bold">{formatFreightAmount(450, currency)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Melbourne Port Dues:</span>
                <span className="text-cyan-400 font-bold">{formatFreightAmount(780, currency)}</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-slate-800 text-xs">
                <span className="text-slate-200 font-bold">Total Landed Amount:</span>
                <span className="text-emerald-400 font-bold">{formatFreightAmount(6700, currency)}</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
