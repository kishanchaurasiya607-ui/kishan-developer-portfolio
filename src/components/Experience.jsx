/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EXPERIENCE_TIMELINE } from '../data/projects.js';
import { Briefcase, Calendar, ChevronRight, Award } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 md:px-8 relative z-10 border-t border-white/5 bg-[#050816]">
      <div className="w-full max-w-5xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <p className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">
            // Milestones & Career
          </p>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-white">
            Professional Trajectory
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto rounded-full" />
        </div>

        {/* Career Journey Grid/Timeline layout */}
        <div className="relative border-l-2 border-white/5 pl-8 text-left space-y-12">
          
          {EXPERIENCE_TIMELINE.map((exp, idx) => (
            <div key={exp.id} className="relative group">
              
              {/* Timeline bubble bullet indicator */}
              <span className="absolute -left-[45px] top-1.5 w-8 h-8 rounded-full bg-[#050816] border border-cyan-500/20 group-hover:border-cyan-400 flex items-center justify-center transition-all shadow-md">
                <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
              </span>

              {/* Box container cards */}
              <div className="p-6 sm:p-8 rounded-xl bg-white/[0.02] border border-white/5 group-hover:border-cyan-400/20 group-hover:bg-white/[0.04] transition-all duration-300 shadow-xl space-y-4">
                
                {/* Job Title and Date */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-sans font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-cyan-400/90 font-mono">
                      @ {exp.company}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-gray-400 font-mono text-xs border border-white/5 self-start sm:self-auto">
                    <Calendar className="w-3.5 h-3.5 text-purple-400" />
                    {exp.period}
                  </span>
                </div>

                {/* Bullets lists descriptive */}
                <ul className="space-y-2.5 pt-2">
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-400 leading-relaxed">
                      <ChevronRight className="w-4 h-4 text-cyan-500/60 mt-0.5 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Badging skills applied */}
                <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1.5 items-center">
                  <span className="text-[10px] font-mono text-gray-500 mr-2 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-purple-400" />
                    UTILIZED:
                  </span>
                  {exp.skillsUsed.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[9px] font-mono text-gray-400 group-hover:text-cyan-300 group-hover:border-cyan-500/20 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
