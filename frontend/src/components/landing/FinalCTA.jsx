import React, { useState } from 'react';
import { toast } from "sonner";

export function FinalCTA() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setLoading(true);

    try {
      const queryParams = new URLSearchParams({ email }).toString();
      const webhookUrl = `https://only100x.app.n8n.cloud/webhook/agentosync-form?${queryParams}`;

      await fetch(webhookUrl, {
        method: 'GET',
        mode: 'no-cors'
      });

      toast.success("Demo requested! We'll contact you shortly.");
      setEmail('');
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="demo" className="py-24 relative overflow-hidden bg-gradient-to-br from-cyan-400 to-blue-500">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-[#0a0f1e] space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Support That's Faster,<br />
                Smarter, & More Human
              </h2>
              <p className="text-lg text-[#0a0f1e]/80 leading-relaxed">
                Join thousands of businesses saving time, money, and never missing another opportunity.
              </p>

              {/* Email Form */}
              <form onSubmit={handleSubmit} className="flex gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="flex-1 px-4 py-3 rounded-lg border-2 border-white/20 bg-white/80 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0a0f1e]/20 focus:border-white"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-3 bg-[#0a0f1e] hover:bg-[#1a1f2e] text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Request a demo'}
                </button>
              </form>
            </div>

            {/* Robot Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-md">
                {/* Placeholder for robot image */}
                <div className="aspect-square bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center">
                  <svg className="w-64 h-64 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
