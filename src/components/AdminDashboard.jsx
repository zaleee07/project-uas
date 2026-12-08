import React from 'react';
import { 
  ShieldCheck, 
  Server, 
  Database, 
  DollarSign, 
  Activity, 
  Users, 
  Building2, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Cpu,
  Lock,
  Layers
} from 'lucide-react';
import { formatFreightAmount, GROUP_C_SPEC } from '../data/groupCData';

export default function AdminDashboard({
  shipments = [],
  carriers = [],
  auditLogs = [],
  currency = 'AUD',
  isFirebaseMode = false,
  onOpenShipments,
  onOpenTechSpecs
}) {
  const totalRevenueUsd = shipments.reduce((acc, s) => acc + (s.financials?.totalUsd || 0), 0);
  const activeCorridorShipments = shipments.filter(s => s.status === 'IN_TRANSIT').length;
  const exceptionCount = shipments.reduce((acc, s) => acc + (s.exceptions?.filter(e => e.status !== 'RESOLVED').length || 0), 0);
  const deliveredCount = shipments.filter(s => s.status === 'DELIVERED').length;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Admin Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-purple-950/80 to-slate-900 border border-purple-800/40 rounded-2xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-purple-500/20 text-purple-300 border border-purple-500/40 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                Administrator Control Center
              </span>
              <span className="text-xs text-slate-400 font-mono">
                System Governance & Global Corridor Oversight
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Enterprise Fleet & System Architecture
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Review shipment data, role-based access, and audit history for the <strong>Southeast Asia ➔ Australia Trade Corridor (Group C)</strong>.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenTechSpecs}
              className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-lg shadow-purple-500/25 cursor-pointer flex items-center gap-1.5"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Firestore Data Model & API Docs</span>
            </button>
          </div>
        </div>
      </div>

      {/* Admin KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        {/* Total Freight Revenue */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="font-semibold uppercase text-[10px]">Corridor Freight Volume</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black font-mono text-emerald-400">
            {formatFreightAmount(totalRevenueUsd, currency)}
          </div>
          <span className="text-[10px] text-slate-400 block font-mono">
            Converted to {currency} in real-time
          </span>
        </div>

        {/* Database & Architecture Integrity */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="font-semibold uppercase text-[10px]">Database Schema</span>
            <Database className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black font-mono text-cyan-400">
            {isFirebaseMode ? '4 Collections' : '4 Planned'}
          </div>
          <span className="text-[10px] text-cyan-400/90 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> {isFirebaseMode ? 'Firebase Connected' : 'Demo Only'}
          </span>
        </div>

        {/* Group C Delay SLA */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="font-semibold uppercase text-[10px]">Delay Threshold (Group C)</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black font-mono text-amber-300">24 Hours</div>
          <span className="text-[10px] text-slate-400 font-mono">
            Deterministic ETA Rule
          </span>
        </div>

        {/* Security / Audit Stream */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-xl space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="font-semibold uppercase text-[10px]">Audit Log Stream</span>
            <ShieldCheck className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-black font-mono text-purple-300">{auditLogs.length} Events</div>
          <span className="text-[10px] text-purple-400/90 flex items-center gap-1">
            <Lock className="w-3 h-3" /> Forensic Logging
          </span>
        </div>

      </div>

      {/* Middle Grid: Data integration + Group C Corridor Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Server, Microservice & Database Health (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Server className="w-4 h-4 text-cyan-400" />
                Authentication & Data Storage
              </h3>
              <p className="text-[11px] text-slate-400">
                {isFirebaseMode ? 'Firebase Authentication, Cloud Firestore, and Security Rules' : 'Frontend prototype; cloud database is not configured'}
              </p>
            </div>
            <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
              isFirebaseMode
                ? 'text-emerald-400 bg-emerald-950/60 border border-emerald-800'
                : 'text-amber-300 bg-amber-950/60 border border-amber-800'
            }`}>
              {isFirebaseMode ? 'DATABASE CONNECTED' : 'DEMO MODE'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800/80">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Data Access</span>
              <span className="text-lg font-bold font-mono text-white">{isFirebaseMode ? 'Firebase SDK' : 'Prototype'}</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">{isFirebaseMode ? 'Protected by Firestore Rules' : 'API playground is simulated'}</span>
            </div>

            <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800/80">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Authentication</span>
              <span className="text-lg font-bold font-mono text-cyan-300">{isFirebaseMode ? 'Firebase Auth' : 'Demo Login'}</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">{isFirebaseMode ? 'Role assigned to profile' : 'Local demo personas'}</span>
            </div>

            <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800/80">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Persistence</span>
              <span className="text-lg font-bold font-mono text-amber-300">{isFirebaseMode ? 'Firestore' : 'Browser state'}</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">{isFirebaseMode ? 'Shipment records persist online' : 'Changes are not shared online'}</span>
            </div>
          </div>

          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 text-xs space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-300">
              <span>Access and validation:</span>
              <span className="font-mono text-cyan-400 font-bold">{isFirebaseMode ? 'Firestore Rules' : 'Prototype rules'}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
              {isFirebaseMode ? (
                <>
                  <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300 border border-slate-700">Firestore Rules</span>
                  <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300 border border-slate-700">Client FSM</span>
                  <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300 border border-slate-700">Audit Logs</span>
                </>
              ) : (
                <>
                  <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300 border border-slate-700">Frontend FSM</span>
                  <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300 border border-slate-700">Sample Data</span>
                  <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300 border border-slate-700">No Cloud DB</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right: Group C Corridor Policy Parameters (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                Group C Corridor Configuration
              </h3>
              <p className="text-[11px] text-slate-400">SEA ➔ Australia Specific Parameters</p>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/60 flex items-center justify-between">
              <span className="text-slate-400">Trade Route:</span>
              <span className="font-semibold text-white">Surabaya ➔ Melbourne</span>
            </div>

            <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/60 flex items-center justify-between">
              <span className="text-slate-400">Delay Threshold:</span>
              <span className="font-bold font-mono text-amber-300">24 Hours (Group C)</span>
            </div>

            <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/60 flex items-center justify-between">
              <span className="text-slate-400">Primary Exception:</span>
              <span className="font-bold text-red-400 font-mono text-[11px]">DOCUMENTATION_ISSUE</span>
            </div>

            <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/60 flex items-center justify-between">
              <span className="text-slate-400">Biosecurity Agency:</span>
              <span className="font-semibold text-cyan-300">Australian DAFF / AFAS</span>
            </div>
          </div>
        </div>

      </div>

      {/* Recent Forensic Audit Activity Stream */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-purple-400" />
              Live Forensic Audit Trail (Slide 10 & 11)
            </h3>
            <p className="text-[11px] text-slate-400">Recent recorded actions available to administrators</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 text-[10px] uppercase font-bold font-mono">
                <th className="py-2.5 px-3">Actor / User</th>
                <th className="py-2.5 px-3">Role</th>
                <th className="py-2.5 px-3">Action</th>
                <th className="py-2.5 px-3">Target Entity</th>
                <th className="py-2.5 px-3">State Mutation</th>
                <th className="py-2.5 px-3">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-800/30">
                  <td className="py-2.5 px-3 text-cyan-300 font-bold">{log.user}</td>
                  <td className="py-2.5 px-3 text-slate-400 font-sans">{log.role || 'System'}</td>
                  <td className="py-2.5 px-3">
                    <span className="bg-slate-800 px-1.5 py-0.5 rounded text-[10px] text-slate-300 border border-slate-700">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-white">{log.model} ({log.model_id})</td>
                  <td className="py-2.5 px-3 text-emerald-400">{log.new_val}</td>
                  <td className="py-2.5 px-3 text-slate-400">{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
