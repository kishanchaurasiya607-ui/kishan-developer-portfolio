/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SERVICES } from '../data/projects.js';
import { LayoutGrid, Server, Database, Zap, Sparkles, Check } from 'lucide-react';

export default function Services() {
  // Map icons
  const iconMap = {
    Layout: LayoutGrid,
    Server: Server,
    Database: Database,
    Zap: Zap,
  };

  return (
    <section id="services" className="py-24 px-4 md:px-8 relative z-10 border-t border-white/5 bg-[#050816]/40">
      <div className="w-full max-w-5xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <p className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
            // Core Offerings
          </p>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-white">
            Comprehensive Engineering Services
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Bento Grid Service blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((srv, idx) => {
            const IconComponent = iconMap[srv.iconName] || LayoutGrid;
            
            // Dynamic accents based on index
            const isEven = idx % 2 === 0;
            const accentBorder = isEven 
              ? 'hover:border-cyan-500/30 hover:shadow-cyan-500/5' 
              : 'hover:border-purple-500/30 hover:shadow-purple-500/5';
            const accentIcon = isEven ? 'text-cyan-400 bg-cyan-500/10' : 'text-purple-400 bg-purple-500/10';

            return (
              <div
                key={srv.title}
                className={`p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/5 shadow-xl hover:bg-white/[0.04] transition-all duration-300 text-left flex flex-col justify-between group ${accentBorder}`}
              >
                <div className="space-y-4">
                  {/* Icon & Title */}
                  <div className="flex items-center gap-4">
                    <span className={`p-3 rounded-xl ${accentIcon} transition-transform group-hover:scale-110 duration-300`}>
                      <IconComponent className="w-6 h-6" />
                    </span>
                    <h3 className="text-lg sm:text-xl font-sans font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                      {srv.title}
                    </h3>
                  </div>

                  <p className="text-sm text-gray-400 leading-relaxed font-sans">
                    {srv.description}
                  </p>

                  {/* Bullet micro points */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4">
                    {srv.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2 text-xs text-gray-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cyber accent line at bottom */}
                <div className="w-full h-[1px] bg-white/5 group-hover:bg-gradient-to-r group-hover:from-transparent group-hover:via-cyan-400/50 group-hover:to-transparent mt-6 transition-all duration-500" />
              </div>
            );
          })}
        </div>

        {/* Speciality indicator */}
        <div className="p-6 rounded-xl bg-[#00F5FF]/5 border border-[#00F5FF]/10 text-center flex items-center justify-center gap-2 max-w-2xl mx-auto">
          <Sparkles className="w-4 h-4 text-[#00F5FF] animate-pulse" />
          <p className="text-xs font-mono text-cyan-300">
            Enterprise scaling schemas and customized web physics layouts created on-demand.
          </p>
        </div>

      </div>
    </section>
  );
}
