import React, { useState } from 'react';
import { User, Download, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import { PERSONAL_INFO, ABOUT_IMAGE } from '../data/portfolioData';

interface AboutCardProps {
  onOpenRoiModal: () => void;
}

export const AboutCard: React.FC<AboutCardProps> = ({ onOpenRoiModal }) => {
  const [showFullBio, setShowFullBio] = useState(false);

  const handleDownloadCV = () => {
    const resumeText = `# ${PERSONAL_INFO.name} - Resume
${PERSONAL_INFO.title}
Email: ${PERSONAL_INFO.email}
Location: ${PERSONAL_INFO.location}

## Summary
AI Automation Specialist and Full-Stack Website Developer with 5+ years of experience engineering autonomous business pipelines, conversational AI voice agents, and high-performance web applications.

## Core Competencies
- AI Voice Agents: ElevenLabs, Twilio, OpenAI Realtime, Vapi
- Workflow Automation: n8n, Make.com, Zapier, Python scripts
- Web Development: React 19, Next.js, TypeScript, Tailwind CSS
- Databases & Backend: PostgreSQL, Supabase, FastAPI, REST/Webhooks APIs

## Recent Impact
- Automated over 140+ production business workflows
- Reduced inbound call handling times by 88% via custom voice agents
- Saved client teams over 480+ manual hours monthly
`;
    const blob = new Blob([resumeText], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Hazrat_Ali_AI_Automation_Specialist_Resume.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div id="about" className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/90 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.05)] relative overflow-hidden group">
      {/* Subtle ambient light */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/40 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
        {/* Headshot inside luxury frame */}
        <div className="relative shrink-0">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-slate-50 p-1.5 border border-slate-200 shadow-sm">
            <img
              src={ABOUT_IMAGE}
              alt="Hazrat Ali"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top rounded-xl"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-white border border-slate-200 rounded-lg px-2 py-0.5 text-[10px] font-mono text-blue-600 shadow-sm font-bold">
            5+ YRS
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 text-center sm:text-left space-y-3">
          <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-mono text-blue-600 tracking-wider uppercase font-semibold">
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Hi, I'm <span className="text-blue-600">{PERSONAL_INFO.name}</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            I am an AI Automation Specialist, Website Developer, and AI Enthusiast passionate about building intelligent automation systems, modern websites, and digital solutions for forward-thinking businesses.
          </p>

          {showFullBio && (
            <div className="pt-2 text-xs text-slate-600 space-y-2 border-t border-slate-200">
              <p>
                My mission is to help companies reclaim hundreds of wasted hours by eliminating manual repetitive tasks, deploying conversational voice agents, and engineering lightning-fast modern web applications.
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-mono text-slate-700">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Sub-second Voice Bots</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Autonomous n8n / Make</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Next.js & React 19</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>REST & Webhook APIs</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
            <button
              onClick={() => setShowFullBio(!showFullBio)}
              className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-blue-600 transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <span>{showFullBio ? 'SHOW LESS' : 'LEARN MORE'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={handleDownloadCV}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-slate-600" />
              <span>Download CV</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
