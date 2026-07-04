/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { fetchProjects, saveProjectsList, getDbStatus, connectToDatabase, getDbShiftLink } from './db';
import CanvasBackground from './components/CanvasBackground.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import AdminPanel from './components/AdminPanel.jsx';
import Experience from './components/Experience.jsx';
import Services from './components/Services.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import CVPreviewModal from './components/CVPreviewModal.jsx';
import { Menu, X, Database, CheckCircle, AlertCircle, ShieldAlert, Sun, Moon } from 'lucide-react';

export default function App() {
  const [projects, setProjects] = useState([]);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [dbStatus, setDbStatus] = useState({ status: 'disconnected', type: 'local', message: 'Checking...' });
  const [dbStatusLoading, setDbStatusLoading] = useState(true);

  // Dark/Light Mode state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') !== 'light';
  });

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('theme', next ? 'dark' : 'light');
      return next;
    });
  };

  // Administrative check and copy/inspect restriction state controllers
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('isAdmin') === 'true';
  });
  const [restrictionNotice, setRestrictionNotice] = useState(null);
  const noticeTimeoutRef = useRef(null);

  // Track the restriction notice toast duration helper
  const triggerNotice = (msg, type = 'error') => {
    if (noticeTimeoutRef.current) {
      clearTimeout(noticeTimeoutRef.current);
    }
    setRestrictionNotice({ message: msg, type });
    noticeTimeoutRef.current = setTimeout(() => {
      setRestrictionNotice(null);
      noticeTimeoutRef.current = null;
    }, 4000);
  };

  useEffect(() => {
    return () => {
      if (noticeTimeoutRef.current) {
        clearTimeout(noticeTimeoutRef.current);
      }
    };
  }, []);

  // Core Client Mode Protections (Bypassed if isAdmin === true)
  useEffect(() => {
    if (isAdmin) return;

    // A: Prevent Right-Click Context Menu
    const handleContextMenu = (e) => {
      e.preventDefault();
      triggerNotice('Right-click inspection is disabled.');
    };

    // B: Prevent keyboard inspect shortcuts and viewing source
    const handleKeyDown = (e) => {
      if (e.key === 'F12') {
        e.preventDefault();
        triggerNotice('F12 console access is restricted.');
        return false;
      }

      const ctrlOrCmd = e.ctrlKey || e.metaKey;
      const shift = e.shiftKey;
      const alt = e.altKey;

      if (ctrlOrCmd) {
        const key = e.key ? e.key.toLowerCase() : '';
        
        // Developer Tool hotkeys (Ctrl+Shift+I, J, C)
        if (shift && (key === 'i' || key === 'j' || key === 'c')) {
          e.preventDefault();
          triggerNotice('DevTools shortcuts are restricted.');
          return false;
        }

        // View page source (Ctrl+U)
        if (key === 'u') {
          e.preventDefault();
          triggerNotice('Viewing source code is restricted.');
          return false;
        }

        // Save page assets (Ctrl+S)
        if (key === 's') {
          e.preventDefault();
          triggerNotice('Saving page assets is restricted.');
          return false;
        }

        // macOS Developer shortcuts (Cmd+Option+I/J/U/C)
        if (alt && (key === 'i' || key === 'j' || key === 'u' || key === 'c')) {
          e.preventDefault();
          triggerNotice('DevTools shortcuts are restricted.');
          return false;
        }
      }
    };

    // C: Disable standard body text selection (Excluding input fields/textareas)
    const handleSelectStart = (e) => {
      const target = e.target;
      if (
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' || 
        target.isContentEditable || 
        target.closest('input') || 
        target.closest('textarea')
      ) {
        return;
      }
      e.preventDefault();
    };

    // D: Prevent general text copying commands (Excluding form entry contexts)
    const handleCopy = (e) => {
      const target = e.target;
      if (
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' || 
        target.isContentEditable || 
        target.closest('input') || 
        target.closest('textarea')
      ) {
        return;
      }
      e.preventDefault();
      triggerNotice('Content copying is disabled on this protocol.');
    };

    // E: Continuous evaluation loop to trigger debugger breaks if inspect console gets bypassed
    const debugLoop = setInterval(() => {
      try {
        (function() {
          const dummy = new Function('debugger');
          dummy();
        })();
      } catch (err) {}
    }, 450);

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('selectstart', handleSelectStart);
    window.addEventListener('copy', handleCopy);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('selectstart', handleSelectStart);
      window.removeEventListener('copy', handleCopy);
      clearInterval(debugLoop);
    };
  }, [isAdmin]);

  // Load and cache projects state from database
  useEffect(() => {
    async function loadData() {
      const data = await fetchProjects();
      setProjects(data);

      // Check database status
      const status = await getDbStatus();
      setDbStatus(status);
      setDbStatusLoading(false);
    }
    loadData();
  }, []);

  // Save changes to both database and cache
  const saveProjects = async (updatedList) => {
    setProjects(updatedList);
    await saveProjectsList(updatedList);
  };

  // Add project callback
  const handleAddProject = (newProj) => {
    const fresh = {
      ...newProj,
      id: `proj-${Date.now()}`,
      likes: Math.floor(Math.random() * 5) + 1,
      visitors: Math.floor(Math.random() * 20) + 5,
    };
    const updated = [fresh, ...projects];
    saveProjects(updated);
  };

  // Update project callback
  const handleUpdateProject = (updatedProj) => {
    const updated = projects.map((p) => (p.id === updatedProj.id ? updatedProj : p));
    saveProjects(updated);
  };

  // Delete project callback
  const handleDeleteProject = (id) => {
    const updated = projects.filter((p) => p.id !== id);
    saveProjects(updated);
  };

  // Like project callback (+1 animation trigger)
  const handleLikeProject = (id) => {
    const updated = projects.map((p) => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    });
    saveProjects(updated);
  };

  // Increment traffic count callback
  const handleIncrementVisitors = (id) => {
    const updated = projects.map((p) => {
      if (p.id === id) {
        return { ...p, visitors: p.visitors + 1 };
      }
      return p;
    });
    saveProjects(updated);
  };

  // Re-check DB connection status
  const refreshDbStatus = async () => {
    setDbStatusLoading(true);
    const status = await getDbStatus();
    setDbStatus(status);
    setDbStatusLoading(false);
  };

  // Track scroll active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'services', 'testimonials', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll helper
  const handleScrollTo = (sectionId) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'services', label: 'Services' },
    { id: 'testimonials', label: 'Clients' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <div className={`relative min-h-screen bg-[#050816] text-white selection:bg-cyan-500 selection:text-black ${isAdmin ? '' : 'select-none'} ${isDarkMode ? '' : 'light-mode'}`}>
      
      {/* 1. Full Screen Interactive Background Canvas */}
      <CanvasBackground />

      {/* 2. Glassmorphic Navigation Header bar */}
      <header className="fixed top-0 inset-x-0 h-16 border-b border-white/5 bg-[#050816]/75 backdrop-blur-md z-40 flex items-center justify-between px-6 md:px-12 transition-all">
        
        {/* Logo label with luxury cyber glows */}
        <div 
          onClick={() => handleScrollTo('hero')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <span className="p-1.5 rounded bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-mono font-black text-sm tracking-tighter transition-transform group-hover:rotate-6">
            KC
          </span>
          <span className="font-sans font-extrabold text-base tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent group-hover:text-[#00F5FF] transition-colors">
            Kishan Chaurasiya
          </span>
        </div>

        {/* Database Status Indicator Bar */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/[0.02] text-[10px] font-mono">
          <span className={`w-2 h-2 rounded-full ${dbStatus.status === 'connected' ? 'bg-[#14F195] animate-pulse' : 'bg-amber-400'}`} />
          <span className="text-gray-400">DATABASE:</span>
          <span className={`font-bold uppercase ${dbStatus.status === 'connected' ? 'text-[#14F195]' : 'text-amber-300'}`}>
            {dbStatus.status === 'connected' ? 'MongoDB Active' : 'Local Storage Cache'}
          </span>
        </div>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-mono">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScrollTo(item.id)}
              className={`hover:text-[#00F5FF] transition-colors uppercase tracking-wider cursor-pointer font-bold relative py-1 ${
                activeSection === item.id ? 'text-[#00F5FF]' : 'text-gray-400'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#00F5FF] rounded-full shadow-md shadow-[#00F5FF]/50" />
              )}
            </button>
          ))}
        </nav>

        {/* Floating actions (Admin / CV shortcuts) */}
        <div className="hidden lg:flex items-center gap-4 text-xs">
          {/* Light/Dark Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-white/5 bg-white/[0.02] text-gray-400 hover:text-[#00F5FF] hover:border-[#00F5FF]/20 transition-all cursor-pointer flex items-center justify-center h-9 w-9"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-4.5 h-4.5 text-yellow-400 animate-spin-slow" /> : <Moon className="w-4.5 h-4.5 text-indigo-500" />}
          </button>

          <button
            onClick={() => setIsAdminOpen(true)}
            className="px-3 py-1.5 rounded-xl border border-[#00F5FF]/20 bg-[#00F5FF]/10 text-[#00F5FF] font-mono hover:bg-[#00F5FF] hover:text-black hover:border-[#00F5FF] transition-all cursor-pointer flex items-center gap-1.5 font-bold"
            title="Launch Admin CMS"
          >
            <Database className="w-3.5 h-3.5" />
            <span>Admin Portal</span>
          </button>
        </div>

        {/* Mobile Actions with Theme toggle & Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          {/* Mobile Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-[#00F5FF] transition-colors cursor-pointer"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-4.5 h-4.5 text-yellow-400" /> : <Moon className="w-4.5 h-4.5 text-indigo-400" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </header>

      {/* 3. Mobile Navigation Drawer Slide Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-[#050816]/95 backdrop-blur-lg z-30 lg:hidden flex flex-col justify-center items-center gap-6">
          
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-4 right-4 p-2 text-gray-500 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="flex flex-col gap-6 text-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`text-lg font-mono uppercase tracking-widest cursor-pointer ${
                  activeSection === item.id ? 'text-[#00F5FF] font-extrabold' : 'text-gray-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-8 border-t border-white/5 w-48 text-center flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsAdminOpen(true);
              }}
              className="py-2 rounded bg-[#00F5FF] text-[#050816] font-mono text-xs font-bold transition-all flex items-center justify-center gap-1.5"
            >
              <Database className="w-4 h-4" />
              <span>Admin Console</span>
            </button>
          </div>
        </div>
      )}

      {/* 4. Core Page Layout Blocks */}
      <main className="relative z-10">
        
        {/* Sections list */}
        <Hero 
          onNavigate={handleScrollTo} 
          openAdmin={() => setIsAdminOpen(true)} 
          dbStatus={dbStatus} 
          onGetCv={() => setIsCvOpen(true)} 
        />
        
        <About />
        
        <Skills />
        
        <Projects
          projects={projects}
          onLikeProject={handleLikeProject}
          onIncrementVisitors={handleIncrementVisitors}
          openAdmin={() => setIsAdminOpen(true)}
        />
        
        <Experience />
        
        <Services />
        
        <Testimonials isAdmin={isAdmin} />
        
        <Contact />

      </main>

      {/* 5. Portal Overlay layer: Admin Dashboard */}
      {isAdminOpen && (
        <AdminPanel
          projects={projects}
          onAddProject={handleAddProject}
          onUpdateProject={handleUpdateProject}
          onDeleteProject={handleDeleteProject}
          dbStatus={dbStatus}
          onRefreshDbStatus={refreshDbStatus}
          onClose={() => setIsAdminOpen(false)}
          isAdmin={isAdmin}
          onShowNotice={triggerNotice}
          onLoginSuccess={() => {
            setIsAdmin(true);
            localStorage.setItem('isAdmin', 'true');
            triggerNotice('Administrator authenticated. Security protocol suspended.', 'success');
          }}
          onLogout={() => {
            setIsAdmin(false);
            localStorage.removeItem('isAdmin');
            triggerNotice('Logged out. Client protections restored.', 'success');
          }}
        />
      )}

      {/* CV / Resume Preview Modal */}
      <CVPreviewModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />

      {/* 6. Dynamic Cybernetic Security Notice Toast */}
      {restrictionNotice && (() => {
        const isSuccess = restrictionNotice.type === 'success';
        const msg = restrictionNotice.message;
        return (
          <div 
            id="security-toast"
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-[9999] p-4 rounded-xl border ${
              isSuccess ? 'border-emerald-500/30 shadow-emerald-500/10' : 'border-red-500/30 shadow-red-500/10'
            } bg-black/95 text-white shadow-2xl flex items-center gap-3 animate-pulse backdrop-blur-md max-w-sm text-left whitespace-nowrap`}
          >
            <span className={`p-1.5 rounded-lg ${isSuccess ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'} shrink-0`}>
              {isSuccess ? (
                <CheckCircle className="w-4 h-4 animate-bounce" />
              ) : (
                <ShieldAlert className="w-4 h-4 animate-bounce" />
              )}
            </span>
            <div className="font-mono text-xs">
              <p className={`font-bold tracking-widest text-[10px] ${isSuccess ? 'text-emerald-400' : 'text-red-400'}`}>
                {isSuccess ? 'SUCCESS PORTAL' : 'PROTOCOL SHIELD'}
              </p>
              <p className="text-gray-300 mt-0.5">{msg}</p>
            </div>
          </div>
        );
      })()}

      {/* 7. Floating Admin Test Mode Toggle (Extremely useful for Owner validation) */}
      {isAdmin && (
        <div className="fixed bottom-6 left-6 z-[9998] flex items-center gap-2">
          <button
            onClick={() => {
              setIsAdmin(false);
              localStorage.removeItem('isAdmin');
              triggerNotice('Switched to Client mode. Content copy & inspection are now blocked.');
            }}
            className="px-3 py-1.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 font-mono text-[9px] tracking-wider transition-all flex items-center gap-1.5 shadow-lg shadow-purple-500/5 cursor-pointer font-bold"
            title="Temporarily switch to Client Mode to verify security filters"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />
            <span>DEV MODE ACTIVE (CLICK TO TEST CLIENT MODE)</span>
          </button>
        </div>
      )}

    </div>
  );
}
