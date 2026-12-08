import React from 'react';
import { 
  Ship, 
  BookOpen, 
  Presentation, 
  MapPin, 
  Database, 
  Code2, 
  Award, 
  CheckSquare, 
  HelpCircle,
  Search,
  ExternalLink
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, searchQuery, setSearchQuery, onOpenPresentation }) {
  const navItems = [
    { id: 'docs', label: 'All Slides & Brief', icon: BookOpen },
    { id: 'simulator', label: 'Live Prototype & Map', icon: MapPin },
    { id: 'erd', label: 'Firestore Data Model (4 Collections)', icon: Database },
    { id: 'api', label: 'REST API Specs', icon: Code2 },
    { id: 'rubric', label: 'Rubrik & Grading (100%)', icon: Award },
    { id: 'milestones', label: 'Milestones & Checklist', icon: CheckSquare },
    { id: 'interview', label: 'Interview Prep', icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-600 to-cyan-600 px-4 py-1.5 text-xs text-center font-medium text-white flex items-center justify-center gap-3">
        <span className="bg-white/20 px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider">UAS • FINAL PROJECT</span>
        <span>WEB PROGRAMMING 2 — CargoTrace: Global Shipment Visibility & Tracking Platform</span>
        <button 
          onClick={onOpenPresentation}
          className="ml-2 hidden sm:inline-flex items-center gap-1 bg-white text-blue-700 px-2.5 py-0.5 rounded text-[11px] font-semibold hover:bg-blue-50 transition shadow-sm"
        >
          <Presentation className="w-3.5 h-3.5" />
          Buka Slide Deck (25 Slide)
        </button>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Platform Name */}
          <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={() => setActiveTab('docs')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Ship className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-white tracking-tight">CargoTrace</span>
                <span className="text-[10px] bg-blue-500/20 text-blue-400 border border-blue-500/30 px-1.5 py-0.5 rounded font-mono">v2.0</span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">Shipment Visibility & Tracking Brief</p>
            </div>
          </div>

          {/* Quick Search */}
          <div className="relative flex-1 max-w-xs md:max-w-sm hidden md:block">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari fitur, slide, API, rule..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800/80 border border-slate-700/80 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          {/* Action Button: Presentation Mode */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenPresentation}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-3.5 py-2 rounded-lg text-xs font-semibold shadow-md shadow-blue-500/20 transition cursor-pointer"
              title="Buka Mode Presentasi Interaktif Fullscreen (25 Slides)"
            >
              <Presentation className="w-4 h-4" />
              <span className="hidden sm:inline">Mode Presentasi</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-none border-t border-slate-800/60 pt-1">
          {navItems.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
