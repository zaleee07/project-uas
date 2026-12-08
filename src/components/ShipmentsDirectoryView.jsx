import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  Filter, 
  PlusCircle, 
  MapPin, 
  ArrowRight, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Eye, 
  Play, 
  ShieldAlert, 
  Info,
  Calendar,
  Layers,
  DollarSign,
  CreditCard
} from 'lucide-react';
import { formatFreightAmount } from '../data/groupCData';

export default function ShipmentsDirectoryView({
  shipments = [],
  currency = 'AUD',
  onOpenTracking,
  onOpenItemsModal,
  onAdvanceStatus,
  onOpenPaymentModal,
  currentUserRole,
  currentUser,
  onOpenNewShipmentModal
}) {
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [carrierFilter, setCarrierFilter] = useState('ALL');
  const [delayFilter, setDelayFilter] = useState('ALL');
  const [searchLocal, setSearchLocal] = useState('');

  // Role authorization rule (Slide 05 & 13):
  // Customer can ONLY view their own shipments
  const roleFilteredShipments = shipments.filter((s) => {
    if (currentUserRole === 'customer') {
      return String(s.customer_id) === String(currentUser?.appUserId ?? 10);
    }
    return true;
  });

  // Apply filters
  const filteredList = roleFilteredShipments.filter((s) => {
    if (statusFilter !== 'ALL' && s.status !== statusFilter) return false;
    if (carrierFilter !== 'ALL' && s.carrier_name !== carrierFilter) return false;
    if (delayFilter === 'DELAYED' && !s.is_delayed) return false;
    if (delayFilter === 'ON_TIME' && s.is_delayed) return false;

    if (!searchLocal.trim()) return true;
    const q = searchLocal.toLowerCase();
    return (
      s.shipment_number.toLowerCase().includes(q) ||
      s.cargo_type.toLowerCase().includes(q) ||
      s.customer_name.toLowerCase().includes(q) ||
      s.origin.name.toLowerCase().includes(q) ||
      s.destination.name.toLowerCase().includes(q)
    );
  });

  const uniqueCarriers = Array.from(new Set(shipments.map(s => s.carrier_name)));

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Consignment Registry
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Group C Trade Corridor: Southeast Asia ➔ Australia
            </span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Package className="w-6 h-6 text-cyan-400" />
            Consignments & Cargo Directory
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {currentUserRole === 'customer' 
              ? 'Client View: Displaying consignments registered exclusively under your business account (PT Agromakmur Sentosa).'
              : 'Operations View: Manage lifecycle transitions, DAFF compliance, itemized manifests, and voyage telemetry.'}
          </p>
        </div>

        {currentUserRole !== 'customer' && (
          <button
            onClick={onOpenNewShipmentModal}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-lg shadow-cyan-500/20 cursor-pointer self-start md:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Book New Consignment</span>
          </button>
        )}
      </div>

      {/* Customer RBAC Notice Banner */}
      {currentUserRole === 'customer' && (
        <div className="bg-emerald-950/40 border border-emerald-800/60 p-4 rounded-2xl flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-xs text-emerald-200 space-y-1">
            <span className="font-bold uppercase tracking-wider block">
              Authorization Policy: Customer Consignment Isolation Active
            </span>
            <p className="text-slate-300 leading-relaxed">
              Logged in as <strong>PT Agromakmur Sentosa (Verified Shipper ID #10)</strong>. Server-side middleware restricts visibility strictly to your timber & agro consignments bound for Melbourne, Sydney, and Fremantle.
            </p>
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search reference, commodity, port..."
              value={searchLocal}
              onChange={(e) => setSearchLocal(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-cyan-500"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-400 font-semibold whitespace-nowrap">Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-xl p-2 font-mono"
            >
              <option value="ALL">All Statuses</option>
              <option value="CREATED">CREATED</option>
              <option value="BOOKED">BOOKED</option>
              <option value="PICKED_UP">PICKED_UP</option>
              <option value="IN_TRANSIT">IN_TRANSIT</option>
              <option value="DELIVERED">DELIVERED</option>
            </select>
          </div>

          {/* Carrier Filter */}
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-400 font-semibold whitespace-nowrap">Carrier:</label>
            <select
              value={carrierFilter}
              onChange={(e) => setCarrierFilter(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-xl p-2"
            >
              <option value="ALL">All Carriers</option>
              {uniqueCarriers.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Delay Filter */}
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-400 font-semibold whitespace-nowrap">Schedule:</label>
            <select
              value={delayFilter}
              onChange={(e) => setDelayFilter(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-xl p-2 font-mono"
            >
              <option value="ALL">All Schedules</option>
              <option value="ON_TIME">On-Time Only</option>
              <option value="DELAYED">Delayed (Exceeding Cap)</option>
            </select>
          </div>

        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800/80">
          <span>Showing <strong className="text-white font-mono">{filteredList.length}</strong> active trade corridor consignments</span>
          <span className="font-mono">Displaying landed freight in: <strong className="text-emerald-400">{currency}</strong></span>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 text-[10px] uppercase font-bold tracking-wider font-mono">
                <th className="py-3 px-4">Shipment Ref</th>
                <th className="py-3 px-4">Customer / Consignee</th>
                <th className="py-3 px-4">Carrier & Vessel</th>
                <th className="py-3 px-4">Corridor Route</th>
                <th className="py-3 px-4">Cargo Weight / Vol</th>
                <th className="py-3 px-4">FSM Status</th>
                <th className="py-3 px-4">Landed Freight ({currency})</th>
                <th className="py-3 px-4">Delay (Cap 24h)</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-slate-500 text-xs">
                    No consignments matched your search parameters.
                  </td>
                </tr>
              ) : (
                filteredList.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-800/40 transition">
                    
                    {/* Shipment Number */}
                    <td className="py-3.5 px-4 font-mono font-bold text-cyan-400">
                      <div>{s.shipment_number}</div>
                      <span className="text-[10px] text-slate-500 font-sans block truncate max-w-[150px]">{s.cargo_type}</span>
                    </td>

                    {/* Customer */}
                    <td className="py-3.5 px-4 text-slate-200">
                      <span className="font-semibold block">{s.customer_name}</span>
                      <span className="text-[10px] text-slate-500 block truncate max-w-[140px]">{s.consignee_name}</span>
                    </td>

                    {/* Carrier */}
                    <td className="py-3.5 px-4 text-slate-300">
                      <span className="font-semibold block">{s.carrier_name}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{s.vessel}</span>
                    </td>

                    {/* Route */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                        <span className="font-bold text-emerald-400">{s.origin.code}</span>
                        <ArrowRight className="w-3 h-3 text-slate-500" />
                        <span className="font-bold text-purple-400">{s.destination.code}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 block truncate max-w-[140px]">
                        {s.destination.name}
                      </span>
                    </td>

                    {/* Weight & Volume */}
                    <td className="py-3.5 px-4 font-mono text-slate-300">
                      <div>{(s.weight_kg / 1000).toFixed(1)} MT</div>
                      <span className="text-[10px] text-slate-500">{s.volume_cbm} CBM</span>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                        s.status === 'DELIVERED' ? 'bg-emerald-950 text-emerald-300 border-emerald-800' :
                        s.status === 'IN_TRANSIT' ? 'bg-cyan-950 text-cyan-300 border-cyan-800' :
                        s.status === 'PICKED_UP' ? 'bg-blue-950 text-blue-300 border-blue-800' :
                        'bg-slate-800 text-slate-300 border-slate-700'
                      }`}>
                        {s.status}
                      </span>
                    </td>

                    {/* Freight Rate Multi-Currency */}
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-emerald-400 block">
                        {formatFreightAmount(s.financials?.totalUsd || 5800, currency)}
                      </span>
                      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border inline-block mt-0.5 ${
                        s.financials?.paymentStatus === 'PAID'
                          ? 'bg-emerald-950/80 text-emerald-300 border-emerald-800'
                          : 'bg-amber-950/80 text-amber-300 border-amber-800 animate-pulse'
                      }`}>
                        {s.financials?.paymentStatus === 'PAID' ? 'PAID' : 'PENDING'}
                      </span>
                    </td>

                    {/* Delay */}
                    <td className="py-3.5 px-4">
                      {s.is_delayed ? (
                        <span className="text-[10px] font-bold text-amber-300 bg-amber-950 px-2 py-0.5 rounded border border-amber-800 font-mono">
                          +{s.delay_hours}h ({s.delay_severity})
                        </span>
                      ) : (
                        <span className="text-[10px] text-emerald-400 font-semibold font-mono">
                          ON-TIME
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        
                        {onOpenPaymentModal && (
                          <button
                            onClick={() => onOpenPaymentModal(s)}
                            className={`p-1.5 rounded border transition cursor-pointer ${
                              s.financials?.paymentStatus === 'PAID'
                                ? 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border-slate-700'
                                : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500 shadow-sm'
                            }`}
                            title={s.financials?.paymentStatus === 'PAID' ? 'Lihat Bukti Bayar (Kwitansi)' : 'Bayar Freight Sekarang'}
                          >
                            <CreditCard className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          onClick={() => onOpenTracking(s)}
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded border border-slate-700 transition"
                          title="Track on Live Map Radar"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => onOpenItemsModal(s)}
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 transition"
                          title="Inspect Cargo Manifest (shipment_items)"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        {currentUserRole !== 'customer' && s.status !== 'DELIVERED' && (
                          <button
                            onClick={() => onAdvanceStatus(s.id)}
                            className="p-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded transition shadow-sm"
                            title="Advance Lifecycle Status"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                          </button>
                        )}

                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
