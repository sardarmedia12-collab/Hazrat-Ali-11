import React, { useState } from 'react';
import { Layout, Workflow, Bot, ChevronRight, Check } from 'lucide-react';
import { SERVICES_LIST } from '../data/portfolioData';

export const ServicesMiniCards: React.FC = () => {
  const [activeService, setActiveService] = useState<string | null>(null);

  const getIcon = (id: string) => {
    switch (id) {
      case 'web-development':
        return <Layout className="w-5 h-5 text-blue-600" />;
      case 'ai-automation':
        return <Workflow className="w-5 h-5 text-indigo-600" />;
      default:
        return <Bot className="w-5 h-5 text-sky-600" />;
    }
  };

  return (
    <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/90 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.05)] relative overflow-hidden space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Services
        </h2>
        <span className="text-xs font-mono text-slate-500 font-medium">Tailored AI Solutions</span>
      </div>

      {/* 3 mini cards row matching screenshot bottom-left */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {SERVICES_LIST.slice(0, 3).map((service) => {
          const isExpanded = activeService === service.id;
          return (
            <div
              key={service.id}
              onClick={() => setActiveService(isExpanded ? null : service.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                isExpanded
                  ? 'border-blue-500 bg-blue-50/70 shadow-sm'
                  : 'bg-slate-50/80 border-slate-200/90 hover:border-slate-300 hover:bg-slate-100/70'
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-3 shadow-xs">
                  {getIcon(service.id)}
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1.5 leading-snug">
                  {service.title}
                </h3>
                <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-3">
                  {service.shortDesc}
                </p>
              </div>

              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-slate-200 space-y-1.5 text-[10px] text-slate-700">
                  {service.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-1.5 text-slate-800">
                      <Check className="w-3 h-3 text-blue-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-3 pt-2 flex items-center justify-between text-[10px] font-mono text-blue-600 font-semibold">
                <span>{isExpanded ? 'LESS DETAILS' : 'EXPLORE'}</span>
                <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
