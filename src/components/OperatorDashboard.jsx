import React from 'react';
import { 
  Ship, 
  MapPin, 
  AlertTriangle, 
  Clock, 
  Play, 
  CheckCircle2, 
  Compass, 
  Navigation, 
  Wind, 
  ArrowRight,
  FileCheck2,
  FileWarning,
  Eye
} from 'lucide-react';
import { GROUP_C_SPEC } from '../data/groupCData';

export default function OperatorDashboard({
  shipments = [],
  onOpenTracking,
  onOpenExceptions,
  onAdvanceStatus,
  onOpenItemsModal
}) {
  const inTransitVessels = shipments.filter(s => s.status === 'IN_TRANSIT');
  const activeExceptions = shipments.flatMap(s => (s.exceptions || []).map(e => ({ ...e, shipment: s })));
  const openExceptions = activeExceptions.filter(e => e.status !== 'RESOLVED');

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Operator Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border border-blue-800/40 rounded-2xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-blue-500/20 text-blue-300 border border-blue-500/40 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                Logistics Operations Desk
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Active Vessel Dispatch & Biosecurity Queue
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Voyage Monitoring & Exception Handling
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Real-time radar tracking across <strong>Surabaya ➔ Benoa ➔ Fremantle ➔ Melbourne</strong>, status transitions, and Australian DAFF biosecurity clearances.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenTracking(shipments[0])}
              className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-lg shadow-cyan-500/25 cursor-pointer flex items-center gap-1.5"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Launch Live Vessel Radar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Operator Operational KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="font-semibold uppercase text-[10px]">Active Vessels at Sea</span>
            <Ship className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black font-mono text-cyan-400">
            {inTransitVessels.length} Vessels
          </div>
          <span className="text-[10px] text-slate-400 block font-mono">
            Average Speed: 19.1 knots
          </span>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="font-semibold uppercase text-[10px]">Biosecurity Clearance</span>
            <FileCheck2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black font-mono text-emerald-400">
            95.4% Rate
          </div>
          <span className="text-[10px] text-emerald-400/90 block">
            AFAS Fumigation Verified
          </span>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="font-semibold uppercase text-[10px]">Open Incidents Queue</span>
            <AlertTriangle className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl font-black font-mono text-red-400">
            {openExceptions.length} Action Needed
          </div>
          <span className="text-[10px] text-red-400/90 block">
            Target SLA: &lt; 8.0 hrs
          </span>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="font-semibold uppercase text-[10px]">Group C Delay Cap</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black font-mono text-amber-300">
            24.0 Hours
          </div>
          <span className="text-[10px] text-slate-400 block font-mono">
            Deterministic Rule (Slide 23)
          </span>
        </div>

      </div>

      {/* Main Grid: Active Vessels Radar + Biosecurity Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Active Ships At Sea (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Navigation className="w-4 h-4 text-cyan-400" />
                Live Trans-Oceanic Voyage Radar
              </h3>
              <p className="text-[11px] text-slate-400">Vessels currently navigating the Indian Ocean & Great Australian Bight</p>
            </div>
          </div>

          <div className="space-y-3">
            {inTransitVessels.map((s) => (
              <div 
                key={s.id}
                className="bg-slate-800/50 border border-slate-700/60 p-4 rounded-xl space-y-3 hover:border-cyan-500/50 transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-cyan-400">{s.shipment_number}</span>
                      <span className="text-[10px] bg-blue-950 text-blue-300 border border-blue-800 px-1.5 py-0.2 rounded font-mono">
                        {s.vessel}
                      </span>
                    </div>
                    <h4 className="font-bold text-sm text-white mt-1">{s.cargo_type}</h4>
                    <p className="text-xs text-slate-400">Shipper: {s.customer_name} • Consignee: {s.consignee_name}</p>
                  </div>

                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                    s.is_delayed ? 'bg-amber-950 text-amber-300 border-amber-800' : 'bg-emerald-950 text-emerald-300 border-emerald-800'
                  }`}>
                    {s.is_delayed ? `DELAY +${s.delay_hours}h` : 'ON-TIME'}
                  </span>
                </div>

                {/* Telemetry Bar */}
                <div className="grid grid-cols-3 gap-2 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800/80 text-[11px] font-mono">
                  <div>
                    <span className="text-slate-500 text-[10px] block">POSITION:</span>
                    <span className="text-white truncate block">{s.current_location}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">SPEED & HEADING:</span>
                    <span className="text-cyan-300">{s.speed_knots} kts • {s.heading_deg}° SE</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block">WEATHER:</span>
                    <span className="text-amber-300">{s.weather.temp} • {s.weather.wind}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="font-mono text-cyan-400">{s.origin.code}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                    <span className="font-mono text-purple-400">{s.destination.code} (Melbourne)</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onOpenTracking(s)}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold rounded border border-slate-700 transition"
                    >
                      Open Live Radar
                    </button>
                    <button
                      onClick={() => onAdvanceStatus(s.id)}
                      className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded transition shadow-sm"
                    >
                      Advance Status ➔
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Biosecurity & Timber Exception Action Desk (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <FileWarning className="w-4 h-4 text-red-400" />
                Australian DAFF Biosecurity Queue
              </h3>
              <p className="text-[11px] text-slate-400">Slide 23 Specific: DOCUMENTATION_ISSUE resolution</p>
            </div>
            <span className="text-xs font-mono font-bold text-red-400 bg-red-950 px-2 py-0.5 rounded border border-red-800">
              {openExceptions.length} Pending
            </span>
          </div>

          <div className="space-y-3">
            {openExceptions.map((ex) => (
              <div 
                key={ex.id}
                className="bg-slate-800/60 border border-red-800/60 p-4 rounded-xl space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-red-400 bg-red-950 px-2 py-0.5 rounded border border-red-800">
                    {ex.type}
                  </span>
                  <span className="text-[10px] font-mono text-amber-300 bg-amber-950 px-1.5 py-0.5 rounded">
                    Status: {ex.status}
                  </span>
                </div>

                <div className="text-xs text-white font-semibold">
                  Cargo: {ex.shipment.shipment_number} ({ex.shipment.cargo_type})
                </div>

                <p className="text-xs text-slate-300 bg-slate-950/80 p-3 rounded-lg border border-slate-800 leading-relaxed">
                  {ex.desc}
                </p>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-slate-400 font-mono">Logged: {ex.detected_at}</span>
                  <button
                    onClick={onOpenExceptions}
                    className="text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
                  >
                    Resolve in Exception Hub ➔
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-1">
            <span className="font-bold text-slate-200 block">Corridor SLA Benchmark:</span>
            <p className="text-[11px]">
              Group C compliance requires all Indonesian hardwood shipments to clear AFAS fumigation checks prior to entering Victorian waters.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
