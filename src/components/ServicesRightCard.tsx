import React from 'react';
import { Monitor, Smartphone, Cpu, ArrowUpRight } from 'lucide-react';

interface ServicesRightCardProps {
  onOpenVoiceModal: () => void;
}

export const ServicesRightCard: React.FC<ServicesRightCardProps> = ({ onOpenVoiceModal }) => {
  return (
    <div id="services" className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/90 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.05)] relative overflow-hidden space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Services
        </h2>
        <span className="text-xs font-mono text-slate-500 font-medium">Capabilities</span>
      </div>

      {/* 3 cards matching middle-right in screenshot */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {/* Card 1: Web Development */}
        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/90 hover:border-slate-300 hover:bg-slate-100/70 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-blue-600 mb-3 group-hover:scale-105 transition-transform shadow-xs">
              <Monitor className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 mb-1.5 leading-snug">
              Web Development
            </h3>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Modern full-stack web platforms built with React 19, Next.js, and high-conversion UX.
            </p>
          </div>
          <a href="mailto:hazrat.ali.developer@gmail.com" className="mt-3 inline-flex items-center gap-1 text-[10px] font-mono text-blue-600 group-hover:text-blue-700 font-semibold">
            <span>Inquire</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        {/* Card 2: UI/UX & Web Design */}
        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/90 hover:border-slate-300 hover:bg-slate-100/70 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-indigo-600 mb-3 group-hover:scale-105 transition-transform shadow-xs">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 mb-1.5 leading-snug">
              UI/UX & Systems
            </h3>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Refined, minimalist interfaces engineered with high conversion rates and intuitive customer journeys.
            </p>
          </div>
          <a href="mailto:hazrat.ali.developer@gmail.com" className="mt-3 inline-flex items-center gap-1 text-[10px] font-mono text-indigo-600 group-hover:text-indigo-700 font-semibold">
            <span>Inquire</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        {/* Card 3: AI Strategy & Voice Agents */}
        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/90 hover:border-slate-300 hover:bg-slate-100/70 transition-all flex flex-col justify-between group">
          <div>
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-sky-600 mb-3 group-hover:scale-105 transition-transform shadow-xs">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 mb-1.5 leading-snug">
              AI & Voice Strategy
            </h3>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Autonomous customer voice agents and workflow pipelines that run 24/7 with zero downtime.
            </p>
          </div>
          <button 
            onClick={onOpenVoiceModal}
            className="mt-3 inline-flex items-center gap-1 text-[10px] font-mono text-sky-600 group-hover:text-sky-700 text-left font-semibold"
          >
            <span>Test Voice Bot</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
