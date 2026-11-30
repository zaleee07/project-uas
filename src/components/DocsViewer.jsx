import React, { useState } from 'react';
import { SLIDES_DATA } from '../data/slidesData';
import { 
  BookOpen, 
  Presentation, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Database, 
  ArrowRight, 
  Filter, 
  Sparkles,
  Ship,
  Code2,
  Calendar,
  Award
} from 'lucide-react';

export default function DocsViewer({ searchQuery = '', onOpenSlide, setActiveTab }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = [
    'ALL',
    'Overview',
    'Problem & Solution',
    'Scope & Boundaries',
    'Roles & Permissions',
    'Core Features',
    'Architecture & Data',
    'Security & Testing',
    'Timeline & Delivery',
    'Assessment',
    'Closing'
  ];

  // Filtering slides by category and search query
  const filteredSlides = SLIDES_DATA.filter((slide) => {
    const matchesCategory = selectedCategory === 'ALL' || slide.category === selectedCategory;
    if (!matchesCategory) return false;

    if (!searchQuery.trim()) return true;

    const query = searchQuery.toLowerCase();
    const titleMatch = slide.title.toLowerCase().includes(query);
    const subtitleMatch = slide.subtitle?.toLowerCase().includes(query);
    const categoryMatch = slide.category.toLowerCase().includes(query);
    const textMatch = JSON.stringify(slide).toLowerCase().includes(query);

    return titleMatch || subtitleMatch || categoryMatch || textMatch;
  });

  return (
    <div className="space-y-8 pb-16">
      
      {/* Hero Header Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border border-slate-800 p-6 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 px-3 py-1 rounded-full text-xs font-semibold text-blue-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>WEB PROGRAMMING 2 • UAS FINAL PROJECT BRIEF</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            CargoTrace — Global Shipment Visibility & Tracking
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Dokumentasi lengkap dan interaktif dari seluruh materi presentasi <span className="text-blue-400 font-semibold">(Slide 01 s/d 25)</span>. 
            Mencakup business rules, spesifikasi teknis REST API, data model 9 tabel ERD, arsitektur Laravel Service Layer, hingga rubrik penilaian 100%.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => onOpenSlide(1)}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition shadow-lg shadow-blue-500/20 cursor-pointer"
            >
              <Presentation className="w-4 h-4" />
              Mulai Slide Deck (01 - 25)
            </button>
            <button
              onClick={() => setActiveTab('simulator')}
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer"
            >
              <Ship className="w-4 h-4 text-cyan-400" />
              Uji Coba Live Simulator & Peta
            </button>
            <button
              onClick={() => setActiveTab('rubric')}
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-400" />
              Kalkulator Rubrik UAS (100%)
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills Filter */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" />
            Filter Topik Presentasi ({filteredSlides.length} Slide)
          </span>
          {searchQuery && (
            <span className="text-xs text-blue-400">
              Menampilkan hasil pencarian untuk: <strong className="underline font-mono">"{searchQuery}"</strong>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
              }`}
            >
              {cat === 'ALL' ? 'Semua Slide (25)' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Slide Cards Grid */}
      <div className="space-y-6">
        {filteredSlides.map((slide) => (
          <div
            key={slide.id}
            id={`slide-${slide.id}`}
            className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl hover:border-slate-700 transition space-y-4"
          >
            {/* Card Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-blue-950 text-blue-300 border border-blue-800/60 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    {slide.tag}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    {slide.category}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {slide.title}
                </h2>
                {slide.subtitle && (
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    {slide.subtitle}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => onOpenSlide(slide.id)}
                  className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-700 transition cursor-pointer"
                  title="Tampilkan di Presenter Deck"
                >
                  <Presentation className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Lihat Slide</span>
                </button>
                <span className="text-2xl font-black font-mono text-slate-600">
                  {slide.slideNumber}
                </span>
              </div>
            </div>

            {/* Content Rendering By Slide Type */}
            
            {/* Cover Slide 01 */}
            {slide.id === 1 && (
              <div className="space-y-4">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60 flex flex-col sm:flex-row items-center gap-4">
                  <div className="p-3 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-xl">
                    <Ship className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">Prinsip Pokok Proyek Portofolio</h4>
                    <p className="text-xs text-slate-300 mt-1">
                      {slide.quote} — {slide.content.lead}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {slide.highlights.map((h, idx) => (
                    <span key={idx} className="bg-slate-800 text-slate-300 border border-slate-700 px-2.5 py-1 rounded text-xs">
                      ✓ {h}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Slide 05: Roles */}
            {slide.roles && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {slide.roles.map((r, ri) => (
                  <div key={ri} className="bg-slate-800/60 border border-slate-700/70 p-4 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-sm">{r.name}</span>
                      <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-blue-900/60 text-blue-300 border border-blue-700/60">
                        {r.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">{r.description}</p>
                    <div className="pt-2 border-t border-slate-700/50">
                      <span className="text-[11px] font-bold text-slate-300 uppercase block mb-1">Kewenangan:</span>
                      <ul className="space-y-1 text-xs text-slate-300">
                        {r.permissions.map((p, pi) => (
                          <li key={pi} className="flex items-start gap-1.5">
                            <span className="text-blue-400">•</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Slide 06: Status Lifecycle */}
            {slide.flow && (
              <div className="space-y-4">
                <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
                    Alur Status Transisi Wajib
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {slide.flow.map((s, si) => (
                      <React.Fragment key={si}>
                        <div className="bg-slate-800 border border-slate-700 px-3 py-2 rounded-lg text-center flex-1 min-w-[110px]">
                          <span className="font-mono text-xs font-bold text-cyan-400 block">{s.step}</span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">{s.desc}</span>
                        </div>
                        {si < slide.flow.length - 1 && (
                          <ArrowRight className="w-4 h-4 text-slate-500 shrink-0 hidden sm:block" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/60">
                    <span className="text-xs font-bold text-amber-400 uppercase block mb-2">Aturan Wajib Backend:</span>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {slide.rules.map((r, ri) => (
                        <li key={ri} className="flex items-start gap-1.5">
                          <span className="text-amber-400">•</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/60">
                    <span className="text-xs font-bold text-cyan-400 uppercase block mb-2">Data Minimal Shipment:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-300">
                      {slide.minData.map((d, di) => (
                        <div key={di}>✓ {d}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Slide 11: Tables ERD */}
            {slide.tables && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {slide.tables.map((t, ti) => (
                    <div key={ti} className="bg-slate-800/60 border border-slate-700/80 p-3 rounded-xl">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono font-bold text-xs text-blue-400 flex items-center gap-1.5">
                          <Database className="w-3.5 h-3.5" />
                          {t.name}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400">{t.purpose}</p>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setActiveTab('erd')}
                    className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 font-semibold cursor-pointer"
                  >
                    <span>Buka Visualizer ERD Lengkap & Relasi Antar Tabel</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Slide 12: REST API Endpoints */}
            {slide.endpoints && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {slide.endpoints.map((ep, ei) => (
                    <div key={ei} className="bg-slate-800/50 border border-slate-700/70 p-3.5 rounded-xl">
                      <span className="font-bold text-xs uppercase text-indigo-400 block mb-2">{ep.group}</span>
                      <div className="space-y-1.5">
                        {ep.items.map((item, ii) => (
                          <div key={ii} className="bg-slate-900/80 p-2 rounded border border-slate-800 text-[11px]">
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-[10px] text-blue-300 bg-blue-950 px-1 rounded">
                                {item.method}
                              </span>
                              <span className="font-mono text-slate-300">{item.path}</span>
                            </div>
                            <p className="text-slate-400 text-[10px] mt-0.5">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setActiveTab('api')}
                    className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
                  >
                    <span>Buka Interaktif REST API Tester & Postman Playground</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Slide 14: Tech Stack */}
            {slide.stacks && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {slide.stacks.map((stk, si) => (
                  <div key={si} className="bg-slate-800/50 border border-slate-700/60 p-4 rounded-xl">
                    <span className="font-bold text-xs uppercase text-blue-400 block mb-3">{stk.category}</span>
                    <div className="space-y-2">
                      {stk.tech.map((t, ti) => (
                        <div key={ti} className="bg-slate-900/60 p-2 rounded border border-slate-800">
                          <span className="text-xs font-bold text-white block">{t.name}</span>
                          <span className="text-[11px] text-slate-400">{t.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Slide 15: Architecture */}
            {slide.flowDiagram && (
              <div className="space-y-4">
                <div className="bg-slate-950/70 p-3.5 rounded-xl border border-slate-800 flex flex-wrap items-center gap-2">
                  {slide.flowDiagram.map((f, fi) => (
                    <React.Fragment key={fi}>
                      <div className="bg-slate-800 p-2 rounded border border-slate-700 text-center flex-1 min-w-[110px]">
                        <span className="text-xs font-bold text-indigo-300 block">{f.step}</span>
                        <span className="text-[10px] text-slate-400">{f.desc}</span>
                      </div>
                      {fi < slide.flowDiagram.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0 hidden sm:block" />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
                  {slide.services.map((svc, svci) => (
                    <div key={svci} className="bg-slate-800/60 p-3 rounded-lg border border-slate-700">
                      <span className="font-mono text-xs font-bold text-emerald-400 block">{svc.name}</span>
                      <p className="text-[10px] text-slate-400 mt-1">{svc.task}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Slide 17: Milestones */}
            {slide.milestones && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {slide.milestones.map((m, mi) => (
                    <div key={mi} className="bg-slate-800/50 border border-slate-700/60 p-3 rounded-lg">
                      <span className="font-mono font-bold text-xs bg-blue-950 text-blue-300 px-2 py-0.5 rounded">
                        {m.week}
                      </span>
                      <span className="font-bold text-xs text-white block mt-2">{m.topic}</span>
                      <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">{m.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setActiveTab('milestones')}
                    className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 font-semibold cursor-pointer"
                  >
                    <span>Buka Roadmap Detail P8 - P15 & Acceptance Checklist</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Slide 21: Rubrik Penilaian */}
            {slide.rubricItems && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {slide.rubricItems.map((r, ri) => (
                    <div key={ri} className="bg-slate-800/60 border border-slate-700/60 p-2.5 rounded-lg flex items-center justify-between">
                      <div className="pr-2">
                        <span className="text-xs font-bold text-slate-200 block">{r.name}</span>
                        <span className="text-[10px] text-slate-400 line-clamp-1">{r.desc}</span>
                      </div>
                      <span className="text-sm font-bold text-blue-400 bg-blue-950 px-2 py-0.5 rounded shrink-0">
                        {r.weight}%
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setActiveTab('rubric')}
                    className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-semibold cursor-pointer"
                  >
                    <span>Buka Kalkulator Skor Nilai UAS & Proyeksi Grade (A/B)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Slide 23: Skenario Unik Kelompok */}
            {slide.scenarios && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {slide.scenarios.map((sc, sci) => (
                  <div key={sci} className="bg-slate-800/60 border border-slate-700/60 p-4 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-white">{sc.group}</span>
                      <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800/60">
                        {sc.delayThreshold}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-blue-300 block">{sc.route}</span>
                    <div className="bg-slate-900/60 p-2.5 rounded text-xs text-slate-300 space-y-1">
                      <div><strong className="text-slate-400 text-[10px] block">EXCEPTION:</strong> {sc.primaryException}</div>
                      <div><strong className="text-slate-400 text-[10px] block">TARGET KPI:</strong> <span className="text-emerald-300">{sc.targetKpi}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Multi-sections generic layout */}
            {slide.sections && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {slide.sections.map((sec, si) => (
                  <div key={si} className="bg-slate-800/50 border border-slate-700/60 p-4 rounded-xl">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-200 mb-2 flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                        sec.variant === 'danger' ? 'bg-red-400' :
                        sec.variant === 'success' ? 'bg-emerald-400' : 'bg-blue-400'
                      }`} />
                      {sec.heading}
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {sec.items.map((item, ii) => (
                        <li key={ii} className="flex items-start gap-1.5">
                          <span className="text-blue-400">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Sample questions callout on slide 19 */}
            {slide.sampleQuestions && (
              <div className="bg-slate-950/70 border border-slate-800 p-3.5 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 uppercase">
                    Contoh Pertanyaan Penguji saat Interview:
                  </span>
                  <button
                    onClick={() => setActiveTab('interview')}
                    className="text-xs text-blue-400 hover:text-blue-300 font-semibold cursor-pointer"
                  >
                    Buka Simulator Jawaban Kode →
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  {slide.sampleQuestions.map((q, qi) => (
                    <div key={qi} className="bg-slate-900/80 p-2 rounded border border-slate-800">
                      💬 "{q}"
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Notes if present */}
            {slide.note && (
              <div className="bg-blue-950/40 border border-blue-800/40 p-2.5 rounded-lg text-xs text-blue-300">
                💡 <span className="font-bold">Catatan:</span> {slide.note}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
