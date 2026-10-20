import React, { useState } from 'react';
import { Github, Linkedin, Twitter, Mail, Menu, X, Bot, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenVoiceModal: () => void;
  onOpenRoiModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenVoiceModal, onOpenRoiModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-8 py-3.5 backdrop-blur-xl bg-white/85 border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 md:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-blue-600 border border-blue-500 flex items-center justify-center text-white shadow-sm group-hover:bg-blue-700 transition-all">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base sm:text-lg tracking-wider text-slate-900 group-hover:text-blue-600 transition-colors uppercase whitespace-nowrap">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-[10px] tracking-widest text-slate-500 uppercase font-mono hidden sm:inline">
                AI Automation & Web Dev
              </span>
            </div>
          </a>
        </div>

        {/* Zone 2: Navigation Links (Contact section removed per user request) */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-wider text-slate-600 uppercase">
          <a href="#about" className="hover:text-blue-600 transition-colors whitespace-nowrap">About</a>
          <a href="#projects" className="hover:text-blue-600 transition-colors whitespace-nowrap">Projects</a>
          <a href="#skills" className="hover:text-blue-600 transition-colors whitespace-nowrap">Skills</a>
          <a href="#services" className="hover:text-blue-600 transition-colors whitespace-nowrap">Services</a>
          <a href="#process" className="hover:text-blue-600 transition-colors whitespace-nowrap">Process</a>
        </nav>

        {/* Zone 3: Actions & Social Icons */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Quick social links */}
          <div className="hidden sm:flex items-center gap-2 text-slate-500 border-r border-slate-200 pr-3 mr-1">
            <a 
              href={PERSONAL_INFO.social.github} 
              target="_blank" 
              rel="noreferrer" 
              className="p-1.5 rounded-md hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href={PERSONAL_INFO.social.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              className="p-1.5 rounded-md hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a 
              href={PERSONAL_INFO.social.twitter} 
              target="_blank" 
              rel="noreferrer" 
              className="p-1.5 rounded-md hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="X / Twitter"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a 
              href={`mailto:${PERSONAL_INFO.email}`} 
              className="p-1.5 rounded-md hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="Email Hazrat"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Interactive AI Agent Live Demo Trigger Button */}
          <button
            onClick={onOpenVoiceModal}
            className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-slate-700 bg-slate-100/90 hover:bg-slate-200/90 border border-slate-200/90 rounded-lg hover:text-slate-900 transition-all shadow-sm whitespace-nowrap"
          >
            <Bot className="w-3.5 h-3.5 text-blue-600" />
            <span>Test AI Agent</span>
          </button>

          {/* Primary Action Button */}
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-blue-600 rounded-lg transition-all shadow-sm whitespace-nowrap"
          >
            Hire Hazrat
          </a>

          {/* Mobile hamburger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-slate-900 rounded-lg"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 pt-3 border-t border-slate-200 flex flex-col gap-2 pb-2 text-sm text-slate-700">
          <a 
            href="#about" 
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 px-3 rounded hover:bg-slate-100 hover:text-slate-900 font-medium"
          >
            About
          </a>
          <a 
            href="#projects" 
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 px-3 rounded hover:bg-slate-100 hover:text-slate-900 font-medium"
          >
            Projects
          </a>
          <a 
            href="#skills" 
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 px-3 rounded hover:bg-slate-100 hover:text-slate-900 font-medium"
          >
            Skills & Tools
          </a>
          <a 
            href="#services" 
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 px-3 rounded hover:bg-slate-100 hover:text-slate-900 font-medium"
          >
            Services
          </a>
          <a 
            href="#process" 
            onClick={() => setMobileMenuOpen(false)}
            className="py-1.5 px-3 rounded hover:bg-slate-100 hover:text-slate-900 font-medium"
          >
            Work Process
          </a>

          <div className="pt-2 flex items-center justify-between border-t border-slate-200 px-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRoiModal();
              }}
              className="text-xs text-blue-600 font-medium underline underline-offset-4"
            >
              ROI Savings Calculator
            </button>
            <div className="flex gap-3 text-slate-500">
              <a href={PERSONAL_INFO.social.github} target="_blank" rel="noreferrer"><Github className="w-4 h-4" /></a>
              <a href={PERSONAL_INFO.social.linkedin} target="_blank" rel="noreferrer"><Linkedin className="w-4 h-4" /></a>
              <a href={PERSONAL_INFO.social.twitter} target="_blank" rel="noreferrer"><Twitter className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
