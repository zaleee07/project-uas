import React from 'react';
import { 
  Package, 
  MapPin, 
  DollarSign, 
  Eye, 
  CreditCard
} from 'lucide-react';
import { formatFreightAmount } from '../data/groupCData';

export default function CustomerDashboard({
  shipments = [],
  currency = 'AUD',
  currentUser,
  onOpenTracking,
  onOpenItemsModal,
  onOpenPaymentModal
}) {
  // Filter only customer shipments (customer_id: 10 - PT Agromakmur Sentosa)
  const myShipments = shipments.filter(s => s.customer_id === 10);
  const activeShipment = myShipments.find(s => s.status === 'IN_TRANSIT') || myShipments[0];
  const pendingInvoices = myShipments.filter(s => s.financials?.paymentStatus !== 'PAID');

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Customer Hero Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-emerald-950/80 to-slate-900 border border-emerald-800/40 rounded-2xl p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                Client Consignment Portal
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {currentUser?.company || 'PT Agromakmur Sentosa'} (Verified Exporter ID #10)
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              My Cargo Visibility & Freight Invoicing
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Track your timber & agro consignments to Melbourne & Sydney, monitor DAFF clearance, and settle landed freight charges in <strong>{currency}</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="bg-slate-900/90 border border-emerald-700/50 p-3 rounded-xl text-xs space-y-1">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Consignee Partner:</span>
              <span className="font-bold text-white block">Melbourne Timber & Decking Pty Ltd</span>
              <span className="text-[10px] text-emerald-400">Destination: Port of Melbourne (Swanson Dock)</span>
            </div>

            {pendingInvoices.length > 0 && onOpenPaymentModal && (
              <button
                type="button"
                onClick={() => onOpenPaymentModal(pendingInvoices[0])}
                className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold px-4 py-3 rounded-xl text-xs shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition cursor-pointer shrink-0"
              >
                <CreditCard className="w-4 h-4" />
                <div className="text-left">
                  <span className="block leading-none">Bayar Tagihan Pending</span>
                  <span className="text-[10px] text-emerald-200 font-mono">
                    {pendingInvoices.length} Konsinyasi Menunggu
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Active High-Priority Consignment Banner */}
      {activeShipment && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-400">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-white tracking-tight">
                    Active Consignment: {activeShipment.shipment_number}
                  </h3>
                  <span className="text-xs bg-cyan-950 text-cyan-300 border border-cyan-800 px-2 py-0.5 rounded font-mono font-bold">
                    {activeShipment.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {activeShipment.cargo_type} • Hauled by {activeShipment.carrier_name} ({activeShipment.vessel})
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenTracking(activeShipment)}
                className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold px-3 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Live Map Radar</span>
              </button>
              <button
                onClick={() => onOpenItemsModal(activeShipment)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-700 transition flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Inspect Manifest</span>
              </button>
              {onOpenPaymentModal && (
                <button
                  onClick={() => onOpenPaymentModal(activeShipment)}
                  className={`text-xs font-bold px-3 py-2 rounded-xl border transition flex items-center gap-1.5 cursor-pointer ${
                    activeShipment.financials?.paymentStatus === 'PAID'
                      ? 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border-emerald-800/80'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/20'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>{activeShipment.financials?.paymentStatus === 'PAID' ? 'Kwitansi Lunas' : 'Bayar Freight'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Stepper Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-300">
              <span>Transit Progress ({activeShipment.origin?.name} ➔ {activeShipment.destination?.name})</span>
              <span className="font-mono text-cyan-400 font-bold">75% Completed</span>
            </div>
            <div className="w-full bg-slate-950 rounded-full h-3 p-0.5 border border-slate-800">
              <div 
                className="bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400 h-2 rounded-full transition-all duration-500"
                style={{ width: '75%' }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-500 font-mono">
              <span>Departed: {activeShipment.expected_departure}</span>
              <span className="text-amber-400 font-bold">Estimated Arrival: {activeShipment.estimated_arrival}</span>
            </div>
          </div>

          {/* Telemetry Snapshot */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 text-xs">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">Current Position</span>
              <span className="text-white font-semibold block mt-0.5">{activeShipment.current_location}</span>
              <span className="text-[10px] text-cyan-400 font-mono">Speed: {activeShipment.speed_knots} knots</span>
            </div>

            <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 text-xs">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">Australian Biosecurity</span>
              <span className="text-amber-300 font-semibold block mt-0.5">DAFF Quarantine Inspection</span>
              <span className="text-[10px] text-slate-400">AFAS Timber Certificate on File</span>
            </div>

            <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 text-xs">
              <span className="text-[10px] text-slate-500 uppercase font-bold block">Total Landed Freight Cost</span>
              <span className="text-emerald-400 font-bold font-mono text-base block mt-0.5">
                {formatFreightAmount(activeShipment.financials?.totalUsd || 6700, currency)}
              </span>
              <span className="text-[10px] text-slate-400">
                Billed in {currency} • Status: <strong className={activeShipment.financials?.paymentStatus === 'PAID' ? 'text-emerald-400' : 'text-amber-400'}>{activeShipment.financials?.paymentStatus}</strong>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Multi-Currency Invoicing & Tariff Breakdown Component */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              Corridor Freight Invoicing & Currency Exchange ({currency})
            </h3>
            <p className="text-[11px] text-slate-400">
              Transparent itemized logistics charges converted dynamically across AUD, IDR, SGD, and USD.
            </p>
          </div>
          <div className="text-xs text-slate-400 font-mono">
            Exchange Baseline: 1 USD = 1.54 AUD | 15,820 IDR | 1.34 SGD
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
            <span className="text-[10px] text-slate-500 uppercase font-bold block">Base Ocean Freight</span>
            <span className="font-mono text-white font-bold text-sm">
              {formatFreightAmount(4850, currency)}
            </span>
            <span className="text-[10px] text-slate-500 block">Surabaya ➔ Melbourne</span>
          </div>

          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
            <span className="text-[10px] text-slate-500 uppercase font-bold block">Origin Terminal Handling</span>
            <span className="font-mono text-white font-bold text-sm">
              {formatFreightAmount(620, currency)}
            </span>
            <span className="text-[10px] text-slate-500 block">Jamrud Port Terminal Dues</span>
          </div>

          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
            <span className="text-[10px] text-slate-500 uppercase font-bold block">DAFF Biosecurity & AFAS Fee</span>
            <span className="font-mono text-amber-300 font-bold text-sm">
              {formatFreightAmount(450, currency)}
            </span>
            <span className="text-[10px] text-slate-500 block">Australian Fumigation Audit</span>
          </div>

          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
            <span className="text-[10px] text-slate-500 uppercase font-bold block">Total Landed Amount</span>
            <span className="font-mono text-emerald-400 font-bold text-base">
              {formatFreightAmount(6700, currency)}
            </span>
            <span className="text-[10px] text-emerald-400/90 block">Settlement Ready</span>
          </div>
        </div>
      </div>

      {/* Customer All Consignments Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
          <Package className="w-4 h-4 text-cyan-400" />
          All My Registered Consignments ({myShipments.length})
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 text-[10px] uppercase font-bold font-mono">
                <th className="py-2.5 px-3">Shipment Ref</th>
                <th className="py-2.5 px-3">Cargo Commodity</th>
                <th className="py-2.5 px-3">Carrier / Vessel</th>
                <th className="py-2.5 px-3">Destination Port</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Freight Value ({currency})</th>
                <th className="py-2.5 px-3">Status Bayar</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {myShipments.map((s) => {
                const isPaid = s.financials?.paymentStatus === 'PAID';
                return (
                  <tr key={s.id} className="hover:bg-slate-800/30">
                    <td className="py-3 px-3 font-mono font-bold text-cyan-400">{s.shipment_number}</td>
                    <td className="py-3 px-3 text-white font-medium">{s.cargo_type}</td>
                    <td className="py-3 px-3 text-slate-300">
                      <span className="font-semibold block">{s.carrier_name}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{s.vessel}</span>
                    </td>
                    <td className="py-3 px-3 text-slate-300">
                      <span className="font-bold">{s.destination.name}</span>
                      <span className="text-[10px] text-slate-500 block">{s.destination.country}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                        s.status === 'DELIVERED' ? 'bg-emerald-950 text-emerald-300 border-emerald-800' :
                        s.status === 'IN_TRANSIT' ? 'bg-cyan-950 text-cyan-300 border-cyan-800' :
                        'bg-slate-800 text-slate-300 border-slate-700'
                      }`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-mono font-bold text-emerald-400">
                      {formatFreightAmount(s.financials?.totalUsd || 5800, currency)}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                        isPaid
                          ? 'bg-emerald-950/80 text-emerald-300 border-emerald-800'
                          : 'bg-amber-950/80 text-amber-300 border-amber-800 animate-pulse'
                      }`}>
                        {isPaid ? 'PAID / LUNAS' : 'PENDING'}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {onOpenPaymentModal && (
                          <button
                            onClick={() => onOpenPaymentModal(s)}
                            className={`px-2.5 py-1 text-xs font-semibold rounded border transition flex items-center gap-1 cursor-pointer ${
                              isPaid
                                ? 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border-slate-700'
                                : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500'
                            }`}
                            title={isPaid ? 'Lihat Bukti Bayar' : 'Lunasi Biaya Pengapalan'}
                          >
                            <CreditCard className="w-3 h-3" />
                            <span>{isPaid ? 'Kwitansi' : 'Bayar'}</span>
                          </button>
                        )}
                        <button
                          onClick={() => onOpenTracking(s)}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold rounded border border-slate-700 transition cursor-pointer"
                        >
                          Track
                        </button>
                        <button
                          onClick={() => onOpenItemsModal(s)}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded border border-slate-700 transition cursor-pointer"
                        >
                          Items
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
