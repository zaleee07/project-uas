import React, { useState } from 'react';
import ErdExplorer from './ErdExplorer';
import ApiExplorer from './ApiExplorer';
import RubricCalculator from './RubricCalculator';
import MilestoneTracker from './MilestoneTracker';
import InterviewPrep from './InterviewPrep';
import { 
  Database, 
  Code2, 
  Award, 
  CheckSquare, 
  HelpCircle, 
  Layers, 
  ShieldCheck, 
  Cpu, 
  ArrowRight,
  BookOpen,
  Sparkles,
  GitBranch
} from 'lucide-react';

export default function TechReferencePortal() {
  const [subTab, setSubTab] = useState('erd'); // 'erd', 'api', 'architecture', 'rubric', 'checklist', 'interview', 'scope'

  const subNav = [
    { id: 'erd', label: 'Database ERD (9 Tables)', icon: Database },
    { id: 'api', label: 'REST API Specs & Postman', icon: Code2 },
    { id: 'architecture', label: 'Service Layer Architecture', icon: Layers },
    { id: 'rubric', label: 'Evaluation Rubric (100%)', icon: Award },
    { id: 'checklist', label: 'Milestones & Acceptance Checklist', icon: CheckSquare },
    { id: 'interview', label: 'Code Ownership Interview Prep', icon: HelpCircle },
    { id: 'scope', label: 'Scope & Project Objectives', icon: BookOpen }
  ];

  return (
    <div className="space-y-6 pb-16 animate-in fade-in duration-300">
      
      {/* Portal Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Developer & Technical Reference Portal
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Complete Engineering Specification
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            CargoTrace Engineering & Architecture Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Complete technical documentation: 9 relational database tables, 14+ REST API endpoints, Clean Service Layer architecture, and 100% evaluation rubric.
          </p>
        </div>

        <div className="bg-indigo-950/60 border border-indigo-800/80 p-3 rounded-xl text-xs text-indigo-200">
          <span className="font-bold block text-white">Engineering Quality Motto:</span>
          <span className="italic">"Build a software portfolio project—not just a CRUD website."</span>
        </div>
      </div>

      {/* Sub Tabs Navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-slate-800">
        {subNav.map((tab) => {
          const Icon = tab.icon;
          const isActive = subTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub Tab Content */}
      <div className="pt-2">
        {subTab === 'erd' && <ErdExplorer />}
        {subTab === 'api' && <ApiExplorer />}
        {subTab === 'rubric' && <RubricCalculator />}
        {subTab === 'checklist' && <MilestoneTracker />}
        {subTab === 'interview' && <InterviewPrep />}

        {/* Architecture & Service Layer */}
        {subTab === 'architecture' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-400" />
                Laravel Service Layer Architecture Guideline
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Clean Architecture Principles: Separate HTTP handling from business logic. Keep controllers thin and encapsulate complex domain rules within dedicated service classes.
              </p>

              {/* Architecture Flowchart */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 text-center flex-1 min-w-[130px]">
                  <span className="font-bold text-white block">1. Browser / Mobile Client</span>
                  <span className="text-[10px] text-slate-400">HTTP / Fetch API</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 hidden sm:block" />
                <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 text-center flex-1 min-w-[130px]">
                  <span className="font-bold text-indigo-300 block">2. Routes + Middleware</span>
                  <span className="text-[10px] text-slate-400">Sanctum Token & RBAC</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 hidden sm:block" />
                <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 text-center flex-1 min-w-[130px]">
                  <span className="font-bold text-cyan-300 block">3. Controllers</span>
                  <span className="text-[10px] text-slate-400">Thin HTTP Request Handlers</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 hidden sm:block" />
                <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 text-center flex-1 min-w-[130px]">
                  <span className="font-bold text-emerald-300 block">4. Service Layer</span>
                  <span className="text-[10px] text-slate-400">Business Rules & DB Transactions</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-600 hidden sm:block" />
                <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 text-center flex-1 min-w-[130px]">
                  <span className="font-bold text-amber-300 block">5. Models / Eloquent</span>
                  <span className="text-[10px] text-slate-400">MySQL Database</span>
                </div>
              </div>

              {/* 4 Core Services */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-2">
                <div className="bg-slate-800/60 border border-slate-700/60 p-4 rounded-xl space-y-1 text-xs">
                  <span className="font-mono font-bold text-emerald-400">ShipmentService</span>
                  <p className="text-[11px] text-slate-400">
                    Validates status lifecycle transitions (FSM), booking procedures, and container weight/volume bounds.
                  </p>
                </div>
                <div className="bg-slate-800/60 border border-slate-700/60 p-4 rounded-xl space-y-1 text-xs">
                  <span className="font-mono font-bold text-blue-400">TrackingService</span>
                  <p className="text-[11px] text-slate-400">
                    Records append-only historical checkpoints and validates chronological time sequence order.
                  </p>
                </div>
                <div className="bg-slate-800/60 border border-slate-700/60 p-4 rounded-xl space-y-1 text-xs">
                  <span className="font-mono font-bold text-amber-400">EtaService</span>
                  <p className="text-[11px] text-slate-400">
                    Calculates estimated vs expected arrival hour delta, enforcing the deterministic delay severity threshold.
                  </p>
                </div>
                <div className="bg-slate-800/60 border border-slate-700/60 p-4 rounded-xl space-y-1 text-xs">
                  <span className="font-mono font-bold text-red-400">ExceptionService</span>
                  <p className="text-[11px] text-slate-400">
                    Logs cargo disruptions (customs hold, weather delay, DAFF biosecurity) and tracks resolution workflows.
                  </p>
                </div>
              </div>
            </div>

            {/* Security & Testing Guidelines */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                Security & Automated Testing Requirements
              </h3>
              <p className="text-xs text-slate-400">
                "Security is not an optional add-on; it is an intrinsic component of the acceptance criteria."
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60 space-y-2">
                  <span className="font-bold text-amber-400 block uppercase">Mandatory Security Controls:</span>
                  <ul className="space-y-1.5 text-slate-300">
                    <li>• Bcrypt/Argon2 password hashing and authentication middleware on all private endpoints.</li>
                    <li>• Server-side authorization via Laravel Policies / Gates (do not merely hide UI buttons).</li>
                    <li>• Strict FormRequest validation to sanitize user payloads.</li>
                    <li>• CSRF protection, XSS output encoding, and SQL injection prevention via Eloquent PDO bindings.</li>
                    <li>• Sensitive environment secrets (.env, API keys) strictly excluded from Git repositories.</li>
                  </ul>
                </div>

                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/60 space-y-2">
                  <span className="font-bold text-cyan-400 block uppercase">Mandatory Automated Test Suite:</span>
                  <ul className="space-y-1.5 text-slate-300">
                    <li>• Authentication Tests: Valid/invalid login and unauthenticated route blocking.</li>
                    <li>• Shipment CRUD Tests: Request validation and multi-tenant customer isolation (403).</li>
                    <li>• Lifecycle Tests: Valid state machine transitions and invalid status rejection.</li>
                    <li>• ETA Delay Rule Tests: Unit tests verifying delay delta and severity calculations.</li>
                    <li>• Clear test execution instructions documented in the English README.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* System Scope & Boundaries */}
        {subTab === 'scope' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-xl font-bold text-white">
                CargoTrace System Scope & Engineering Boundaries
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                The minimum viable product must remain rigorous from an engineering perspective without attempting to replicate an entire real-world commercial carrier infrastructure.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-2">
                  <span className="font-bold text-emerald-400 block uppercase">In Scope (Required):</span>
                  <ul className="space-y-1.5 text-slate-300">
                    <li>✓ Shipment lifecycle management and validated state transitions.</li>
                    <li>✓ Chronological tracking timeline and interactive Leaflet OSM mapping.</li>
                    <li>✓ Deterministic ETA/delay calculation and exception management.</li>
                    <li>✓ Role-based access control (Admin, Logistics Operator, Customer).</li>
                    <li>✓ Complete RESTful API, external weather API integration, testing, and deployment.</li>
                  </ul>
                </div>

                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-2">
                  <span className="font-bold text-slate-400 block uppercase">Out of Scope (Excluded):</span>
                  <ul className="space-y-1.5 text-slate-400">
                    <li>✗ Direct live hardware integration with physical port cranes or customs mainframes.</li>
                    <li>✗ Real financial payment gateway transactions.</li>
                    <li>✗ Real-time physical GPS IoT hardware trackers.</li>
                    <li>✗ Mandatory Machine Learning / AI prediction models (deterministic rules required).</li>
                    <li>✗ Distributed microservices architectures (modular monolith is ideal).</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3 text-xs">
              <h4 className="font-bold text-white text-sm">Learning & Portfolio Outcomes:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-300">
                <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/50">
                  <strong className="text-cyan-400 block mb-1">Learning Outcomes:</strong>
                  Translate domain requirements into robust relational models, implement Laravel Service Layer patterns, build authenticated REST APIs, and conduct automated testing and live deployment.
                </div>
                <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/50">
                  <strong className="text-amber-400 block mb-1">Portfolio Outcomes:</strong>
                  Public GitHub repository with meaningful commit history, live deployed cloud URL for recruiters, comprehensive English README documentation, and defense interview readiness.
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
