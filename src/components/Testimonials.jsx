/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { TESTIMONIALS as STATIC_TESTIMONIALS } from '../data/projects.js';
import { 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Quote, 
  Plus, 
  X, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  Sparkles, 
  Trash2, 
  Upload, 
  Image as ImageIcon 
} from 'lucide-react';

const AVATAR_PRESETS = [
  { name: 'Tech Female', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
  { name: 'Tech Male', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
  { name: 'Executive Female', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80' },
  { name: 'Developer Male', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
  { name: 'Creative Female', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' },
];

export default function Testimonials({ isAdmin }) {
  const [testimonials, setTestimonials] = useState(STATIC_TESTIMONIALS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const autoPlayRef = useRef(null);

  // Form states
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATAR_PRESETS[0].url);
  const [customAvatarBase64, setCustomAvatarBase64] = useState('');
  const [customAvatarName, setCustomAvatarName] = useState('');
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(5);
  
  // Submit states
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Delete status tracking to avoid blocking window.confirm in iframe
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchTestimonials = () => {
    fetch('/api/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setTestimonials(data);
        }
      })
      .catch((err) => {
        console.warn('Failed to load live testimonials, using default cache:', err);
      });
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleNext = () => {
    setTestimonials((currentList) => {
      if (currentList.length === 0) return currentList;
      setActiveIndex((prev) => (prev + 1) % currentList.length);
      return currentList;
    });
  };

  const handlePrev = () => {
    setTestimonials((currentList) => {
      if (currentList.length === 0) return currentList;
      setActiveIndex((prev) => (prev - 1 + currentList.length) % currentList.length);
      return currentList;
    });
  };

  autoPlayRef.current = handleNext;

  useEffect(() => {
    const timer = setInterval(() => {
      if (autoPlayRef.current) autoPlayRef.current();
    }, 8000); // Shift every 8s

    return () => clearInterval(timer);
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    // Check if file is image
    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please upload a valid image file.');
      return;
    }

    // Limit to 4MB for safe transport
    if (file.size > 4 * 1024 * 1024) {
      setErrorMessage('Image size must be less than 4MB.');
      return;
    }

    setCustomAvatarName(file.name);
    setErrorMessage('');

    const reader = new FileReader();
    reader.onloadend = () => {
      setCustomAvatarBase64(reader.result);
    };
    reader.onerror = () => {
      setErrorMessage('Failed to read image file.');
    };
    reader.readAsDataURL(file);
  };

  const clearCustomImage = () => {
    setCustomAvatarBase64('');
    setCustomAvatarName('');
  };

  const handleDeleteTestimonial = (id) => {
    if (!id) return;
    setDeleting(true);

    fetch(`/api/testimonials/${id}`, {
      method: 'DELETE',
    })
      .then((res) => res.json())
      .then((data) => {
        setDeleting(false);
        setDeleteTargetId(null);
        if (data.success) {
          fetchTestimonials();
          setActiveIndex(0); // Reset to first
        } else {
          setErrorMessage(data.error || 'Failed to delete review');
        }
      })
      .catch((err) => {
        console.error('Error deleting testimonial:', err);
        setDeleting(false);
        setDeleteTargetId(null);
      });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !role.trim() || !company.trim() || !feedback.trim()) {
      setErrorMessage('Please fill in all fields.');
      return;
    }

    setSubmitting(true);
    setErrorMessage('');

    // Use custom uploaded image base64 if available, otherwise fallback to selected preset avatar
    const finalAvatar = customAvatarBase64 || selectedAvatar;

    const payload = {
      name,
      role,
      company,
      avatar: finalAvatar,
      feedback,
      rating
    };

    fetch('/api/testimonials', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then((res) => res.json())
      .then((data) => {
        setSubmitting(false);
        if (data.success) {
          setSubmitSuccess(true);
          fetchTestimonials();
          setActiveIndex(0); // View the newest testimonial first

          // Clear form fields
          setName('');
          setRole('');
          setCompany('');
          setFeedback('');
          setRating(5);
          setCustomAvatarBase64('');
          setCustomAvatarName('');
          
          setTimeout(() => {
            setSubmitSuccess(false);
            setIsModalOpen(false);
          }, 3000);
        } else {
          setErrorMessage(data.error || 'Failed to submit review.');
        }
      })
      .catch((err) => {
        console.error('Error submitting testimonial:', err);
        setSubmitting(false);
        setErrorMessage('Server connection error. Please try again.');
      });
  };

  const currentTestimonial = testimonials[activeIndex] || STATIC_TESTIMONIALS[0];

  return (
    <section id="testimonials" className="py-24 px-4 md:px-8 relative z-10 border-t border-white/5 bg-[#050816]">
      <div className="w-full max-w-4xl mx-auto space-y-16 text-center">
        
        {/* Section Header */}
        <div className="space-y-4">
          <p className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">
            // Client Endorsements
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-white">
              Trusted by Builders Globally
            </h2>
            <button
              onClick={() => {
                setIsModalOpen(true);
                setSubmitSuccess(false);
                setErrorMessage('');
              }}
              className="px-4 py-2 rounded-xl text-xs font-mono font-bold text-black bg-gradient-to-r from-[#00F5FF] to-[#9d4edd] hover:opacity-90 active:scale-95 transition-all flex items-center gap-1.5 shadow-lg shadow-cyan-500/20 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              ADD YOUR REVIEW
            </button>
          </div>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto rounded-full" />
        </div>

        {/* Carousel Frame */}
        <div className="relative p-6 sm:p-10 rounded-2xl bg-white/[0.02] border border-white/5 shadow-2xl overflow-hidden flex flex-col justify-center min-h-[320px]">
          
          {/* Absolute Background quotes watermarks */}
          <Quote className="absolute right-6 top-6 w-24 h-24 text-white/[0.01] pointer-events-none" />

          {/* Active Testimonial Card */}
          {currentTestimonial && (
            <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
              
              {/* Star ratings */}
              <div className="flex justify-center gap-1">
                {[...Array(currentTestimonial.rating || 5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Narrative text block */}
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-sans italic">
                "{currentTestimonial.feedback}"
              </p>

              {/* Author Avatar + Meta */}
              <div className="flex items-center justify-center gap-4 pt-4">
                <img
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#00F5FF]/30"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <h4 className="text-sm sm:text-base font-sans font-extrabold text-white">
                    {currentTestimonial.name}
                  </h4>
                  <p className="text-xs font-mono text-[#00F5FF]">
                    {currentTestimonial.role}, {currentTestimonial.company}
                  </p>
                </div>
              </div>

              {/* Admin Deletion Controls */}
              {isAdmin && currentTestimonial && currentTestimonial._id && (
                <div className="pt-4 flex flex-col items-center justify-center gap-2">
                  {deleteTargetId === currentTestimonial._id ? (
                    <div className="p-3.5 rounded-xl border border-red-500/30 bg-red-500/10 text-center space-y-3 max-w-sm animate-pulse">
                      <p className="text-xs font-mono text-red-300">Are you sure you want to permanently delete this client review?</p>
                      <div className="flex justify-center gap-2 text-[10px] font-mono">
                        <button
                          disabled={deleting}
                          onClick={() => handleDeleteTestimonial(currentTestimonial._id)}
                          className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white font-bold rounded cursor-pointer disabled:opacity-50"
                        >
                          {deleting ? 'DELETING...' : 'YES, DELETE'}
                        </button>
                        <button
                          disabled={deleting}
                          onClick={() => setDeleteTargetId(null)}
                          className="px-3 py-1 bg-white/10 hover:bg-white/20 text-gray-300 rounded cursor-pointer"
                        >
                          CANCEL
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeleteTargetId(currentTestimonial._id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-red-400 border border-red-500/20 bg-red-500/5 hover:bg-red-500/20 hover:text-red-300 transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      DELETE THIS REVIEW (ADMIN)
                    </button>
                  )}
                </div>
              )}

            </div>
          )}

          {/* Indicator Dot Markers */}
          <div className="flex items-center justify-center gap-2 pt-8 z-10">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx ? 'w-6 bg-cyan-400' : 'bg-gray-700 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          {/* Left / Right Chevron navigations */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

        </div>

      </div>

      {/* Write a Review Modal Pop-up */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
          <div className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-[#0b0f24] p-6 sm:p-8 shadow-2xl space-y-6 my-8">
            
            {/* Modal Header */}
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">Submit Review</span>
                </div>
                <h3 className="text-lg font-sans font-extrabold text-white flex items-center gap-2">
                  Add Your Client Endorsement <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitSuccess ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 animate-bounce" />
                <h4 className="text-lg font-sans font-bold text-white">Review Saved Successfully!</h4>
                <p className="text-xs font-mono text-gray-400 max-w-xs">
                  Your client feedback has been written directly into the MongoDB database. Look at the testimonial carousel to view it!
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="p-3 rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 text-xs font-mono">
                    ⚠️ {errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-gray-400">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full px-3 py-2 text-sm text-white rounded-xl bg-black/40 border border-white/10 focus:border-cyan-400 focus:outline-none placeholder:text-gray-600"
                    />
                  </div>

                  {/* Rating */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-gray-400">Star Rating *</label>
                    <div className="flex items-center gap-1.5 h-[38px]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setRating(star)}
                          className="text-yellow-400 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star className={`w-6 h-6 ${star <= rating ? 'fill-yellow-400' : 'text-gray-600'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Role */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-gray-400">Designation / Role *</label>
                    <input
                      type="text"
                      required
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Founder, CEO, VP"
                      className="w-full px-3 py-2 text-sm text-white rounded-xl bg-black/40 border border-white/10 focus:border-cyan-400 focus:outline-none placeholder:text-gray-600"
                    />
                  </div>

                  {/* Company */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-gray-400">Company Name *</label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Acme Tech Inc."
                      className="w-full px-3 py-2 text-sm text-white rounded-xl bg-black/40 border border-white/10 focus:border-cyan-400 focus:outline-none placeholder:text-gray-600"
                    />
                  </div>
                </div>

                {/* Avatar Image Selection (Custom file input + presets list) */}
                <div className="space-y-3 p-3 rounded-xl border border-white/5 bg-white/[0.01]">
                  <span className="text-[11px] font-mono text-cyan-300 font-bold uppercase tracking-wider block">
                    Profile Avatar Setup (Optional)
                  </span>

                  {/* Custom Photo Upload Input */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-gray-400 block">
                      Upload from Gallery (Optional)
                    </label>

                    {customAvatarBase64 ? (
                      <div className="flex items-center gap-3 p-2 rounded-lg bg-cyan-500/5 border border-cyan-500/20">
                        <img
                          src={customAvatarBase64}
                          alt="Custom Avatar Preview"
                          className="w-12 h-12 rounded-full object-cover border border-cyan-400"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] font-mono text-white truncate max-w-[180px]">
                            {customAvatarName || 'custom-image.png'}
                          </p>
                          <p className="text-[9px] font-mono text-emerald-400">Ready to save</p>
                        </div>
                        <button
                          type="button"
                          onClick={clearCustomImage}
                          className="px-2 py-1 rounded bg-red-500/10 text-red-400 hover:bg-red-500/25 text-[10px] font-mono transition-colors cursor-pointer"
                        >
                          REMOVE
                        </button>
                      </div>
                    ) : (
                      <div className="relative group border border-dashed border-white/20 hover:border-cyan-500/40 rounded-xl p-3 flex flex-col items-center justify-center transition-all bg-black/20 cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <Upload className="w-5 h-5 text-gray-500 group-hover:text-cyan-400 transition-colors mb-1" />
                        <span className="text-[10px] font-mono text-gray-400 group-hover:text-white transition-colors">
                          Choose Photo file or Drag here
                        </span>
                        <span className="text-[8px] font-mono text-gray-600 mt-0.5">
                          Accepts PNG, JPG, WEBP (Max 4MB)
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Divider line */}
                  {!customAvatarBase64 && (
                    <>
                      <div className="flex items-center my-2 gap-2">
                        <div className="flex-1 h-[1px] bg-white/5" />
                        <span className="text-[9px] font-mono text-gray-600">OR SELECT PRESET</span>
                        <div className="flex-1 h-[1px] bg-white/5" />
                      </div>

                      {/* Fallback presets selector */}
                      <div className="space-y-1.5">
                        <div className="flex gap-3 overflow-x-auto pb-1">
                          {AVATAR_PRESETS.map((preset, idx) => (
                            <button
                              type="button"
                              key={idx}
                              onClick={() => setSelectedAvatar(preset.url)}
                              className={`relative rounded-full p-0.5 border-2 transition-all cursor-pointer ${
                                selectedAvatar === preset.url ? 'border-cyan-400 scale-105' : 'border-transparent hover:border-white/20'
                              }`}
                            >
                              <img
                                src={preset.url}
                                alt={preset.name}
                                className="w-9 h-9 rounded-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Feedback */}
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-gray-400">Your Experience / Feedback *</label>
                  <textarea
                    required
                    rows={4}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Describe your collaboration with Kishan. How was the execution speed, code quality, or dashboard responsiveness?"
                    className="w-full px-3 py-2 text-sm text-white rounded-xl bg-black/40 border border-white/10 focus:border-cyan-400 focus:outline-none placeholder:text-gray-600 resize-none animate-none"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 rounded-xl font-mono font-bold text-xs text-black bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-90 active:scale-98 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/15 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <span>TRANSMITTING ENCRYPTED REVIEW...</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>DISPATCH CLIENT ENDORSEMENT</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
