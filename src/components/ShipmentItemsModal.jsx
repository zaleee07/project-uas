import React from 'react';
import { X, Package, Shield, Layers, FileText } from 'lucide-react';

export default function ShipmentItemsModal({ shipment, onClose }) {
  if (!shipment) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl p-6 space-y-5">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono">
                Manifest Table: shipment_items
              </span>
              <span className="text-xs text-slate-400 font-mono">{shipment.shipment_number}</span>
            </div>
            <h3 className="text-lg font-bold text-white">
              Cargo Manifest: {shipment.cargo_type}
            </h3>
            <p className="text-xs text-slate-400">
              Consignor: {shipment.customer_name} ➔ Consignee: {shipment.consignee_name || 'Australian Consignee'}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Total Metric Pills */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Gross Weight</span>
            <span className="text-base font-bold font-mono text-cyan-400">{(shipment.weight_kg / 1000).toFixed(2)} MT</span>
            <span className="text-[10px] text-slate-500 block">({shipment.weight_kg.toLocaleString()} kg)</span>
          </div>

          <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Volume</span>
            <span className="text-base font-bold font-mono text-indigo-400">{shipment.volume_cbm} CBM</span>
            <span className="text-[10px] text-slate-500 block">Container Cubic Capacity</span>
          </div>

          <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Manifest Lines</span>
            <span className="text-base font-bold font-mono text-white">{shipment.items?.length || 0} Line Items</span>
            <span className="text-[10px] text-slate-500 block">Biosecurity Audited</span>
          </div>
        </div>

        {/* Items Table */}
        <div className="overflow-x-auto border border-slate-800 rounded-xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 text-[10px] uppercase font-bold font-mono">
                <th className="py-2.5 px-3">Item Description (item_name)</th>
                <th className="py-2.5 px-3 text-center">Quantity</th>
                <th className="py-2.5 px-3 text-right">Subtotal Weight</th>
                <th className="py-2.5 px-3">Dimensions / HS Code</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {shipment.items && shipment.items.length > 0 ? (
                shipment.items.map((it, idx) => (
                  <tr key={it.id || idx} className="hover:bg-slate-800/30 font-sans">
                    <td className="py-2.5 px-3 font-semibold text-slate-200">
                      {it.name}
                    </td>
                    <td className="py-2.5 px-3 text-center font-mono text-slate-300">
                      {it.qty} units
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono text-cyan-300">
                      {it.weight.toLocaleString()} kg
                    </td>
                    <td className="py-2.5 px-3 font-mono text-slate-400 text-[11px]">
                      <div>{it.dimensions || 'Standard Pack'}</div>
                      <span className="text-emerald-400 text-[10px]">{it.hs_code || 'HS 4407.29.90'}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-slate-500">
                    No manifest items recorded.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition"
          >
            Close Manifest
          </button>
        </div>

      </div>
    </div>
  );
}
