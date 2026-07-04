/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SKILLS } from '../data/projects.js';
import { Atom, FileCode2, Palette, FileJson, LayoutGrid, MonitorSmartphone, Server, Cpu, Network, Zap, Database, TableProperties, GitBranch, Sparkles, Terminal } from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  // Map icon names to Lucide icons
  const iconMap = {
    Atom: Atom,
    FileCode2: FileCode2,
    Palette: Palette,
    FileHtml: FileCode2,
    FileCss: FileJson,
    LayoutGrid: LayoutGrid,
    MonitorSmartphone: MonitorSmartphone,
    Server: Server,
    Cpu: Cpu,
    Network: Network,
    Zap: Zap,
    Database: Database,
    TableProperties: TableProperties,
    GitBranch: GitBranch,
    Sparkles: Sparkles,
  };

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

  const filteredSkills = activeCategory === 'All' 
    ? SKILLS 
    : SKILLS.filter(s => s.category === activeCategory);

  // Marquee list repeating twice for infinite loop feel
  const marqueeItems = [
    'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'React.js', 'Node.js', 
    'Express.js', 'MongoDB', 'REST APIs', 'Git', 'GitHub', 'UI/UX Design', 
    'Animation Engineering', 'Lighthouse 100', 'Vercel Deploy', 'Docker',
    'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'React.js', 'Node.js', 
    'Express.js', 'MongoDB', 'REST APIs', 'Git', 'GitHub', 'UI/UX Design'
  ];

  return (
    <section id="skills" className="py-24 relative z-10 border-t border-white/5 bg-[#050816]">
      
      {/* Dynamic Marquee Strip */}
      <div className="w-full overflow-hidden border-y border-white/5 bg-white/[0.02] py-4 mb-16 relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#050816] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#050816] to-transparent z-10 pointer-events-none" />
        
        <div className="flex w-max gap-8 animate-marquee whitespace-nowrap">
          {marqueeItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/5 text-gray-300 font-mono text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full max-w-5xl mx-auto px-4 md:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <p className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">
            // Tech Spectrum
          </p>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-white">
            Absolute Technical Competence
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-emerald-400 mx-auto rounded-full" />
        </div>

        {/* Category Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl font-mono text-xs cursor-pointer border transition-all duration-300 font-bold ${
                activeCategory === cat
                  ? 'bg-[#00F5FF]/10 text-[#00F5FF] border-[#00F5FF]/30 shadow-lg shadow-[#00F5FF]/10'
                  : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/20 hover:text-white'
              }`}
            >
              {cat === 'All' ? 'ALL STACKS' : cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => {
            const Icon = iconMap[skill.iconName] || Terminal;
            
            // Dynamic theme based on skill category
            let glowColor = 'shadow-cyan-500/5 border-white/10 hover:border-[#00F5FF]/30 text-[#00F5FF]';
            let barGradient = 'from-[#00F5FF] to-teal-400';
            let bgLight = 'bg-[#00F5FF]/10';

            if (skill.category === 'Backend') {
              glowColor = 'shadow-purple-500/5 border-white/10 hover:border-[#8B5CF6]/30 text-[#8B5CF6]';
              barGradient = 'from-[#8B5CF6] to-indigo-400';
              bgLight = 'bg-[#8B5CF6]/10';
            } else if (skill.category === 'Database') {
              glowColor = 'shadow-emerald-500/5 border-white/10 hover:border-[#14F195]/30 text-[#14F195]';
              barGradient = 'from-[#14F195] to-green-400';
              bgLight = 'bg-[#14F195]/10';
            } else if (skill.category === 'Tools') {
              glowColor = 'shadow-pink-500/5 border-white/10 hover:border-pink-500/30 text-pink-400';
              barGradient = 'from-pink-500 to-rose-400';
              bgLight = 'bg-pink-500/10';
            }

            return (
              <div
                key={skill.name}
                className={`p-5 rounded-2xl bg-white/[0.03] border shadow-xl hover:shadow-2xl hover:bg-white/[0.06] transition-all duration-300 flex flex-col justify-between group relative overflow-hidden ${glowColor}`}
              >
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="flex items-center gap-3">
                    <span className={`p-2 rounded-xl ${bgLight} transition-transform group-hover:scale-110`}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <h4 className="text-sm font-sans font-extrabold text-white group-hover:text-white transition-colors">
                      {skill.name}
                    </h4>
                  </div>
                  <span className="text-xs font-mono text-gray-400 font-bold bg-white/5 px-2.5 py-0.5 rounded-lg border border-white/5">
                    {skill.level}%
                  </span>
                </div>

                {/* Simulated custom skill bar meter */}
                <div className="space-y-1.5 pt-2 relative z-10">
                  <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${barGradient} transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-gray-500">
                    <span className="font-bold">COMPETENCY</span>
                    <span>{skill.level > 90 ? 'EXPERT' : 'ADVANCED'}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Interactive Callout: Marquee speed modifier info */}
        <p className="text-xs font-mono text-gray-600 text-center">
          * Dynamic skill levels indicate relative confidence and application frequency.
        </p>

      </div>
    </section>
  );
}
