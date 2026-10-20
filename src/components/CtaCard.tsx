import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface CtaCardProps {
  onOpenRoiModal: () => void;
}

export const CtaCard: React.FC<CtaCardProps> = ({ onOpenRoiModal }) => {
  return (
    <div className="rounded-3xl bg-white p-6 sm:p-7 border border-slate-200/90 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.05)] relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-blue-600 uppercase tracking-widest font-semibold">
          <Sparkles className="w-3 h-3 text-blue-600" />
          <span>MORE TO COLLABORATE</span>
        </div>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
          Ready to Automate Your Operations & Build Next-Gen Web Systems?
        </h3>
        <p className="text-xs text-slate-600">
          Get a tailored quotation and architecture roadmap for your enterprise.
        </p>
      </div>

      <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto">
        <a
          href="mailto:hazrat.ali.developer@gmail.com"
          className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-blue-600 transition-all flex items-center justify-center gap-1.5 shadow-sm whitespace-nowrap"
        >
          <span>SCHEDULE CONSULTATION</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
