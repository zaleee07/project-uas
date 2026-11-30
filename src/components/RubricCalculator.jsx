import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { RUBRIC_ITEMS } from '../data/rubricData';
import { 
  Award, 
  RotateCcw, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Sliders, 
  Info,
  TrendingUp,
  FileCheck
} from 'lucide-react';

export default function RubricCalculator() {
  // Initial default scores (optimistic 92 across all)
  const [scores, setScores] = useState(() => {
    const initial = {};
    RUBRIC_ITEMS.forEach((item) => {
      initial[item.id] = 92;
    });
    return initial;
  });

  const handleScoreChange = (id, val) => {
    setScores((prev) => ({
      ...prev,
      [id]: Number(val)
    }));
  };

  const handlePresetAll = (scoreVal) => {
    const updated = {};
    RUBRIC_ITEMS.forEach((item) => {
      updated[item.id] = scoreVal;
    });
    setScores(updated);
  };

  // Calculate Weighted Total Score
  const totalWeightedScore = RUBRIC_ITEMS.reduce((acc, item) => {
    const itemScore = scores[item.id] || 0;
    return acc + (item.weight * itemScore) / 100;
  }, 0);

  // Grade Determination
  const getGradeInfo = (score) => {
    if (score >= 85) {
      return { grade: 'A', text: 'Outstanding Performance (Portfolio Ready)', color: 'text-emerald-400', bg: 'bg-emerald-950/70 border-emerald-800' };
    } else if (score >= 78) {
      return { grade: 'A-', text: 'Excellent (Exceeds Engineering Standards)', color: 'text-teal-400', bg: 'bg-teal-950/70 border-teal-800' };
    } else if (score >= 70) {
      return { grade: 'B+', text: 'Good (Passes with Minor Action Items)', color: 'text-blue-400', bg: 'bg-blue-950/70 border-blue-800' };
    } else if (score >= 60) {
      return { grade: 'B / C', text: 'Satisfactory (Requires Hardening & Review)', color: 'text-amber-400', bg: 'bg-amber-950/70 border-amber-800' };
    } else {
      return { grade: 'D / E', text: 'Does Not Meet Acceptance Criteria', color: 'text-red-400', bg: 'bg-red-950/70 border-red-800' };
    }
  };

  const gradeInfo = getGradeInfo(totalWeightedScore);

  // Trigger celebratory confetti
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              Official Assessment
            </span>
            <span className="text-xs text-slate-400">100% Weighted Evaluation Rubric</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-400" />
            Engineering Assessment & Rubric Calculator
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Simulate your final project grade across 9 official engineering criteria, architecture validation, and defense readiness.
          </p>
        </div>

        {/* Preset Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handlePresetAll(100)}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 rounded-lg border border-slate-700 transition cursor-pointer"
          >
            Target 100% (A+)
          </button>
          <button
            onClick={() => handlePresetAll(85)}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 rounded-lg border border-slate-700 transition cursor-pointer"
          >
            Target 85% (A)
          </button>
          <button
            onClick={() => handlePresetAll(75)}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 rounded-lg border border-slate-700 transition cursor-pointer"
          >
            Target 75% (B+)
          </button>
        </div>
      </div>

      {/* Main Score Overview Card */}
      <div className={`p-6 rounded-2xl border ${gradeInfo.bg} shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6`}>
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Projected Evaluation Score
          </span>
          <div className="flex items-baseline gap-4">
            <span className="text-5xl sm:text-6xl font-black text-white font-mono tracking-tight">
              {totalWeightedScore.toFixed(1)}
              <span className="text-2xl text-slate-400 font-sans"> / 100</span>
            </span>
            <div className="flex items-center gap-2">
              <span className={`text-4xl font-black font-mono ${gradeInfo.color}`}>
                Grade {gradeInfo.grade}
              </span>
            </div>
          </div>
          <p className={`text-sm font-semibold ${gradeInfo.color}`}>
            {gradeInfo.text}
          </p>
        </div>

        {/* Progress Wheel / Bar */}
        <div className="w-full md:w-80 space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-300">
            <span>Overall Rubric Fulfillment</span>
            <span>{totalWeightedScore.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-slate-950/80 rounded-full h-3.5 p-0.5 border border-slate-700">
            <div
              className="bg-gradient-to-r from-amber-500 via-emerald-400 to-cyan-400 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, totalWeightedScore)}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400">
            *Individual scores may be adjusted by evaluators based on mastery demonstrated during the oral code ownership interview.
          </p>
        </div>
      </div>

      {/* 9 Rubric Components Sliders List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {RUBRIC_ITEMS.map((item) => {
          const score = scores[item.id] || 0;
          const weightedContribution = ((item.weight * score) / 100).toFixed(1);

          return (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3 hover:border-slate-700 transition"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">
                      Weight: {item.weight}%
                    </span>
                    <span className="text-xs text-slate-500 font-sans">{item.category}</span>
                  </div>
                  <h4 className="font-bold text-sm text-white">{item.title}</h4>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-mono text-lg font-bold text-amber-400">{score}</span>
                  <span className="text-xs text-slate-400 block font-mono">
                    +{weightedContribution} pts
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>

              {/* Slider */}
              <div className="space-y-1 pt-1">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={score}
                  onChange={(e) => handleScoreChange(item.id, e.target.value)}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>0% (None)</span>
                  <span>50% (Partial)</span>
                  <span>75% (Adequate)</span>
                  <span>100% (Exemplary)</span>
                </div>
              </div>

              {/* Criteria List */}
              <div className="pt-2 border-t border-slate-800/80">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  Evaluation Acceptance Points:
                </span>
                <ul className="space-y-1 text-[11px] text-slate-300">
                  {item.criteria.map((c, ci) => (
                    <li key={ci} className="flex items-start gap-1.5">
                      <span className="text-emerald-400 mt-0.5">✓</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* Call to action card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-3">
        <h4 className="text-base font-bold text-white">Defense & Evaluation Preparedness</h4>
        <p className="text-xs text-slate-400 max-w-xl mx-auto">
          Ensure all code pathways are thoroughly understood by all team members, automated tests execute cleanly, and live cloud deployment is verified.
        </p>
        <button
          onClick={triggerConfetti}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 text-xs font-bold px-4 py-2 rounded-xl transition shadow-lg shadow-amber-500/20 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Test Celebration Animation</span>
        </button>
      </div>

    </div>
  );
}
