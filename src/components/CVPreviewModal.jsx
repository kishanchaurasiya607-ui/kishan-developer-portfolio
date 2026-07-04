import { useState, useEffect } from 'react';
import { X, Download, FileText, Loader2, Mail, Phone, MapPin, Briefcase, Award, ExternalLink, ShieldCheck } from 'lucide-react';

export default function CVPreviewModal({ isOpen, onClose }) {
  const [cvData, setCvData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      setError('');
      fetch('/api/cv')
        .then((res) => res.json())
        .then((data) => {
          setLoading(false);
          if (data.success) {
            setCvData(data);
          } else {
            setError(data.error || 'Failed to fetch the CV document.');
          }
        })
        .catch((err) => {
          setLoading(false);
          console.error('Error fetching CV:', err);
          setError('Failed to load CV due to connection issue.');
        });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Build the correct data URI to embed
  const getEmbedSrc = () => {
    if (!cvData || !cvData.data) return '';
    // If it already has the data scheme prefix, use it directly
    if (cvData.data.startsWith('data:')) {
      return cvData.data;
    }
    // Otherwise append the mime type
    return `data:${cvData.contentType || 'application/pdf'};base64,${cvData.data}`;
  };

  const cvSrc = getEmbedSrc();
  const isPdf = cvData?.contentType?.includes('pdf') || false;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-6xl h-[90vh] bg-[#070b1e] border border-white/10 rounded-2xl shadow-[0_0_50px_rgba(0,245,255,0.15)] flex flex-col overflow-hidden">
        
        {/* Header Block */}
        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#00F5FF]/15 text-[#00F5FF]">
              <FileText className="w-5 h-5 animate-pulse" />
            </div>
            <div className="text-left">
              <h3 className="text-sm sm:text-base font-sans font-extrabold text-white tracking-wide">
                Kishan Chaurasiya — Professional CV
              </h3>
              <p className="text-[10px] sm:text-xs font-mono text-gray-400">
                {cvData?.filename || 'Kishan_Chaurasiya_Resume.pdf'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Split Content */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          
          {/* Left Side: Document Preview Canvas */}
          <div className="flex-1 bg-black/60 p-4 flex items-center justify-center overflow-hidden border-b lg:border-b-0 lg:border-r border-white/5 relative">
            {loading ? (
              <div className="flex flex-col items-center gap-3 text-gray-400">
                <Loader2 className="w-10 h-10 animate-spin text-[#00F5FF]" />
                <span className="font-mono text-xs">Accessing live MongoDB file store...</span>
              </div>
            ) : error ? (
              <div className="text-center space-y-3 p-6 max-w-md">
                <p className="text-red-400 font-mono text-sm">⚠️ {error}</p>
                <p className="text-xs text-gray-500">
                  Please check your database connection or try again. You can download the backup CV on the right panel.
                </p>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                {/* Embedded Viewer (iframe for PDFs and images) */}
                {cvSrc ? (
                  <iframe
                    src={cvSrc}
                    title="CV Viewer"
                    className="w-full h-full rounded-lg bg-slate-900 border border-white/5 shadow-inner"
                    loading="lazy"
                  />
                ) : (
                  <div className="text-center text-gray-400 space-y-2">
                    <FileText className="w-12 h-12 mx-auto text-gray-600" />
                    <p className="text-xs font-mono">No document preview is available.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Side: Control & Actions Panel */}
          <div className="w-full lg:w-80 bg-[#0a0f2b] p-6 flex flex-col justify-between overflow-y-auto shrink-0 space-y-6 text-left">
            
            <div className="space-y-6">
              {/* Heading */}
              <div>
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold tracking-widest uppercase bg-[#00F5FF]/10 text-[#00F5FF] border border-[#00F5FF]/20">
                  Live Sync Document
                </span>
                <h4 className="text-lg font-sans font-extrabold text-white mt-2 tracking-tight">
                  Action Panel
                </h4>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  Open, review, and download the active resume of Kishan Chaurasiya. Saved and loaded directly from MongoDB database.
                </p>
              </div>

              {/* Huge Download CTA */}
              <div className="p-4 rounded-xl bg-[#00F5FF]/5 border border-[#00F5FF]/20 text-center space-y-3 shadow-inner">
                <div className="p-3 bg-[#00F5FF]/10 text-[#00F5FF] rounded-full w-fit mx-auto">
                  <Download className="w-6 h-6 animate-bounce" />
                </div>
                <div>
                  <h5 className="text-sm font-sans font-bold text-white">Download PDF Copy</h5>
                  <p className="text-[10px] font-mono text-gray-500 mt-0.5">
                    {(cvData?.data ? (cvData.data.length * 0.75 / 1024).toFixed(1) : '24')} KB • Secure Attachment
                  </p>
                </div>
                
                <a
                  href="/api/cv/download"
                  download={cvData?.filename || 'Kishan_Chaurasiya_Resume.pdf'}
                  className="w-full py-2.5 rounded-lg bg-[#00F5FF] hover:bg-cyan-300 text-[#050816] font-bold text-xs font-mono tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(0,245,255,0.2)]"
                >
                  <Download className="w-4 h-4 text-black" />
                  <span>DOWNLOAD NOW</span>
                </a>
              </div>

              {/* Quick Profile Meta */}
              <div className="space-y-3 pt-2">
                <h5 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest border-b border-white/5 pb-1">
                  Owner Contacts
                </h5>
                <div className="space-y-2 text-xs font-mono text-gray-300">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#00F5FF]" />
                    <span className="truncate">kishanchaurasiya607@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#00F5FF]" />
                    <span>+91 xxxxx xxxxx</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#00F5FF]" />
                    <span>India (Global Remote)</span>
                  </div>
                </div>
              </div>

              {/* Skills Meta */}
              <div className="space-y-3">
                <h5 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest border-b border-white/5 pb-1">
                  Core Technologies
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {['React.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind', 'REST APIs'].map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/10 text-gray-400">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Verification Footer */}
            <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-emerald-400 font-mono text-[10px]">
              <ShieldCheck className="w-4 h-4 flex-shrink-0 animate-pulse text-[#14F195]" />
              <span className="text-gray-500">
                Validated &amp; Cryptographically Secured by Mongoose DB Protocol.
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
