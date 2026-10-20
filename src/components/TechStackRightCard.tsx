import React, { useState } from 'react';
import { Layers, CheckCircle2 } from 'lucide-react';

interface TechItem {
  name: string;
  category: string;
  level: string;
  color: string;
}

const TECH_ITEMS: TechItem[] = [
  { name: 'HTML5 / CSS3', category: 'Frontend', level: 'Mastery', color: '#f97316' },
  { name: 'React & Next.js', category: 'Frontend', level: 'Expert', color: '#06b6d4' },
  { name: 'Figma UI/UX', category: 'Design', level: 'Advanced', color: '#ec4899' },
  { name: 'Python & FastAPI', category: 'Automation', level: 'Expert', color: '#38bdf8' },
  { name: 'n8n & Make.com', category: 'Workflows', level: 'Mastery', color: '#10b981' },
  { name: 'ElevenLabs & Twilio', category: 'Voice AI', level: 'Advanced', color: '#818cf8' },
];

export const TechStackRightCard: React.FC = () => {
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);

  return (
    <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/90 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.05)] relative overflow-hidden space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Technical Skills
        </h2>
        <span className="text-xs font-mono text-slate-500 font-medium">Core Stack</span>
      </div>

      {/* Grid of technical tools matching the top-right block */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {TECH_ITEMS.map((item, idx) => {
          const isSelected = selectedTech?.name === item.name;
          return (
            <button
              key={idx}
              onClick={() => setSelectedTech(isSelected ? null : item)}
              className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center justify-center cursor-pointer ${
                isSelected
                  ? 'border-blue-500 bg-blue-50/70 shadow-sm'
                  : 'bg-slate-50/80 border-slate-200/90 hover:border-slate-300 hover:bg-slate-100/70'
              }`}
            >
              <div 
                className="w-10 h-10 rounded-xl mb-2 flex items-center justify-center text-xs font-bold font-mono text-slate-800 shadow-xs"
                style={{ backgroundColor: `${item.color}15`, borderColor: `${item.color}35`, borderWidth: 1 }}
              >
                {item.name.substring(0, 2).toUpperCase()}
              </div>
              <span className="text-xs font-semibold text-slate-900 line-clamp-1">{item.name}</span>
              <span className="text-[10px] text-slate-500 mt-0.5">{item.category}</span>
            </button>
          );
        })}
      </div>

      {selectedTech && (
        <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-slate-700 flex items-center justify-between animate-fadeIn">
          <span>Active focus: <strong className="text-slate-900">{selectedTech.name}</strong> ({selectedTech.category})</span>
          <span className="font-mono text-blue-700 text-[11px] bg-blue-100/80 px-2 py-0.5 rounded border border-blue-200 font-semibold">
            {selectedTech.level}
          </span>
        </div>
      )}
    </div>
  );
};
