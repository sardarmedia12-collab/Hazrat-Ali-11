import React from 'react';
import { Github, Linkedin, Twitter, Mail, ArrowUp, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full mt-16 border-t border-slate-200/80 bg-white py-12 px-4 sm:px-6 lg:px-8 relative z-10 shadow-[0_-4px_20px_rgba(15,23,42,0.02)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Brand info */}
        <div className="flex flex-col items-center md:items-start space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-base tracking-widest text-slate-900 uppercase">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-[10px] font-mono text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 font-semibold">
              PORTFOLIO
            </span>
          </div>
          <p className="text-xs text-slate-500">
            AI Automation Specialist, Website Developer, and AI Enthusiast.
          </p>
        </div>

        {/* Center: Social links */}
        <div className="flex items-center gap-3 text-slate-600">
          <a
            href={PERSONAL_INFO.social.github}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50/50 transition-all shadow-xs"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.social.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50/50 transition-all shadow-xs"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.social.twitter}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50/50 transition-all shadow-xs"
            title="Twitter"
          >
            <Twitter className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50/50 transition-all shadow-xs"
            title="Email Hazrat"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Right: Back to top and copyright */}
        <div className="flex items-center gap-4 text-xs text-slate-500 font-mono">
          <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</span>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 hover:text-slate-900 transition-colors shadow-xs"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Editorial caption from bottom */}
      <div className="mt-8 pt-6 border-t border-slate-200/60 text-center">
        <span className="text-[11px] font-mono tracking-[0.25em] text-slate-400 uppercase">
          ENGINEERED WITH MODERN WEB ARCHITECTURE & ENTERPRISE AI
        </span>
      </div>
    </footer>
  );
};
