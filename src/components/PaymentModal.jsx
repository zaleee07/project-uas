import React, { useState } from 'react';
import { 
  CreditCard, 
  Building2, 
  ShieldCheck, 
  CheckCircle2, 
  X, 
  Receipt, 
  Download, 
  FileCheck2,
  Lock,
  Copy,
  Check
} from 'lucide-react';
import { formatFreightAmount, CURRENCY_SYMBOLS } from '../data/groupCData';
import confetti from 'canvas-confetti';

export default function PaymentModal({
  shipment,
  currency = 'AUD',
  currentUser,
  onClose,
  onProcessPayment
}) {
  const isAlreadyPaid = shipment?.financials?.paymentStatus === 'PAID';
  const [paymentMethod, setPaymentMethod] = useState('va'); // 'va', 'lc', 'card', 'escrow'
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(isAlreadyPaid);
  const [copiedVa, setCopiedVa] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  // Form states for credit card
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 9812');
  const [cardHolder, setCardHolder] = useState(currentUser?.name || 'PT Agromakmur Sentosa');
  const [cardExp, setCardExp] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('781');
  const [lcNumber, setLcNumber] = useState(() => `LC-2026-ANZ-ID-${shipment?.id || '01'}`);

  if (!shipment) return null;

  const totalUsd = shipment.financials?.totalUsd || 6700;
  const oceanFreightUsd = shipment.financials?.oceanFreightUsd || 4850;
  const terminalHandlingUsd = shipment.financials?.terminalHandlingUsd || 620;
  const biosecurityUsd = shipment.financials?.biosecurityFumigationUsd || 450;
  const customsDutyUsd = shipment.financials?.customsDutyUsd || 780;

  const vaNumber = `8802 0812 ${shipment.id}4 9012`;
  const invoiceNumber = `INV-2026-CT-${(shipment.shipment_number || 'TRC-2026-X').replace('TRC-2026-', '')}`;
  const currentDateStr = new Date().toISOString().substring(0, 10);

  const handlePay = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setPaymentError('');

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      await onProcessPayment(shipment.id, {
        method: paymentMethod,
        invoiceNumber,
        amountUsd: totalUsd,
        currency,
        settledAmount: formatFreightAmount(totalUsd, currency),
        timestamp: new Date().toISOString()
      });
      setPaymentSuccess(true);

      // Trigger Confetti Celebration
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.log('Confetti effect skipped:', err);
      }
    } catch (error) {
      setPaymentError(error.message || 'Status pembayaran demo gagal disimpan.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopyVa = () => {
    navigator.clipboard?.writeText(vaNumber.replace(/\s/g, ''));
    setCopiedVa(true);
    setTimeout(() => setCopiedVa(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 text-slate-100 shadow-2xl relative my-8 space-y-5">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
          title="Tutup dialog pembayaran"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-600 to-cyan-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white tracking-tight">
                Pelunasan Biaya Pengapalan (Freight Settlement)
              </h3>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${
                paymentSuccess
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                  : 'bg-amber-950 text-amber-300 border-amber-800 animate-pulse'
              }`}>
                {paymentSuccess ? 'PAID / LUNAS' : 'PENDING PAYMENT'}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Konsinyasi: <strong className="text-cyan-400 font-mono">{shipment.shipment_number}</strong> • Rute: {shipment.origin?.name} ➔ {shipment.destination?.name}
            </p>
          </div>
        </div>

        {/* Invoice Summary Box */}
        <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs border-b border-slate-800/80 pb-2">
            <span className="text-slate-400">Nomor Invoice Demo:</span>
            <span className="font-mono font-bold text-white flex items-center gap-1.5">
              <Receipt className="w-3.5 h-3.5 text-cyan-400" />
              {invoiceNumber}
            </span>
          </div>

          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Tarif Dasar Angkut Laut (Ocean Freight)</span>
              <span className="font-mono">{formatFreightAmount(oceanFreightUsd, currency)}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Terminal Handling Charge (THC Jamrud Port)</span>
              <span className="font-mono">{formatFreightAmount(terminalHandlingUsd, currency)}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Karantina & Fumigasi DAFF Australia (AFAS Certified)</span>
              <span className="font-mono text-amber-400">{formatFreightAmount(biosecurityUsd, currency)}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Bea Masuk & Port Authority Levy</span>
              <span className="font-mono">{formatFreightAmount(customsDutyUsd, currency)}</span>
            </div>
            <div className="border-t border-slate-800 pt-2 flex justify-between items-center text-sm font-bold">
              <span className="text-white">Total Tagihan ({currency}):</span>
              <span className="font-mono text-lg text-emerald-400">
                {formatFreightAmount(totalUsd, currency)}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-amber-800 bg-amber-950/40 px-4 py-3 text-xs text-amber-100">
          Simulasi akademik saja: tidak ada kartu, virtual account, bank, gateway, atau transaksi uang sungguhan yang diproses.
        </div>

        {/* STATE A: Already Paid / Success Receipt */}
        {paymentSuccess ? (
          <div className="bg-emerald-950/30 border border-emerald-800/60 rounded-2xl p-5 text-center space-y-3 animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-emerald-300">Status Pembayaran Demo Tersimpan</h4>
              <p className="text-xs text-slate-300 max-w-md mx-auto mt-1">
                Status lunas ini hanya contoh untuk demonstrasi. Tidak ada pembayaran atau izin pelabuhan yang diproses sungguhan.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-xs text-left grid grid-cols-2 gap-2 font-mono">
              <div>
                <span className="text-slate-500 block text-[10px]">Tanggal Bayar:</span>
                <span className="text-slate-200 font-semibold">{currentDateStr}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Metode:</span>
                <span className="text-slate-200 uppercase font-semibold">{paymentMethod.toUpperCase()} (Settled)</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Nominal Lunas:</span>
                <span className="text-emerald-400 font-bold">{formatFreightAmount(totalUsd, currency)}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Otorisasi Bank:</span>
                <span className="text-cyan-400">DEMO ONLY</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Cetak Bukti Bayar / Receipt</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-5 py-2 rounded-xl transition cursor-pointer"
              >
                Selesai
              </button>
            </div>
          </div>
        ) : (
          /* STATE B: Unpaid - Select Payment Method & Checkout Form */
          <form onSubmit={handlePay} className="space-y-4">

            {paymentError && (
              <div role="alert" className="rounded-xl border border-red-800 bg-red-950/60 p-3 text-xs text-red-200">
                {paymentError}
              </div>
            )}
            
            {/* Payment Method Selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-300">
                Pilih Metode Pembayaran Maritim
              </label>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('va')}
                  className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                    paymentMethod === 'va'
                      ? 'bg-cyan-950/80 border-cyan-500 text-white shadow'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-cyan-400 mb-1" />
                  <span className="text-xs font-bold block">Virtual Account</span>
                  <span className="text-[10px] text-slate-500">BCA / Mandiri / ANZ</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'bg-cyan-950/80 border-cyan-500 text-white shadow'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-emerald-400 mb-1" />
                  <span className="text-xs font-bold block">Corporate Card</span>
                  <span className="text-[10px] text-slate-500">Visa / Mastercard</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('lc')}
                  className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                    paymentMethod === 'lc'
                      ? 'bg-cyan-950/80 border-cyan-500 text-white shadow'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <FileCheck2 className="w-4 h-4 text-purple-400 mb-1" />
                  <span className="text-xs font-bold block">Letter of Credit</span>
                  <span className="text-[10px] text-slate-500">Bank L/C Dokumen</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('escrow')}
                  className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                    paymentMethod === 'escrow'
                      ? 'bg-cyan-950/80 border-cyan-500 text-white shadow'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 text-blue-400 mb-1" />
                  <span className="text-xs font-bold block">Maritime Escrow</span>
                  <span className="text-[10px] text-slate-500">Trade Assurance</span>
                </button>
              </div>
            </div>

            {/* Sub-form based on selected payment method */}
            {paymentMethod === 'va' && (
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Nomor Virtual Account Koridor:</span>
                  <span className="text-[10px] text-cyan-400 font-mono">ANZ Australia / Bank Mandiri</span>
                </div>
                <div className="flex items-center justify-between bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 font-mono text-white">
                  <span className="tracking-wider font-bold">{vaNumber}</span>
                  <button
                    type="button"
                    onClick={handleCopyVa}
                    className="flex items-center gap-1 text-[11px] text-cyan-400 hover:text-cyan-300 cursor-pointer"
                  >
                    {copiedVa ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedVa ? 'Tersalin' : 'Salin'}</span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-400">
                  Alur ini hanya simulasi antarmuka; tidak terhubung ke bank atau webhook gateway.
                </p>
              </div>
            )}

            {paymentMethod === 'card' && (
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2 text-xs">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Nomor Kartu Kredit Korporat</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Nama Pemilik Kartu</label>
                    <input
                      type="text"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">Exp (MM/YY)</label>
                      <input
                        type="text"
                        value={cardExp}
                        onChange={(e) => setCardExp(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white font-mono text-center focus:outline-none focus:ring-1 focus:ring-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">CVV</label>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white font-mono text-center focus:outline-none focus:ring-1 focus:ring-cyan-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'lc' && (
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2 text-xs">
                <span className="text-slate-400 block">Nomor Referensi Irrevocable Documentary L/C:</span>
                <input
                  type="text"
                  value={lcNumber}
                  onChange={(e) => setLcNumber(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:ring-1 focus:ring-cyan-500"
                />
                <p className="text-[11px] text-slate-400">
                  Diverifikasi silang dengan Bank Mandiri Surabaya dan Westpac Banking Corporation Melbourne.
                </p>
              </div>
            )}

            {paymentMethod === 'escrow' && (
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-1.5 text-xs">
                <span className="text-emerald-400 font-semibold block flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  CargoTrace Maritime Escrow Protocol
                </span>
                <p className="text-[11px] text-slate-300">
                  Dana ditahan di rekening penampung resmi sampai kapal sandar di Swanson Dock Melbourne dan menyelesaikan inspeksi biosecurity AFAS.
                </p>
              </div>
            )}

            {/* Security Guarantee Note */}
            <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-2">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3 text-cyan-400" />
                256-Bit SSL Maritime Financial Gateway
              </span>
              <span className="font-mono text-slate-400">
                Kurs: {currency} @ {CURRENCY_SYMBOLS[currency]}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition cursor-pointer"
              >
                Batal
              </button>
              
              <button
                type="submit"
                disabled={isProcessing}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition disabled:opacity-50 cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Memproses Pelunasan...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    <span>Simulasikan pembayaran {formatFreightAmount(totalUsd, currency)}</span>
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
