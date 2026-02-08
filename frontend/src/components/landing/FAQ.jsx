import React, { useState } from 'react';
import { Plus, Minus } from "lucide-react";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Natural Conversations?",
      answer: "Advanced natural language processing ensures human-like interactions that customers actually enjoy."
    },
    {
      question: "Multi-Language Support?",
      answer: "Serve customers in multiple languages with native-sounding AI voice agents for global reach."
    },
    {
      question: "Smart Call Routing?",
      answer: "Intelligent routing system directs calls to the right department or escalates to human agents when needed."
    },
    {
      question: "CRM Sync?",
      answer: "Seamlessly integrates with your existing CRM systems to keep all customer data synchronized."
    },
    {
      question: "Voice Customization?",
      answer: "Choose from multiple voice options and customize personality to match your brand identity."
    },
    {
      question: "Call Recording & Transcription?",
      answer: "Every call is recorded and transcribed for quality assurance, training, and compliance purposes."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#0a0f1e] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] -z-10"></div>

      <div className="container mx-auto px-4 max-w-3xl relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-white leading-tight">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#0f172a]/80 backdrop-blur-xl border border-slate-700/50 rounded-xl overflow-hidden hover:border-slate-600/50 transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="text-white font-semibold text-lg">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                ) : (
                  <Plus className="w-6 h-6 text-slate-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 pt-0 border-t border-slate-700/30">
                  <p className="text-slate-300 leading-relaxed pt-4">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
