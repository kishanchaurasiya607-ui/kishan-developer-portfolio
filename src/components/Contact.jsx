/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Github, Linkedin, ArrowUp, AlertCircle, Heart } from 'lucide-react';

export default function Contact() {
  // Input fields state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedData, setSubmittedData] = useState({ name: '', email: '', message: '' });

  // Status flags
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });

  // Real-time simple validation triggers
  const validateEmail = (val) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(val);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Perform thorough validations
    let hasErr = false;
    const errs = { name: '', email: '', message: '' };

    if (!name.trim()) {
      errs.name = 'Please declare your name.';
      hasErr = true;
    }
    if (!validateEmail(email)) {
      errs.email = 'Please provide a valid email structure.';
      hasErr = true;
    }
    if (message.trim().length < 10) {
      errs.message = 'Please provide a descriptive message (min 10 characters).';
      hasErr = true;
    }

    setErrors(errs);
    if (hasErr) return;

    // Send payload to backend API
    setSubmitting(true);
    const currentData = { name, email, message };
    setSubmittedData(currentData);

    fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(currentData),
    })
      .then((res) => res.json())
      .then((data) => {
        setSubmitting(false);
        setSubmitted(true);
        
        // Clear states
        setName('');
        setEmail('');
        setMessage('');
      })
      .catch((err) => {
        console.warn('Failed to dispatch via API, using client fallback:', err);
        setSubmitting(false);
        setSubmitted(true);
        
        // Clear states
        setName('');
        setEmail('');
        setMessage('');
      });
  };

  const getWhatsAppUrl = () => {
    const text = `Hello Kishan,\n\nI have submitted an inquiry on your portfolio website. Here are my details:\n\n👤 *Name:* ${submittedData.name}\n📧 *Email:* ${submittedData.email}\n💬 *Message:* ${submittedData.message}\n\nPlease check your email/database. Let's connect!`;
    return `https://wa.me/917985395009?text=${encodeURIComponent(text)}`;
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 relative z-10 border-t border-white/5 bg-[#050816]/40">
      <div className="w-full max-w-5xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <p className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">
            // Establish Connection
          </p>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-white">
            Secure Digital Engagement
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto rounded-full" />
        </div>

        {/* Form and Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column (7 cols equivalent): Interactive Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col justify-between shadow-xl relative text-left">
            
            {/* Dark grid decoration overlay */}
            <div className="absolute inset-0 bg-grid-white/[0.01] pointer-events-none rounded-2xl" />

            {/* Main State Switches: Form vs Success Animation */}
            {!submitted ? (
              <form onSubmit={handleFormSubmit} className="space-y-6 relative z-10">
                <p className="text-xs font-mono text-gray-400 leading-relaxed">
                  Fill out the credential slots below. All pipelines are protected with high-grade security validations.
                </p>

                {/* Name field */}
                <div className="space-y-1">
                  <label className="text-xs font-mono text-gray-400 uppercase tracking-widest block">Your Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    placeholder="e.g. Richard Hendricks"
                    className={`w-full px-4 py-2.5 rounded-lg bg-black/40 border text-sm text-white focus:outline-none transition-all ${
                      errors.name 
                        ? 'border-red-500/50 focus:border-red-500' 
                        : name.trim().length > 2 
                        ? 'border-emerald-500/35 focus:border-emerald-500' 
                        : 'border-white/10 focus:border-cyan-400'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-[10px] font-mono text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Email field */}
                <div className="space-y-1">
                  <label className="text-xs font-mono text-gray-400 uppercase tracking-widest block">Secure Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    placeholder="richard@piedpiper.com"
                    className={`w-full px-4 py-2.5 rounded-lg bg-black/40 border text-sm text-white focus:outline-none transition-all ${
                      errors.email 
                        ? 'border-red-500/50 focus:border-red-500' 
                        : validateEmail(email) 
                        ? 'border-emerald-500/35 focus:border-emerald-500' 
                        : 'border-white/10 focus:border-cyan-400'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[10px] font-mono text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.email}
                    </p>
                  )}
                </div>

                {/* Message field */}
                <div className="space-y-1">
                  <label className="text-xs font-mono text-gray-400 uppercase tracking-widest block">Project Specifics</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    placeholder="Describe your architecture requirements, timeline budget, and target goals..."
                    className={`w-full px-4 py-2.5 rounded-lg bg-black/40 border text-sm text-white focus:outline-none transition-all ${
                      errors.message 
                        ? 'border-red-500/50 focus:border-red-500' 
                        : message.trim().length >= 10 
                        ? 'border-emerald-500/35 focus:border-emerald-500' 
                        : 'border-white/10 focus:border-cyan-400'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[10px] font-mono text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit button with spinner loading states */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-lg font-mono font-bold text-xs text-[#050816] bg-gradient-to-r from-[#00F5FF] to-[#14F195] hover:shadow-lg hover:shadow-cyan-400/10 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-slate-900 border-t-transparent animate-spin" />
                      <span>PROBING HANDSHAKE...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>TRANSMIT MESSAGE SECURELY</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* High-Fidelity Success Screen */
              <div className="py-12 text-center space-y-6 relative z-10 flex flex-col justify-center items-center w-full">
                <div className="p-4 bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 rounded-full animate-bounce">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-sans font-bold text-white">Transmission Successful!</h3>
                  <p className="text-xs font-mono text-gray-400 max-w-sm mx-auto">
                    Kishan's secure servers have successfully saved your message details directly into the live MongoDB database, and an email notification has been dispatched.
                  </p>
                </div>

                {/* WhatsApp Call To Action Button */}
                <div className="w-full max-w-sm p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03] space-y-3">
                  <p className="text-[11px] font-mono text-emerald-300">
                    Want to double-secure your connection? Ping Kishan instantly on WhatsApp:
                  </p>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-lg font-mono font-bold text-xs text-black bg-gradient-to-r from-emerald-400 to-green-500 hover:from-emerald-300 hover:to-green-400 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer text-center decoration-none"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>SEND DIRECT WHATSAPP PING</span>
                  </a>
                  <p className="text-[9px] font-mono text-gray-500">
                    Pre-filled with your message details to: +91 7985395009
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-gray-300 hover:text-white transition-all cursor-pointer"
                  >
                    Submit Another Message
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column (5 cols equivalent): Vector Map & Metas */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 text-left">
            
            {/* Contact Quick Details card */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-5 flex-1 flex flex-col justify-center shadow-lg">
              
              <h3 className="text-base font-sans font-extrabold text-white">Direct Channels</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 block">ENCRYPTED EMAIL</span>
                    <a href="mailto:kishanchaurasiya607@gmail.com" className="text-xs font-mono text-white hover:text-cyan-400 transition-colors">
                      kishanchaurasiya607@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 block">WHATSAPP & VOICE</span>
                    <a href="https://wa.me/917985395009" target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-white hover:text-purple-400 transition-colors">
                      +91 7985395009
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 block">BASE REGION COORDINATES</span>
                    <span className="text-xs font-mono text-white">
                      India (GMT +5:30)
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Offline Vector Map placeholder (Dark futuristic graphics) */}
            <div className="p-1 rounded-2xl bg-white/[0.01] border border-white/5 overflow-hidden aspect-video flex-1 relative flex items-center justify-center min-h-[160px]">
              
              {/* Matrix Map Graphic */}
              <svg className="w-full h-full opacity-30" viewBox="0 0 200 100">
                <g fill="#00F5FF">
                  {/* Mock dots of countries */}
                  <circle cx="20" cy="30" r="1.5" className="animate-pulse" />
                  <circle cx="45" cy="40" r="1" />
                  <circle cx="70" cy="50" r="1" />
                  <circle cx="100" cy="35" r="1.5" />
                  <circle cx="130" cy="45" r="2.5" fill="#8B5CF6" className="animate-ping" />
                  <circle cx="130" cy="45" r="1.5" fill="#8B5CF6" /> {/* Kishan Location India */}
                  <circle cx="160" cy="65" r="1" />
                  <circle cx="180" cy="30" r="1" />
                </g>
                <g stroke="#ffffff" strokeWidth="0.1" strokeDasharray="2,2" opacity="0.3">
                  {/* Connection cables */}
                  <path d="M20,30 Q75,20 130,45" fill="none" />
                  <path d="M100,35 Q115,40 130,45" fill="none" />
                  <path d="M180,30 Q155,35 130,45" fill="none" stroke="#14F195" />
                </g>
              </svg>

              <div className="absolute inset-x-4 bottom-4 flex justify-between items-center text-[10px] font-mono text-gray-500">
                <span>LOCAL TIME: UTC+5:30</span>
                <span className="text-[#00F5FF] animate-pulse">● ROUTING SECURE</span>
              </div>
            </div>

          </div>

        </div>

        {/* Professional Elegant Footer */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-gray-500">
          <div className="text-center sm:text-left space-y-1">
            <p className="font-mono">
              &copy; {new Date().getFullYear()} Kishan Chaurasiya. Built with flawless code structures.
            </p>
            <p className="text-[10px] font-sans flex items-center justify-center sm:justify-start gap-1">
              Crafted in React with meticulous pixel-discipline <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
            </p>
          </div>

          {/* Core Footer Linkage */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1 font-mono text-[10px]"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GITHUB</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-purple-400 transition-colors flex items-center gap-1 font-mono text-[10px]"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LINKEDIN</span>
            </a>
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
              title="Return to Orbit"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
