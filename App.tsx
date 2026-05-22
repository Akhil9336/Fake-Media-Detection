import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, ShieldAlert, CheckCircle2, AlertCircle, Upload, RefreshCcw, Globe, Zap, 
  Fingerprint, Mail, Phone, MapPin, Layers, Image as ImageIcon, Video as VideoIcon, Mic, 
  Type as TextIcon, Trash2, History as HistoryIcon, Download, Share2, ChevronRight, ArrowRight,
  ShieldCheck, Cpu, Twitter, Linkedin, Github, Users, Target, Rocket, Activity, Send, FileText, Menu, X, FileCode, Loader2, Edit3, LogOut, Lock, Eye,
  CloudDownload, Network, MessageSquare, ChevronLeft, UserCheck, Brain, Building2, Wrench, BookOpen
} from 'lucide-react';
import { MediaType, AnalysisResult, HistoryItem } from './types';
import { analyzeMedia } from './services/geminiService';
import InfoSections from './components/InfoSections';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import ResultPage from './components/ResultPage';
import AuthPage from './components/AuthPage';

// --- Scroll Animation Helpers ---

const ScrollReveal = ({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref}
      className={`${className} transition-all duration-[1200ms] cubic-bezier(0.16, 1, 0.3, 1) transform ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-95'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- Sub-components for About Page ---

const HowWeThinkStrip = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const steps = [
    { 
      label: "Ingest", 
      icon: CloudDownload, 
      desc: "Extracting raw signal data, metadata, and structural headers from the provided artifact.",
      color: "#1F7AFF"
    },
    { 
      label: "Analyze", 
      icon: Search, 
      desc: "Deconstructing pixels, audio frequencies, and linguistic syntax using specialized neural kernels.",
      color: "#4ED7F1"
    },
    { 
      label: "Correlate", 
      icon: Network, 
      desc: "Cross-referencing findings with millions of known AI signatures and global trusted news grounding.",
      color: "#2EFF9A"
    },
    { 
      label: "Explain", 
      icon: MessageSquare, 
      desc: "Synthesizing complex forensic proof into high-fidelity visual reports and confidence scores.",
      color: "#FF5C5C"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      if (hoveredStep === null) {
        setActiveStep((prev) => (prev + 1) % steps.length);
      }
    }, 3500);
    return () => clearInterval(timer);
  }, [hoveredStep, steps.length]);

  const displayStep = hoveredStep !== null ? hoveredStep : activeStep;

  return (
    <div className="w-full space-y-12">
      <div className="flex items-center justify-between relative px-4 md:px-12">
        {/* Progress Track */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-white/5 -translate-y-1/2" />
        <div 
          className="absolute top-1/2 left-0 h-0.5 transition-all duration-1000 ease-in-out bg-gradient-to-r from-[#1F7AFF] via-[#4ED7F1] to-[#2EFF9A] -translate-y-1/2"
          style={{ width: `${(displayStep / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step, i) => (
          <div 
            key={i} 
            className="relative z-10 flex flex-col items-center gap-4 group cursor-pointer"
            onMouseEnter={() => setHoveredStep(i)}
            onMouseLeave={() => setHoveredStep(null)}
          >
            <div 
              className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 bg-[#0B1C2D] ${
                displayStep === i 
                  ? 'scale-125 shadow-[0_0_30_px_rgba(31,122,255,0.4)] border-white/20' 
                  : 'border-white/5 opacity-40 hover:opacity-100 hover:scale-110'
              }`}
              style={{ borderColor: displayStep === i ? step.color : undefined }}
            >
              <step.icon 
                className={`w-7 h-7 transition-colors duration-500 ${displayStep === i ? 'text-white' : 'text-slate-500'}`}
                style={{ color: displayStep === i ? step.color : undefined }}
              />
            </div>
            <span 
              className={`text-[10px] font-hero uppercase tracking-[0.3em] transition-all duration-500 ${
                displayStep === i ? 'text-white translate-y-2' : 'text-slate-600 opacity-0 group-hover:opacity-100'
              }`}
            >
              {step.label}
            </span>
          </div>
        ))}
      </div>

      <div className="text-center max-w-2xl mx-auto h-24 flex items-center justify-center">
        <p className="text-xl font-subheading text-slate-400 animate-fade-in key={displayStep}">
          {steps[displayStep].desc}
        </p>
      </div>
    </div>
  );
};

// --- Main App Component ---

const ANALYSIS_PHASES = [
  "Ingesting media...",
  "Analyzing neural signatures...",
  "Cross-checking trusted sources...",
  "Generating forensic verdict..."
];

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [user, setUser] = useState<{name: string, email: string} | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<'login' | 'signup'>('login');
  
  const [activeTab, setActiveTab] = useState<'home' | 'detect' | 'features' | 'about' | 'contact' | 'history'>('home');
  const [detectionMode, setDetectionMode] = useState<MediaType>(MediaType.TEXT);
  const [textInput, setTextInput] = useState('');
  const [textEntryMode, setTextEntryMode] = useState<'upload' | 'write'>('upload'); 
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisPhaseIndex, setAnalysisPhaseIndex] = useState(0);
  const [isVerdictReady, setIsVerdictReady] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  const [currentFileName, setCurrentFileName] = useState<string | null>(null);
  const [currentFileMime, setCurrentFileMime] = useState<string | undefined>();
  const [currentFileSize, setCurrentFileSize] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Contact form state
  const [contactStep, setContactStep] = useState(1);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    role: '',
    purpose: '',
    message: ''
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Check for existing session
    const session = localStorage.getItem('truelens_user');
    if (session) {
      const parsedUser = JSON.parse(session);
      setUser(parsedUser);
      setIsLoggedIn(true);
      // Pre-fill contact data if user exists
      setContactData(prev => ({ ...prev, name: parsedUser.name, email: parsedUser.email }));
    }

    const savedHistory = localStorage.getItem('forensics_history');
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, []);

  // Update phase progression narrative
  useEffect(() => {
    let interval: any;
    if (isAnalyzing && !isVerdictReady) {
      // Cycle through phases every 2 seconds to give a "narrative" feel
      interval = setInterval(() => {
        setAnalysisPhaseIndex((prev) => {
          if (prev >= ANALYSIS_PHASES.length - 1) return prev;
          return prev + 1;
        });
      }, 2000); 
    } else {
      setAnalysisPhaseIndex(0);
    }
    return () => clearInterval(interval);
  }, [isAnalyzing, isVerdictReady]);

  const handleLogin = (userData: {name: string, email: string}) => {
    setUser(userData);
    setIsLoggedIn(true);
    setShowAuth(false);
    localStorage.setItem('truelens_user', JSON.stringify(userData));
    setContactData(prev => ({ ...prev, name: userData.name, email: userData.email }));
    if (activeTab === 'home') setActiveTab('detect');
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('truelens_user');
    setActiveTab('home');
    resetAll();
  };

  const triggerAuth = (mode: 'login' | 'signup' = 'login') => {
    setAuthInitialMode(mode);
    setShowAuth(true);
  };

  const handleTabChange = (tab: typeof activeTab) => {
    const restrictedTabs = ['detect', 'history'];
    if (restrictedTabs.includes(tab) && !isLoggedIn) {
      triggerAuth('login');
      return;
    }
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const processFile = (file: File) => {
    if (!file) return;

    if (detectionMode === MediaType.IMAGE && !file.type.startsWith('image/')) {
      setError("Please upload an image file.");
      return;
    }
    if (detectionMode === MediaType.VIDEO && !file.type.startsWith('video/')) {
      setError("Please upload a video file.");
      return;
    }
    if (detectionMode === MediaType.AUDIO && !file.type.startsWith('audio/')) {
      setError("Please upload an audio file.");
      return;
    }
    
    if (detectionMode === MediaType.TEXT) {
       const isTextFile = file.type.startsWith('text/') || file.name.endsWith('.txt');
       const isImageFile = file.type.startsWith('image/');
       if (!isTextFile && !isImageFile) {
         setError("Please upload a text file or an image screenshot for OCR analysis.");
         return;
       }
    }

    setCurrentFileName(file.name);
    setCurrentFileMime(file.type);
    setCurrentFileSize(formatFileSize(file.size));
    setError(null);
    setIsUploading(true);
    setUploadProgress(0);

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 45;
      if (progress >= 100) {
        progress = 100;
        setUploadProgress(100);
        clearInterval(interval);
        
        const reader = new FileReader();
        if (detectionMode === MediaType.TEXT && (file.type.startsWith('text/') || file.name.endsWith('.txt'))) {
          reader.onload = (event) => {
            const text = event.target?.result as string;
            setTextInput(text);
            setMediaPreview('text-uploaded');
            setIsUploading(false);
            setTextEntryMode('write'); 
          };
          reader.readAsText(file);
        } else {
          reader.onload = (event) => {
            setMediaPreview(event.target?.result as string);
            setIsUploading(false);
          };
          reader.readAsDataURL(file);
        }
      } else {
        setUploadProgress(progress);
      }
    }, 60);

    setResult(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const saveToHistory = (result: AnalysisResult, fileName: string) => {
    const newItem: HistoryItem = {
      id: Math.random().toString(36).substring(2, 11),
      timestamp: Date.now(),
      type: detectionMode,
      result,
      fileName,
    };
    setHistory(prev => {
      const updated = [newItem, ...prev];
      localStorage.setItem('forensics_history', JSON.stringify(updated));
      return updated;
    });
  };

  const handleAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    setIsVerdictReady(false);
    setAnalysisPhaseIndex(0);
    setError(null);

    // Simulated progress bar behavior
    const progressInterval = setInterval(() => {
      setAnalysisProgress(prev => {
        const next = prev + Math.random() * 5;
        return next >= 92 ? 92 : next; // Cap before real result is ready
      });
    }, 400);

    try {
      let content: string;
      if (detectionMode === MediaType.TEXT) {
        if (mediaPreview && mediaPreview.startsWith('data:image')) {
          content = mediaPreview;
        } else if (textInput.trim()) {
          content = textInput;
        } else {
          throw new Error("Please enter text or upload a screenshot for OCR analysis.");
        }
      } else {
        if (!mediaPreview) throw new Error(`Please upload a ${detectionMode.toLowerCase()} file.`);
        content = mediaPreview;
      }

      // Real API analysis
      const report = await analyzeMedia(detectionMode, content, currentFileMime);
      
      // Analysis complete: jump to ready state
      setAnalysisProgress(100);
      setIsVerdictReady(true);
      
      // Delay slightly for dramatic reveal of the "Ready" state
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setResult(report);
      saveToHistory(report, currentFileName || 'Text Content');
    } catch (err: any) {
      console.error(err);
      // Better error messaging if API_KEY is missing or fails
      const errorMessage = err.message?.includes("API_KEY") 
        ? "API Key is missing or invalid. Please configure your Gemini API Key."
        : (err.message || "Forensic node connection lost. Retrying engine cluster...");
      setError(errorMessage);
    } finally {
      clearInterval(progressInterval);
      setIsAnalyzing(false);
      // We do not reset results or progress here so the error view or result page can be seen
    }
  };

  const resetAll = () => {
    setResult(null);
    setMediaPreview(null);
    setTextInput('');
    setError(null);
    setCurrentFileName(null);
    setCurrentFileMime(undefined);
    setCurrentFileSize(null);
    setUploadProgress(0);
    setIsUploading(false);
    setTextEntryMode('upload'); 
    if (fileInputRef.current) fileInputRef.current.value = '';
    setIsAnalyzing(false);
    setIsVerdictReady(false);
  };

  const NavButton = ({ id, label }: { id: typeof activeTab, label: string }) => (
    <button 
      onClick={() => handleTabChange(id)}
      className={`px-5 py-2.5 rounded-xl text-lg font-button transition-all duration-300 hover:scale-105 ${activeTab === id ? 'text-[#4ED7F1] bg-[#1F7AFF]/10 shadow-sm' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
    >
      {label}
    </button>
  );

  const DetectionCard = ({ mode, icon: Icon, label, color }: { mode: MediaType, icon: any, label: string, color: string }) => (
    <button
      onClick={() => { setDetectionMode(mode); resetAll(); }}
      className={`flex-1 group relative flex flex-col items-center justify-center gap-4 p-8 rounded-3xl border transition-all duration-500 min-h-[160px] overflow-hidden ${
        detectionMode === mode 
          ? `bg-[#0B1C2D]/80 border-[#1F7AFF] shadow-2xl shadow-[#1F7AFF]/20 scale-[1.02]` 
          : 'bg-[#0B1C2D]/40 border-white/5 text-slate-500 hover:border-white/20 hover:shadow-2xl hover:shadow-[#1F7AFF]/10 hover:-translate-y-1'
      }`}
    >
      <div className={`absolute -inset-2 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl pointer-events-none ${detectionMode === mode ? 'opacity-20 bg-[#1F7AFF]' : `bg-${color}`}`} />
      <div className={`p-4 rounded-2xl bg-black/40 border border-white/5 transition-all duration-500 group-hover:scale-110 shadow-xl ${detectionMode === mode ? 'text-[#1F7AFF] border-[#1F7AFF]/30' : 'text-slate-400 group-hover:text-white'}`}>
        <Icon className="w-10 h-10" />
      </div>
      <span className={`text-xs font-button uppercase tracking-[0.3em] transition-colors ${detectionMode === mode ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}>
        {label}
      </span>
      {detectionMode === mode && <div className="absolute bottom-0 left-0 w-full h-1 bg-[#1F7AFF]" />}
    </button>
  );

  return (
    <div className="min-h-screen hero-gradient flex flex-col selection:bg-[#1F7AFF]/30 relative text-slate-100 font-body">
      {/* Authentication Overlay */}
      {showAuth && (
        <div className="fixed inset-0 z-[200]">
          <AuthPage 
            onLogin={handleLogin} 
            initialMode={authInitialMode} 
            onClose={() => setShowAuth(false)} 
          />
        </div>
      )}

      {/* Deep Analysis Overlay */}
      {(isAnalyzing || error) && (
        <div className="fixed inset-0 z-[100] bg-[#0E1117]/98 backdrop-blur-3xl flex flex-col items-center justify-center animate-fade-in overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-10 pointer-events-none overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:40px_40px]" />
            <div className="scan-line absolute inset-x-0 w-full z-20" />
          </div>
          <div className="relative z-10 flex flex-col items-center max-w-xl w-full px-10 text-center space-y-12">
            {!error && (
              <>
                <div className="relative">
                   <div className="absolute inset-0 bg-[#1F7AFF]/20 blur-[80px] rounded-full animate-pulse" />
                   <div className="relative w-40 h-40 flex items-center justify-center">
                     <div className="absolute inset-0 border-t-2 border-[#1F7AFF]/30 rounded-full animate-[spin_3s_linear_infinite]" />
                     <div className="absolute inset-4 border-b-2 border-[#4ED7F1]/30 rounded-full animate-[spin_2s_linear_infinite_reverse]" />
                     <div className="w-24 h-24 rounded-[32px] bg-black/60 border border-white/10 flex items-center justify-center shadow-2xl rotate-45 animate-[bounce_2s_ease-in-out_infinite]">
                        <Cpu className="w-12 h-12 text-[#1F7AFF] -rotate-45" />
                     </div>
                   </div>
                </div>
                <div className="space-y-6 w-full">
                  <div className="space-y-2">
                    <h2 className="text-4xl font-hero text-white tracking-tighter uppercase">{detectionMode} Deep Scan</h2>
                    <div className="h-6 overflow-hidden relative">
                      <p key={isVerdictReady ? 'ready' : analysisPhaseIndex} className={`font-subheading tracking-widest text-xs uppercase animate-slide-up ${isVerdictReady ? 'text-[#2EFF9A] font-bold' : 'text-slate-400'}`}>
                        {isVerdictReady ? 'FORENSIC VERDICT READY' : ANALYSIS_PHASES[analysisPhaseIndex]}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 shadow-inner">
                      <div 
                        className={`h-full transition-all duration-700 ${isVerdictReady ? 'bg-[#2EFF9A] shadow-[0_0_20px_#2EFF9A]' : 'bg-gradient-to-r from-[#1F7AFF] to-[#4ED7F1] shadow-[0_0_20px_#1F7AFF]'}`}
                        style={{ width: `${analysisProgress}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-confidence text-slate-500 uppercase tracking-widest">
                      <span>Processing Clusters</span>
                      <span className="text-white">{Math.min(100, Math.round(analysisProgress))}% complete</span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Error display if API fails */}
            {error && (
              <div className="p-8 bg-red-500/10 border border-red-500/30 rounded-[40px] flex flex-col items-center gap-8 animate-fade-in max-w-lg shadow-2xl backdrop-blur-3xl">
                <div className="w-20 h-20 rounded-[28px] bg-red-500/20 border border-red-500/30 flex items-center justify-center animate-alert-pulse">
                  <ShieldAlert className="w-10 h-10 text-red-500" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-hero text-white uppercase tracking-tight">Forensic Cluster Failure</h3>
                  <p className="text-sm text-red-400/80 font-subheading leading-relaxed">
                    {error}
                  </p>
                </div>
                <div className="flex gap-4 w-full">
                  <button 
                    onClick={() => { resetAll(); }} 
                    className="flex-1 px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-2xl text-[11px] font-hero uppercase tracking-widest transition-all"
                  >
                    Abort Verification
                  </button>
                  <button 
                    onClick={() => { setError(null); handleAnalysis(); }} 
                    className="flex-1 px-8 py-4 bg-red-500 text-white rounded-2xl text-[11px] font-hero uppercase tracking-widest transition-all shadow-xl shadow-red-500/20 hover:scale-105 active:scale-95"
                  >
                    Retry Scan
                  </button>
                </div>
              </div>
            )}

            {!error && (
              <div className={`flex items-center gap-3 px-6 py-3 bg-white/5 border rounded-2xl transition-colors duration-500 ${isVerdictReady ? 'border-[#2EFF9A]/30' : 'border-white/5'}`}>
                <Activity className={`w-4 h-4 animate-pulse ${isVerdictReady ? 'text-[#2EFF9A]' : 'text-slate-500'}`} />
                <span className="text-[10px] font-subheading text-slate-400 uppercase tracking-widest">Neural Logic: {isVerdictReady ? 'SYNTHESIS COMPLETE' : 'OPTIMIZED FORENSIC NODE'}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="border-b border-white/5 glass sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleTabChange('home')}>
            <div className="w-10 h-10 rounded-xl primary-btn-gradient flex items-center justify-center shadow-lg shadow-[#1F7AFF]/20 group-hover:scale-110 transition-all">
              <ShieldAlert className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-hero tracking-tighter text-white">True<span className="text-[#1F7AFF]">lens</span></span>
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <NavButton id="home" label="Home" />
            <NavButton id="detect" label="Detect" />
            <NavButton id="features" label="Features" />
            <NavButton id="about" label="About" />
            <NavButton id="contact" label="Contact" />
          </div>
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
                   <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1F7AFF] to-[#4ED7F1] flex items-center justify-center text-[10px] font-hero text-white">
                     {user?.name.charAt(0).toUpperCase()}
                   </div>
                   <span className="text-xs font-hero text-slate-300 uppercase tracking-widest">{user?.name.split(' ')[0]}</span>
                </div>
                <button 
                  onClick={() => handleTabChange('history')} 
                  className="p-2.5 rounded-xl text-slate-400 hover:text-[#4ED7F1] hover:bg-white/5 transition-all"
                  title="View History"
                >
                  <HistoryIcon className="w-6 h-6" />
                </button>
                <button 
                  onClick={handleLogout} 
                  className="p-2.5 rounded-xl text-slate-400 hover:text-[#FF5C5C] hover:bg-white/5 transition-all"
                  title="Logout"
                >
                  <LogOut className="w-6 h-6" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => triggerAuth('login')}
                  className="hidden sm:block px-6 py-2.5 rounded-xl text-xs font-hero text-slate-300 uppercase tracking-widest hover:text-white hover:bg-white/5 transition-all"
                >
                  Login
                </button>
                <button 
                  onClick={() => triggerAuth('signup')}
                  className="primary-btn-gradient text-white px-8 py-3 rounded-2xl text-xs font-button uppercase tracking-widest transition-all shadow-xl shadow-[#1F7AFF]/20 hover:scale-105 active:scale-95"
                >
                  Sign Up
                </button>
              </div>
            )}
            <button className="lg:hidden p-2.5 rounded-xl text-slate-400 hover:text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 w-full bg-[#0E1117] border-b border-white/5 p-6 flex flex-col gap-4 animate-fade-in shadow-2xl">
            <NavButton id="home" label="Home" />
            <NavButton id="detect" label="Detect" />
            <NavButton id="features" label="Features" />
            <NavButton id="about" label="About" />
            <NavButton id="contact" label="Contact" />
            <div className="h-px bg-white/5 my-2" />
            {isLoggedIn ? (
              <button onClick={handleLogout} className="w-full py-4 text-[#FF5C5C] font-button uppercase tracking-widest flex items-center justify-center gap-2">
                <LogOut className="w-5 h-5" /> Logout
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => { triggerAuth('login'); setIsMobileMenuOpen(false); }} className="w-full py-4 bg-white/5 text-white rounded-2xl font-button uppercase tracking-widest">Login</button>
                <button onClick={() => { triggerAuth('signup'); setIsMobileMenuOpen(false); }} className="w-full py-4 primary-btn-gradient text-white rounded-2xl font-button uppercase tracking-widest">Sign Up</button>
              </div>
            )}
          </div>
        )}
      </nav>

      <main className="flex-grow">
        <div className="transition-all duration-500 animate-fade-in">
          {activeTab === 'home' && (
            <div className="w-full">
              <div className="max-w-7xl mx-auto px-6 py-16 md:py-32 space-y-24 md:space-y-40">
                <header className="text-center space-y-10 max-w-5xl mx-auto animate-slide-up">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4ED7F1]/10 border border-[#4ED7F1]/20 text-[#4ED7F1] text-[10px] font-subheading uppercase tracking-[0.3em] mb-4">
                    <Globe className="w-4 h-4" /> Global Intelligence Node
                  </div>
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-hero tracking-tight text-white leading-[1.1] text-balance">
                    Detect Fake News, Images, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ED7F1] to-[#1F7AFF]">Audio & Videos</span> with AI
                  </h1>
                  <p className="text-slate-400 text-xl md:text-3xl font-subheading leading-relaxed max-w-3xl mx-auto">
                    {isLoggedIn ? (
                      <>Welcome back, <span className="text-white">{user?.name.split(' ')[0]}</span>. Truth verification is one click away.</>
                    ) : (
                      <>Upload any media and know the truth in seconds. Secure your operative ID to access full forensic tools.</>
                    )}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 md:gap-8 justify-center pt-10">
                    {isLoggedIn ? (
                      <button onClick={() => handleTabChange('detect')} className="px-12 py-6 primary-btn-gradient text-white font-button rounded-3xl transition-all shadow-2xl shadow-[#1F7AFF]/30 text-xl uppercase tracking-widest hover:scale-105 active:scale-95">
                        Access Lab
                      </button>
                    ) : (
                      <>
                        <button onClick={() => triggerAuth('signup')} className="px-12 py-6 primary-btn-gradient text-white font-button rounded-3xl transition-all shadow-2xl shadow-[#1F7AFF]/30 text-xl uppercase tracking-widest hover:scale-105 active:scale-95">
                          Start Verification
                        </button>
                        <button onClick={() => triggerAuth('login')} className="px-12 py-6 bg-white/5 hover:bg-white/10 text-white font-button rounded-3xl transition-all border border-white/10 text-xl uppercase tracking-widest hover:scale-105 active:scale-95">
                          Operator Login
                        </button>
                      </>
                    )}
                  </div>
                </header>
                <div className="animate-slide-up w-full" style={{ animationDelay: '0.2s' }}>
                  <InfoSections />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'detect' && (
            <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 space-y-12 animate-fade-in">
              {!result ? (
                <div className="space-y-16">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    <DetectionCard mode={MediaType.TEXT} icon={TextIcon} label="Text Lab" color="[#2EFF9A]/20" />
                    <DetectionCard mode={MediaType.IMAGE} icon={ImageIcon} label="Image Lab" color="[#1F7AFF]/20" />
                    <DetectionCard mode={MediaType.AUDIO} icon={Mic} label="Audio Lab" color="[#FF5C5C]/20" />
                    <DetectionCard mode={MediaType.VIDEO} icon={VideoIcon} label="Video Lab" color="[#4ED7F1]/20" />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                    <div className="lg:col-span-2 bg-[#0B1C2D]/40 backdrop-blur-2xl border border-white/5 rounded-[40px] p-8 md:p-12 space-y-10 shadow-xl transition-all duration-500 overflow-hidden relative">
                      <div className="flex items-center justify-between border-b border-white/5 pb-8">
                        <div className="flex items-center gap-5">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl ${
                            detectionMode === MediaType.TEXT ? 'bg-[#2EFF9A]/10 text-[#2EFF9A] border-[#2EFF9A]/20' :
                            detectionMode === MediaType.IMAGE ? 'bg-[#1F7AFF]/10 text-[#1F7AFF] border-[#1F7AFF]/20' :
                            detectionMode === MediaType.AUDIO ? 'bg-[#FF5C5C]/10 text-[#FF5C5C] border-[#FF5C5C]/20' :
                            'bg-[#4ED7F1]/10 text-[#4ED7F1] border-[#4ED7F1]/20'
                          } border`}>
                            {detectionMode === MediaType.TEXT && <TextIcon className="w-7 h-7" />}
                            {detectionMode === MediaType.IMAGE && <ImageIcon className="w-7 h-7" />}
                            {detectionMode === MediaType.AUDIO && <Mic className="w-7 h-7" />}
                            {detectionMode === MediaType.VIDEO && <VideoIcon className="w-7 h-7" />}
                          </div>
                          <div>
                            <h3 className="text-2xl font-hero text-white tracking-tight uppercase">{detectionMode} Forensic Module</h3>
                            <p className="text-xs text-slate-500 font-subheading uppercase tracking-widest mt-1">Status: Active Sentry • Protocol: High Fidelity Analysis</p>
                          </div>
                        </div>

                        {detectionMode === MediaType.TEXT && (
                          <div className="flex bg-black/40 p-1 rounded-2xl border border-white/5">
                            <button 
                              onClick={() => setTextEntryMode('upload')}
                              className={`px-4 py-2 rounded-xl text-[10px] font-hero uppercase tracking-widest transition-all ${textEntryMode === 'upload' ? 'bg-[#1F7AFF] text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                            >
                              Upload
                            </button>
                            <button 
                              onClick={() => setTextEntryMode('write')}
                              className={`px-4 py-2 rounded-xl text-[10px] font-hero uppercase tracking-widest transition-all ${textEntryMode === 'write' ? 'bg-[#1F7AFF] text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                            >
                              Write
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="space-y-8 min-h-[400px] flex flex-col justify-center">
                        {(detectionMode !== MediaType.TEXT || textEntryMode === 'upload') && !mediaPreview && !isUploading ? (
                          <div 
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()} 
                            className={`cursor-pointer border-2 border-dashed rounded-[32px] p-12 md:p-24 flex flex-col items-center justify-center gap-8 transition-all duration-500 min-h-[400px] group relative ${
                              isDragging ? 'border-[#1F7AFF] bg-[#1F7AFF]/10 scale-[0.98]' : 'border-white/10 bg-[#0B1C2D]/40 hover:border-white/30 hover:bg-white/5'
                            }`}
                          >
                            <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl ${
                              isDragging ? 'bg-[#1F7AFF] text-white scale-110' : 'bg-white/5 text-slate-400 group-hover:scale-110 group-hover:bg-white/10 group-hover:text-white'
                            }`}>
                              <Upload className="w-12 h-12" />
                            </div>
                            <div className="text-center space-y-4">
                              <p className="font-hero text-white text-2xl uppercase tracking-widest">Drag & Drop artifact</p>
                              <p className="text-sm text-slate-500 font-body max-w-sm mx-auto leading-relaxed">
                                {detectionMode === MediaType.TEXT 
                                  ? 'Upload text files or screenshots of news for OCR-driven forensic analysis.'
                                  : `Upload high-fidelity ${detectionMode.toLowerCase()} artifacts for deep neural processing.`}
                              </p>
                            </div>
                            <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />
                          </div>
                        ) : isUploading ? (
                          <div className="bg-[#0B1C2D]/60 border border-white/10 rounded-[32px] p-12 space-y-8 animate-fade-in shadow-2xl">
                            <div className="flex items-center gap-6">
                              <div className="w-16 h-16 rounded-2xl bg-[#1F7AFF]/10 flex items-center justify-center text-[#1F7AFF] border border-[#1F7AFF]/20 shadow-lg">
                                {detectionMode === MediaType.IMAGE || (detectionMode === MediaType.TEXT && mediaPreview?.startsWith('data:image')) ? <ImageIcon className="w-8 h-8" /> : null}
                                {detectionMode === MediaType.VIDEO && <VideoIcon className="w-8 h-8" />}
                                {detectionMode === MediaType.AUDIO && <Mic className="w-8 h-8" />}
                                {detectionMode === MediaType.TEXT && !mediaPreview?.startsWith('data:image') && <FileText className="w-8 h-8" />}
                              </div>
                              <div className="flex-grow">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="text-xl font-hero text-white truncate max-w-[200px] sm:max-w-md">{currentFileName}</h4>
                                  <span className="text-xs font-confidence text-[#1F7AFF]">{Math.round(uploadProgress)}%</span>
                                </div>
                                <p className="text-xs text-slate-500 font-subheading uppercase tracking-widest">{currentFileSize} • Buffering Artifacts</p>
                              </div>
                            </div>
                            <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-white/5 shadow-inner p-0.5">
                              <div className="h-full bg-gradient-to-r from-[#0B1C2D] to-[#1F7AFF] rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                            </div>
                          </div>
                        ) : mediaPreview || (detectionMode === MediaType.TEXT && textEntryMode === 'write') ? (
                          <div className="space-y-8 animate-fade-in">
                            <div className="relative rounded-[32px] border border-white/10 overflow-hidden bg-black/60 shadow-2xl group">
                               {detectionMode === MediaType.TEXT && textEntryMode === 'write' ? (
                                 <div className="p-8 space-y-6">
                                    <textarea 
                                      value={textInput}
                                      onChange={(e) => setTextInput(e.target.value)}
                                      placeholder="Paste or type suspect text here..."
                                      className="w-full h-80 bg-black/30 border border-white/5 rounded-2xl p-8 text-lg focus:ring-2 focus:ring-[#1F7AFF] outline-none text-white resize-none shadow-inner transition-all duration-300 font-body leading-relaxed"
                                    />
                                 </div>
                               ) : (
                                 <div className="p-4 flex items-center justify-center min-h-[400px]">
                                   {mediaPreview?.startsWith('data:image') && <img src={mediaPreview} className="max-w-full max-h-[600px] object-contain rounded-2xl shadow-2xl" alt="Preview" />}
                                   {detectionMode === MediaType.VIDEO && <video src={mediaPreview!} className="max-w-full max-h-[600px] rounded-2xl shadow-2xl" controls />}
                                   {detectionMode === MediaType.AUDIO && (
                                     <div className="p-20 flex flex-col items-center gap-10 bg-[#0B1C2D]/80 min-h-[400px] justify-center w-full">
                                       <div className="w-24 h-24 rounded-full bg-[#FF5C5C]/10 flex items-center justify-center text-[#FF5C5C] border border-[#FF5C5C]/20 shadow-2xl animate-pulse">
                                         <Mic className="w-12 h-12" />
                                       </div>
                                       <audio src={mediaPreview!} className="w-full max-w-md h-12 accent-[#1F7AFF]" controls />
                                       <div className="text-center space-y-2">
                                          <p className="text-sm text-white font-hero uppercase tracking-widest">{currentFileName}</p>
                                          <p className="text-[10px] text-slate-500 font-subheading uppercase tracking-widest">{currentFileSize}</p>
                                       </div>
                                     </div>
                                   )}
                                 </div>
                               )}
                               <button 
                                 onClick={resetAll} 
                                 className="absolute top-8 right-8 bg-[#FF5C5C] p-5 rounded-full hover:bg-red-600 transition-all shadow-2xl hover:scale-110 active:scale-90 z-20"
                               >
                                 <Trash2 className="w-7 h-7 text-white" />
                               </button>
                            </div>
                          </div>
                        ) : null}

                        <button 
                          disabled={isAnalyzing || isUploading || (detectionMode === MediaType.TEXT ? (!textInput.trim() && !mediaPreview) : !mediaPreview)}
                          onClick={handleAnalysis}
                          className="w-full py-7 primary-btn-gradient disabled:opacity-50 text-white font-button rounded-[24px] transition-all flex items-center justify-center gap-5 shadow-2xl shadow-[#1F7AFF]/30 uppercase tracking-[0.3em] text-2xl hover:scale-[1.01] active:scale-95 mt-6 border border-white/5"
                        >
                          {isAnalyzing ? <><RefreshCcw className="w-8 h-8 animate-spin" /> Forensic Mapping...</> : <><Search className="w-8 h-8" /> Execute Forensic Scan</>}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div className="bg-[#0B1C2D]/40 backdrop-blur-2xl border border-white/5 rounded-[40px] p-10 flex flex-col items-center justify-center text-center space-y-10 shadow-inner min-h-[450px]">
                        <ShieldCheck className="w-24 h-24 text-[#1F7AFF] " />
                        <h3 className="text-2xl font-hero text-white uppercase tracking-widest">Active Sentinel</h3>
                        <p className="text-slate-400 text-lg leading-relaxed font-body">Truelens utilizes high-fidelity verification logic to identify synthesized patterns invisible to the naked eye.</p>
                        {detectionMode === MediaType.TEXT && (
                           <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-[10px] text-slate-500 uppercase tracking-widest leading-loose">
                              <p>Multilingual (EN, HI, GU, BN)</p>
                              <p>High-Precision OCR Analysis</p>
                              <p>Cross-Domain News Grounding</p>
                           </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <ResultPage 
                  result={result} 
                  onReset={resetAll} 
                  originalContent={detectionMode === MediaType.TEXT ? (textEntryMode === 'write' ? textInput : mediaPreview!) : mediaPreview || undefined} 
                />
              )}
            </div>
          )}

          {activeTab === 'features' && <ArchitectureDiagram />}
          {activeTab === 'about' && (
            <div className="max-w-7xl mx-auto px-6 py-16 md:py-32 space-y-32 animate-fade-in">
              <ScrollReveal className="text-center space-y-12 max-w-5xl mx-auto">
                <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#1F7AFF]/10 border border-[#1F7AFF]/20 text-[10px] font-hero uppercase tracking-[0.4em] text-[#1F7AFF] mb-4">
                  Vision & Digital Integrity
                </div>
                <h2 className="text-7xl md:text-[140px] font-hero text-white tracking-tighter uppercase leading-[0.85]">
                  The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1F7AFF] via-[#4ED7F1] to-[#2EFF9A]">Mission</span>
                </h2>
                <div className="h-1 w-40 bg-gradient-to-r from-[#1F7AFF] to-transparent mx-auto rounded-full mb-12" />
                <p className="text-slate-400 text-2xl md:text-5xl leading-[1.2] font-hero tracking-tight max-w-5xl mx-auto">
                  In an era of ubiquitous <span className="text-white">synthetic media</span>, 
                  <span className="text-white"> Truelens</span> stands as a beacon of 
                  <span className="text-white"> digital integrity</span>. Our lab is dedicated 
                  to identifying <span className="text-white">neural artifacts</span> in the 
                  global information stream.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <div className="relative px-6">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1F7AFF]/5 to-transparent pointer-events-none rounded-[80px] blur-[100px]" />
                  <InfoSections />
                </div>
              </ScrollReveal>

              {/* How We Think Interactive Strip */}
              <ScrollReveal delay={150}>
                <div className="py-20 space-y-16">
                  <div className="text-center space-y-4">
                    <h3 className="text-4xl font-hero text-white uppercase tracking-widest">How We Think</h3>
                    <p className="text-slate-500 font-subheading">A deep-dive into our neural decision-making pipeline.</p>
                  </div>
                  <HowWeThinkStrip />
                </div>
              </ScrollReveal>

              {/* Lab Values Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {[
                  { 
                    title: "Transparency", 
                    desc: "Every verdict is explainable. We provide high-fidelity proof heatmaps so you can see where AI logic fails.", 
                    icon: Eye,
                    color: "#1F7AFF"
                  },
                  { 
                    title: "Neutrality", 
                    desc: "Our neural core is trained on global datasets to identify regional misinformation trends without bias.", 
                    icon: Target,
                    color: "#2EFF9A"
                  },
                  { 
                    title: "Innovation", 
                    desc: "The synthetic frontier moves fast. We release daily kernel updates to counter the latest deepfake models.", 
                    icon: Rocket,
                    color: "#4ED7F1"
                  }
                ].map((value, i) => (
                  <ScrollReveal key={i} delay={i * 200} className="group p-12 rounded-[56px] bg-[#0B1C2D]/30 border border-white/5 hover:bg-[#0B1C2D]/50 hover:border-[#1F7AFF]/30 transition-all duration-700 shadow-xl overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative z-10">
                      <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500 border border-white/5">
                        <value.icon className="w-10 h-10 transition-colors" style={{ color: value.color }} />
                      </div>
                      <h3 className="text-3xl font-hero text-white uppercase tracking-tight mb-6 group-hover:text-[#4ED7F1] transition-colors">{value.title}</h3>
                      <p className="text-slate-500 leading-relaxed font-body text-lg">{value.desc}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'contact' && (
            <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 space-y-24 animate-fade-in">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                 <div className="space-y-12">
                   <header className="space-y-4">
                    <h2 className="text-4xl md:text-7xl font-hero text-white tracking-tighter uppercase">Initiate Secure Communication</h2>
                    <p className="text-slate-500 text-xl font-subheading">Your message will be analyzed, encrypted, and routed to the appropriate TruLens forensic team.</p>
                   </header>
                   <div className="space-y-6">
                     {/* Intelligence Card */}
                     <div className="p-8 rounded-[32px] bg-white/5 border border-white/5 hover:bg-[#1F7AFF]/5 hover:border-[#1F7AFF]/30 transition-all duration-500 group relative overflow-hidden shadow-lg hover:shadow-[0_0_40_px_rgba(31,122,255,0.1)] cursor-default">
                        <div className="absolute top-6 right-8 flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#2EFF9A] shadow-[0_0_8_px_#2EFF9A] animate-pulse" />
                          <span className="text-[8_px] font-hero text-[#2EFF9A] uppercase tracking-widest">Active</span>
                        </div>
                        <div className="flex gap-6 items-center">
                          <div className="w-16 h-16 rounded-2xl bg-black/40 flex items-center justify-center text-[#1F7AFF] group-hover:scale-110 transition-transform duration-500 border border-white/5 shadow-xl">
                            <Mail className="w-8 h-8" />
                          </div>
                          <div className="space-y-1">
                            <p className="text-[10_px] font-subheading text-slate-500 uppercase tracking-widest">Intelligence Channel</p>
                            <p className="text-xl font-hero text-white group-hover:text-[#4ED7F1] transition-colors">intelligence@truelens.ai</p>
                            <p className="text-[11_px] text-slate-400 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">Primary research & verification channel</p>
                          </div>
                        </div>
                     </div>

                     {/* Global Support Card */}
                     <div className="p-8 rounded-[32px] bg-white/5 border border-white/5 hover:bg-[#2EFF9A]/5 hover:border-[#2EFF9A]/30 transition-all duration-500 group relative overflow-hidden shadow-lg hover:shadow-[0_0_40_px_rgba(46,255,154,0.1)] cursor-default">
                        <div className="absolute top-6 right-8 flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#2EFF9A] shadow-[0_0_8_px_#2EFF9A] animate-pulse" />
                          <span className="text-[8_px] font-hero text-[#2EFF9A] uppercase tracking-widest">Active</span>
                        </div>
                        <div className="flex gap-6 items-center">
                          <div className="w-16 h-16 rounded-2xl bg-black/40 flex items-center justify-center text-[#2EFF9A] group-hover:scale-110 transition-transform duration-500 border border-white/5 shadow-xl">
                            <Phone className="w-8 h-8" />
                          </div>
                          <div className="space-y-1">
                            <p className="text-[10_px] font-subheading text-slate-500 uppercase tracking-widest">Global Support Node</p>
                            <p className="text-xl font-hero text-white group-hover:text-[#2EFF9A] transition-colors">+1 (888) VERIFY-AI</p>
                            <p className="text-[11_px] text-slate-400 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">24/7 monitored support</p>
                          </div>
                        </div>
                     </div>
                   </div>
                 </div>
                 <div className="bg-[#0B1C2D]/40 border border-white/5 p-8 md:p-12 rounded-[40px] backdrop-blur-2xl shadow-2xl relative overflow-hidden min-h-[500px] flex flex-col">
                    {/* Step Indicator */}
                    <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-hero text-xs ${contactStep === 1 ? 'bg-[#1F7AFF] text-white shadow-lg' : 'bg-white/5 text-slate-500'}`}>1</div>
                        <div className="w-10 h-0.5 bg-white/5" />
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-hero text-xs ${contactStep === 2 ? 'bg-[#1F7AFF] text-white shadow-lg' : 'bg-white/5 text-slate-500'}`}>2</div>
                        <div className="w-10 h-0.5 bg-white/5" />
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-hero text-xs ${contactStep === 3 ? 'bg-[#1F7AFF] text-white shadow-lg' : 'bg-white/5 text-slate-500'}`}>3</div>
                      </div>
                      <span className="text-[10_px] font-hero uppercase tracking-[0.3em] text-slate-500">Step {contactStep} / 3</span>
                    </div>

                    <div className="flex-grow flex flex-col justify-center">
                      {contactStep === 1 ? (
                        <div className="space-y-8 animate-fade-in">
                          <div className="space-y-4">
                            <h3 className="text-2xl font-hero text-white uppercase tracking-tight flex items-center gap-3"><UserCheck className="w-6 h-6 text-[#4ED7F1]" /> Who Are You?</h3>
                            <p className="text-slate-500 text-sm font-body">Identify yourself to help us route your request accurately.</p>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <label className="text-[10_px] font-subheading text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                              <input 
                                type="text" 
                                placeholder="Your Name" 
                                value={contactData.name}
                                onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                                className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:ring-1 focus:ring-[#1F7AFF] transition-all font-body text-sm"
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10_px] font-subheading text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                              <input 
                                type="email" 
                                placeholder="name@example.com" 
                                value={contactData.email}
                                onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                                className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:ring-1 focus:ring-[#1F7AFF] transition-all font-body text-sm"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10_px] font-subheading text-slate-500 uppercase tracking-widest ml-1">Operational Role</label>
                            <select 
                              value={contactData.role}
                              onChange={(e) => setContactData({ ...contactData, role: e.target.value })}
                              className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:ring-1 focus:ring-[#1F7AFF] transition-all font-body text-sm appearance-none cursor-pointer"
                            >
                              <option value="" disabled className="bg-[#0B1C2D]">Select your role...</option>
                              <option value="Student" className="bg-[#0B1C2D]">Student</option>
                              <option value="Researcher" className="bg-[#0B1C2D]">Researcher</option>
                              <option value="Journalist" className="bg-[#0B1C2D]">Journalist</option>
                              <option value="Enterprise" className="bg-[#0B1C2D]">Enterprise</option>
                              <option value="Other" className="bg-[#0B1C2D]">Other</option>
                            </select>
                          </div>
                          <div className="pt-4">
                            <button 
                              disabled={!contactData.name || !contactData.email || !contactData.role}
                              onClick={() => setContactStep(2)}
                              className="w-full py-5 primary-btn-gradient disabled:opacity-50 text-white font-button rounded-2xl transition-all shadow-xl uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95"
                            >
                              Define Purpose <ArrowRight className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      ) : contactStep === 2 ? (
                        <div className="space-y-8 animate-fade-in">
                          <div className="space-y-4 text-center">
                            <h3 className="text-2xl font-hero text-white uppercase tracking-tight">Purpose of Contact</h3>
                            <p className="text-slate-500 text-sm font-body">Select the specialized lane for your inquiry.</p>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[
                              { id: 'verification', title: 'Media Verification', icon: Search, desc: 'Request deep-scan verification for high-impact artifacts.' },
                              { id: 'research', title: 'Research Collaboration', icon: Brain, desc: 'Partner with our lab on neural studies and datasets.' },
                              { id: 'enterprise', title: 'Enterprise Access', icon: Building2, desc: 'Scale investigative tools with specialized API keys.' },
                              { id: 'docs', title: 'Documentation / API', icon: BookOpen, desc: 'Access technical specs and implementation guides.' },
                              { id: 'support', title: 'Technical Support', icon: Wrench, desc: 'Resolve integration issues or operational errors.' }
                            ].map((item) => (
                              <button 
                                key={item.id}
                                onClick={() => setContactData({ ...contactData, purpose: item.id })}
                                className={`p-6 rounded-3xl border transition-all duration-500 flex flex-col items-center gap-4 text-center relative group overflow-hidden ${
                                  contactData.purpose === item.id 
                                    ? 'bg-[#1F7AFF]/10 border-[#1F7AFF] shadow-[0_0_30_px_rgba(31,122,255,0.2)]' 
                                    : 'bg-white/5 border-white/5 hover:border-white/20'
                                }`}
                              >
                                <item.icon className={`w-8 h-8 transition-colors ${contactData.purpose === item.id ? 'text-[#1F7AFF]' : 'text-slate-500'}`} />
                                <span className={`text-[10_px] font-hero uppercase tracking-widest ${contactData.purpose === item.id ? 'text-white' : 'text-slate-400'}`}>{item.title}</span>
                                
                                {contactData.purpose === item.id && (
                                  <p className="text-[10_px] text-slate-500 font-body leading-relaxed animate-fade-in">
                                    {item.desc}
                                  </p>
                                )}
                              </button>
                            ))}
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <button 
                              onClick={() => setContactStep(1)}
                              className="py-5 bg-white/5 hover:bg-white/10 text-white font-button rounded-2xl transition-all border border-white/5 flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
                            >
                              <ChevronLeft className="w-5 h-5" /> Back
                            </button>
                            <button 
                              disabled={!contactData.purpose}
                              onClick={() => setContactStep(3)}
                              className="py-5 primary-btn-gradient disabled:opacity-50 text-white font-button rounded-2xl transition-all shadow-xl uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 text-xs"
                            >
                              Continue to Payload <ArrowRight className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-8 animate-fade-in">
                          <div className="space-y-4">
                            <h3 className="text-2xl font-hero text-white uppercase tracking-tight flex items-center gap-3"><FileCode className="w-6 h-6 text-[#2EFF9A]" /> Secure Message Payload</h3>
                            <p className="text-slate-500 text-sm font-body">Detail your request or investigative findings for our team.</p>
                          </div>
                          <div className="space-y-2 relative">
                            <div className="flex justify-between items-center mb-1 ml-1">
                              <label className="text-[10_px] font-subheading text-slate-500 uppercase tracking-widest">Forensic Inquiry</label>
                              <div className="flex items-center gap-2 px-2 py-0.5 bg-[#2EFF9A]/10 border border-[#2EFF9A]/20 rounded-md">
                                <Lock className="w-2.5 h-2.5 text-[#2EFF9A]" />
                                <span className="text-[8_px] font-hero text-[#2EFF9A] uppercase tracking-widest">Sensitive data protected</span>
                              </div>
                            </div>
                            <textarea 
                              placeholder="Describe your verification requirement or inquiry…" 
                              value={contactData.message}
                              onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                              className="w-full h-48 bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:ring-1 focus:ring-[#1F7AFF] transition-all resize-none font-body text-sm"
                            />
                            <div className="absolute bottom-4 right-5 text-[10_px] font-confidence text-slate-600 uppercase tracking-widest">
                              {contactData.message.length} chars
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <button 
                              onClick={() => setContactStep(2)}
                              className="py-5 bg-white/5 hover:bg-white/10 text-white font-button rounded-2xl transition-all border border-white/5 flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
                            >
                              <ChevronLeft className="w-5 h-5" /> Back
                            </button>
                            <button 
                              disabled={!contactData.message}
                              onClick={() => {
                                alert("Transmission received. Forensic routing in progress.");
                                setContactStep(1);
                                setContactData({ ...contactData, purpose: '', message: '' });
                              }}
                              className="py-5 primary-btn-gradient disabled:opacity-50 text-white font-button rounded-2xl transition-all shadow-xl uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 text-xs"
                            >
                              <Send className="w-5 h-5" /> Dispatch
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                 </div>
               </div>

               {/* Trust & Assurance Section */}
               <div className="w-full p-8 rounded-[40px] bg-white/5 border border-white/5 backdrop-blur-xl animate-slide-up flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 group hover:bg-white/[0.07] transition-all duration-700">
                  <div className="flex items-center gap-4">
                    <ShieldCheck className="w-10 h-10 text-[#2EFF9A] drop-shadow-[0_0_10_px_rgba(46,255,154,0.3)]" />
                    <div>
                      <h4 className="text-xl font-hero text-white uppercase tracking-tight">Communication Assurance</h4>
                      <p className="text-xs text-slate-500 font-subheading uppercase tracking-widest">Protocol-Level Safety</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-center gap-8 md:gap-16">
                    <div className="flex items-center gap-3 group/item">
                       <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-[#1F7AFF] group-hover/item:scale-110 transition-transform">
                          <Lock className="w-5 h-5" />
                       </div>
                       <span className="text-xs font-hero text-slate-300 uppercase tracking-widest">End-to-end encryption</span>
                    </div>
                    <div className="flex items-center gap-3 group/item">
                       <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-[#4ED7F1] group-hover/item:scale-110 transition-transform">
                          <Brain className="w-5 h-5" />
                       </div>
                       <span className="text-xs font-hero text-slate-300 uppercase tracking-widest">AI-assisted routing</span>
                    </div>
                    <div className="flex items-center gap-3 group/item">
                       <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-[#2EFF9A] group-hover/item:scale-110 transition-transform">
                          <ShieldAlert className="w-5 h-5" />
                       </div>
                       <span className="text-xs font-hero text-slate-300 uppercase tracking-widest">No data retention beyond resolution</span>
                    </div>
                  </div>
               </div>
            </div>
          )}
          {activeTab === 'history' && (
            <div className="max-w-4xl mx-auto px-6 py-16 md:py-24 space-y-12 animate-fade-in font-body">
               <header className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-10 gap-6">
                 <div className="space-y-2">
                   <h2 className="text-4xl md:text-5xl font-hero text-white tracking-tight uppercase">Forensic Archives</h2>
                   <p className="text-slate-500 font-subheading">A persistent record of your verified digital artifacts.</p>
                 </div>
                 <button onClick={() => { setHistory([]); localStorage.removeItem('forensics_history'); }} className="px-5 py-2.5 bg-[#FF5C5C]/10 hover:bg-[#FF5C5C]/20 text-[#FF5C5C] rounded-xl text-xs font-button uppercase tracking-widest transition-all">
                   Purge Records
                 </button>
               </header>
               <div className="space-y-6">
                 {history.length === 0 ? (
                   <p className="py-32 text-center text-slate-500 text-xl font-hero uppercase tracking-widest border border-dashed border-white/5 rounded-3xl">No active case records found</p>
                 ) : (
                   history.map((item) => (
                     <div key={item.id} onClick={() => { setResult(item.result); setActiveTab('detect'); }} className="p-6 md:p-8 bg-[#0B1C2D]/40 border border-white/5 rounded-3xl hover:border-[#1F7AFF]/50 transition-all cursor-pointer flex items-center justify-between group">
                       <div className="flex items-center gap-6">
                          <div className={`p-4 rounded-2xl bg-black/40 ${item.result.isAuthentic ? 'text-[#2EFF9A]' : 'text-[#FF5C5C]'}`}>
                            {item.type === MediaType.TEXT && <TextIcon className="w-6 h-6" />}
                            {item.type === MediaType.IMAGE && <ImageIcon className="w-6 h-6" />}
                            {item.type === MediaType.AUDIO && <Mic className="w-6 h-6" />}
                            {item.type === MediaType.VIDEO && <VideoIcon className="w-6 h-6" />}
                          </div>
                          <div>
                            <p className="text-white text-lg font-hero flex items-center gap-3">
                              {item.fileName || 'Analyzed Content'}
                              <span className={`text-[9_px] px-2 py-0.5 rounded-full border ${item.result.isAuthentic ? 'border-[#2EFF9A]/30 text-[#2EFF9A]' : 'border-[#FF5C5C]/30 text-[#FF5C5C]'} uppercase`}>
                                {item.result.isAuthentic ? 'Real' : 'Fake'}
                              </span>
                            </p>
                            <p className="text-xs text-slate-500 font-subheading">{new Date(item.timestamp).toLocaleString()}</p>
                          </div>
                       </div>
                       <ChevronRight className="w-6 h-6 text-slate-700 group-hover:text-white transition-all" />
                     </div>
                   ))
                 )}
               </div>
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-white/5 py-16 md:py-24 glass mt-auto">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-20 font-body">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-8 h-8 text-[#1F7AFF]" />
              <span className="text-2xl font-hero tracking-tighter text-white">True<span className="text-[#1F7AFF]">lens</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed font-body">Digital media forensics lab. Authenticating humanity in a synthesized world. Powered by deep neural artifact detection.</p>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-button text-slate-300 uppercase tracking-[0.3em]">Compliance</h4>
            <ul className="space-y-2 text-sm text-slate-500 font-body">
              <li className="hover:text-[#4ED7F1] cursor-pointer transition-colors">Forensic Privacy Protocol</li>
              <li className="hover:text-[#4ED7F1] cursor-pointer transition-colors">Operational Terms</li>
              <li className="hover:text-[#4ED7F1] cursor-pointer transition-colors">AI Ethics Code</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-button text-slate-300 uppercase tracking-[0.3em]">Neural Support</h4>
            <ul className="space-y-2 text-sm text-slate-500 font-body">
              <li>intelligence@truelens.ai</li>
              <li>+1 (888) VERIFY-AI</li>
              <li>Lab Status: Operational</li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-xs font-button text-slate-300 uppercase tracking-[0.3em]">Social Feed</h4>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white/5 border border-white/5 rounded-xl hover:bg-[#1F7AFF] hover:border-[#1F7AFF] transition-all hover:scale-110 shadow-lg" title="Twitter/X"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-3 bg-white/5 border border-white/5 rounded-xl hover:bg-[#0B1C2D] hover:border-[#1F7AFF] transition-all hover:scale-110 shadow-lg" title="LinkedIn"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="p-3 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all hover:scale-110 shadow-lg" title="GitHub"><Github className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;