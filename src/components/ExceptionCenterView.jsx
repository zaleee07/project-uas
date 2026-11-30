import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Filter, 
  CheckCircle2, 
  Clock, 
  PlusCircle, 
  Search, 
  ShieldAlert, 
  ArrowRight,
  FileCheck2,
  FileWarning,
  Sparkles
} from 'lucide-react';

export default function ExceptionCenterView({
  shipments = [],
  onUpdateExceptionStatus,
  onAddException,
  currentUserRole
}) {
  const [filterStatus, setFilterStatus] = useState('ALL'); // 'ALL', 'OPEN', 'INVESTIGATING', 'RESOLVED'
  const [filterType, setFilterType] = useState('ALL');
  const [showLogModal, setShowLogModal] = useState(false);

  // New exception form
  const [targetShipmentId, setTargetShipmentId] = useState(shipments[0]?.id || 301);
  const [newType, setNewType] = useState('DOCUMENTATION_ISSUE');
  const [newSeverity, setNewSeverity] = useState('HIGH');
  const [newDesc, setNewDesc] = useState('');

  // Collect all exceptions from all shipments with shipment metadata
  const allExceptions = shipments.flatMap((s) => {
    return (s.exceptions || []).map((ex) => ({
      ...ex,
      shipment_id: s.id,
      shipment_number: s.shipment_number,
      customer_name: s.customer_name,
      origin: s.origin.code,
      destination: s.destination.code,
      cargo_type: s.cargo_type
    }));
  });

  const filteredExceptions = allExceptions.filter((ex) => {
    if (filterStatus !== 'ALL' && ex.status !== filterStatus) return false;
    if (filterType !== 'ALL' && ex.type !== filterType) return false;
    return true;
  });

  const handleCreateException = (e) => {
    e.preventDefault();
    if (!newDesc.trim()) return;

    onAddException(Number(targetShipmentId), {
      type: newType,
      severity: newSeverity,
      desc: newDesc
    });

    setNewDesc('');
    setShowLogModal(false);
  };

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-red-500/20 text-red-300 border border-red-500/40 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Incident Management Desk
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Group C Primary Focus: Australian Biosecurity & Documentation Compliance
            </span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-red-400" />
            Exceptions & Disruption Operations Center
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Resolution workflow for maritime disruptions: Australian DAFF Biosecurity, AFAS timber fumigation certificates, and port holds.
          </p>
        </div>

        {currentUserRole !== 'customer' && (
          <button
            onClick={() => setShowLogModal(true)}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-lg shadow-red-500/20 cursor-pointer self-start md:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Log Exception Incident</span>
          </button>
        )}
      </div>

      {/* Rules Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl text-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Primary Group C Disruption</span>
          <span className="font-semibold text-red-400 font-mono">DOCUMENTATION_ISSUE</span>
          <p className="text-[11px] text-slate-400">
            Australian DAFF quarantine inspection, AFAS fumigation mismatch, and Bill of Lading manifests.
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl text-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Delay Severity Threshold</span>
          <span className="font-semibold text-amber-300 font-mono">Group C Cap: 24.0 Hours</span>
          <p className="text-[11px] text-slate-400">
            Deterministic rule: 0-6h LOW, 6-24h MEDIUM, &gt;24h HIGH severity trigger.
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl text-xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Resolution Lifecycle</span>
          <span className="font-semibold text-cyan-300 font-mono">OPEN ➔ INVESTIGATING ➔ RESOLVED</span>
          <p className="text-[11px] text-slate-400">
            Recorded with automated detection and resolution audit timestamps.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold">Incident Status:</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-xl p-2 font-mono"
            >
              <option value="ALL">All Statuses</option>
              <option value="OPEN">OPEN (Pending Action)</option>
              <option value="INVESTIGATING">INVESTIGATING (Under Audit)</option>
              <option value="RESOLVED">RESOLVED (Cleared)</option>
            </select>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold">Exception Category:</span>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-xl p-2 font-mono"
            >
              <option value="ALL">All Categories</option>
              <option value="DOCUMENTATION_ISSUE">DOCUMENTATION_ISSUE (Group C Focus)</option>
              <option value="CUSTOMS_HOLD">CUSTOMS_HOLD</option>
              <option value="WEATHER_DELAY">WEATHER_DELAY</option>
              <option value="PORT_CONGESTION">PORT_CONGESTION</option>
              <option value="DAMAGED">DAMAGED</option>
              <option value="MISROUTED">MISROUTED</option>
            </select>
          </div>

        </div>

        <span className="text-xs text-slate-400 font-mono">
          Active Incidents: <strong className="text-white">{filteredExceptions.length}</strong>
        </span>
      </div>

      {/* Incident Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredExceptions.length === 0 ? (
          <div className="col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500 text-xs">
            No active exception tickets matched your filter criteria.
          </div>
        ) : (
          filteredExceptions.map((ex) => (
            <div
              key={ex.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3 hover:border-slate-700 transition flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-red-400 bg-red-950/70 border border-red-800 px-2 py-0.5 rounded">
                    {ex.type}
                  </span>
                  
                  {currentUserRole !== 'customer' ? (
                    <button
                      onClick={() => onUpdateExceptionStatus(ex.shipment_id, ex.id)}
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer flex items-center gap-1 ${
                        ex.status === 'RESOLVED' ? 'bg-emerald-950 text-emerald-300 border-emerald-800' :
                        ex.status === 'INVESTIGATING' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                        'bg-red-950 text-red-300 border-red-800'
                      }`}
                      title="Click to cycle status: OPEN ➔ INVESTIGATING ➔ RESOLVED"
                    >
                      <span>{ex.status}</span>
                      <span className="text-xs">↻</span>
                    </button>
                  ) : (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                      ex.status === 'RESOLVED' ? 'bg-emerald-950 text-emerald-300 border-emerald-800' :
                      ex.status === 'INVESTIGATING' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                      'bg-red-950 text-red-300 border-red-800'
                    }`}>
                      {ex.status}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-cyan-400">{ex.shipment_number}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-300 truncate">{ex.cargo_type}</span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                  {ex.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Severity: <strong className="text-amber-400">{ex.severity}</strong></span>
                <span>Detected: {ex.detected_at}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Log Exception Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                Log Exception Incident
              </h3>
              <button onClick={() => setShowLogModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateException} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Target Consignment:</label>
                <select
                  value={targetShipmentId}
                  onChange={(e) => setTargetShipmentId(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200 font-mono"
                >
                  {shipments.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.shipment_number} ({s.cargo_type})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Exception Category:</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200 font-mono text-[11px]"
                  >
                    <option value="DOCUMENTATION_ISSUE">DOCUMENTATION_ISSUE (DAFF)</option>
                    <option value="CUSTOMS_HOLD">CUSTOMS_HOLD</option>
                    <option value="WEATHER_DELAY">WEATHER_DELAY</option>
                    <option value="PORT_CONGESTION">PORT_CONGESTION</option>
                    <option value="DAMAGED">DAMAGED</option>
                    <option value="MISROUTED">MISROUTED</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Severity Cap:</label>
                  <select
                    value={newSeverity}
                    onChange={(e) => setNewSeverity(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200"
                  >
                    <option value="LOW">LOW (0-6h)</option>
                    <option value="MEDIUM">MEDIUM (6-24h)</option>
                    <option value="CRITICAL">CRITICAL (&gt;24h)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Incident Description & Audit Notes:</label>
                <textarea
                  required
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="e.g. Australian DAFF quarantine officer requested original hardcopy phytosanitary seal..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-slate-200 placeholder-slate-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg shadow-md transition cursor-pointer"
                >
                  Log & Trigger Delay
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
