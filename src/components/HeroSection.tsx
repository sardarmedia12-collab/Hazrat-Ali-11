import React from 'react';
import { ArrowRight, Bot, PhoneCall, Sparkles, CheckCircle2, ChevronRight, Activity } from 'lucide-react';
import { PERSONAL_INFO, PORTRAIT_IMAGE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenVoiceModal: () => void;
  onOpenRoiModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenVoiceModal, onOpenRoiModal }) => {
  return (
    <section className="relative pt-6 pb-12 md:pt-10 md:pb-16 overflow-hidden">
      {/* Title marquee / luxury editorial tag */}
      <div className="text-center mb-6">
        <span className="text-[11px] sm:text-xs font-mono tracking-[0.28em] text-slate-500 uppercase inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          ENTERPRISE AI AUTOMATION & MODERN WEB ENGINEERING
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-white p-6 sm:p-10 lg:p-12 overflow-hidden border border-slate-200/90 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.06)]">
          {/* Subtle warm luxury glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-50/60 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Headline Card */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-medium w-fit">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                <span>AI Automation Specialist & Web Developer</span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                  AI AUTOMATION SPECIALIST & WEB DEVELOPER <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-sky-600 to-slate-900">
                    {PERSONAL_INFO.name.toUpperCase()}.
                  </span>
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                  Building intelligent autonomous workflows, sub-second AI voice agents, and modern high-performance web platforms for forward-thinking enterprises.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#projects"
                  className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-slate-900 hover:bg-blue-600 transition-all shadow-md flex items-center gap-2"
                >
                  <span>VIEW PROJECTS</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all flex items-center gap-2"
                >
                  <span>GET IN TOUCH</span>
                </a>

                <button
                  onClick={onOpenRoiModal}
                  className="px-4 py-3 rounded-xl text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-slate-50 border border-slate-200 transition-colors flex items-center gap-1.5"
                >
                  <Activity className="w-3.5 h-3.5 text-blue-600" />
                  <span>Calculate ROI Savings</span>
                </button>
              </div>

              {/* Unboxed Proof Metric Strip below headline */}
              <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-6 text-xs text-slate-600 font-mono">
                <div>
                  <span className="text-slate-900 font-extrabold text-sm tabular-nums">140+</span> Workflows Deployed
                </div>
                <span className="text-slate-300">·</span>
                <div>
                  <span className="text-slate-900 font-extrabold text-sm tabular-nums">480+</span> Hrs Saved Monthly
                </div>
                <span className="text-slate-300">·</span>
                <div>
                  <span className="text-blue-600 font-extrabold text-sm tabular-nums">&lt;500ms</span> AI Voice Latency
                </div>
              </div>
            </div>

            {/* Right Side: Portrait with Floating Luxury Cards */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              {/* Main Specialist Portrait with Luxury Clean Border */}
              <div className="relative w-72 sm:w-80 lg:w-96 rounded-2xl overflow-hidden bg-white p-2 border border-slate-200 shadow-[0_15px_35px_-5px_rgba(15,23,42,0.08)]">
                <img
                  src={PORTRAIT_IMAGE}
                  alt="Hazrat Ali - AI Automation Specialist and Web Developer"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover object-top rounded-xl"
                  loading="eager"
                />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-800 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-200/90 shadow-md">
                  <span className="font-semibold text-slate-900">{PERSONAL_INFO.name}</span>
                  <span className="font-mono text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-medium">Available for Projects</span>
                </div>
              </div>

              {/* Top-Right Floating Card: Active AI Voice Agent */}
              <div className="hidden sm:block absolute -top-4 -right-4 w-60 rounded-xl bg-white p-3.5 border border-slate-200 shadow-lg animate-float-slow">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                    <Bot className="w-3 h-3" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-900 tracking-wide">AI Voice Agent</span>
                </div>
                <p className="text-[10px] text-slate-600 leading-tight">
                  24/7 autonomous receptionist handling inbound inquiries & calendar booking.
                </p>
                <button
                  onClick={onOpenVoiceModal}
                  className="mt-2 text-[10px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
                >
                  <span>TEST VOICE AGENT</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              {/* Bottom-Center Floating Interactive Widget */}
              <div className="absolute -bottom-6 -left-2 sm:-left-6 w-64 sm:w-72 rounded-xl bg-white p-3 border border-slate-200 shadow-xl backdrop-blur-xl">
                <div className="flex items-center justify-between text-[11px] text-slate-700 mb-1.5 font-mono">
                  <span className="flex items-center gap-1.5 text-slate-900 font-medium">
                    <PhoneCall className="w-3 h-3 text-blue-600" />
                    <span>Instant AI Booking Bot</span>
                  </span>
                  <span className="text-[9px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 font-bold">ONLINE</span>
                </div>

                {/* Animated voice soundwave bars */}
                <div className="flex items-center justify-between gap-1 h-5 px-2 bg-slate-50 rounded border border-slate-200 mb-2">
                  <div className="w-1 bg-blue-600 rounded-full h-2 animate-pulse" />
                  <div className="w-1 bg-blue-600 rounded-full h-3 animate-pulse" style={{ animationDelay: '150ms' }} />
                  <div className="w-1 bg-sky-500 rounded-full h-4 animate-pulse" style={{ animationDelay: '300ms' }} />
                  <div className="w-1 bg-blue-600 rounded-full h-2.5 animate-pulse" style={{ animationDelay: '450ms' }} />
                  <div className="w-1 bg-blue-600 rounded-full h-3.5 animate-pulse" style={{ animationDelay: '200ms' }} />
                  <div className="w-1 bg-sky-500 rounded-full h-4 animate-pulse" style={{ animationDelay: '350ms' }} />
                  <div className="w-1 bg-blue-600 rounded-full h-2 animate-pulse" style={{ animationDelay: '500ms' }} />
                </div>

                <button
                  onClick={onOpenVoiceModal}
                  className="w-full py-1 text-[10px] font-semibold text-center text-white bg-slate-900 hover:bg-blue-600 rounded transition-colors shadow-sm"
                >
                  Speak with Voice Agent Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
