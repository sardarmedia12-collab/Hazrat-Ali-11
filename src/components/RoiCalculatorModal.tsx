import React, { useState } from 'react';
import { X, Calculator, TrendingUp, Clock, DollarSign, ArrowRight, Sparkles } from 'lucide-react';

interface RoiCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateContact: () => void;
}

export const RoiCalculatorModal: React.FC<RoiCalculatorModalProps> = ({
  isOpen,
  onClose,
  onNavigateContact
}) => {
  const [teamSize, setTeamSize] = useState(5);
  const [hoursPerWeek, setHoursPerWeek] = useState(8);
  const [hourlyCost, setHourlyCost] = useState(40);

  if (!isOpen) return null;

  // Calculations
  const weeklyHoursLost = teamSize * hoursPerWeek;
  const monthlyHoursSaved = Math.round(weeklyHoursLost * 4.33 * 0.85); // 85% automated
  const monthlyCostSaved = Math.round(monthlyHoursSaved * hourlyCost);
  const annualCostSaved = monthlyCostSaved * 12;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 shadow-[0_25px_60px_rgba(15,23,42,0.18)] flex flex-col space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shadow-xs">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">AI Automation ROI Calculator</h3>
              <p className="text-[11px] font-mono text-slate-500 font-medium">Estimate Your Time & Operational Savings</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sliders */}
        <div className="space-y-4">
          {/* Team Size Slider */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-slate-700 font-medium">Team Size (Members Handling Tasks):</span>
              <span className="text-slate-900 font-bold font-mono">{teamSize} people</span>
            </div>
            <input
              type="range"
              min={1}
              max={30}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          {/* Hours per week */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-slate-700 font-medium">Manual Hours Spent Per Person / Week:</span>
              <span className="text-slate-900 font-bold font-mono">{hoursPerWeek} hrs/week</span>
            </div>
            <input
              type="range"
              min={2}
              max={25}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>

          {/* Average hourly wage */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-slate-700 font-medium">Estimated Hourly Rate:</span>
              <span className="text-slate-900 font-bold font-mono">${hourlyCost} / hr</span>
            </div>
            <input
              type="range"
              min={20}
              max={150}
              step={5}
              value={hourlyCost}
              onChange={(e) => setHourlyCost(Number(e.target.value))}
              className="w-full accent-blue-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* Output Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-mono">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              <span>Monthly Hours Saved</span>
            </div>
            <div className="text-2xl font-extrabold text-blue-600 font-mono tabular-nums">
              {monthlyHoursSaved.toLocaleString()} hrs
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-mono">
              <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
              <span>Annual Cost Saved</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-mono tabular-nums">
              ${annualCostSaved.toLocaleString()}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-2">
          <button
            onClick={() => {
              onClose();
              onNavigateContact();
            }}
            className="w-full py-3 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <span>Automate These Workflows with Hazrat</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
