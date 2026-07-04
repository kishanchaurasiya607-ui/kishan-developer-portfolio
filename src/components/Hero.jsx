/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ArrowRight, Github, Linkedin, FileText, Sparkles, Terminal, ShieldCheck, Code2 } from 'lucide-react';

export default function Hero({ onNavigate, openAdmin, dbStatus, onGetCv }) {
  const titles = [
    'Full Stack Developer',
    'MERN Stack Expert',
    'Frontend UI/UX Architect',
    'React & Node Developer',
    'Performance Engineer'
  ];

  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect parameters
  useEffect(() => {
    let timer;
    const currentFullText = titles[titleIndex];
    const typingSpeed = isDeleting ? 30 : 80;

    if (!isDeleting && displayedText === currentFullText) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(
          isDeleting
            ? currentFullText.substring(0, displayedText.length - 1)
            : currentFullText.substring(0, displayedText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, titleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-4 md:px-8 pt-24 pb-12 overflow-hidden z-10"
    >
      {/* Absolute Ambient Background Radial Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.03),transparent_70%)] pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-[#00F5FF]/5 blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-[#8B5CF6]/5 blur-[120px] pointer-events-none animate-pulse delay-1000" />

      {/* Hero Bento Grid Container */}
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 items-stretch">
        
        {/* Left Bento Box: Main Introduction (col-span-7) */}
        <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group min-h-[460px] shadow-2xl">
          {/* Subtle top-left neon radial flare */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#00F5FF]/10 blur-[80px] rounded-full group-hover:bg-[#00F5FF]/15 transition-all duration-700 pointer-events-none"></div>
          
          <div className="relative z-10 flex-1 flex flex-col justify-center text-left space-y-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#00F5FF]/10 text-[#00F5FF] text-[10px] font-bold uppercase tracking-widest mb-6 border border-[#00F5FF]/20">
                ● Available for Projects
              </span>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-extrabold tracking-tighter leading-none text-white mb-4">
                FULL STACK <br/>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6]">
                  Developer
                </span>
              </h1>
            </div>

            <div className="h-10 sm:h-12 flex items-center justify-start">
              <p className="text-lg sm:text-xl font-mono text-gray-300 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-[#8B5CF6]" />
                <span className="border-r-2 border-[#00F5FF] pr-1 animate-pulse-fast text-[#00F5FF]">
                  {displayedText || '\u00A0'}
                </span>
              </p>
            </div>

            <p className="text-gray-400 text-sm sm:text-base max-w-md leading-relaxed font-sans">
              I am <span className="text-white font-semibold">Kishan Chaurasiya</span>. I build futuristic, high-performance web applications with FULL stack & cutting-edge UI engineering.
            </p>
          </div>

          {/* Action buttons with magnetic/glow aesthetics */}
          <div className="mt-8 flex flex-wrap gap-4 relative z-10 justify-start">
            <button
              onClick={() => onNavigate('projects')}
              id="hero-btn-projects"
              className="flex items-center gap-2 px-6 py-3 bg-[#00F5FF] text-black font-bold rounded-xl shadow-[0_0_20px_rgba(0,245,255,0.3)] hover:shadow-[0_0_30px_rgba(0,245,255,0.5)] active:scale-95 transition-all duration-300 cursor-pointer group"
            >
              Explore Showcases
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('contact')}
              id="hero-btn-contact"
              className="flex items-center gap-2 px-6 py-3 border border-white/20 rounded-xl hover:bg-white/5 active:scale-95 transition-all duration-300 cursor-pointer text-gray-200"
            >
              Secure My Services
            </button>

            <button
              onClick={(e) => {
                e.preventDefault();
                if (onGetCv) onGetCv();
              }}
              id="hero-btn-resume"
              className="px-4 py-3 rounded-xl font-mono text-[11px] text-gray-400 hover:text-white bg-transparent border border-white/10 hover:border-white/20 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#00F5FF]" />
              <span>Get CV</span>
            </button>
          </div>

          {/* Connected profiles & Quick Admin Shortcut */}
          <div className="flex items-center justify-start gap-4 pt-6 mt-6 border-t border-white/5 text-gray-500 relative z-10">
            <a
              href="https://github.com/kishanchaurasiya607-ui"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#00F5FF] transition-colors"
              title="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#8B5CF6] transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <span className="w-1.5 h-1.5 rounded-full bg-gray-800" />
            <button
              onClick={openAdmin}
              className="text-xs font-mono text-gray-500 hover:text-[#00F5FF] transition-all underline decoration-dotted underline-offset-4 cursor-pointer"
              title="Interactive CMS Controller"
            >
              Dev Portal
            </button>
          </div>
        </div>

        {/* Right Bento Box: Cyber Terminal Mockup (col-span-5) */}
        <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-3xl flex flex-col justify-between relative overflow-hidden group min-h-[460px] shadow-2xl">
          {/* Subtle top-right purple radial flare */}
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#8B5CF6]/10 blur-[80px] rounded-full group-hover:bg-[#8B5CF6]/15 transition-all duration-700 pointer-events-none"></div>

          {/* Terminal Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-6 py-4 bg-white/[0.02]">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="text-[11px] font-mono text-gray-500">kishan@engine-core:~</span>
            <ShieldCheck className="w-4 h-4 text-[#14F195]" />
          </div>

          {/* Terminal Content Panel */}
          <div className="relative z-10 p-6 flex-1 flex flex-col justify-between text-left font-mono text-xs">
            
            <div className="space-y-4">
              <div className="space-y-1">
                <p className="text-gray-500"># SYSTEM INITIALIZATION</p>
                <p className="text-[#00F5FF] font-medium">&gt; npm run build:portfolio</p>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-bold uppercase tracking-wider text-[9px]">DATABASE STATUS:</span>
                  <span className={`font-bold text-[10px] bg-white/5 px-2.5 py-0.5 rounded-full border ${
                    dbStatus?.status === 'connected' 
                      ? 'text-[#14F195] border-[#14F195]/20 bg-[#14F195]/5' 
                      : 'text-amber-400 border-amber-400/20 bg-amber-400/5'
                  }`}>
                    ● {dbStatus?.status === 'connected' ? 'MongoDB Atlas Live' : 'Local Browser Cache'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-bold uppercase tracking-wider text-[9px]">LATENCY:</span>
                  <span className="text-[#00F5FF] font-bold text-[10px]">14ms (Lighthouse 100)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-bold uppercase tracking-wider text-[9px]">STACK:</span>
                  <span className="text-[#8B5CF6] font-bold text-[10px]">MERN + Vite + Tailwind v4</span>
                </div>
              </div>
            </div>

            {/* Performance Indicators */}
            <div className="grid grid-cols-2 gap-3 pt-6">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-[#00F5FF]/20 transition-all">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Lighthouse</p>
                <p className="text-2xl font-black font-sans text-[#00F5FF] mt-1">98%</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-[#8B5CF6]/20 transition-all">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Production Apps</p>
                <p className="text-2xl font-black font-sans text-white mt-1">20+</p>
              </div>
            </div>

            {/* Glowing laser border decoration */}
            <div className="w-full h-[1.5px] bg-gradient-to-r from-[#00F5FF] via-[#14F195] to-[#8B5CF6] rounded-full mt-6 shadow-[0_0_12px_rgba(0,245,255,0.5)]" />
          </div>

          {/* Floating Pro Badge */}
          <div className="absolute -bottom-4 -right-4 bg-gradient-to-br from-[#8B5CF6] to-[#00F5FF] text-white p-3.5 rounded-2xl shadow-2xl shadow-purple-500/20 text-center font-mono hover:scale-105 active:scale-95 transition-all cursor-pointer z-20">
            <Code2 className="w-5 h-5 mx-auto mb-1 animate-pulse" />
            <span className="text-[10px] block font-extrabold uppercase tracking-widest ">MERN Pro</span>
          </div>
        </div>

      </div>
    </section>
  );
}
