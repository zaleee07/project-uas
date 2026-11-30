import React, { useState, useEffect } from 'react';
import { SLIDES_DATA } from '../data/slidesData';
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Maximize2, 
  Minimize2, 
  Layers, 
  Info, 
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Clock,
  Shield,
  Database,
  Terminal,
  Ship,
  Sparkles
} from 'lucide-react';

export default function SlideViewer({ initialSlide = 1, onClose }) {
  const [currentIdx, setCurrentIdx] = useState(initialSlide - 1);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const slide = SLIDES_DATA[currentIdx] || SLIDES_DATA[0];
  const totalSlides = SLIDES_DATA.length;

  const nextSlide = () => {
    if (currentIdx < totalSlides - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const prevSlide = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else if (onClose) {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIdx, isFullscreen]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/98 backdrop-blur-xl flex flex-col text-slate-100 select-none animate-in fade-in duration-200">
      
      {/* Top Presentation Bar */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-800 bg-slate-900/80">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
            <Ship className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-tight text-white">CargoTrace Brief</span>
              <span className="text-[11px] bg-blue-900/60 text-blue-300 border border-blue-700/50 px-1.5 py-0.5 rounded font-mono">
                Slide {slide.slideNumber} / {totalSlides}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">{slide.tag} • {slide.category}</p>
          </div>
        </div>

        {/* Slide Jump Dropdown */}
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-400 mr-2">
            <span>Lompat ke:</span>
            <select
              value={currentIdx}
              onChange={(e) => setCurrentIdx(Number(e.target.value))}
              className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {SLIDES_DATA.map((s, idx) => (
                <option key={s.id} value={idx}>
                  Slide {s.slideNumber}: {s.title}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setShowNotes(!showNotes)}
            className={`p-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${
              showNotes ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
            title="Catatan Penguji & Rationale"
          >
            <Info className="w-4 h-4" />
            <span className="hidden sm:inline">Catatan</span>
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition"
            title="Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            onClick={onClose}
            className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 hover:text-red-300 rounded-lg transition"
            title="Tutup Mode Presentasi (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 h-1">
        <div 
          className="bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 h-1 transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / totalSlides) * 100}%` }}
        />
      </div>

      {/* Main Slide Canvas */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Slide Content Area */}
        <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 md:p-12 overflow-y-auto">
          <div className="w-full max-w-5xl bg-slate-900/90 border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-10 relative overflow-hidden flex flex-col justify-between min-h-[520px]">
            
            {/* Background glowing gradient accents */}
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Slide Header */}
            <div className="border-b border-slate-800/80 pb-4 mb-6">
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="text-xs font-bold tracking-widest text-blue-400 uppercase bg-blue-950/60 border border-blue-800/60 px-2.5 py-1 rounded-md">
                  {slide.tag} • {slide.category}
                </span>
                <span className="text-2xl font-black font-mono text-slate-500">
                  {slide.slideNumber}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {slide.title}
              </h1>
              {slide.subtitle && (
                <p className="text-sm sm:text-base text-slate-400 mt-1">
                  {slide.subtitle}
                </p>
              )}
            </div>

            {/* Slide Body (Dynamic per slide design) */}
            <div className="flex-1">
              
              {/* SLIDE 01: Cover */}
              {slide.id === 1 && (
                <div className="py-6 flex flex-col items-center text-center space-y-6">
                  <div className="inline-flex p-4 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-xl shadow-blue-500/25">
                    <Ship className="w-16 h-16 text-white" />
                  </div>
                  <div>
                    <h2 className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-300">
                      CargoTrace
                    </h2>
                    <p className="text-xl text-slate-300 mt-2 font-medium">
                      Global Shipment Visibility & Tracking Platform
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
                    {slide.highlights.map((h, i) => (
                      <span key={i} className="bg-slate-800 border border-slate-700 text-slate-300 px-3 py-1 rounded-full text-xs font-semibold">
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="bg-gradient-to-r from-blue-950/70 to-indigo-950/70 border border-blue-700/50 p-4 rounded-xl max-w-xl">
                    <p className="text-base text-blue-200 font-semibold italic">
                      "{slide.quote}"
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {slide.content.emphasis}
                    </p>
                  </div>
                </div>
              )}

              {/* SLIDE 05: Roles & Permissions */}
              {slide.roles && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-2">
                  {slide.roles.map((role, idx) => (
                    <div key={idx} className="bg-slate-800/70 border border-slate-700/70 rounded-xl p-4 flex flex-col justify-between hover:border-blue-500/50 transition">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-bold text-white text-base">{role.name}</h3>
                          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${
                            role.color === 'purple' ? 'bg-purple-950/70 text-purple-300 border-purple-800' :
                            role.color === 'blue' ? 'bg-blue-950/70 text-blue-300 border-blue-800' :
                            'bg-emerald-950/70 text-emerald-300 border-emerald-800'
                          }`}>
                            {role.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mb-3">{role.description}</p>
                        <ul className="space-y-1.5 text-xs text-slate-300">
                          {role.permissions.map((p, pi) => (
                            <li key={pi} className="flex items-start gap-2">
                              <span className="text-blue-400 mt-0.5">•</span>
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* SLIDE 06: Status Lifecycle Flow */}
              {slide.flow && (
                <div className="space-y-6 my-2">
                  <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                      Alur Transisi Status yang Valid (Finite State Machine)
                    </h3>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {slide.flow.map((st, si) => (
                        <React.Fragment key={si}>
                          <div className="flex-1 min-w-[120px] bg-slate-800/90 border border-blue-500/30 rounded-lg p-2.5 text-center">
                            <span className="font-mono text-xs font-bold text-blue-300">{st.step}</span>
                            <p className="text-[11px] text-slate-400 mt-1 leading-tight">{st.desc}</p>
                          </div>
                          {si < slide.flow.length - 1 && (
                            <ArrowRight className="w-4 h-4 text-slate-500 shrink-0 hidden sm:block" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-800/50 border border-slate-700/60 p-4 rounded-xl">
                      <h4 className="font-bold text-xs uppercase text-amber-400 mb-2 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        Aturan Wajib (Business Rules)
                      </h4>
                      <ul className="space-y-2 text-xs text-slate-300">
                        {slide.rules.map((r, ri) => (
                          <li key={ri} className="flex items-start gap-2">
                            <span className="text-amber-400">•</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-slate-800/50 border border-slate-700/60 p-4 rounded-xl">
                      <h4 className="font-bold text-xs uppercase text-cyan-400 mb-2 flex items-center gap-2">
                        <Database className="w-4 h-4" />
                        Data Minimal Shipment
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-300">
                        {slide.minData.map((d, di) => (
                          <div key={di} className="bg-slate-900/60 p-1.5 rounded border border-slate-800">
                            ✓ {d}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 11: ERD Tables */}
              {slide.tables && (
                <div className="space-y-4 my-2">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {slide.tables.map((t, ti) => (
                      <div key={ti} className="bg-slate-800/60 border border-slate-700/80 p-3 rounded-lg hover:border-blue-500/60 transition">
                        <span className="font-mono text-xs font-bold text-blue-400 flex items-center gap-1.5">
                          <Database className="w-3.5 h-3.5" />
                          {t.name}
                        </span>
                        <p className="text-[11px] text-slate-400 mt-1">{t.purpose}</p>
                      </div>
                    ))}
                  </div>

                  {slide.notes && (
                    <div className="bg-blue-950/40 border border-blue-800/40 p-3 rounded-lg">
                      <span className="text-xs font-bold text-blue-300">Pedoman Relasi & Constraints:</span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-300 mt-1">
                        {slide.notes.map((n, ni) => (
                          <li key={ni} className="flex items-start gap-1.5">
                            <span className="text-blue-400">•</span>
                            <span>{n}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* SLIDE 12: REST API Endpoints */}
              {slide.endpoints && (
                <div className="space-y-4 my-2">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {slide.endpoints.map((ep, ei) => (
                      <div key={ei} className="bg-slate-800/60 border border-slate-700/80 p-3 rounded-xl">
                        <h4 className="font-bold text-xs uppercase text-indigo-400 mb-2">{ep.group}</h4>
                        <div className="space-y-1.5">
                          {ep.items.map((item, ii) => (
                            <div key={ii} className="bg-slate-900/80 p-2 rounded border border-slate-800 text-[11px]">
                              <div className="flex items-center gap-2">
                                <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                                  item.method === 'GET' ? 'bg-blue-900/80 text-blue-300' :
                                  item.method === 'POST' ? 'bg-emerald-900/80 text-emerald-300' :
                                  item.method.includes('PUT') || item.method.includes('PATCH') ? 'bg-amber-900/80 text-amber-300' :
                                  'bg-red-900/80 text-red-300'
                                }`}>
                                  {item.method}
                                </span>
                                <span className="font-mono text-slate-200 truncate">{item.path}</span>
                              </div>
                              <p className="text-slate-400 mt-1">{item.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SLIDE 14: Tech Stack */}
              {slide.stacks && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-2">
                  {slide.stacks.map((stk, si) => (
                    <div key={si} className="bg-slate-800/70 border border-slate-700/70 p-4 rounded-xl">
                      <h4 className="font-bold text-xs uppercase text-blue-400 mb-3">{stk.category}</h4>
                      <div className="space-y-2">
                        {stk.tech.map((t, ti) => (
                          <div key={ti} className="bg-slate-900/60 p-2 rounded border border-slate-800">
                            <span className="font-bold text-xs text-white">{t.name}</span>
                            <p className="text-[11px] text-slate-400 mt-0.5">{t.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* SLIDE 15: Architecture */}
              {slide.flowDiagram && (
                <div className="space-y-4 my-2">
                  <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800">
                    <span className="text-xs font-bold uppercase text-slate-400 mb-2 block">
                      Alur Permintaan (Request Flow)
                    </span>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {slide.flowDiagram.map((fd, fdi) => (
                        <React.Fragment key={fdi}>
                          <div className="bg-slate-800 p-2.5 rounded-lg border border-slate-700 text-center flex-1 min-w-[120px]">
                            <span className="text-xs font-bold text-indigo-300">{fd.step}</span>
                            <p className="text-[10px] text-slate-400 mt-0.5">{fd.desc}</p>
                          </div>
                          {fdi < slide.flowDiagram.length - 1 && (
                            <ArrowRight className="w-4 h-4 text-slate-500 shrink-0 hidden sm:block" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                    {slide.services.map((svc, svci) => (
                      <div key={svci} className="bg-slate-800/60 p-3 rounded-lg border border-slate-700">
                        <span className="font-mono text-xs font-bold text-emerald-400">{svc.name}</span>
                        <p className="text-[11px] text-slate-400 mt-1">{svc.task}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SLIDE 17: Milestones */}
              {slide.milestones && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-2">
                  {slide.milestones.map((m, mi) => (
                    <div key={mi} className="bg-slate-800/60 border border-slate-700/80 p-3 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono font-bold text-xs bg-blue-900/60 text-blue-300 px-2 py-0.5 rounded">
                          {m.week}
                        </span>
                        <span className="text-[10px] text-slate-400">{m.topic}</span>
                      </div>
                      <p className="text-[11px] text-slate-300 mt-2 line-clamp-3 leading-tight">{m.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* SLIDE 21: Rubric */}
              {slide.rubricItems && (
                <div className="space-y-2 my-2">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {slide.rubricItems.map((rb, rbi) => (
                      <div key={rbi} className="bg-slate-800/70 border border-slate-700/80 p-2.5 rounded-lg flex items-center justify-between">
                        <div className="pr-2">
                          <p className="text-xs font-semibold text-slate-200">{rb.name}</p>
                          <p className="text-[10px] text-slate-400 line-clamp-1">{rb.desc}</p>
                        </div>
                        <span className="font-bold text-sm text-blue-400 bg-blue-950/70 border border-blue-800 px-2 py-1 rounded shrink-0">
                          {rb.weight}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SLIDE 23: Unique Scenarios */}
              {slide.scenarios && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-2">
                  {slide.scenarios.map((sc, sci) => (
                    <div key={sci} className="bg-slate-800/70 border border-slate-700/70 p-4 rounded-xl flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-sm text-white">{sc.group}</h4>
                          <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/60 border border-amber-800 px-2 py-0.5 rounded">
                            Threshold: {sc.delayThreshold}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-blue-300 mb-2">{sc.route}</p>
                        <div className="space-y-1.5 text-xs text-slate-300 bg-slate-900/60 p-2.5 rounded border border-slate-800">
                          <div>
                            <span className="text-slate-400 block text-[10px] uppercase font-bold">Exception Utama:</span>
                            <span className="text-red-300">{sc.primaryException}</span>
                          </div>
                          <div className="pt-1 border-t border-slate-800">
                            <span className="text-slate-400 block text-[10px] uppercase font-bold">Target KPI:</span>
                            <span className="text-emerald-300 font-semibold">{sc.targetKpi}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* SLIDE 24: Definition of Done */}
              {slide.steps && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-2">
                  {slide.steps.map((st, sti) => (
                    <div key={sti} className="bg-slate-800/70 border border-slate-700/70 p-4 rounded-xl">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-bold text-base text-white">{st.phase}</h4>
                        <span className="text-xs bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded font-semibold border border-indigo-800">
                          {st.badge}
                        </span>
                      </div>
                      <ul className="space-y-2 text-xs text-slate-300">
                        {st.items.map((it, iti) => (
                          <li key={iti} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* SLIDE 25: Closing */}
              {slide.pillars && (
                <div className="py-4 text-center space-y-6">
                  <div className="inline-flex p-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full text-white">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-3xl sm:text-4xl font-black text-white">
                      Build it. Test it. Explain it.
                    </h2>
                    <p className="text-sm text-slate-300 mt-2 max-w-xl mx-auto">
                      {slide.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-3xl mx-auto text-left">
                    {slide.pillars.map((p, pi) => (
                      <div key={pi} className="bg-slate-800/80 border border-slate-700/80 p-3 rounded-lg">
                        <span className="text-xs font-bold text-blue-400 block">{p.title}</span>
                        <p className="text-[11px] text-slate-400 mt-0.5">{p.desc}</p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs font-semibold text-cyan-300 tracking-wider uppercase">
                    {slide.conclusion}
                  </p>
                </div>
              )}

              {/* Default multi-section layout for slides (02, 03, 04, 07, 08, 09, 10, 13, 16, 18, 19, 20, 22) */}
              {slide.sections && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
                  {slide.sections.map((sec, si) => (
                    <div key={si} className="bg-slate-800/60 border border-slate-700/80 p-4 rounded-xl flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-sm text-white mb-3 flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${
                            sec.variant === 'danger' ? 'bg-red-400' :
                            sec.variant === 'success' ? 'bg-emerald-400' : 'bg-blue-400'
                          }`} />
                          {sec.heading}
                        </h4>
                        <ul className="space-y-2 text-xs text-slate-300">
                          {sec.items.map((item, ii) => (
                            <li key={ii} className="flex items-start gap-2">
                              <span className="text-blue-400 mt-0.5">•</span>
                              <span className="leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Sample interview questions callout on slide 19 */}
              {slide.sampleQuestions && (
                <div className="mt-4 bg-slate-950/70 border border-slate-800 p-3.5 rounded-xl">
                  <span className="text-xs font-bold uppercase text-amber-400 mb-2 block">
                    Contoh Pertanyaan Penguji (Code Interview):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                    {slide.sampleQuestions.map((q, qi) => (
                      <div key={qi} className="bg-slate-900/80 p-2 rounded border border-slate-800/80 text-[11px]">
                        💬 "{q}"
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Note callouts if present */}
              {slide.note && (
                <div className="mt-4 bg-blue-950/40 border border-blue-800/50 p-3 rounded-lg text-xs text-blue-200">
                  💡 <span className="font-semibold">Catatan Penting:</span> {slide.note}
                </div>
              )}

            </div>

            {/* Slide Footer */}
            <div className="border-t border-slate-800/80 pt-4 mt-6 flex items-center justify-between text-xs text-slate-400">
              <span className="hidden sm:inline">WEB PROGRAMMING 2 | CARGOTRACE</span>
              <span className="text-slate-500 font-mono">Gunakan tombol panah keyboard ← → untuk navigasi</span>
              <span className="font-semibold text-slate-300">{currentIdx + 1} of {totalSlides}</span>
            </div>
          </div>
        </div>

        {/* Side Panel: Speaker Notes & Takeaways */}
        {showNotes && (
          <div className="w-80 bg-slate-900 border-l border-slate-800 p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                <span className="font-bold text-xs uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5" />
                  Catatan Penguji & Tips
                </span>
                <button onClick={() => setShowNotes(false)} className="text-slate-400 hover:text-white">✕</button>
              </div>

              <div className="space-y-4 text-xs text-slate-300">
                <div className="bg-slate-800/70 p-3 rounded-lg border border-slate-700/60">
                  <span className="font-bold text-white block mb-1">Fokus Penilaian Slide Ini:</span>
                  <p className="text-slate-300 leading-relaxed">
                    Pastikan Anda memahami aspek teknis dari "{slide.title}". Saat interview, dosen akan menguji apakah fitur ini benar-benar berjalan di backend dan bukan sekadar mockup frontend.
                  </p>
                </div>

                <div className="bg-slate-800/70 p-3 rounded-lg border border-slate-700/60">
                  <span className="font-bold text-white block mb-1">Checklist Mahasiswa:</span>
                  <ul className="space-y-1.5 text-slate-400">
                    <li>✓ Kode terstruktur di Service Layer</li>
                    <li>✓ Validasi form request tidak bocor</li>
                    <li>✓ Test automated tersedia di folder tests/</li>
                    <li>✓ Commit history rapi di GitHub</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400">
              Kategori: <span className="text-blue-400 font-semibold">{slide.category}</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Floating Navigation Controls */}
      <div className="bg-slate-900/90 border-t border-slate-800 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={prevSlide}
            disabled={currentIdx === 0}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 disabled:opacity-40 disabled:pointer-events-none transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Slide Sebelumnya</span>
          </button>
          <button
            onClick={nextSlide}
            disabled={currentIdx === totalSlides - 1}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white disabled:opacity-40 disabled:pointer-events-none transition shadow-sm"
          >
            <span>Slide Berikutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Thumbnail Dots Bar */}
        <div className="hidden lg:flex items-center gap-1.5 max-w-md overflow-x-auto py-1">
          {SLIDES_DATA.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIdx(idx)}
              className={`h-2 rounded-full transition-all ${
                currentIdx === idx ? 'w-6 bg-blue-500' : 'w-2 bg-slate-700 hover:bg-slate-600'
              }`}
              title={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className="text-xs text-slate-400 font-mono">
          <span className="text-white font-bold">{currentIdx + 1}</span> / {totalSlides}
        </div>
      </div>
    </div>
  );
}
