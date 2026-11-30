import React from 'react';
import { 
  Ship, 
  Package, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  MapPin, 
  ArrowRight, 
  Activity, 
  Building2, 
  ExternalLink,
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';

export default function DashboardView({
  shipments = [],
  carriers = [],
  onSelectShipment,
  onOpenTracking,
  currentUserRole,
  onOpenNewShipment,
  currentScenario
}) {
  // Compute real metrics from database/shipments state (Slide 10)
  const totalShipments = shipments.length;
  const inTransitCount = shipments.filter((s) => s.status === 'IN_TRANSIT').length;
  const deliveredCount = shipments.filter((s) => s.status === 'DELIVERED').length;
  const delayedShipments = shipments.filter((s) => s.is_delayed && s.status !== 'DELIVERED');
  const delayedCount = delayedShipments.length;

  const totalExceptions = shipments.reduce((acc, s) => acc + (s.exceptions ? s.exceptions.filter(e => e.status !== 'RESOLVED').length : 0), 0);

  const onTimeRate = totalShipments > 0 
    ? Math.round(((totalShipments - delayedCount) / totalShipments) * 100) 
    : 100;

  const delayRate = totalShipments > 0
    ? Math.round((delayedCount / totalShipments) * 100)
    : 0;

  // Status breakdown
  const statusCounts = {
    CREATED: shipments.filter((s) => s.status === 'CREATED').length,
    BOOKED: shipments.filter((s) => s.status === 'BOOKED').length,
    PICKED_UP: shipments.filter((s) => s.status === 'PICKED_UP').length,
    IN_TRANSIT: shipments.filter((s) => s.status === 'IN_TRANSIT').length,
    DELIVERED: shipments.filter((s) => s.status === 'DELIVERED').length
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Top Banner: Global Supply Chain Health & Scenario */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              Operational Visibility Hub
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Database-Driven Dynamic Metrics (Slide 10)
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Executive Shipment Operations Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Visibilitas global kontainer maritim dan kargo udara real-time, deteksi keterlambatan otomatis, dan status anomali pengiriman.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {currentUserRole !== 'customer' && (
            <button
              onClick={onOpenNewShipment}
              className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition shadow-lg shadow-cyan-500/20 cursor-pointer"
            >
              + Buat Shipment Baru
            </button>
          )}
          <button
            onClick={() => onOpenTracking(shipments[0])}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            Buka Peta Global
          </button>
        </div>
      </div>

      {/* KPI Metric Stat Cards (Slide 10 Requirement) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        
        {/* Total Shipments */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase text-slate-400">Total Kargo</span>
            <Package className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black font-mono text-white">{totalShipments}</div>
          <span className="text-[10px] text-cyan-400 flex items-center gap-1">
            <Activity className="w-3 h-3" /> Live Database Sync
          </span>
        </div>

        {/* In Transit */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase text-slate-400">In Transit</span>
            <Ship className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-black font-mono text-blue-400">{inTransitCount}</div>
          <span className="text-[10px] text-slate-400">Pelayaran & Penerbangan</span>
        </div>

        {/* Delivered */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase text-slate-400">Delivered</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black font-mono text-emerald-400">{deliveredCount}</div>
          <span className="text-[10px] text-emerald-400">Terminal State Terkunci</span>
        </div>

        {/* Delayed Count */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase text-slate-400">Delayed</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black font-mono text-amber-400">{delayedCount}</div>
          <span className="text-[10px] text-amber-400/90 font-mono">Rate: {delayRate}%</span>
        </div>

        {/* Open Exceptions */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase text-slate-400">Open Exceptions</span>
            <AlertTriangle className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl font-black font-mono text-red-400">{totalExceptions}</div>
          <span className="text-[10px] text-red-400">Perlu Penanganan</span>
        </div>

        {/* On-Time Rate KPI */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase text-slate-400">On-Time KPI</span>
            <TrendingUp className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-2xl font-black font-mono text-teal-400">{onTimeRate}%</div>
          <span className="text-[10px] text-slate-400">Target SLA: &gt;85%</span>
        </div>

      </div>

      {/* Visual Analytics Grid: Status Distribution & Carrier Fleet Volume */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Chart: Status Lifecycle Progress (7 Cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                Distribusi Status Siklus Hidup (Finite State Machine - Slide 06)
              </h3>
              <p className="text-[11px] text-slate-400">
                Penyebaran kargo berdasarkan state transisi saat ini.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-800 px-2 py-0.5 rounded">
              {totalShipments} Kargo
            </span>
          </div>

          {/* Custom Visual Distribution Bar */}
          <div className="space-y-3 pt-1">
            {Object.entries(statusCounts).map(([status, count]) => {
              const pct = totalShipments > 0 ? Math.round((count / totalShipments) * 100) : 0;
              return (
                <div key={status} className="space-y-1 text-xs">
                  <div className="flex items-center justify-between font-mono">
                    <span className="font-semibold text-slate-300">{status}</span>
                    <span className="text-slate-400">{count} kargo ({pct}%)</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-2.5 rounded-full transition-all duration-500 ${
                        status === 'DELIVERED' ? 'bg-emerald-500' :
                        status === 'IN_TRANSIT' ? 'bg-cyan-500' :
                        status === 'PICKED_UP' ? 'bg-blue-500' :
                        status === 'BOOKED' ? 'bg-indigo-500' : 'bg-slate-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Alur Transisi Baku: <strong className="text-slate-200">CREATED ➔ BOOKED ➔ PICKED_UP ➔ IN_TRANSIT ➔ DELIVERED</strong></span>
            <span className="text-amber-400">Terminal: DELIVERED</span>
          </div>
        </div>

        {/* Right Chart: Carrier Volume & Health (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-indigo-400" />
                Mitra Angkut Logistik (Carriers - Slide 11)
              </h3>
              <p className="text-[11px] text-slate-400">SLA Rating & Volume Kargo Aktif</p>
            </div>
            <span className="text-xs font-mono text-slate-400">5 Mitra</span>
          </div>

          <div className="space-y-2.5">
            {carriers.map((c) => (
              <div key={c.id} className="bg-slate-800/50 border border-slate-700/60 p-3 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{c.name}</span>
                    <span className="text-[9px] bg-slate-700 px-1.5 py-0.2 rounded font-mono text-cyan-300">{c.code}</span>
                  </div>
                  <span className="text-[10px] text-slate-400">{c.mode} • Rating: ⭐ {c.rating}</span>
                </div>

                <div className="text-right font-mono">
                  <span className="font-bold text-cyan-400 text-sm">{c.activeShipments}</span>
                  <span className="text-[10px] text-slate-500 block">kargo</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-indigo-950/40 border border-indigo-800/40 p-2.5 rounded-xl text-[11px] text-indigo-200 flex items-center gap-2">
            <Info className="w-4 h-4 shrink-0 text-indigo-400" />
            <span>Keterhubungan relasi: <code>shipments.carrier_id ➔ carriers.id</code> (Slide 11).</span>
          </div>
        </div>

      </div>

      {/* Active Exceptions Alert Callout (If any) */}
      {delayedShipments.length > 0 && (
        <div className="bg-red-950/40 border border-red-800/60 rounded-2xl p-4 shadow-xl flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-red-300 uppercase tracking-wider">
                Perhatian Operasional: {delayedShipments.length} Kargo Mengalami Keterlambatan / Exception
              </span>
              <span className="text-[10px] font-mono text-red-400 bg-red-950 px-2 py-0.5 rounded border border-red-800">
                Deterministik ETA Rule (Slide 08)
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Kargo <strong className="text-white font-mono">{delayedShipments.map(s => s.shipment_number).join(', ')}</strong> melampaui jadwal toleransi waktu akibat cuaca ekstrem atau karantina bea cukai. Silakan buka tab <strong>Exceptions Hub</strong> untuk eskalasi tiket.
            </p>
          </div>
        </div>
      )}

      {/* Recent Shipments Quick Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Ship className="w-4 h-4 text-cyan-400" />
              Daftar Kargo Terkini dalam Pantauan
            </h3>
            <p className="text-[11px] text-slate-400">
              Pelacakan nomor resi, armada carrier, rute origin-destinasi, dan status delay.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                <th className="py-2.5 px-3">No. Shipment</th>
                <th className="py-2.5 px-3">Customer</th>
                <th className="py-2.5 px-3">Carrier / Kapal</th>
                <th className="py-2.5 px-3">Rute Pelabuhan</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Keterlambatan (ETA)</th>
                <th className="py-2.5 px-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {shipments.slice(0, 5).map((s) => (
                <tr key={s.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 px-3 font-mono font-bold text-cyan-400">
                    {s.shipment_number}
                  </td>
                  <td className="py-3 px-3 text-slate-200 font-medium">
                    {s.customer_name}
                  </td>
                  <td className="py-3 px-3 text-slate-300">
                    <span className="font-semibold block">{s.carrier_name}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{s.vessel}</span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                      <span>{s.origin.code}</span>
                      <ArrowRight className="w-3 h-3 text-slate-500" />
                      <span>{s.destination.code}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 block truncate max-w-xs">{s.destination.country}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                      s.status === 'DELIVERED' ? 'bg-emerald-950 text-emerald-300 border-emerald-800' :
                      s.status === 'IN_TRANSIT' ? 'bg-cyan-950 text-cyan-300 border-cyan-800' :
                      s.status === 'PICKED_UP' ? 'bg-blue-950 text-blue-300 border-blue-800' :
                      'bg-slate-800 text-slate-300 border-slate-700'
                    }`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    {s.is_delayed ? (
                      <span className="text-[10px] font-bold text-amber-300 bg-amber-950 px-2 py-0.5 rounded border border-amber-800 font-mono">
                        +{s.delay_hours}h ({s.delay_severity})
                      </span>
                    ) : (
                      <span className="text-[10px] text-emerald-400 font-semibold font-mono">
                        ON TIME
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onOpenTracking(s)}
                        className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[11px] font-semibold rounded border border-slate-700 transition"
                      >
                        Peta & Timeline
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
