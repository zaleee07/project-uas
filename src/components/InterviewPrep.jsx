import React, { useState } from 'react';
import { INTERVIEW_QUESTIONS } from '../data/milestonesData';
import { 
  HelpCircle, 
  Terminal, 
  CheckCircle2, 
  Copy, 
  Check, 
  UserCheck, 
  ShieldAlert, 
  Play, 
  FileCode2,
  Sparkles
} from 'lucide-react';

export default function InterviewPrep() {
  const [selectedQId, setSelectedQId] = useState(1);
  const [copiedId, setCopiedId] = useState(null);

  // Live live modification challenge state
  const [customThreshold, setCustomThreshold] = useState(12);

  const activeQuestion = INTERVIEW_QUESTIONS.find((q) => q.id === selectedQId) || INTERVIEW_QUESTIONS[0];

  const handleCopyCode = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              Oral Defense & Code Ownership
            </span>
            <span className="text-xs text-slate-400">Slide 19, 20 • Ujian Wawancara Tatap Muka</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-purple-400" />
            Code Ownership Interview Simulator
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Persiapan mental dan pemahaman kode untuk menghadapi pertanyaan acak dan tantangan live code modification dari dosen penguji.
          </p>
        </div>

        <div className="bg-purple-950/40 border border-purple-800/40 p-3 rounded-xl text-xs text-purple-200 max-w-xs">
          💬 "Dosen memilih file/fungsi secara acak. Mahasiswa wajib menjelaskan alur dan keputusan desain." (Slide 19)
        </div>
      </div>

      {/* Main Grid: Questions List + Answer Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Questions List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1 block mb-2">
            4 Pertanyaan Ujian Wajib (Slide 19)
          </span>

          <div className="space-y-2">
            {INTERVIEW_QUESTIONS.map((q) => {
              const isSelected = selectedQId === q.id;
              return (
                <div
                  key={q.id}
                  onClick={() => setSelectedQId(q.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition space-y-2 ${
                    isSelected
                      ? 'bg-purple-950/60 border-purple-500 ring-1 ring-purple-500/50 shadow-md'
                      : 'bg-slate-900/80 border-slate-800 hover:bg-slate-800/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-purple-400">Kasus #{q.id}</span>
                    <span className="text-[10px] text-slate-500 font-sans">Oral Exam</span>
                  </div>
                  <h4 className="font-bold text-xs text-white leading-relaxed">{q.question}</h4>
                </div>
              );
            })}
          </div>

          {/* Live Demo Script Reminder */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2 text-xs">
            <span className="font-bold text-cyan-400 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
              <Play className="w-3.5 h-3.5 fill-current" />
              Urutan Demo Live (5 Menit):
            </span>
            <ol className="space-y-1.5 text-slate-300 list-decimal list-inside text-[11px]">
              <li>Jalankan skenario create shipment di browser.</li>
              <li>Tambahkan tracking event baru dan tunjukkan polyline map.</li>
              <li>Picu kondisi delay & catat exception gangguan kargo.</li>
              <li>Uji salah satu endpoint REST API via Postman (JSON).</li>
              <li>Tunjukkan dashboard yang angka-angkanya ter-update otomatis.</li>
            </ol>
          </div>
        </div>

        {/* Right Column: In-Depth Explanation & Laravel Implementation (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            
            <div className="border-b border-slate-800 pb-4 space-y-2">
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 font-mono">
                Pertanyaan Wawancara #{activeQuestion.id}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                "{activeQuestion.question}"
              </h3>
            </div>

            {/* Answer Blueprint */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                Jawaban Konseptual yang Diharapkan Penguji:
              </span>
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60 text-xs text-slate-200 leading-relaxed space-y-2">
                <p>{activeQuestion.answer}</p>
              </div>
            </div>

            {/* Code Implementation Snippet */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <FileCode2 className="w-4 h-4 text-emerald-400" />
                  Implementasi Kode Laravel (Arsitektur Bersih)
                </span>
                <button
                  onClick={() => handleCopyCode(activeQuestion.id, activeQuestion.codeSnippet)}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-300 hover:text-white bg-slate-800 px-2.5 py-1 rounded border border-slate-700 transition cursor-pointer"
                >
                  {copiedId === activeQuestion.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedId === activeQuestion.id ? 'Tersalin' : 'Salin Kode'}</span>
                </button>
              </div>

              <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
                <code>{activeQuestion.codeSnippet}</code>
              </pre>
            </div>

            {/* Special Interactive Test for Question 4: Live Code Modification */}
            {activeQuestion.id === 4 && (
              <div className="bg-slate-950 p-4 rounded-xl border border-purple-800/50 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-purple-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Simulasi Tantangan Live: Ubah Nilai Threshold Delay Sekarang
                  </span>
                  <span className="font-mono text-white bg-purple-900 px-2 py-0.5 rounded">
                    {customThreshold} Jam
                  </span>
                </div>

                <input
                  type="range"
                  min="6"
                  max="48"
                  step="6"
                  value={customThreshold}
                  onChange={(e) => setCustomThreshold(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />

                <div className="bg-slate-900 p-2.5 rounded font-mono text-[11px] text-slate-300">
                  <span className="text-slate-500">// Hasil di config/cargotrace.php:</span>
                  <div className="text-cyan-300">{"'delay_threshold_hours' => "}{customThreshold},</div>
                  <span className="text-slate-500">// Evaluasi jika selisih keterlambatan 14 Jam:</span>
                  <div className="text-amber-300">
                    Severity: {14 <= customThreshold ? 'MEDIUM' : 'HIGH'}
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}
