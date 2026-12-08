import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  ShieldCheck, 
  Search, 
  ArrowRight, 
  Lock, 
  CheckCircle2, 
  Clock, 
  FileText,
  Ship,
  Globe,
  DollarSign
} from 'lucide-react';
import { GROUP_C_CARRIERS, GROUP_C_PORTS, GROUP_C_AUDIT_LOGS } from '../data/groupCData';

export default function MasterDataAndAuditView({ currentUserRole, auditLogs = GROUP_C_AUDIT_LOGS, activeSubTab = 'carriers' }) {
  const [currentTab, setCurrentTab] = useState(activeSubTab);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCarriers = GROUP_C_CARRIERS.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredLocations = GROUP_C_PORTS.filter(l =>
    l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Maritime Master Registry
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Group C Trade Corridor: Southeast Asia ➔ Australia
            </span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Building2 className="w-6 h-6 text-indigo-400" />
            Ports, Carriers & Forensic Audit Trail
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Authorized ocean carriers, terminal ports (UN/LOCODE), regional currencies, and immutable database mutation logs.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search port, carrier, code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setCurrentTab('carriers')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            currentTab === 'carriers'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Ship className="w-3.5 h-3.5" />
          <span>Maritime Carriers ({GROUP_C_CARRIERS.length})</span>
        </button>

        <button
          onClick={() => setCurrentTab('locations')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            currentTab === 'locations'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>Corridor Ports & Terminals ({GROUP_C_PORTS.length})</span>
        </button>

        {currentUserRole === 'admin' ? (
          <button
            onClick={() => setCurrentTab('audit')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              currentTab === 'audit'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Forensic Audit Logs ({GROUP_C_AUDIT_LOGS.length})</span>
          </button>
        ) : (
          <div className="text-[11px] text-slate-500 flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/60 rounded-xl border border-slate-800">
            <Lock className="w-3 h-3" />
            <span>Audit trail restricted to Administrator role.</span>
          </div>
        )}
      </div>

      {/* TAB 1: Carriers */}
      {currentTab === 'carriers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCarriers.map((c) => (
            <div
              key={c.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3 hover:border-slate-700 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold text-indigo-400 bg-indigo-950/70 border border-indigo-800 px-2 py-0.5 rounded">
                    {c.code}
                  </span>
                  <span className="text-xs font-semibold text-amber-300">
                    ⭐ {c.rating} SLA
                  </span>
                </div>
                <h4 className="text-base font-bold text-white">{c.name}</h4>
                <p className="text-xs text-slate-400 mt-1">{c.fleet}</p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300 font-mono">
                <span>Fleet: {c.vessels} Container Ships</span>
                <span className="text-cyan-400 font-bold">{c.activeOnCorridor} Active on Lane</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: Locations & Ports */}
      {currentTab === 'locations' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLocations.map((loc) => (
            <div
              key={loc.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-2.5 hover:border-slate-700 transition"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                  {loc.code}
                </span>
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  Currency: {loc.currency}
                </span>
              </div>
              <h4 className="text-sm font-bold text-white">{loc.name}</h4>
              <p className="text-xs text-slate-400">{loc.role} • {loc.city}, {loc.country}</p>
              <div className="pt-2 border-t border-slate-800/80 font-mono text-[10px] text-slate-500 flex justify-between">
                <span>GPS: [{loc.coords[0].toFixed(2)}, {loc.coords[1].toFixed(2)}]</span>
                <span>Timezone: {loc.timezone}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: Audit Logs */}
      {currentTab === 'audit' && currentUserRole === 'admin' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden space-y-4 p-5">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                Immutable Forensic Audit Trail (Table audit_logs)
              </h3>
              <p className="text-[11px] text-slate-400">
                Tracking user identity, model mutation, old vs new values, client IP, and timestamps.
              </p>
            </div>
            <span className="text-xs font-mono text-purple-400 bg-purple-950 px-2 py-0.5 rounded border border-purple-800">
              Admin Exclusive
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 text-[10px] uppercase font-bold font-mono">
                  <th className="py-2.5 px-3">Actor / User</th>
                  <th className="py-2.5 px-3">Role</th>
                  <th className="py-2.5 px-3">Action</th>
                  <th className="py-2.5 px-3">Model / ID</th>
                  <th className="py-2.5 px-3">Old Value</th>
                  <th className="py-2.5 px-3">New Value</th>
                  <th className="py-2.5 px-3">IP Address</th>
                  <th className="py-2.5 px-3 font-mono">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/30">
                    <td className="py-2.5 px-3 text-cyan-300 font-bold">{log.user}</td>
                    <td className="py-2.5 px-3 text-slate-400 font-sans">{log.role}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 border border-slate-700">
                        {log.action}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-white">{log.model} ({log.model_id})</td>
                    <td className="py-2.5 px-3 text-slate-500">{log.old_val}</td>
                    <td className="py-2.5 px-3 text-emerald-400 font-semibold">{log.new_val}</td>
                    <td className="py-2.5 px-3 text-slate-400">{log.ip}</td>
                    <td className="py-2.5 px-3 text-slate-400">{log.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
