import React from 'react';
import { Bot, Link2, Radio } from "lucide-react";

export function ProcessSteps() {
  const steps = [
    {
      id: "01",
      title: "Configure Your Agent",
      desc: "Tell us about your business, upload your knowledge base, and customize your AI agent's personality and responses in minutes.",
      icon: Bot,
      color: "cyan"
    },
    {
      id: "02",
      title: "Connect Your Number",
      desc: "Forward calls to Agentosync or get a new number. Integration with your existing systems happens automatically.",
      icon: Link2,
      color: "cyan"
    },
    {
      id: "03",
      title: "Go Live Instantly",
      desc: "Your AI voice agent starts answering calls immediately. Monitor performance, optimize, and scale from your dashboard.",
      icon: Radio,
      color: "cyan"
    }
  ];

  return (
    <section id="process" className="py-24 bg-[#0a0f1e] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] -z-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">From Setup to Success<br />in 3 Simple Steps</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:-translate-y-2 transition-all duration-300 shadow-xl hover:shadow-2xl group">
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-cyan-400/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <step.icon size={32} className="text-cyan-400" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-slate-300 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
