import React, { useState } from 'react';
import { MessageSquare, Quote, Star, TrendingUp } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export const TestimonialsCard: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);

  return (
    <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/90 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.05)] relative overflow-hidden space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-blue-600" />
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Testimonials
          </h2>
        </div>
        <span className="text-xs font-mono text-slate-500 font-medium">Client Case Results</span>
      </div>

      {/* 3 cards matching testimonials block */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {TESTIMONIALS.map((t, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <div
              key={t.id}
              onClick={() => setSelectedIdx(idx)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-blue-500 bg-blue-50/70 shadow-sm'
                  : 'bg-slate-50/80 border-slate-200/90 hover:border-slate-300 hover:bg-slate-100/70'
              }`}
            >
              <div>
                <Quote className="w-4 h-4 text-blue-600/60 mb-2" />
                <p className="text-xs text-slate-700 leading-relaxed italic line-clamp-4">
                  "{t.content}"
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200">
                {/* Metric pill */}
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-700 mb-2.5">
                  <TrendingUp className="w-3 h-3 text-emerald-600 shrink-0" />
                  <span className="font-semibold">{t.metric}</span>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-[10px] font-mono font-bold text-blue-700 shadow-2xs">
                    {t.avatar}
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-bold text-slate-900 truncate">{t.name}</div>
                    <div className="text-[10px] text-slate-500 truncate">{t.company}</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
