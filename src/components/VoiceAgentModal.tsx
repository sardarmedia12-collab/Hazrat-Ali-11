import React, { useState, useEffect } from 'react';
import { X, Mic, MicOff, PhoneCall, Volume2, Bot, Sparkles, Send, Calendar, Check } from 'lucide-react';

interface VoiceAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  time: string;
}

export const VoiceAgentModal: React.FC<VoiceAgentModalProps> = ({ isOpen, onClose }) => {
  const [isCalling, setIsCalling] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'agent',
      text: "Hello! I am Hazrat Ali's autonomous AI voice assistant. I can help answer questions about automation pipelines, voice receptionist setups, or book a discovery call. What can I help you with today?",
      time: 'Just now'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);

  // Stop calling if closed
  useEffect(() => {
    if (!isOpen) {
      setIsCalling(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal.trim();
    const newMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      time: 'Just now'
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputVal('');

    // Generate smart context-aware response from Hazrat's AI agent
    setTimeout(() => {
      let agentReply = "That's a great project! Hazrat specializes in integrating LLMs with custom n8n workflows, Twilio voice, and React/Next.js web platforms. Would you like to schedule a 20-minute technical discovery call this week?";

      const lower = userText.toLowerCase();
      if (lower.includes('voice') || lower.includes('phone') || lower.includes('call') || lower.includes('salon')) {
        agentReply = "Hazrat's AI Voice Receptionists feature sub-500ms latency using ElevenLabs and Twilio. They connect directly to your Google Calendar or CRM to qualify callers and book slots 24/7 without hold times.";
      } else if (lower.includes('price') || lower.includes('cost') || lower.includes('rate')) {
        agentReply = "Automation & website packages typically start based on scope and workflow complexity, ranging from targeted single-workflow automations to full enterprise platforms. Hazrat can provide a fixed milestone roadmap.";
      } else if (lower.includes('book') || lower.includes('call') || lower.includes('meeting') || lower.includes('schedule')) {
        agentReply = "I have open slots for a discovery consultation with Hazrat tomorrow at 10:00 AM EST or 2:30 PM EST. Click below to lock in your preferred slot!";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'agent',
          text: agentReply,
          time: 'Just now'
        }
      ]);
    }, 700);
  };

  const handleQuickQuestion = (q: string) => {
    setInputVal(q);
    setTimeout(() => {
      // simulate auto submit
      const newMsg: Message = {
        id: Date.now().toString(),
        sender: 'user',
        text: q,
        time: 'Just now'
      };
      setMessages((prev) => [...prev, newMsg]);
      setInputVal('');

      setTimeout(() => {
        let reply = "Hazrat integrates custom AI agents with n8n, Make.com, HubSpot, Stripe, and modern Next.js frontends to automate end-to-end operations.";
        if (q.includes('salon') || q.includes('receptionist')) {
          reply = "For salons, clinics, and service businesses, Hazrat deploys an automated voice agent that syncs with Google Maps & booking calendars to handle customer bookings and reminders without human staff.";
        }
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: 'agent',
            text: reply,
            time: 'Just now'
          }
        ]);
      }, 600);
    }, 100);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl rounded-3xl bg-white p-6 sm:p-7 border border-slate-200 shadow-[0_25px_60px_rgba(15,23,42,0.18)] flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shadow-xs">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">Hazrat Ali's AI Voice & Chatbot</h3>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <p className="text-[11px] font-mono text-slate-500">Sub-500ms Conversational Agent Simulator</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Audio Visualizer / Call State Bar */}
        <div className="mt-4 p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCalling(!isCalling)}
              className={`p-2 rounded-xl flex items-center gap-2 text-xs font-bold transition-all ${
                isCalling
                  ? 'bg-rose-50 text-rose-700 border border-rose-300 animate-pulse'
                  : 'bg-slate-900 hover:bg-blue-600 text-white shadow-xs'
              }`}
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{isCalling ? 'End Voice Call' : 'Start Voice Call'}</span>
            </button>

            {isCalling && (
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`p-2 rounded-xl text-xs border transition-colors ${
                  isMuted ? 'bg-amber-50 border-amber-300 text-amber-700' : 'bg-white border-slate-200 text-slate-700'
                }`}
                title={isMuted ? 'Unmute microphone' : 'Mute microphone'}
              >
                {isMuted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>

          {/* Soundwave animation */}
          <div className="flex items-center gap-1">
            {[...Array(9)].map((_, i) => (
              <div
                key={i}
                className={`w-1 rounded-full transition-all duration-300 ${
                  isCalling && !isMuted ? 'bg-blue-600 animate-pulse' : 'bg-slate-300 h-2'
                }`}
                style={{
                  height: isCalling && !isMuted ? `${8 + (i % 4) * 6}px` : '8px',
                  animationDelay: `${i * 100}ms`
                }}
              />
            ))}
          </div>

          <span className="text-[10px] font-mono text-slate-600 font-medium hidden sm:inline">
            {isCalling ? 'VOICE STREAM ACTIVE' : 'VOICE STREAM READY'}
          </span>
        </div>

        {/* Conversation Stream */}
        <div className="flex-1 overflow-y-auto my-4 space-y-3 pr-1 text-xs">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-3 leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-none shadow-xs'
                    : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200/80'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {/* Simulated Booking Quick Slots */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-700 font-mono">
              <span className="flex items-center gap-1.5 font-semibold">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                <span>Instant Discovery Slot Booking:</span>
              </span>
              {bookedSlot && <span className="text-emerald-700 font-bold">Confirmed</span>}
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => setBookedSlot('Tomorrow @ 10:00 AM')}
                className={`p-2 rounded-lg border text-left flex items-center justify-between transition-colors ${
                  bookedSlot === 'Tomorrow @ 10:00 AM'
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-800 font-medium'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <span>Tomorrow 10:00 AM</span>
                {bookedSlot === 'Tomorrow @ 10:00 AM' && <Check className="w-3.5 h-3.5 text-emerald-600" />}
              </button>

              <button
                onClick={() => setBookedSlot('Thursday @ 2:30 PM')}
                className={`p-2 rounded-lg border text-left flex items-center justify-between transition-colors ${
                  bookedSlot === 'Thursday @ 2:30 PM'
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-800 font-medium'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <span>Thursday 2:30 PM</span>
                {bookedSlot === 'Thursday @ 2:30 PM' && <Check className="w-3.5 h-3.5 text-emerald-600" />}
              </button>
            </div>
          </div>
        </div>

        {/* Quick sample inquiry prompts */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 text-[10px] text-slate-600">
          <span className="text-slate-400 font-mono shrink-0">Try asking:</span>
          <button
            onClick={() => handleQuickQuestion('How does the AI voice receptionist work?')}
            className="px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 whitespace-nowrap hover:bg-slate-200 text-slate-700"
          >
            How does the AI voice receptionist work?
          </button>
          <button
            onClick={() => handleQuickQuestion('Can you automate my business workflows?')}
            className="px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 whitespace-nowrap hover:bg-slate-200 text-slate-700"
          >
            Can you automate my business workflows?
          </button>
        </div>

        {/* Text Input Footer */}
        <form onSubmit={handleSendMessage} className="flex items-center gap-2 pt-2 border-t border-slate-200">
          <input
            type="text"
            placeholder="Type your question for Hazrat's AI agent..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600"
          />
          <button
            type="submit"
            className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-xs"
            aria-label="Send Message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
