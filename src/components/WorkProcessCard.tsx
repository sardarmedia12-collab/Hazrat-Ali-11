import React, { useState } from 'react';
import { GitBranch, CheckCircle2, ChevronRight } from 'lucide-react';
import { WORK_PROCESS_STEPS } from '../data/portfolioData';

export const WorkProcessCard: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const currentStep = WORK_PROCESS_STEPS[activeStepIdx];

  return (
    <div id="process" className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/90 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.05)] relative overflow-hidden space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-blue-600" />
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Work Process
          </h2>
        </div>
        <span className="text-xs font-mono text-slate-500 font-medium">From Concept to Scale</span>
      </div>

      {/* Connected Nodes Timeline */}
      <div className="relative py-4 px-2">
        {/* Connecting horizontal line */}
        <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 h-0.5 bg-slate-200 z-0" />

        <div className="relative z-10 flex items-center justify-between gap-1 sm:gap-2 overflow-x-auto pb-2">
          {WORK_PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeStepIdx;
            return (
              <button
                key={step.step}
                onClick={() => setActiveStepIdx(idx)}
                className="flex flex-col items-center group cursor-pointer transition-all"
              >
                {/* Number Circle Node */}
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-mono font-bold text-xs sm:text-sm transition-all duration-300 ${
                    isActive
                      ? 'bg-blue-600 text-white scale-110 shadow-md ring-4 ring-blue-100'
                      : 'bg-white border border-slate-300 text-slate-700 hover:border-slate-400 hover:text-slate-900 shadow-2xs'
                  }`}
                >
                  {step.step}
                </div>

                {/* Step Short Label */}
                <span className={`text-[10px] sm:text-[11px] font-medium mt-2 max-w-[70px] text-center leading-tight truncate ${
                  isActive ? 'text-blue-600 font-bold' : 'text-slate-500 group-hover:text-slate-800'
                }`}>
                  {step.title.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Step Details Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/90 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
          <div>
            <div className="text-[11px] font-mono text-blue-600 font-semibold">Step {currentStep.step} · {currentStep.subtitle}</div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">{currentStep.title}</h3>
          </div>
          <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold w-fit">
            Verified Blueprint
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {currentStep.description}
        </p>

        {/* Deliverables list */}
        <div className="pt-2">
          <div className="text-[11px] font-mono text-slate-500 mb-1.5 uppercase tracking-wider font-semibold">Key Deliverables:</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {currentStep.deliverables.map((item, dIdx) => (
              <div key={dIdx} className="flex items-center gap-1.5 text-xs text-slate-800 bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span className="line-clamp-1">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
