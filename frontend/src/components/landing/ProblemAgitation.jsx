import React from 'react';

export function ProblemAgitation() {
  const manualCallsPains = [
    "78% of callers hang up when sent to voicemail",
    "Your team is overwhelmed during peak hours",
    "After-hours calls go completely unanswered",
    "Manual call handling costs you $15-30 per interaction",
    "Inconsistent service quality damages your brand reputation"
  ];

  const agentosyncBenefits = [
    "24/7 Availability",
    "Instant Scalability",
    "90% Cost Reduction",
    "Intelligent Routing",
    "Data-Driven Insights"
  ];

  return (
    <section id="solutions" className="py-24 bg-[#0a0f1e] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] -z-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Your Customers Are Calling.<br />
            Are You Answering?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Manual Calls Card - Dark */}
          <div className="bg-[#0f172a]/80 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-10 hover:-translate-y-1 transition-all duration-300 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6">Manual Calls</h3>
            <ul className="space-y-4">
              {manualCallsPains.map((pain, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-300">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                  <span className="leading-relaxed">{pain}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-slate-400 italic leading-relaxed">
              Every missed call is a missed opportunity. Traditional phone systems fail your business when:
            </p>
          </div>

          {/* AgentoSync Card - Cyan/Blue */}
          <div className="bg-gradient-to-br from-cyan-400/90 to-blue-400/90 backdrop-blur-xl rounded-3xl p-10 hover:-translate-y-1 transition-all duration-300 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#0a0f1e]">AgentoSync</h3>
            </div>
            <ul className="space-y-4">
              {agentosyncBenefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[#0a0f1e]">
                  <div className="w-2 h-2 rounded-full bg-[#0a0f1e] mt-2 flex-shrink-0"></div>
                  <span className="leading-relaxed font-medium">{benefit}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[#0a0f1e]/80 italic leading-relaxed font-medium">
              Agentosync deploys intelligent AI voice agents that sound natural, understand context, and handle complex conversations—automatically.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
