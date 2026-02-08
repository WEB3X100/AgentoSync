import React, { useState } from 'react';
import { Plus, Minus } from "lucide-react";

export function Features() {
  const [openIndex, setOpenIndex] = useState(0);

  const features = [
    {
      title: "Natural Conversations",
      description: "Advanced natural language processing ensures human-like interactions that customers actually enjoy."
    },
    {
      title: "Multi-Language Support",
      description: "Serve customers in multiple languages with native-sounding AI voice agents for global reach."
    },
    {
      title: "Smart Call Routing",
      description: "Intelligent routing system directs calls to the right department or escalates to human agents when needed."
    },
    {
      title: "CRM Sync",
      description: "Seamlessly integrates with your existing CRM systems to keep all customer data synchronized."
    },
    {
      title: "Voice Customization",
      description: "Choose from multiple voice options and customize personality to match your brand identity."
    },
    {
      title: "Call Recording & Transcription",
      description: "Every call is recorded and transcribed for quality assurance, training, and compliance purposes."
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="features" className="py-24 bg-[#0a0f1e] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] -z-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Enterprise Features, Simple Setup</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
          {/* Robot Image */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-600/20 to-cyan-600/20 backdrop-blur-xl border border-white/10 p-8 aspect-square flex items-center justify-center">
              {/* Placeholder for robot image */}
              <div className="w-full h-full bg-slate-800/30 rounded-2xl flex items-center justify-center">
                <svg className="w-48 h-48 text-cyan-400/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Accordion List */}
          <div className="order-1 lg:order-2 space-y-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-[#0f172a]/80 backdrop-blur-xl border border-slate-700/50 rounded-xl overflow-hidden hover:border-slate-600/50 transition-all duration-300"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="text-white font-semibold text-lg">{feature.title}</span>
                  {openIndex === index ? (
                    <Minus className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                  ) : (
                    <Plus className="w-6 h-6 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-5 pt-0">
                    <p className="text-slate-300 leading-relaxed">{feature.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
