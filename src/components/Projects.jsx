/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, SlidersHorizontal, Heart, Eye, Github, ExternalLink, Calendar, CheckCircle, Clock, AlertTriangle, Filter, Code2, Database } from 'lucide-react';

export default function Projects({
  projects,
  onLikeProject,
  onIncrementVisitors,
  openAdmin,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  // Hardcoded target folders/categories requested by developer
  const categoriesList = [
    'All',
    'HTML Projects', 'CSS Projects', 'JavaScript Projects', 'Tailwind CSS Projects',
    'React Projects', 'Node.js Projects', 'Express.js Projects', 'MongoDB Projects',
    'MERN Stack Projects', 'Full Stack Applications', 'API Projects', 'Dashboard Projects',
    'E-commerce Projects', 'AI Projects', 'Clone Projects', 'Personal Projects',
    'Client Projects', 'Experimental Projects', 'Open Source Projects'
  ];

  // Increment traffic count & open popup details
  const handleOpenCaseStudy = (proj) => {
    onIncrementVisitors(proj.id);
    setActiveCaseStudy(proj);
  };

  // Filter projects based on search text and category selection
  const filteredProjects = projects.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch =
      p.title.toLowerCase().includes(searchLower) ||
      p.description.toLowerCase().includes(searchLower) ||
      p.technologies.some((t) => t.toLowerCase().includes(searchLower)) ||
      p.category.toLowerCase().includes(searchLower);

    return matchesCategory && matchesSearch;
  });

  // Sort filtered outputs
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (sortBy === 'likes') return b.likes - a.likes;
    if (sortBy === 'visitors') return b.visitors - a.visitors;
    // Fallback: Date latest first
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // Get status icon and color code
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return {
          icon: CheckCircle,
          color: 'text-emerald-400 bg-emerald-500/10 border-emerald-400/20',
          dot: 'bg-emerald-400',
        };
      case 'In Progress':
        return {
          icon: Clock,
          color: 'text-yellow-400 bg-yellow-500/10 border-yellow-400/20',
          dot: 'bg-yellow-400',
        };
      default:
        return {
          icon: AlertTriangle,
          color: 'text-purple-400 bg-purple-500/10 border-purple-400/20',
          dot: 'bg-purple-400',
        };
    }
  };

  return (
    <section id="projects" className="py-24 px-4 md:px-8 relative z-10 border-t border-white/5 bg-[#050816]/60">
      <div className="w-full max-w-5xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
          <div className="space-y-4">
            <p className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
              // Premium Showcase
            </p>
            <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-white">
              Dynamic Engineering Registry
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full" />
          </div>
          
          <button
            onClick={openAdmin}
            className="px-4 py-2 rounded-xl bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/35 text-purple-300 border border-[#8B5CF6]/30 font-mono text-xs transition-all cursor-pointer shadow-lg active:scale-95 flex items-center gap-1.5 self-start md:self-auto"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Manage Project Database</span>
          </button>
        </div>

        {/* Filters and Search toolbar */}
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-4 text-left">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Title, Tech, or Categories..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-xs text-white focus:border-cyan-400 focus:outline-none placeholder-gray-500 font-mono"
              />
            </div>

            {/* Category selection selector */}
            <div className="md:col-span-4 relative">
              <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-xs text-gray-300 focus:border-cyan-400 focus:outline-none font-mono cursor-pointer"
              >
                <option value="All" className="bg-slate-950 text-gray-300">ALL FOLDERS</option>
                {categoriesList.slice(1).map((cat) => (
                  <option key={cat} value={cat} className="bg-slate-950 text-gray-300">
                    {cat.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="md:col-span-3 relative">
              <SlidersHorizontal className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-xs text-gray-300 focus:border-cyan-400 focus:outline-none font-mono cursor-pointer"
              >
                <option value="date" className="bg-slate-950">SORT BY: RECENT</option>
                <option value="likes" className="bg-slate-950">SORT BY: MOST LIKED</option>
                <option value="visitors" className="bg-slate-950">SORT BY: TRAFFIC</option>
              </select>
            </div>

          </div>

          {/* Core folder navigation tags row */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-thin">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider flex-shrink-0">Quick Folders:</span>
            {['All', 'MERN Stack Projects', 'Full Stack Applications', 'AI Projects', 'React Projects', 'Experimental Projects'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-[10px] font-mono font-medium transition-all cursor-pointer border ${
                  selectedCategory === cat
                    ? 'bg-[#00F5FF]/10 text-[#00F5FF] border-[#00F5FF]/20'
                    : 'bg-transparent text-gray-500 border-transparent hover:text-gray-300 hover:border-white/5'
                }`}
              >
                {cat === 'All' ? 'ALL STACKS' : cat.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project grid layout */}
        {sortedProjects.length === 0 ? (
          <div className="py-24 text-center rounded-2xl bg-white/[0.01] border border-white/5 space-y-4">
            <Code2 className="w-12 h-12 text-gray-600 mx-auto" />
            <h3 className="text-sm font-mono text-gray-400">No project listings match current filter tags.</h3>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 rounded bg-white/5 border border-white/10 text-xs font-mono text-cyan-400 hover:text-cyan-300"
            >
              Reset Search Parameters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProjects.map((proj) => {
              const statusObj = getStatusBadge(proj.status);
              
              return (
                <div
                  key={proj.id}
                  id={`proj-card-${proj.id}`}
                  className="group relative flex flex-col justify-between rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-400/30 overflow-hidden shadow-lg hover:shadow-cyan-500/5 transition-all duration-300 hover:-translate-y-1"
                >
                  
                  {/* Top image layout */}
                  <div className="relative aspect-video w-full overflow-hidden bg-black/60 border-b border-white/5">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Glowing neon overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />

                    {/* Absolute badging inside picture */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-20">
                      {proj.isPremium && (
                        <span className="px-2 py-0.5 rounded text-[8px] font-mono font-bold tracking-wider uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-400/20">
                          💎 Premium
                        </span>
                      )}
                      {proj.isFeatured && (
                        <span className="px-2 py-0.5 rounded text-[8px] font-mono font-bold tracking-wider uppercase text-cyan-400 bg-cyan-500/10 border border-cyan-400/20">
                          ⭐ Featured
                        </span>
                      )}
                      {proj.isTrending && (
                        <span className="px-2 py-0.5 rounded text-[8px] font-mono font-bold tracking-wider uppercase text-purple-400 bg-purple-500/10 border border-purple-400/20">
                          🔥 Trending
                        </span>
                      )}
                    </div>

                    <span className={`absolute top-3 right-3 px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider border ${statusObj.color} z-20`}>
                      {proj.status}
                    </span>
                  </div>

                  {/* Details center body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4 text-left">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono font-bold text-gray-500 tracking-wider">
                        <span>{proj.category.toUpperCase()}</span>
                        <span>{proj.date}</span>
                      </div>
                      <h3 className="text-base font-sans font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                        {proj.description}
                      </p>
                    </div>

                    {/* Technology pill tags */}
                    <div className="flex flex-wrap gap-1 pt-1.5">
                      {proj.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="px-2 py-0.5 rounded-md bg-white/5 text-[9px] font-mono text-gray-400">
                          {tech}
                        </span>
                      ))}
                      {proj.technologies.length > 4 && (
                        <span className="px-1.5 py-0.5 rounded-md bg-white/5 text-[9px] font-mono text-gray-500">
                          +{proj.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Micro Interaction panel at card bottom */}
                  <div className="border-t border-white/5 px-5 py-3.5 bg-white/[0.01] flex items-center justify-between z-10 text-xs">
                    
                    {/* View project details callback */}
                    <button
                      onClick={() => handleOpenCaseStudy(proj)}
                      className="text-[10px] font-mono text-cyan-400 hover:text-cyan-300 transition-all font-bold underline cursor-pointer"
                    >
                      Analyze Case Study
                    </button>

                    {/* Statistics panel & interactive like trigger */}
                    <div className="flex items-center gap-4 text-[10px] font-mono text-gray-500">
                      <span className="flex items-center gap-1" title="Views Traffic">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{proj.visitors}</span>
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onLikeProject(proj.id);
                        }}
                        className="flex items-center gap-1 hover:text-rose-500 active:scale-90 transition-all cursor-pointer group"
                        title="Vouch Project"
                      >
                        <Heart className="w-3.5 h-3.5 group-hover:scale-125 group-hover:fill-rose-500 transition-all" />
                        <span>{proj.likes}</span>
                      </button>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* High-Fidelity Project Case Study Modal Popup */}
      {activeCaseStudy && (
        <div className="fixed inset-0 bg-[#050816]/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[85vh] rounded-2xl bg-[#0a0e28]/95 border border-cyan-500/20 overflow-hidden flex flex-col text-left shadow-2xl shadow-cyan-500/10">
            
            {/* Modal Hero Banner */}
            <div className="relative aspect-video w-full flex-shrink-0">
              <img
                src={activeCaseStudy.banner}
                alt={activeCaseStudy.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e28] to-transparent" />
              
              <button
                onClick={() => setActiveCaseStudy(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-black/60 hover:bg-black/80 text-gray-400 hover:text-white transition-all cursor-pointer border border-white/10"
              >
                ✕ Close
              </button>

              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-[9px] font-mono font-bold tracking-widest text-cyan-400 uppercase bg-cyan-500/15 px-2 py-1 rounded-md">
                  {activeCaseStudy.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-sans font-extrabold text-white mt-2 drop-shadow-md">
                  {activeCaseStudy.title}
                </h3>
              </div>
            </div>

            {/* Modal Main text details content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Technical indicators strip */}
              <div className="grid grid-cols-3 gap-2.5 bg-white/5 p-3.5 rounded-xl text-xs font-mono border border-white/5">
                <div className="space-y-0.5">
                  <span className="text-[10px] text-gray-500">PROJECT DATE</span>
                  <p className="text-white flex items-center gap-1 font-bold mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {activeCaseStudy.date}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] text-gray-500">CURRENT STATUS</span>
                  <p className="text-white flex items-center gap-1 font-bold mt-0.5">
                    <span className={`w-2 h-2 rounded-full ${getStatusBadge(activeCaseStudy.status).dot} animate-pulse`} />
                    {activeCaseStudy.status}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] text-gray-500">DEVELOPER CODES</span>
                  <p className="text-white flex items-center gap-1 font-bold mt-0.5">
                    <Database className="w-3.5 h-3.5 text-purple-400" />
                    Verified Stack
                  </p>
                </div>
              </div>

              {/* Description blocks */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">// SYSTEM ARCHITECTURE DETAILS</h4>
                <p className="text-sm text-gray-300 leading-relaxed font-sans">
                  {activeCaseStudy.fullDescription || activeCaseStudy.description}
                </p>
              </div>

              {/* Technologies array */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">// INTEGRATED UTILITIES</h4>
                <div className="flex flex-wrap gap-2">
                  {activeCaseStudy.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300 font-mono font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Bottom toolbar links */}
            <div className="p-4 border-t border-white/5 bg-black/40 flex items-center justify-between">
              
              {/* Traffic feedback */}
              <div className="flex items-center gap-4 text-xs font-mono text-gray-400">
                <span className="flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-cyan-400" />
                  <span>{activeCaseStudy.visitors} views</span>
                </span>
                <button
                  onClick={() => onLikeProject(activeCaseStudy.id)}
                  className="flex items-center gap-1.5 hover:text-rose-400 transition-all cursor-pointer group"
                >
                  <Heart className="w-4 h-4 text-rose-500 group-hover:scale-125 transition-all" />
                  <span>{activeCaseStudy.likes} vouches</span>
                </button>
              </div>

              {/* Outward links buttons */}
              <div className="flex gap-2">
                {activeCaseStudy.githubLink && (
                  <a
                    href={activeCaseStudy.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/40 text-xs text-gray-200 hover:text-white font-mono flex items-center gap-1.5"
                  >
                    <Github className="w-4 h-4" />
                    <span>Repo Link</span>
                  </a>
                )}
                {activeCaseStudy.demoLink && (
                  <a
                    href={activeCaseStudy.demoLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-lg bg-[#00F5FF] text-[#050816] hover:bg-cyan-300 font-mono font-bold text-xs flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Launch App</span>
                  </a>
                )}
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
