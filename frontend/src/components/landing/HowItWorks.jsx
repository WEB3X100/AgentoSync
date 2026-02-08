import React, { useState } from 'react';
import { Play, Pause } from "lucide-react";

export function HowItWorks() {
  const [playingId, setPlayingId] = useState(null);

  const audioSamples = [
    {
      id: 1,
      title: "New Client Inbound Call",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 2,
      title: "New Client Inbound Call",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 3,
      title: "New Client Inbound Call",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 4,
      title: "New Client Inbound Call",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    }
  ];

  const togglePlay = (id) => {
    setPlayingId(playingId === id ? null : id);
  };

  return (
    <section id="live-talk" className="py-24 bg-[#0a0f1e] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] -z-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Hear Agentosync in Action</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {audioSamples.map((sample) => (
            <div
              key={sample.id}
              className="bg-[#0f172a]/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <button
                  onClick={() => togglePlay(sample.id)}
                  className="w-14 h-14 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg flex-shrink-0"
                >
                  {playingId === sample.id ? (
                    <Pause className="w-6 h-6 text-[#0a0f1e]" />
                  ) : (
                    <Play className="w-6 h-6 text-[#0a0f1e] ml-0.5" />
                  )}
                </button>
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-lg mb-1">{sample.title}</h3>
                  <p className="text-slate-400 text-sm">{sample.description}</p>
                </div>
              </div>

              {/* Audio Waveform Placeholder */}
              <div className="flex items-center gap-1 h-16 px-2">
                {[...Array(40)].map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-slate-600/30 rounded-full transition-all duration-200"
                    style={{
                      height: `${playingId === sample.id ? Math.random() * 100 : 30 + Math.random() * 40}%`
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
