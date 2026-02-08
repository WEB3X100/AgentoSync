import React, { useState } from 'react';
import { CalendlyModal } from "./CalendlyModal";

export function Hero() {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-[#0a0f1e]">

      {/* Blue Gradient Background Effects - Matching Figma */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-blue-600/30 rounded-full blur-[150px] -z-10"></div>
      <div className="absolute top-20 left-0 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,#0a0f1e_100%)] -z-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">

          {/* Main Headline - Matching Figma Design */}
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold text-white tracking-tight mb-8 leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            Never Miss a Call <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Again</span>
            <br />
            Let AI Handle Every Conversation
          </h1>

          {/* Subheadline - Matching Figma */}
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Agentosync transforms your business communications with intelligent AI voice agents that answer calls 24/7, qualify leads, book appointments, and handle customer inquiries with human-like conversations.
          </p>

          {/* CTA Button - Matching Figma */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full mb-20 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <button
              onClick={() => setIsCalendlyOpen(true)}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-[#0a0f1e] text-base font-semibold px-8 py-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Schedule a free call
            </button>
          </div>

          {/* Trusted Partners Section - Matching Figma */}
          <div className="w-full animate-in fade-in duration-700 delay-500">
            <p className="text-sm text-slate-400 mb-8 uppercase tracking-wider">Trusted Partners</p>
            <div className="flex flex-wrap items-center justify-center gap-12 opacity-60">
              {/* Placeholder for partner logos - will use actual logos */}
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="flex items-center gap-2 text-slate-400">
                  <div className="w-8 h-8 bg-slate-600/30 rounded-full"></div>
                  <span className="text-base font-medium">Logoipsum</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Calendly Modal */}
      <CalendlyModal
        isOpen={isCalendlyOpen}
        onClose={() => setIsCalendlyOpen(false)}
      />
    </section>
  );
}
