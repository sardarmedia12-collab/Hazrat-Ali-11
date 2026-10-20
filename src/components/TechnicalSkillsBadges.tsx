import React, { useState } from 'react';
import { Cpu, Terminal, Sparkles, Workflow, Code, PhoneCall, FileCode2, Palette, Database, Server } from 'lucide-react';
import { SKILLS_LIST } from '../data/portfolioData';
import { SkillItem } from '../types/portfolio';

export const TechnicalSkillsBadges: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'automation' | 'web' | 'ai' | 'cloud'>('all');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const filteredSkills = activeCategory === 'all' 
    ? SKILLS_LIST 
    : SKILLS_LIST.filter(s => s.category === activeCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal': return <Terminal className="w-5 h-5 text-blue-600" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-indigo-600" />;
      case 'Workflow': return <Workflow className="w-5 h-5 text-sky-600" />;
      case 'Code': return <Code className="w-5 h-5 text-blue-700" />;
      case 'PhoneCall': return <PhoneCall className="w-5 h-5 text-blue-600" />;
      case 'FileCode2': return <FileCode2 className="w-5 h-5 text-slate-700" />;
      case 'Palette': return <Palette className="w-5 h-5 text-sky-600" />;
      case 'Database': return <Database className="w-5 h-5 text-indigo-600" />;
      case 'Server': return <Server className="w-5 h-5 text-slate-700" />;
      default: return <Cpu className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div id="skills" className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/90 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.05)] relative overflow-hidden space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-blue-600" />
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Technical Skills
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl overflow-x-auto text-xs">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap font-medium ${
              activeCategory === 'all' ? 'bg-white text-slate-900 border border-slate-300 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setActiveCategory('automation')}
            className={`px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap font-medium ${
              activeCategory === 'automation' ? 'bg-white text-slate-900 border border-slate-300 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Automation
          </button>
          <button
            onClick={() => setActiveCategory('ai')}
            className={`px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap font-medium ${
              activeCategory === 'ai' ? 'bg-white text-slate-900 border border-slate-300 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            AI & LLMs
          </button>
          <button
            onClick={() => setActiveCategory('web')}
            className={`px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap font-medium ${
              activeCategory === 'web' ? 'bg-white text-slate-900 border border-slate-300 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Web Dev
          </button>
        </div>
      </div>

      {/* Glass/Card Badge Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-2">
        {filteredSkills.map((skill, idx) => {
          const isSelected = selectedSkill?.name === skill.name;
          return (
            <button
              key={idx}
              onClick={() => setSelectedSkill(isSelected ? null : skill)}
              className={`group relative p-3 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-200 cursor-pointer ${
                isSelected 
                  ? 'border-blue-500 bg-blue-50/80 shadow-sm border' 
                  : 'bg-slate-50/80 hover:bg-slate-100 border border-slate-200/90'
              }`}
            >
              {/* Decorative backdrop icon */}
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform shadow-xs">
                {getIcon(skill.iconName)}
              </div>

              <span className="text-xs font-semibold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                {skill.name}
              </span>
              <span className="text-[10px] font-mono text-slate-500 mt-0.5 tabular-nums">
                {skill.proficiency}%
              </span>

              {/* Progress bar on badge */}
              <div className="w-full bg-slate-200 h-1 rounded-full mt-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-600 to-sky-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Skill Detail Callout */}
      {selectedSkill && (
        <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-slate-700 flex items-center justify-between animate-fadeIn">
          <div>
            <span className="font-bold text-slate-900 mr-2">{selectedSkill.name}:</span>
            <span>{selectedSkill.highlight}</span>
          </div>
          <span className="text-[10px] font-mono text-slate-600">
            Proficiency: <strong className="text-blue-600 font-bold">{selectedSkill.proficiency}%</strong>
          </span>
        </div>
      )}
    </div>
  );
};
