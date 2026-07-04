/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { getDbShiftLink, connectToDatabase } from '../db';
import { X, Save, Trash2, Plus, Edit2, Download, Copy, Check, PieChart, Info, Database, Link2, Wifi, WifiOff, RefreshCw, Lock, Mail, Key, Eye, EyeOff, ShieldAlert, Upload, Image, FileText, FileUp, Briefcase } from 'lucide-react';

export default function AdminPanel({
  projects,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  dbStatus,
  onRefreshDbStatus,
  onClose,
  isAdmin,
  onLoginSuccess,
  onLogout,
  onShowNotice = () => {},
}) {
  const [activeTab, setActiveTab] = useState('list');
  const [editingProject, setEditingProject] = useState(null);
  const [copied, setCopied] = useState(false);

  // CV / Resume States
  const [cvFileBase64, setCvFileBase64] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [cvFileType, setCvFileType] = useState('');
  const [cvLoading, setCvLoading] = useState(false);
  const [cvUploading, setCvUploading] = useState(false);
  const [cvError, setCvError] = useState('');
  const [cvSuccess, setCvSuccess] = useState('');
  const [cvInfo, setCvInfo] = useState(null);

  const fetchCvInfo = () => {
    setCvLoading(true);
    setCvError('');
    fetch('/api/cv')
      .then((res) => res.json())
      .then((data) => {
        setCvLoading(false);
        if (data.success) {
          setCvInfo(data);
        } else {
          setCvError(data.error || 'Failed to load CV information.');
        }
      })
      .catch((err) => {
        setCvLoading(false);
        console.error('Error fetching CV info:', err);
        setCvError('Could not connect to the server to fetch CV details.');
      });
  };

  useEffect(() => {
    if (activeTab === 'cv' && isAdmin) {
      fetchCvInfo();
    }
  }, [activeTab, isAdmin]);

  // Authentication states
  const [inputEmail, setInputEmail] = useState('');
  const [inputPassword, setInputPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Forgot password & security question states
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [securityAnswer, setSecurityAnswer] = useState('');
  const [securityError, setSecurityError] = useState('');
  const [isSecurityVerified, setIsSecurityVerified] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [changeSuccess, setChangeSuccess] = useState('');

  const [targetPassword, setTargetPassword] = useState(() => {
    return localStorage.getItem('adminPassword') || '5656';
  });

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError('');

    const targetEmail = 'kishanchaurasiya607@gmail.com';

    if (inputEmail.trim().toLowerCase() === targetEmail.toLowerCase() && inputPassword === targetPassword) {
      onLoginSuccess();
    } else {
      setAuthError('INVALID CREDENTIALS. ACCESS DENIED.');
    }
  };

  const handleVerifySecurityQuestion = (e) => {
    e.preventDefault();
    setSecurityError('');
    if (securityAnswer.trim().toLowerCase() === 'ilma') {
      setIsSecurityVerified(true);
    } else {
      setSecurityError('INCORRECT ANSWER. AUTHORIZATION DENIED.');
    }
  };

  const handleResetPasswordSubmit = (e) => {
    e.preventDefault();
    setSecurityError('');
    if (!newPassword) {
      setSecurityError('Please enter a new password.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setSecurityError('Passwords do not match.');
      return;
    }
    // Save new password
    localStorage.setItem('adminPassword', newPassword);
    setTargetPassword(newPassword);
    setChangeSuccess('Password successfully reset! You can now log in.');
    onShowNotice('Passcode reset successfully! You can now log in.', 'success');
    
    // Clean up forms after success
    setTimeout(() => {
      setIsForgotMode(false);
      setIsSecurityVerified(false);
      setSecurityAnswer('');
      setNewPassword('');
      setConfirmNewPassword('');
      setChangeSuccess('');
    }, 2000);
  };

  // Database Connection form state
  const [shiftLinkInput, setShiftLinkInput] = useState(getDbShiftLink() || '');
  const [isConnecting, setIsConnecting] = useState(false);
  const [connResult, setConnResult] = useState(null);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('MERN Stack Projects');
  const [description, setDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [technologies, setTechnologies] = useState('');
  const [image, setImage] = useState('');
  const [banner, setBanner] = useState('');
  const [imageMode, setImageMode] = useState('url'); // 'url' or 'gallery'
  const [githubLink, setGithubLink] = useState('');
  const [demoLink, setDemoLink] = useState('');
  const [date, setDate] = useState('2026-07-04');
  const [status, setStatus] = useState('Completed');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isTrending, setIsTrending] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const categoriesList = [
    'HTML Projects', 'CSS Projects', 'JavaScript Projects', 'Tailwind CSS Projects',
    'React Projects', 'Node.js Projects', 'Express.js Projects', 'MongoDB Projects',
    'MERN Stack Projects', 'Full Stack Applications', 'API Projects', 'Dashboard Projects',
    'E-commerce Projects', 'AI Projects', 'Clone Projects', 'Personal Projects',
    'Client Projects', 'Experimental Projects', 'Open Source Projects'
  ];

  const imagePresets = [
    { name: 'Dashboard Analytics', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80' },
    { name: 'SaaS Gateway', url: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80' },
    { name: 'Coding Matrix', url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80' },
    { name: 'Cyberpunk Server', url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80' },
    { name: 'Smart AI Nodes', url: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80' },
    { name: 'Mobile Layout', url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80' }
  ];

  const handleEditInit = (proj) => {
    setEditingProject(proj);
    setTitle(proj.title);
    setCategory(proj.category);
    setDescription(proj.description);
    setFullDescription(proj.fullDescription || '');
    setTechnologies(proj.technologies.join(', '));
    setImage(proj.image);
    setBanner(proj.banner);
    if (proj.image && proj.image.startsWith('data:image/')) {
      setImageMode('gallery');
    } else {
      setImageMode('url');
    }
    setGithubLink(proj.githubLink);
    setDemoLink(proj.demoLink);
    setDate(proj.date);
    setStatus(proj.status);
    setIsFeatured(proj.isFeatured);
    setIsTrending(proj.isTrending);
    setIsPremium(proj.isPremium);
    setActiveTab('add'); // switch to editor tab
  };

  const resetForm = () => {
    setEditingProject(null);
    setTitle('');
    setCategory('MERN Stack Projects');
    setDescription('');
    setFullDescription('');
    setTechnologies('');
    setImage('');
    setBanner('');
    setImageMode('url');
    setGithubLink('');
    setDemoLink('');
    setDate('2026-07-04');
    setStatus('Completed');
    setIsFeatured(false);
    setIsTrending(false);
    setIsPremium(false);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      onShowNotice('Error: Selected file must be an image', 'error');
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      onShowNotice('Error: Image size should be less than 4MB', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Data = event.target.result;
      setImage(base64Data);
      if (!banner || banner === image) {
        setBanner(base64Data);
      }
      onShowNotice('Image uploaded from gallery successfully!', 'success');
    };
    reader.onerror = () => {
      onShowNotice('Error reading file. Please try again.', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!title || !description || !image) {
      onShowNotice('Warning: Please fill out Title, Description, and Image URL.');
      return;
    }

    const tagsArray = technologies
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t !== '');

    const finalImage = image || imagePresets[0].url;
    const finalBanner = banner || finalImage;

    if (editingProject) {
      const updated = {
        ...editingProject,
        title,
        category,
        description,
        fullDescription,
        technologies: tagsArray,
        image: finalImage,
        banner: finalBanner,
        githubLink,
        demoLink,
        date,
        status,
        isFeatured,
        isTrending,
        isPremium,
      };
      onUpdateProject(updated);
      onShowNotice('Project updated successfully!', 'success');
    } else {
      const newProj = {
        title,
        category,
        description,
        fullDescription,
        technologies: tagsArray,
        image: finalImage,
        banner: finalBanner,
        githubLink,
        demoLink,
        date,
        status,
        isFeatured,
        isTrending,
        isPremium,
      };
      onAddProject(newProj);
      onShowNotice('Project added successfully!', 'success');
    }

    resetForm();
    setActiveTab('list');
  };

  const handleDbConnectSubmit = async (e) => {
    e.preventDefault();
    setIsConnecting(true);
    setConnResult(null);

    const result = await connectToDatabase(shiftLinkInput);
    setConnResult(result);
    setIsConnecting(false);
    onRefreshDbStatus(); // Notify main state
    if (result && result.success) {
      onShowNotice('Database connection established successfully!', 'success');
    } else {
      onShowNotice('Database connection failed. Please check connection string.', 'error');
    }
  };

  const handleCopyJSON = () => {
    const stringData = `export const INITIAL_PROJECTS = ${JSON.stringify(projects, null, 2)};`;
    navigator.clipboard.writeText(stringData);
    setCopied(true);
    onShowNotice('Portfolio database constant copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(projects, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'projects.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    onShowNotice('Exported projects database successfully as JSON file!', 'success');
  };

  // CMS Metrics Calculators
  const totalLikes = projects.reduce((sum, p) => sum + p.likes, 0);
  const totalVisitors = projects.reduce((sum, p) => sum + p.visitors, 0);
  const totalFeatured = projects.filter((p) => p.isFeatured).length;

  const getCategoryCount = (catName) => {
    return projects.filter((p) => p.category === catName).length;
  };

  if (!isAdmin) {
    return (
      <div className="fixed inset-0 bg-[#050816]/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md p-8 rounded-2xl bg-[#0a0e28]/95 border border-red-500/30 shadow-2xl shadow-red-500/10 text-center relative overflow-hidden flex flex-col gap-6">
          {/* Decorative scanner line */}
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-red-500 to-transparent animate-[pulse_2s_infinite]" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-col items-center gap-2">
            <span className="p-3 rounded-2xl bg-red-500/10 text-red-500 border border-red-500/20 shadow-inner">
              <ShieldAlert className="w-8 h-8 animate-pulse" />
            </span>
            <h3 className="text-xl font-sans font-bold text-white tracking-tight mt-2">
              {isForgotMode ? 'Protocol Passcode Reset' : 'Security Gate Authorization'}
            </h3>
            <p className="text-xs font-mono text-red-400">
              {isForgotMode ? 'SECURITY VERIFICATION REQUIRED' : 'RESTRICTED AREA • PROTOCOL ACCESS REQUIRED'}
            </p>
          </div>

          {isForgotMode ? (
            /* Forgot Password Flow */
            <div className="space-y-4 text-left">
              {securityError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-[11px] font-mono text-red-400 text-center animate-pulse">
                  ⚠️ {securityError}
                </div>
              )}
              {changeSuccess && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-400 text-center">
                  ✅ {changeSuccess}
                </div>
              )}

              {!isSecurityVerified ? (
                /* Step 1: Answer Security Question */
                <form onSubmit={handleVerifySecurityQuestion} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                      SECURITY CHALLENGE QUESTION
                    </label>
                    <p className="text-sm font-sans text-gray-300 font-semibold bg-white/5 p-3 rounded-xl border border-white/5">
                      What is your girlfriend's name?
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Your Answer</label>
                    <input
                      type="text"
                      required
                      placeholder="Answer here..."
                      value={securityAnswer}
                      onChange={(e) => setSecurityAnswer(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all font-mono"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsForgotMode(false);
                        setSecurityError('');
                        setSecurityAnswer('');
                      }}
                      className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 font-mono text-xs font-bold tracking-widest transition-all cursor-pointer"
                    >
                      Back to Login
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-mono text-xs font-bold tracking-widest shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
                    >
                      Verify Answer
                    </button>
                  </div>
                </form>
              ) : (
                /* Step 2: Input New Passcode */
                <form onSubmit={handleResetPasswordSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">New Passcode</label>
                    <input
                      type="password"
                      required
                      placeholder="Enter new passcode"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Confirm New Passcode</label>
                    <input
                      type="password"
                      required
                      placeholder="Confirm new passcode"
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-mono"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-mono text-xs font-bold tracking-widest shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
                  >
                    Confirm & Reset Passcode
                  </button>
                </form>
              )}
            </div>
          ) : (
            /* Standard Admin Login Form */
            <>
              <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
                {authError && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-[11px] font-mono text-red-400 text-center animate-pulse">
                    ⚠️ {authError}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="email"
                      required
                      placeholder="admin@domain.com"
                      value={inputEmail}
                      onChange={(e) => setInputEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition-all font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Passcode</label>
                    <button
                      type="button"
                      onClick={() => {
                        setIsForgotMode(true);
                        setAuthError('');
                      }}
                      className="text-[10px] font-mono text-cyan-400 hover:text-cyan-300 hover:underline transition-colors cursor-pointer"
                    >
                      Forgot Passcode?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="••••••••"
                      value={inputPassword}
                      onChange={(e) => setInputPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition-all font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors p-1 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-mono text-xs font-bold tracking-widest shadow-lg shadow-red-500/20 transition-all cursor-pointer hover:shadow-red-500/35 flex items-center justify-center gap-2 uppercase"
                >
                  <Key className="w-4 h-4" />
                  <span>Verify Access Key</span>
                </button>
              </form>

              <p className="text-[10px] font-mono text-gray-500 leading-relaxed">
                Only designated site owners can run synchronization and manage live records. Client actions are monitored.
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-[#050816]/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
      
      {/* Container glassmorphism block */}
      <div className="w-full max-w-4xl h-[90vh] rounded-2xl bg-[#0a0e28]/95 border border-cyan-500/30 flex flex-col overflow-hidden shadow-2xl shadow-cyan-500/10">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-cyan-950/20 to-purple-950/20">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Database className="w-5 h-5 animate-pulse" />
            </span>
            <div>
              <h3 className="text-lg font-sans font-bold text-white tracking-tight">
                Developer Administrative Portal
              </h3>
              <p className="text-[10px] font-mono text-cyan-400">
                Interactive CMS State Editor &amp; Live DB Shift Gateway
              </p>
            </div>
          </div>
          <div className="flex items-center">
            <button
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="px-3 py-1.5 text-xs font-mono font-bold rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 transition-all cursor-pointer flex items-center gap-1.5 mr-3"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action Tabs Menu */}
        <div className="px-6 border-b border-white/5 bg-black/40 flex items-center justify-between text-xs font-mono overflow-x-auto">
          <div className="flex gap-4 flex-nowrap">
            <button
              onClick={() => {
                resetForm();
                setActiveTab('list');
              }}
              className={`py-3.5 border-b-2 font-bold tracking-wider cursor-pointer transition-all whitespace-nowrap ${
                activeTab === 'list' ? 'border-[#00F5FF] text-[#00F5FF]' : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              PROJECTS REGISTRY ({projects.length})
            </button>
            <button
              onClick={() => setActiveTab('add')}
              className={`py-3.5 border-b-2 font-bold tracking-wider cursor-pointer transition-all whitespace-nowrap ${
                activeTab === 'add' ? 'border-[#8B5CF6] text-[#8B5CF6]' : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              {editingProject ? '🔧 MODIFY PROJECT' : '➕ CREATE PROJECT'}
            </button>
            <button
              onClick={() => setActiveTab('database')}
              className={`py-3.5 border-b-2 font-bold tracking-wider cursor-pointer transition-all whitespace-nowrap flex items-center gap-1 ${
                activeTab === 'database' ? 'border-[#14F195] text-[#14F195]' : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>DATABASE CONNECTION</span>
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`py-3.5 border-b-2 font-bold tracking-wider cursor-pointer transition-all whitespace-nowrap ${
                activeTab === 'stats' ? 'border-pink-500 text-pink-400' : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              📊 CMS ANALYTICS
            </button>
            <button
              onClick={() => setActiveTab('cv')}
              className={`py-3.5 border-b-2 font-bold tracking-wider cursor-pointer transition-all whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'cv' ? 'border-amber-400 text-amber-400' : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>CV MANAGER</span>
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-2 pl-4">
            <button
              onClick={handleCopyJSON}
              className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/40 text-gray-300 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer font-bold"
              title="Copy Javascript Data Constant"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Constant'}</span>
            </button>
            <button
              onClick={handleDownloadJSON}
              className="px-3 py-1.5 rounded-xl bg-[#00F5FF] text-[#050816] hover:bg-cyan-300 font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              title="Download projects.json"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export DB</span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* List Tab */}
          {activeTab === 'list' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10 text-xs text-cyan-400 flex items-start gap-2.5 leading-relaxed text-left">
                <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Dual Database Sync Active:</span> Any project you add, edit, or delete here immediately updates your active database. Connect your live database in the <strong className="text-[#14F195]">"DATABASE CONNECTION"</strong> tab to sync to MongoDB Atlas, or keep using our persistent browser storage!
                </div>
              </div>

              {projects.length === 0 ? (
                <div className="py-20 text-center space-y-4">
                  <Database className="w-12 h-12 text-gray-600 mx-auto" />
                  <p className="text-sm font-mono text-gray-400">Project Registry is currently empty.</p>
                  <button
                    onClick={() => setActiveTab('add')}
                    className="px-4 py-2 rounded-lg bg-cyan-400 text-black font-mono text-xs font-bold hover:bg-cyan-300"
                  >
                    Add First Project
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-cyan-400/30 transition-all flex gap-4 text-left group"
                    >
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-16 h-16 rounded-xl object-cover bg-black/40 border border-white/5 flex-shrink-0 group-hover:scale-105 transition-transform"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[9px] font-mono text-cyan-400 font-bold uppercase tracking-wider bg-cyan-400/10 px-1.5 py-0.5 rounded">
                              {proj.category}
                            </span>
                            <span className="text-[10px] font-mono text-gray-500 font-semibold">{proj.date}</span>
                          </div>
                          <h4 className="text-sm font-sans font-extrabold text-white mt-1 truncate group-hover:text-[#00F5FF] transition-colors">
                            {proj.title}
                          </h4>
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          <span className="text-[10px] font-mono text-gray-400">
                            👍 {proj.likes} | 👁️ {proj.visitors}
                          </span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditInit(proj)}
                              className="p-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 transition-all cursor-pointer"
                              title="Edit"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete "${proj.title}"?`)) {
                                  onDeleteProject(proj.id);
                                  onShowNotice('Project deleted successfully!', 'success');
                                }
                              }}
                              className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Add / Edit Form Tab */}
          {activeTab === 'add' && (
            <form onSubmit={handleFormSubmit} className="space-y-6 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Title */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. NovaSaaS - AI Reviewer"
                    className="w-full px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {/* Category Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400">Project Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-gray-300 focus:border-cyan-400 focus:outline-none"
                  >
                    {categoriesList.map((cat) => (
                      <option key={cat} value={cat} className="bg-slate-900">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Short Description */}
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-mono text-gray-400">Short Summary (Visible on card) *</label>
                  <textarea
                    required
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="A quick 1-2 sentence description explaining what the project is."
                    className="w-full px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {/* Full Case Study */}
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-mono text-gray-400">Detailed Case Study (Visible on click modal)</label>
                  <textarea
                    rows={4}
                    value={fullDescription}
                    onChange={(e) => setFullDescription(e.target.value)}
                    placeholder="Provide deep architectural details, backend routers setup, problems encountered and your professional solutions."
                    className="w-full px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {/* Technologies CSV */}
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-mono text-gray-400">Technologies Used (Comma Separated) *</label>
                  <input
                    type="text"
                    required
                    value={technologies}
                    onChange={(e) => setTechnologies(e.target.value)}
                    placeholder="React.js, Node.js, Express.js, MongoDB, Tailwind CSS, AI Integrations"
                    className="w-full px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {/* Image Selection Block: URL vs Gallery Upload */}
                <div className="space-y-2 sm:col-span-2 p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2">
                    <div className="flex items-center gap-2">
                      <Image className="w-4 h-4 text-cyan-400" />
                      <label className="text-xs font-mono font-semibold text-gray-200">Project Thumbnail & Banner *</label>
                    </div>
                    {/* Mode selector */}
                    <div className="flex rounded-lg bg-black/60 p-0.5 border border-white/10 self-start">
                      <button
                        type="button"
                        onClick={() => setImageMode('url')}
                        className={`px-3 py-1 rounded-md text-[10px] font-mono transition-all cursor-pointer ${
                          imageMode === 'url' ? 'bg-cyan-500/25 text-cyan-300 font-semibold border border-cyan-500/30' : 'text-gray-400 hover:text-white border border-transparent'
                        }`}
                      >
                        Paste URL
                      </button>
                      <button
                        type="button"
                        onClick={() => setImageMode('gallery')}
                        className={`px-3 py-1 rounded-md text-[10px] font-mono transition-all cursor-pointer ${
                          imageMode === 'gallery' ? 'bg-cyan-500/25 text-cyan-300 font-semibold border border-cyan-500/30' : 'text-gray-400 hover:text-white border border-transparent'
                        }`}
                      >
                        📁 Gallery Upload
                      </button>
                    </div>
                  </div>

                  {imageMode === 'url' ? (
                    <div className="space-y-2 pt-1">
                      <input
                        type="text"
                        required={imageMode === 'url'}
                        value={image && !image.startsWith('data:') ? image : ''}
                        onChange={(e) => {
                          setImage(e.target.value);
                          if (!banner || banner === image) setBanner(e.target.value);
                        }}
                        placeholder="https://images.unsplash.com/photo-..."
                        className="w-full px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none placeholder:text-gray-600"
                      />
                      
                      {/* Presets visual list */}
                      <div>
                        <span className="text-[10px] font-mono text-gray-400 block mb-1">Or choose a high-fidelity Unsplash preset:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {imagePresets.map((p, index) => (
                            <button
                              type="button"
                              key={index}
                              onClick={() => {
                                setImage(p.url);
                                setBanner(p.url);
                              }}
                              className={`px-2 py-1 rounded border text-[9px] font-mono transition-all ${
                                image === p.url 
                                  ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 font-bold' 
                                  : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-400 hover:text-white'
                              }`}
                            >
                              {p.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 pt-1">
                      {/* File selector zone */}
                      <div className="relative group">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className="flex flex-col items-center justify-center p-6 rounded-xl border border-dashed border-white/10 group-hover:border-cyan-500/40 bg-black/20 group-hover:bg-cyan-500/[0.02] transition-all text-center">
                          <Upload className="w-6 h-6 text-gray-500 group-hover:text-cyan-400 group-hover:scale-110 transition-all mb-2" />
                          <p className="text-xs font-semibold text-gray-300">Click to browse your Gallery</p>
                          <p className="text-[10px] text-gray-500 mt-1">Supports JPEG, PNG, WEBP, GIF (Max 4MB)</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Real-time preview if any image exists */}
                  {image && (
                    <div className="mt-3 flex items-center gap-3 p-2 rounded-lg bg-black/40 border border-white/5">
                      <div className="relative w-16 h-12 rounded bg-gray-900 border border-white/10 overflow-hidden shrink-0">
                        <img 
                          src={image} 
                          alt="Thumbnail Preview" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover" 
                        />
                        {image.startsWith('data:') && (
                          <span className="absolute bottom-0 right-0 bg-emerald-500 text-[8px] font-mono px-1 rounded-tl text-black font-semibold">
                            Gallery
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-mono text-gray-400 truncate">
                          {image.startsWith('data:') ? 'base64_uploaded_gallery_image.png' : image}
                        </p>
                        <p className="text-[9px] text-emerald-400 font-mono mt-0.5">✓ Ready to sync with MongoDB</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setImage('');
                          setBanner('');
                        }}
                        className="px-2 py-1 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 text-[10px] font-mono transition-all cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                  )}
                </div>

                {/* Github Link */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400">GitHub Repository Link</label>
                  <input
                    type="url"
                    value={githubLink}
                    onChange={(e) => setGithubLink(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {/* Demo Link */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400">Live Deploy Link</label>
                  <input
                    type="url"
                    value={demoLink}
                    onChange={(e) => setDemoLink(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {/* Project Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400">Project Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-gray-300 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {/* Status */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400">Project Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-black/40 border border-white/10 text-sm text-gray-300 focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="Completed" className="bg-slate-900">Completed</option>
                    <option value="In Progress" className="bg-slate-900">In Progress</option>
                    <option value="Upcoming" className="bg-slate-900">Upcoming</option>
                  </select>
                </div>

                {/* Badges Toggles */}
                <div className="sm:col-span-2 pt-2 flex flex-wrap gap-6 text-xs font-mono">
                  <label className="flex items-center gap-2 cursor-pointer text-gray-300">
                    <input
                      type="checkbox"
                      checked={isFeatured}
                      onChange={(e) => setIsFeatured(e.target.checked)}
                      className="rounded border-white/10 bg-black/40 text-cyan-400 focus:ring-cyan-400"
                    />
                    <span>⭐ Pinned / Featured Badge</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-gray-300">
                    <input
                      type="checkbox"
                      checked={isTrending}
                      onChange={(e) => setIsTrending(e.target.checked)}
                      className="rounded border-white/10 bg-black/40 text-[#8B5CF6] focus:ring-[#8B5CF6]"
                    />
                    <span>🔥 Trending Badge</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-gray-300">
                    <input
                      type="checkbox"
                      checked={isPremium}
                      onChange={(e) => setIsPremium(e.target.checked)}
                      className="rounded border-white/10 bg-black/40 text-[#14F195] focus:ring-[#14F195]"
                    />
                    <span>💎 Premium Badge</span>
                  </label>
                </div>

              </div>

              {/* Form Actions */}
              <div className="pt-6 border-t border-white/5 flex gap-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-black font-mono font-bold text-sm hover:shadow-lg hover:shadow-cyan-400/10 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingProject ? 'Apply Changes' : 'Save To Registry'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setActiveTab('list');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white font-mono text-sm cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Database Connection Tab */}
          {activeTab === 'database' && (
            <div className="space-y-6 text-left max-w-2xl mx-auto">
              <div className="p-5 rounded-2xl border bg-white/[0.01] border-white/5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Database className="w-5 h-5 text-[#14F195]" />
                    <h4 className="text-sm font-sans font-extrabold text-white tracking-wide uppercase">
                      Database Shift Link Configurator
                    </h4>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border flex items-center gap-1 ${
                    dbStatus.status === 'connected' 
                      ? 'bg-[#14F195]/10 text-[#14F195] border-[#14F195]/20' 
                      : 'bg-amber-400/10 text-amber-300 border-amber-400/20'
                  }`}>
                    {dbStatus.status === 'connected' ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                    {dbStatus.status === 'connected' ? 'CONNECTED' : 'LOCAL CACHE ACTIVE'}
                  </span>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  Paste your live MongoDB Connection String ("Shift Link") below to instantly migrate your portfolio from local cache storage to a high-performance MongoDB Database. If left empty, the application runs entirely on our high-speed, local offline-first fallback.
                </p>

                <form onSubmit={handleDbConnectSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-gray-400 flex justify-between">
                      <span>MongoDB Connection URI (Shift Link)</span>
                      {dbStatus.url && <span className="text-[10px] text-gray-500 font-sans">Active: {dbStatus.url}</span>}
                    </label>
                    <input
                      type="text"
                      value={shiftLinkInput}
                      onChange={(e) => setShiftLinkInput(e.target.value)}
                      placeholder="e.g. mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true"
                      className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs font-mono text-[#00F5FF] focus:border-[#14F195] focus:outline-none placeholder-gray-600"
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      disabled={isConnecting}
                      className="px-5 py-2 rounded-xl bg-[#14F195] hover:bg-emerald-400 text-black font-mono font-black text-xs transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      {isConnecting ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Testing Connection...</span>
                        </>
                      ) : (
                        <>
                          <Database className="w-3.5 h-3.5" />
                          <span>Connect To Database</span>
                        </>
                      )}
                    </button>
                    {shiftLinkInput && (
                      <button
                        type="button"
                        onClick={async () => {
                          setShiftLinkInput('');
                          setIsConnecting(true);
                          const res = await connectToDatabase('');
                          setConnResult(res);
                          setIsConnecting(false);
                          onRefreshDbStatus();
                          onShowNotice('Database disconnected. Reverted to local storage.');
                        }}
                        className="px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/25 text-red-400 font-mono text-xs cursor-pointer transition-all"
                      >
                        Disconnect / Clear Link
                      </button>
                    )}
                  </div>
                </form>

                {connResult && (
                  <div className={`p-4 rounded-xl border text-xs font-mono flex items-start gap-2 ${
                    connResult.success 
                      ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400' 
                      : 'bg-red-500/5 border-red-500/20 text-red-400'
                  }`}>
                    {connResult.success ? (
                      <Check className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    ) : (
                      <X className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    )}
                    <div>
                      <p className="font-bold">{connResult.success ? 'Success!' : 'Connection Error'}</p>
                      <p className="mt-1 opacity-90 leading-relaxed">{connResult.message}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 text-xs text-blue-400 space-y-2 leading-relaxed">
                <p className="font-bold flex items-center gap-1">
                  <Info className="w-3.5 h-3.5" />
                  <span>How to setup your live MongoDB Database:</span>
                </p>
                <ol className="list-decimal pl-4 space-y-1 text-[11px] text-gray-400">
                  <li>Create a free MongoDB database on <a href="https://www.mongodb.com/cloud/atlas" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">MongoDB Atlas</a>.</li>
                  <li>Under Database Access, create a user with read/write privileges.</li>
                  <li>Under Network Access, whitelist IP <code>0.0.0.0/32</code> to allow Cloud connection access.</li>
                  <li>Click <strong>Connect</strong> &gt; <strong>Drivers</strong> to get your Node.js connection string.</li>
                  <li>Paste the connection string above as your Database Shift Link, and you're instantly connected!</li>
                </ol>
              </div>
            </div>
          )}

          {/* Stats Analytics Tab */}
          {activeTab === 'stats' && (
            <div className="space-y-8 text-left">
              
              {/* Top stats numerical boxes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-[#14f195]/5 border border-[#14f195]/20">
                  <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Total Likes Gathered</p>
                  <p className="text-3xl font-extrabold font-sans text-[#14f195] mt-1">👍 {totalLikes}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#00f5ff]/5 border border-[#00f5ff]/20">
                  <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Calculated Traffic</p>
                  <p className="text-3xl font-extrabold font-sans text-[#00f5ff] mt-1">👁️ {totalVisitors}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#8b5cf6]/5 border border-[#8b5cf6]/20">
                  <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Featured Handpicks</p>
                  <p className="text-3xl font-extrabold font-sans text-[#8b5cf6] mt-1">⭐ {totalFeatured}</p>
                </div>
              </div>

              {/* Category distribution bar chart mockup */}
              <div className="p-6 rounded-xl bg-white/[0.02] border border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-white">
                  <PieChart className="w-5 h-5 text-[#8B5CF6]" />
                  <h4 className="text-sm font-sans font-bold uppercase tracking-wide">Category Distribution</h4>
                </div>
                
                <div className="space-y-3 pt-2">
                  {categoriesList.filter(c => getCategoryCount(c) > 0).map((catName) => {
                    const count = getCategoryCount(catName);
                    const pct = Math.round((count / projects.length) * 100);
                    return (
                      <div key={catName} className="space-y-1">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-gray-300">{catName}</span>
                          <span className="text-cyan-400 font-bold">{count} Project(s) ({pct}%)</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#00F5FF] rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* CV Manager Tab */}
          {activeTab === 'cv' && (
            <div className="space-y-6 text-left">
              <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 text-xs text-amber-400 flex items-start gap-2.5 leading-relaxed">
                <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Portfolio CV/Resume Store:</span> Upload your professional CV here. It will be saved securely inside your MongoDB collection (and fall back to local disk cache). Clients will be able to click on "Get CV", view it in a gorgeous modal preview, and download it instantly.
                </div>
              </div>

              {/* Current Active CV Status */}
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-4">
                <h4 className="text-sm font-sans font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-amber-400" />
                  <span>Current Live CV File</span>
                </h4>

                {cvLoading ? (
                  <div className="py-6 text-center text-gray-400 flex items-center justify-center gap-2 font-mono text-xs">
                    <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
                    <span>Querying active CV status...</span>
                  </div>
                ) : cvInfo && cvInfo.filename ? (
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl bg-white/[0.01] border border-white/5 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-lg bg-amber-400/10 text-amber-400">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white truncate max-w-[200px] sm:max-w-[400px]" title={cvInfo.filename}>
                          {cvInfo.filename}
                        </p>
                        <p className="text-xs text-gray-500 font-mono mt-0.5">
                          Type: {cvInfo.contentType || 'application/pdf'} • {(cvInfo.data ? (cvInfo.data.length * 0.75 / 1024).toFixed(1) : 0)} KB
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href="/api/cv/download"
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-mono font-bold transition-all flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Test Download</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 text-center text-xs text-gray-500 font-mono">
                    No custom CV file has been uploaded yet. Utilizing default system PDF fallback.
                  </div>
                )}
              </div>

              {/* Upload New CV Section */}
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-4">
                <h4 className="text-sm font-sans font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <FileUp className="w-4 h-4 text-cyan-400" />
                  <span>Upload / Replace CV File</span>
                </h4>

                <div className="space-y-4">
                  {/* File Input and Drag & Drop */}
                  <div className="group relative border-2 border-dashed border-white/10 hover:border-cyan-400/50 rounded-xl p-8 text-center transition-all bg-black/20 hover:bg-black/40 cursor-pointer">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setCvFileName(file.name);
                          setCvFileType(file.type || 'application/pdf');
                          const reader = new FileReader();
                          reader.onload = () => {
                            setCvFileBase64(reader.result);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="space-y-3">
                      <div className="p-3 bg-cyan-400/10 text-cyan-400 rounded-full w-fit mx-auto group-hover:scale-110 transition-transform">
                        <Upload className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-mono font-bold text-gray-300">
                          {cvFileName ? `Selected: ${cvFileName}` : 'DRAG & DROP OR CLICK TO CHOOSE CV FILE'}
                        </p>
                        <p className="text-[10px] text-gray-500 font-mono">
                          Accepts PDF, DOCX, or Image. Maximum 8MB limit.
                        </p>
                      </div>
                    </div>
                  </div>

                  {cvError && (
                    <p className="text-xs font-mono text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-2 rounded-lg">
                      ⚠️ {cvError}
                    </p>
                  )}

                  {cvSuccess && (
                    <p className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-lg">
                      ✨ {cvSuccess}
                    </p>
                  )}

                  <div className="flex justify-end gap-3 pt-2">
                    {cvFileName && (
                      <button
                        onClick={() => {
                          setCvFileName('');
                          setCvFileType('');
                          setCvFileBase64('');
                          setCvSuccess('');
                          setCvError('');
                        }}
                        className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-gray-400 hover:text-white transition-all cursor-pointer"
                        disabled={cvUploading}
                      >
                        Cancel Selection
                      </button>
                    )}
                    <button
                      onClick={() => {
                        if (!cvFileBase64) {
                          setCvError('Please select a file to upload first.');
                          return;
                        }
                        setCvUploading(true);
                        setCvError('');
                        setCvSuccess('');
                        
                        fetch('/api/cv', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            filename: cvFileName,
                            contentType: cvFileType,
                            data: cvFileBase64
                          })
                        })
                          .then(res => res.json())
                          .then(data => {
                            setCvUploading(false);
                            if (data.success) {
                              setCvSuccess('CV updated and synchronized successfully!');
                              onShowNotice('CV updated successfully!', 'success');
                              setCvFileBase64('');
                              setCvFileName('');
                              setCvFileType('');
                              fetchCvInfo();
                            } else {
                              setCvError(data.error || 'Failed to upload CV.');
                            }
                          })
                          .catch(err => {
                            setCvUploading(false);
                            console.error('Error uploading CV:', err);
                            setCvError('Server error while saving CV.');
                          });
                      }}
                      className="px-4 py-2 rounded-xl bg-[#00F5FF] text-[#050816] hover:bg-cyan-300 font-bold font-mono text-xs transition-all flex items-center gap-1.5 cursor-pointer"
                      disabled={cvUploading || !cvFileBase64}
                    >
                      {cvUploading ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>SAVING...</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-3.5 h-3.5" />
                          <span>SAVE & SYNC CV</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer actions for small mobile screen sizing */}
        <div className="sm:hidden p-4 border-t border-white/10 bg-black/60 flex gap-2">
          <button
            onClick={handleCopyJSON}
            className="flex-1 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300 font-mono text-center flex items-center justify-center gap-1"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Database</span>
          </button>
          <button
            onClick={handleDownloadJSON}
            className="flex-1 py-2 rounded-xl bg-[#00F5FF] text-black text-xs font-mono font-bold text-center flex items-center justify-center gap-1"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export DB</span>
          </button>
        </div>

      </div>
    </div>
  );
}
