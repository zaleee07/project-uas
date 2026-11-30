import React, { useState } from 'react';
import { MILESTONES, ACCEPTANCE_CRITERIA, DEFINITION_OF_DONE } from '../data/milestonesData';
import { 
  CheckSquare, 
  Circle, 
  CheckCircle2, 
  Calendar, 
  Flag, 
  Layers, 
  Cpu, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function MilestoneTracker() {
  const [activeTab, setActiveTab] = useState('criteria'); // 'criteria', 'milestones', 'dod'
  
  // Interactive checklist state (all checked by default for portfolio readiness)
  const [checkedItems, setCheckedItems] = useState(() => {
    const initial = {};
    ACCEPTANCE_CRITERIA.application.forEach((c) => { initial[c.id] = true; });
    ACCEPTANCE_CRITERIA.engineering.forEach((c) => { initial[c.id] = true; });
    return initial;
  });

  const toggleCheck = (id) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const allCriteria = [
    ...ACCEPTANCE_CRITERIA.application,
    ...ACCEPTANCE_CRITERIA.engineering
  ];

  const completedCount = allCriteria.filter((c) => checkedItems[c.id]).length;
  const progressPercent = Math.round((completedCount / allCriteria.length) * 100);

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              Project Delivery & Quality Assurance
            </span>
            <span className="text-xs text-slate-400">Acceptance Criteria & Sprint Milestones</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-emerald-400" />
            Milestones & Acceptance Checklist
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Verification criteria ensuring 100% compliance with software engineering requirements, multi-tenant RBAC, and cloud deployment.
          </p>
        </div>

        {/* Progress Box */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 min-w-[240px] space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-400">Acceptance Readiness:</span>
            <span className="text-emerald-400 font-mono font-bold">{progressPercent}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2">
            <div
              className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-[11px] text-slate-500 block text-right font-mono">
            {completedCount} of {allCriteria.length} Criteria Verified
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        {[
          { id: 'criteria', label: 'Acceptance Criteria Checklist', count: `${completedCount}/${allCriteria.length}` },
          { id: 'milestones', label: 'Development Sprints (P8 - P15)', count: '8 Sprints' },
          { id: 'dod', label: 'Definition of Done (DoD)', count: '3 Phases' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <span>{tab.label}</span>
            <span className="text-[10px] bg-black/30 px-1.5 py-0.5 rounded font-mono">
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* TAB 1: Acceptance Criteria Checklist */}
      {activeTab === 'criteria' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Application Criteria */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="font-bold text-sm text-white flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-emerald-400" />
                Functional Application Criteria
              </span>
              <span className="text-xs text-slate-400 font-mono">Core Business Rules</span>
            </div>

            <div className="space-y-2.5">
              {ACCEPTANCE_CRITERIA.application.map((item) => {
                const isChecked = Boolean(checkedItems[item.id]);
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className={`p-3 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                      isChecked
                        ? 'bg-emerald-950/40 border-emerald-800/80'
                        : 'bg-slate-800/40 border-slate-700/60 hover:bg-slate-800'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {isChecked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-500" />
                      )}
                    </div>
                    <div className="space-y-0.5">
                      <span className={`text-xs block ${isChecked ? 'text-slate-200 font-medium' : 'text-slate-300'}`}>
                        {item.label}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        Category: {item.category}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Engineering Criteria */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="font-bold text-sm text-white flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                Engineering & Architecture Criteria
              </span>
              <span className="text-xs text-slate-400 font-mono">Code Standards</span>
            </div>

            <div className="space-y-2.5">
              {ACCEPTANCE_CRITERIA.engineering.map((item) => {
                const isChecked = Boolean(checkedItems[item.id]);
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleCheck(item.id)}
                    className={`p-3 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                      isChecked
                        ? 'bg-cyan-950/40 border-cyan-800/80'
                        : 'bg-slate-800/40 border-slate-700/60 hover:bg-slate-800'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {isChecked ? (
                        <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-500" />
                      )}
                    </div>
                    <div className="space-y-0.5">
                      <span className={`text-xs block ${isChecked ? 'text-slate-200 font-medium' : 'text-slate-300'}`}>
                        {item.label}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        Category: {item.category}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: Development Sprints (P8 - P15) */}
      {activeTab === 'milestones' && (
        <div className="space-y-4">
          <div className="bg-blue-950/40 border border-blue-800/40 p-4 rounded-xl text-xs text-blue-200">
            💡 <strong>Engineering Milestone Cadence:</strong> Sprints P8 through P15 serve as structured iterative phases ensuring balanced architectural progression, continuous automated testing, and comprehensive defense readiness.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {MILESTONES.map((m) => (
              <div
                key={m.code}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono font-bold text-sm bg-blue-950 text-blue-300 border border-blue-800 px-2 py-0.5 rounded">
                      {m.code}
                    </span>
                    <span className="text-[10px] text-slate-400">{m.duration}</span>
                  </div>
                  <h4 className="font-bold text-sm text-white mb-2">{m.title}</h4>
                  
                  <ul className="space-y-1.5 text-[11px] text-slate-300">
                    {m.tasks.map((task, ti) => (
                      <li key={ti} className="flex items-start gap-1.5">
                        <span className="text-blue-400">•</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Definition of Done */}
      {activeTab === 'dod' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEFINITION_OF_DONE.map((dod, idx) => (
            <div
              key={dod.stage}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase font-bold text-slate-400">{dod.badge}</span>
                  <span className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${dod.color}`} />
                </div>
                <h3 className="text-2xl font-black text-white">{dod.stage}</h3>
                <p className="text-xs text-slate-400 mt-1">{dod.desc}</p>

                <div className="pt-4 border-t border-slate-800 mt-4 space-y-2.5">
                  {dod.checks.map((chk, ci) => (
                    <div key={ci} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{chk}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
