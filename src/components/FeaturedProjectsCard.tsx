import React, { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles, Layers, CheckCircle2 } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { Project } from '../types/portfolio';

interface FeaturedProjectsCardProps {
  onSelectProject: (project: Project) => void;
  onOpenVoiceModal: () => void;
}

export const FeaturedProjectsCard: React.FC<FeaturedProjectsCardProps> = ({
  onSelectProject,
  onOpenVoiceModal,
}) => {
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const currentProject = FEATURED_PROJECTS[activeProjectIdx];

  const handleNext = () => {
    setActiveProjectIdx((prev) => (prev + 1) % FEATURED_PROJECTS.length);
  };

  const handlePrev = () => {
    setActiveProjectIdx((prev) => (prev - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length);
  };

  return (
    <div id="projects" className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/90 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.05)] relative overflow-hidden space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-blue-600" />
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Featured Projects
          </h2>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
            aria-label="Previous Project"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-slate-700 font-bold tabular-nums px-1">
            {activeProjectIdx + 1}/{FEATURED_PROJECTS.length}
          </span>
          <button
            onClick={handleNext}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
            aria-label="Next Project"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Project Card */}
      <div className="rounded-2xl bg-slate-50/80 border border-slate-200/90 p-4 sm:p-6 overflow-hidden relative group">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Visual Showcase */}
          <div className="md:col-span-6 relative rounded-xl overflow-hidden bg-white p-1 border border-slate-200 shadow-sm aspect-[4/3]">
            <img
              src={currentProject.image}
              alt={currentProject.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500"
            />
            {/* Subtle scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none rounded-lg" />
            
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white">
              <span className="font-mono text-slate-900 text-[10px] uppercase px-2 py-0.5 rounded bg-white/90 border border-slate-200 font-semibold shadow-xs">
                {currentProject.category.replace('_', ' ')}
              </span>
              <span className="text-white/90 text-[10px] font-mono drop-shadow">
                {currentProject.technologies[0]} · {currentProject.technologies[1]}
              </span>
            </div>
          </div>

          {/* Description & Action */}
          <div className="md:col-span-6 space-y-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 block mb-1 font-semibold">
                {currentProject.subtitle}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight uppercase leading-snug">
                {currentProject.title}
              </h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
              {currentProject.summary}
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200">
              {currentProject.metrics.slice(0, 2).map((m, idx) => (
                <div key={idx} className="bg-white rounded-lg p-2.5 border border-slate-200 shadow-xs">
                  <div className="text-[10px] text-slate-500 font-medium">{m.label}</div>
                  <div className="text-sm font-bold text-slate-900 font-mono tabular-nums">{m.value}</div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => onSelectProject(currentProject)}
                className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-blue-600 transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <span>LEARN MORE</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              {currentProject.category === 'voice_agent' && (
                <button
                  onClick={onOpenVoiceModal}
                  className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors shadow-xs"
                >
                  Test Voice Bot
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Project Card preview */}
      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-blue-600 shrink-0 shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase">
                {FEATURED_PROJECTS[(activeProjectIdx + 1) % FEATURED_PROJECTS.length].title}
              </h4>
              <p className="text-xs text-slate-500 line-clamp-1">
                {FEATURED_PROJECTS[(activeProjectIdx + 1) % FEATURED_PROJECTS.length].subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onSelectProject(FEATURED_PROJECTS[(activeProjectIdx + 1) % FEATURED_PROJECTS.length])}
              className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors shadow-xs"
            >
              Case Study
            </button>
            <button
              onClick={handleNext}
              className="px-3 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-blue-600 rounded-lg transition-colors shadow-xs"
            >
              Next Project
            </button>
          </div>
        </div>
      </div>

      {/* Carousel navigation indicators */}
      <div className="flex justify-center items-center gap-2 pt-1">
        {FEATURED_PROJECTS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveProjectIdx(idx)}
            className={`h-1.5 rounded-full transition-all ${
              idx === activeProjectIdx ? 'w-6 bg-blue-600 shadow-sm' : 'w-2 bg-slate-200 hover:bg-slate-300'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
