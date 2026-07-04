/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, Compass, Heart, History, Milestone, UserCheck } from 'lucide-react';

export default function About() {
  const milestones = [
    {
      year: '2022',
      title: 'Stepped into Frontend Engineering',
      desc: 'Mastered standard DOM mechanics, responsive design layouts, and custom interactive modules.',
      icon: Compass,
      color: 'text-cyan-400 border-cyan-400/20 bg-cyan-500/10'
    },
    {
      year: '2024',
      title: 'Graduated to MERN Stack Specialization',
      desc: 'Designed robust REST APIs, configured database indexing structures, and deployed high-performance SaaS tools.',
      icon: Milestone,
      color: 'text-purple-400 border-purple-400/20 bg-purple-500/10'
    },
    {
      year: '2025 - Present',
      title: 'Full Stack Consultant & Product Engineer',
      desc: 'Architecting fully compliant cloud-native structures, optimizing bundle budgets, and designing smart AI interfaces.',
      icon: Award,
      color: 'text-emerald-400 border-emerald-400/20 bg-emerald-500/10'
    }
  ];

  const statCards = [
    { label: 'Years of Experience', value: '4+', sub: 'Continuous growth' },
    { label: 'SaaS & Web Projects', value: '25+', sub: 'Completed worldwide' },
    { label: 'Lighthouse Rating', value: '98%', sub: 'Avg performance index' },
    { label: 'Production Commits', value: '1,200+', sub: 'Verifiable quality' }
  ];

  return (
    <section id="about" className="py-24 px-4 md:px-8 relative z-10 border-t border-white/5 bg-[#050816]/40">
      <div className="w-full max-w-5xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <p className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
            // Core Narrative
          </p>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-white">
            Engineering Visuals, Perfecting Pipelines
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Story Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Bento Box (col-span-7): Detailed Narrative & Stats */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group shadow-2xl">
            {/* Subtle top-left neon radial flare */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#00F5FF]/5 blur-[80px] rounded-full group-hover:bg-[#00F5FF]/10 transition-all duration-700 pointer-events-none"></div>

            <div className="relative z-10 space-y-6 text-left">
              <h3 className="text-xl font-sans font-bold text-white flex items-center gap-2.5">
                <UserCheck className="w-5 h-5 text-[#00F5FF]" />
                The Developer's Journey
              </h3>
              
              <p className="text-gray-300 font-sans leading-relaxed text-sm sm:text-base">
                I am a visionary Full Stack Engineer who loves turning complex backends and beautiful layouts into coherent digital products. My programming journey started with a deep fascination for the browser runtime, which naturally led me to master the entire <span className="text-white font-semibold">MERN ecosystem</span> (MongoDB, Express, React, Node.js).
              </p>

              <p className="text-gray-400 font-sans leading-relaxed text-sm sm:text-base">
                My engineering philosophy is inspired by Apple's strict visual guidelines and Stripe's developer-focused API precision. I believe that backends should be fast and secure, and layouts should be delightful and effortless. Whether compiling complex bundlers, writing secure JWT authorization middleware, or optimizing database index allocations, I strive for absolute production-grade quality.
              </p>
            </div>

            {/* Micro counters/stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 relative z-10">
              {statCards.map((c, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#00F5FF]/20 hover:bg-white/[0.06] transition-all duration-300 text-center flex flex-col justify-center shadow-lg"
                >
                  <span className="text-2xl sm:text-3xl font-extrabold font-sans bg-gradient-to-r from-[#00F5FF] to-teal-300 bg-clip-text text-transparent">
                    {c.value}
                  </span>
                  <span className="text-[9px] font-mono text-gray-400 mt-2 block font-bold uppercase tracking-wider">
                    {c.label}
                  </span>
                  <span className="text-[8px] font-sans text-gray-500 block mt-0.5">
                    {c.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Bento Box (col-span-5): Visual Journey Timeline */}
          <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group shadow-2xl">
            {/* Subtle bottom-right purple radial flare */}
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#8B5CF6]/5 blur-[80px] rounded-full group-hover:bg-[#8B5CF6]/10 transition-all duration-700 pointer-events-none"></div>

            <div className="relative z-10 space-y-6">
              <h3 className="text-xl font-sans font-bold text-white flex items-center gap-2.5 text-left">
                <History className="w-5 h-5 text-[#8B5CF6]" />
                Key Milestones
              </h3>

              {/* Timeline wrapper */}
              <div className="space-y-6 border-l border-white/10 pl-6 text-left relative">
                {milestones.map((m, i) => {
                  const IconComponent = m.icon;
                  return (
                    <div key={i} className="relative group">
                      {/* Glowing timeline node */}
                      <span className={`absolute -left-[37px] top-1 w-6 h-6 rounded-full border flex items-center justify-center ${m.color} transition-transform group-hover:scale-110 shadow-lg`}>
                        <IconComponent className="w-3 h-3" />
                      </span>

                      <div className="space-y-1 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/10 hover:bg-white/[0.06] transition-all duration-300 shadow-md">
                        <span className="inline-block text-[9px] font-mono font-extrabold tracking-widest text-[#00F5FF] uppercase bg-[#00F5FF]/10 px-2.5 py-0.5 rounded-lg">
                          {m.year}
                        </span>
                        <h4 className="text-sm font-sans font-extrabold text-white group-hover:text-[#00F5FF] transition-colors">
                          {m.title}
                        </h4>
                        <p className="text-xs text-gray-400 leading-relaxed font-sans">
                          {m.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic callout: Dedication to art */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-cyan-950/20 via-[#0a0d24] to-purple-950/20 border border-white/10 text-center flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="text-left space-y-2 relative z-10">
            <h4 className="text-lg font-sans font-bold text-white flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-500 animate-pulse" />
              Elite Standards & Work Ethics
            </h4>
            <p className="text-xs text-gray-400 max-w-2xl font-sans leading-relaxed">
              Every system I build is backed by semantic SEO optimization, robust error bounds, secure authentication wrappers, and fluid responsiveness. I don't compromise. Let's make something exceptional.
            </p>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="whitespace-nowrap px-6 py-3 rounded-xl font-mono text-xs text-[#050816] bg-[#00F5FF] hover:bg-[#00F5FF]/80 hover:shadow-[0_0_20px_rgba(0,245,255,0.3)] active:scale-95 transition-all cursor-pointer font-bold relative z-10"
          >
            Initiate Conversation
          </button>
        </div>

      </div>
    </section>
  );
}
