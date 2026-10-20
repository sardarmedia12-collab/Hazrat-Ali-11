import React from 'react';
import { X, CheckCircle2, TrendingUp, Layers, ExternalLink } from 'lucide-react';
import { Project } from '../types/portfolio';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenVoiceModal?: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onOpenVoiceModal,
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 shadow-[0_25px_60px_rgba(15,23,42,0.18)] flex flex-col max-h-[90vh] overflow-y-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div>
            <span className="text-[10px] font-mono text-blue-600 uppercase tracking-widest font-semibold">
              Case Study · {project.caseStudy.client}
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 uppercase">{project.title}</h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Close Case Study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hero image preview */}
        <div className="rounded-2xl overflow-hidden bg-slate-50 p-1 border border-slate-200 aspect-[16/9]">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[10px] text-slate-500 font-mono font-medium">{m.label}</div>
              <div className="text-base font-extrabold text-slate-900 font-mono tabular-nums">{m.value}</div>
            </div>
          ))}
        </div>

        {/* Case Study Details */}
        <div className="space-y-4 text-xs text-slate-600">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-1 uppercase tracking-wider text-[11px]">
              The Operational Bottleneck
            </h4>
            <p className="leading-relaxed">{project.caseStudy.challenge}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <h4 className="font-bold text-blue-700 mb-1 uppercase tracking-wider text-[11px]">
              The AI & Web Solution
            </h4>
            <p className="leading-relaxed">{project.caseStudy.solution}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-blue-900 uppercase tracking-wider text-[11px]">
                Business ROI & Impact
              </h4>
              <p className="leading-relaxed text-slate-900 font-medium">{project.caseStudy.roi}</p>
            </div>
          </div>
        </div>

        {/* Deliverables & Tech stack */}
        <div className="space-y-2 pt-2 border-t border-slate-200">
          <h4 className="text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
            Key Architecture Deliverables:
          </h4>
          <div className="space-y-1.5">
            {project.deliverables.map((item, dIdx) => (
              <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-800">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-3">
            {project.technologies.map((t, tIdx) => (
              <span key={tIdx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 font-medium">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-between pt-2">
          {project.category === 'voice_agent' && onOpenVoiceModal && (
            <button
              onClick={() => {
                onClose();
                onOpenVoiceModal();
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-blue-600 transition-colors shadow-xs"
            >
              Test Voice Agent Demo
            </button>
          )}

          <a
            href="mailto:hazrat.ali.developer@gmail.com"
            onClick={onClose}
            className="ml-auto px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors"
          >
            Inquire About Similar Project
          </a>
        </div>
      </div>
    </div>
  );
};
