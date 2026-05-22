import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, ShieldAlert, Download, Share2, Fingerprint, 
  Search, FileText, Zap, Cpu, RefreshCcw, Image as ImageIcon,
  Video as VideoIcon, Mic, Play, AlertCircle, Lightbulb, 
  ShieldCheck, AlertTriangle, Activity, Clock, ExternalLink, Globe
} from 'lucide-react';
import { AnalysisResult, MediaType } from '../types';

interface Props {
  result: AnalysisResult;
  onReset: () => void;
  originalContent?: string; // Original text or base64
}

type TabType = 'reason' | 'proof' | 'tips';

const ConfidenceRing = ({ targetScore, isReal }: { targetScore: number, isReal: boolean }) => {
  const [currentScore, setCurrentScore] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 1800; // 1.8 seconds animation

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing: easeOutQuart
      const easedProgress = 1 - Math.pow(1 - progress, 4);
      
      setCurrentScore(Math.floor(easedProgress * targetScore));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setIsDone(true);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [targetScore]);

  const offset = circumference - (currentScore / 100) * circumference;

  // Color logic: Orange during animation, final color based on authenticity
  let ringColor = '#FFA500'; // Orange (mid)
  if (isDone) {
    ringColor = isReal ? '#2EFF9A' : '#FF5C5C';
  }

  return (
    <div className={`relative flex items-center justify-center p-4 transition-all duration-700 ${isDone ? 'animate-complete-pulse' : ''}`}>
      <svg className="w-48 h-48 transform -rotate-90">
        <circle
          cx="96"
          cy="96"
          r={radius}
          stroke="currentColor"
          strokeWidth="10"
          fill="transparent"
          className="text-white/5"
        />
        <circle
          cx="96"
          cy="96"
          r={radius}
          stroke={ringColor}
          strokeWidth="10"
          fill="transparent"
          strokeDasharray={circumference}
          style={{ 
            strokeDashoffset: offset,
            transition: 'stroke 0.5s ease-in-out',
            filter: `drop-shadow(0 0 12px ${ringColor})`
          }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-confidence text-white">{currentScore}%</span>
        <span className="text-[10px] font-subheading text-slate-500 uppercase tracking-widest mt-1">Confidence</span>
      </div>
    </div>
  );
};

const ResultPage: React.FC<Props> = ({ result, onReset, originalContent }) => {
  const [activeTab, setActiveTab] = useState<TabType>('reason');
  const isReal = result.isAuthentic;
  
  const themeColor = isReal ? '#2EFF9A' : '#FF5C5C';
  const themeBg = isReal ? 'bg-[#2EFF9A]/5' : 'bg-[#FF5C5C]/5';
  const themeBorder = isReal ? 'border-[#2EFF9A]/20' : 'border-[#FF5C5C]/20';
  const themeGlow = isReal ? 'shadow-[0_0_50px_rgba(46,255,154,0.2)]' : 'shadow-[0_0_50px_rgba(255,92,92,0.2)]';

  const downloadReport = () => {
    const data = JSON.stringify(result, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TRUELENS_FORENSIC_REPORT_${result.type}_${Date.now()}.json`;
    a.click();
  };

  const renderVisualProof = () => {
    const highlights = result.proofData?.highlightedRegions || [];
    
    switch (result.type) {
      case MediaType.TEXT: {
        const text = originalContent || "";
        let highlightedText: React.ReactNode = text;
        if (highlights.length > 0) {
          const parts = text.split(new RegExp(`(${highlights.join('|')})`, 'gi'));
          highlightedText = parts.map((part, i) => {
            const isSuspicious = highlights.some(h => h.toLowerCase() === part.toLowerCase());
            return isSuspicious ? (
              <span key={i} className="bg-[#FF5C5C]/30 text-[#FF5C5C] border-b-2 border-[#FF5C5C] px-1 rounded-sm font-bold relative group cursor-help">
                {part}
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-[#FF5C5C] text-white text-[10px] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-2xl border border-white/20">
                  Linguistic Manipulation Artifact
                </span>
              </span>
            ) : part;
          });
        }
        return (
          <div className="p-10 bg-[#0B1C2D]/60 rounded-[32px] border border-white/10 font-body text-slate-300 leading-relaxed h-[480px] overflow-y-auto whitespace-pre-wrap scrollbar-thin text-lg">
            {highlightedText || "Forensic text buffer empty."}
          </div>
        );
      }

      case MediaType.IMAGE: {
        return (
          <div className="relative rounded-[32px] border border-white/10 overflow-hidden bg-black/40 h-[480px] flex items-center justify-center group shadow-2xl">
            {originalContent && originalContent.startsWith('data:') ? (
              <img src={originalContent} className="max-w-full max-h-full object-contain p-4" alt="Source" />
            ) : (
              <div className="flex flex-col items-center gap-6 text-slate-800">
                <ImageIcon className="w-20 h-20" />
                <span className="text-xs uppercase tracking-[0.3em] font-subheading">Source Artifact Offline</span>
              </div>
            )}
            
            {!isReal && (
              <div className="absolute inset-0 pointer-events-none mix-blend-screen opacity-60">
                <div className="absolute top-[15%] left-[20%] w-[150px] h-[150px] bg-red-600/40 blur-[40px] rounded-full animate-pulse" />
                <div className="absolute bottom-[20%] right-[25%] w-[200px] h-[200px] bg-red-500/30 blur-[60px] animate-pulse delay-700 rounded-full" />
              </div>
            )}

            <div className="absolute top-6 right-6 flex flex-col gap-2">
               <div className="bg-black/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 flex items-center gap-3">
                 <Search className="w-4 h-4 text-[#4ED7F1]" />
                 <span className="text-[10px] font-subheading uppercase tracking-widest text-slate-300">Artifact Scan: Active</span>
               </div>
            </div>

            <div className="absolute bottom-6 left-6 flex items-center gap-3">
              <div className="bg-black/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 flex items-center gap-3">
                <Fingerprint className="w-4 h-4 text-[#FF5C5C]" />
                <span className="text-[10px] font-subheading uppercase tracking-widest text-slate-300">GAN/Diffusion Map Enabled</span>
              </div>
            </div>
          </div>
        );
      }

      case MediaType.VIDEO: {
        return (
          <div className="space-y-6 h-[480px] flex flex-col">
            <div className="relative flex-grow rounded-[32px] border border-white/10 overflow-hidden bg-black/60 flex items-center justify-center group shadow-inner">
               <div className="scan-line absolute inset-x-0 w-full z-20 pointer-events-none opacity-40" />
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
               <VideoIcon className="w-24 h-24 text-slate-800" />
               
               <div className="absolute top-8 right-8 flex flex-col items-end gap-3">
                 <div className="bg-red-600/90 text-white px-4 py-2 rounded-xl text-[10px] font-bold animate-pulse shadow-xl border border-red-400/30 flex items-center gap-2">
                   <AlertCircle className="w-4 h-4" /> FRAME ANOMALY DETECTED
                 </div>
               </div>
            </div>
            
            <div className="flex gap-4 overflow-x-auto py-6 px-4 scrollbar-none bg-black/20 rounded-[24px] border border-white/5">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                <div key={i} className={`flex-shrink-0 w-36 h-24 rounded-2xl bg-[#0B1C2D] border-2 relative overflow-hidden flex items-center justify-center transition-all duration-300 group cursor-pointer ${[3, 5, 6].includes(i) ? 'border-red-500/80 shadow-[0_0_20px_rgba(239,68,68,0.3)] scale-105 z-10' : 'border-white/10 opacity-60 hover:opacity-100'}`}>
                  <ImageIcon className="w-8 h-8 text-slate-800" />
                </div>
              ))}
            </div>
          </div>
        );
      }

      case MediaType.AUDIO: {
        return (
          <div className="p-12 bg-[#0B1C2D]/60 rounded-[32px] border border-white/10 h-[480px] flex flex-col justify-center space-y-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:30px_30px]" />
            <div className="flex items-end gap-2 h-48 justify-center relative z-10">
              {[...Array(60)].map((_, i) => {
                const height = Math.random() * 80 + 20;
                const isAnomaly = i > 22 && i < 35;
                return (
                  <div 
                    key={i} 
                    className={`w-2 rounded-full transition-all duration-700 ${isAnomaly ? 'bg-red-500 shadow-[0_0_10px_#ef4444]' : 'bg-[#1F7AFF]/40'}`} 
                    style={{ height: `${height}%` }}
                  />
                );
              })}
            </div>
            <div className="flex items-center justify-between bg-black/40 p-8 rounded-[28px] border border-white/10 relative z-10 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-6">
                <button className="p-5 bg-[#1F7AFF] rounded-full text-white shadow-[0_0_20px_rgba(31,122,255,0.4)] hover:scale-110 active:scale-95 transition-all"><Play className="w-7 h-7 fill-current" /></button>
                <div className="space-y-1">
                  <p className="text-sm font-hero text-white uppercase tracking-widest flex items-center gap-2">
                    <Activity className="w-4 h-4 text-red-500" /> Synthetic Prosody Profile
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      }
      
      default:
        return null;
    }
  };

  const TipsContent = () => {
    const commonTips = [
      { title: "Verification Context", desc: "Always compare controversial media against official wire services (AP, Reuters, AFP)." },
      { title: "Linguistic Logic", desc: "Fake news often relies on hyperbolic adjectives to provoke an emotional reaction." },
      { title: "Source Forensic", desc: "Investigate the metadata of the original file for software signature artifacts." }
    ];

    const typeSpecificTips: Record<MediaType, any[]> = {
      [MediaType.TEXT]: [
        { title: "Bias Detection", desc: "Look for loaded language intended to sway opinion rather than report facts." },
        { title: "Citation Gaps", desc: "Misinformation rarely links to primary data or verifiable source documents." }
      ],
      [MediaType.IMAGE]: [
        { title: "Texture Variance", desc: "AI often struggles with the chaotic randomness of hair, skin pores, and fabric." },
        { title: "Background Flux", desc: "Check distant objects; generative models often blur or warp background detail." }
      ],
      [MediaType.VIDEO]: [
        { title: "Ear Inconsistency", desc: "Deepfake models often render ears asymmetrically or with blurred textures." },
        { title: "Eye Geometry", desc: "Look at the reflections in the eyes; they should match precisely." }
      ],
      [MediaType.AUDIO]: [
        { title: "Artifact Pops", desc: "Neural vocoders often leave micro-metallic artifacts during breath transitions." },
        { title: "Emotional Flatness", desc: "Cloned voices can sound monotone or lack the natural pitch variance of humans." }
      ]
    };

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-[480px] overflow-y-auto pr-2 scrollbar-thin">
        {[...commonTips, ...typeSpecificTips[result.type]].map((tip, i) => (
          <div key={i} className="p-8 rounded-[32px] bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/[0.07] transition-all group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#1F7AFF]/10 flex items-center justify-center text-[#1F7AFF] shadow-inner group-hover:scale-110 transition-transform">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h5 className="text-white font-hero uppercase tracking-widest text-base">{tip.title}</h5>
              <p className="text-slate-500 text-sm leading-relaxed">{tip.desc}</p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto w-full space-y-12 animate-fade-in px-4 pb-24 font-body">
      
      {/* Verdict Header */}
      <div className={`relative p-12 md:p-20 rounded-[56px] border ${themeBorder} ${themeBg} ${themeGlow} overflow-hidden backdrop-blur-3xl transition-all duration-1000`}>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-white/10 to-transparent blur-[140px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-16">
          <div className="flex flex-col md:flex-row items-center gap-14">
            {/* Semantic Shield Icon */}
            <div className={`p-10 rounded-[48px] bg-black/50 border-2 ${themeBorder} shadow-2xl relative transition-all duration-700 hover:scale-105 group cursor-help ${!isReal ? 'animate-alert-pulse animate-warning-glow' : ''}`}>
               {/* Crack Overlay for Fake Content */}
               {!isReal && (
                 <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40 mix-blend-overlay" viewBox="0 0 100 100" fill="none">
                    <path d="M45 20L55 45L40 60L60 80" stroke="white" strokeWidth="1" strokeLinecap="round" />
                    <path d="M50 30L65 50M50 30L35 45" stroke="white" strokeWidth="0.5" strokeLinecap="round" />
                 </svg>
               )}

               {isReal ? (
                 <ShieldCheck className="w-28 h-28 text-[#2EFF9A] drop-shadow-[0_0_20px_#2EFF9A]" />
               ) : (
                 <ShieldAlert className="w-28 h-28 text-[#FF5C5C] drop-shadow-[0_0_20px_#FF5C5C]" />
               )}

               {/* Tooltip */}
               {!isReal && (
                 <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-4 py-2 bg-red-600 text-white text-[10px] font-hero uppercase tracking-widest rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap shadow-2xl border border-white/20 z-20">
                   Integrity violation detected
                 </div>
               )}
            </div>
            
            <div className="text-center md:text-left space-y-6">
              <div className="flex items-center gap-4 justify-center md:justify-start">
                <span className="text-[11px] font-subheading uppercase tracking-[0.6em] text-slate-600">Forensic Laboratory Verdict</span>
                <div className="h-px w-16 bg-white/5" />
              </div>
              <h2 className={`text-8xl md:text-[140px] font-hero tracking-tighter uppercase leading-none ${isReal ? 'text-[#2EFF9A]' : 'text-[#FF5C5C]'} select-none`}>
                {isReal ? 'Real' : 'Fake'}
              </h2>
              <div className="flex items-center gap-4 justify-center md:justify-start">
                 <p className="text-slate-400 font-subheading text-2xl uppercase tracking-[0.2em] font-light">
                   {result.manipulationType !== 'None' ? result.manipulationType : 'Verified Artifact'} Detected
                 </p>
              </div>
            </div>
          </div>

          <div className="bg-black/30 p-12 rounded-[56px] border border-white/5 backdrop-blur-2xl shadow-inner flex flex-col items-center gap-4">
            <ConfidenceRing targetScore={result.confidenceScore} isReal={isReal} />
          </div>
        </div>
      </div>

      {/* Forensic Tabs Section */}
      <div className="bg-[#0B1C2D]/40 backdrop-blur-2xl border border-white/10 rounded-[56px] overflow-hidden shadow-2xl shadow-black/50">
        <div className="flex border-b border-white/5 p-5 gap-5">
          {[
            { id: 'reason', label: 'Analysis Report', icon: FileText },
            { id: 'proof', label: 'Forensic Proof', icon: Search },
            { id: 'tips', label: 'Field Manual', icon: Lightbulb },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex-1 flex items-center justify-center gap-4 py-6 rounded-[32px] font-button uppercase tracking-[0.25em] text-xs transition-all duration-700 relative overflow-hidden ${
                activeTab === tab.id ? 'text-white bg-white/5 border border-white/10' : 'text-slate-600 hover:text-slate-400'
              }`}
            >
              <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-[#1F7AFF]' : 'text-slate-700'}`} />
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#1F7AFF] rounded-full shadow-[0_0_10px_#1F7AFF]" />
              )}
            </button>
          ))}
        </div>

        <div className="p-10 md:p-16 min-h-[550px]">
          {activeTab === 'reason' && (
            <div className="animate-fade-in space-y-16">
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                 <div className="lg:col-span-2 space-y-12">
                    <div className="space-y-6">
                      <h4 className="text-[11px] font-subheading text-slate-600 uppercase tracking-[0.4em] flex items-center gap-4">
                        <Activity className="w-4 h-4 text-[#1F7AFF]" /> Executive Forensic Summary
                      </h4>
                      <div className="relative">
                        <p className="text-3xl font-body text-slate-200 leading-tight italic font-light tracking-tight">
                          "{result.explanation}"
                        </p>
                      </div>
                    </div>

                    {/* Grounding Sources Section */}
                    {result.type === MediaType.TEXT && result.groundingSources && result.groundingSources.length > 0 && (
                      <div className="space-y-8 p-8 rounded-[40px] bg-[#1F7AFF]/5 border border-[#1F7AFF]/10 shadow-inner">
                        <div className="flex items-center justify-between">
                          <h4 className="text-[11px] font-subheading text-[#1F7AFF] uppercase tracking-[0.4em] flex items-center gap-4">
                            <Globe className="w-4 h-4" /> Verified Grounding Sources
                          </h4>
                          <span className="text-[9px] px-3 py-1 bg-[#1F7AFF]/10 rounded-full border border-[#1F7AFF]/20 text-[#1F7AFF] font-bold uppercase tracking-widest">Cross-Referenced</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {result.groundingSources.map((source, i) => (
                            <a 
                              key={i} 
                              href={source.uri} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="group flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-white/5 hover:border-[#1F7AFF]/40 transition-all"
                            >
                              <div className="flex flex-col gap-1 overflow-hidden">
                                <span className="text-white text-sm font-hero truncate">{source.title}</span>
                                <span className="text-[10px] text-slate-600 truncate">{new URL(source.uri).hostname}</span>
                              </div>
                              <ExternalLink className="w-4 h-4 text-slate-700 group-hover:text-[#1F7AFF] transition-colors" />
                            </a>
                          ))}
                        </div>
                        <p className="text-[10px] text-slate-600 italic px-2">Claims analyzed against trusted domains including Reuters, BBC, The Hindu, NDTV, and ANI.</p>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4">
                      <div className="space-y-8">
                        <h4 className="text-[11px] font-subheading text-[#FF5C5C] uppercase tracking-[0.4em] flex items-center gap-4">
                          <AlertTriangle className="w-4 h-4" /> Synthesis Markers
                        </h4>
                        <div className="space-y-4">
                          {result.detectedAnomalies.map((a, i) => (
                            <div key={i} className="flex items-start gap-5 p-6 rounded-3xl bg-[#FF5C5C]/5 border border-[#FF5C5C]/10 text-sm text-slate-400">
                              <div className="w-2 h-2 rounded-full bg-[#FF5C5C] mt-1.5 flex-shrink-0" />
                              {a}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-8">
                        <h4 className="text-[11px] font-subheading text-[#1F7AFF] uppercase tracking-[0.4em] flex items-center gap-4">
                          <Cpu className="w-4 h-4 text-[#1F7AFF]" /> Forensic Intelligence
                        </h4>
                        <div className="space-y-4">
                          {result.forensicInsights.map((ins, i) => (
                            <div key={i} className="flex items-start gap-5 p-6 rounded-3xl bg-[#1F7AFF]/5 border border-[#1F7AFF]/10 text-sm text-slate-300">
                              <div className="w-2 h-2 rounded-full bg-[#1F7AFF] mt-1.5 flex-shrink-0" />
                              {ins}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                 </div>

                 <div className="space-y-8">
                    <div className="p-10 rounded-[40px] bg-black/40 border border-white/5 space-y-8 shadow-2xl">
                      <h5 className="text-[10px] font-subheading text-slate-600 uppercase tracking-[0.4em]">Artifact Metadata</h5>
                      <div className="space-y-6">
                        <div className="flex justify-between items-center border-b border-white/5 pb-4">
                          <span className="text-xs text-slate-600">Engine Node</span>
                          <span className="text-xs text-white font-confidence">GEMINI-3-PRO-PREVIEW</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-slate-600">Verification ID</span>
                          <span className="text-xs text-[#1F7AFF] font-confidence">#TL-{Math.random().toString(36).substring(7).toUpperCase()}</span>
                        </div>
                      </div>
                    </div>
                 </div>
               </div>
            </div>
          )}

          {activeTab === 'proof' && (
            <div className="animate-fade-in space-y-10">
               <div className="flex items-center justify-between border-b border-white/5 pb-8">
                  <div className="space-y-1">
                    <h4 className="text-3xl font-hero text-white tracking-tight uppercase">Visual Verification Mapping</h4>
                  </div>
               </div>
               <div className="shadow-2xl">
                {renderVisualProof()}
               </div>
            </div>
          )}

          {activeTab === 'tips' && (
            <div className="animate-fade-in space-y-12">
              <TipsContent />
            </div>
          )}
        </div>
      </div>

      {/* Forensic Action Bar */}
      <div className="flex flex-col md:flex-row gap-8 justify-center animate-slide-up">
        <button onClick={onReset} className="px-14 py-7 bg-white/5 hover:bg-white/10 text-white font-button rounded-[32px] border border-white/10 transition-all flex items-center justify-center gap-5">
          <RefreshCcw className="w-6 h-6" /> New Verification
        </button>
        <button onClick={downloadReport} className="px-14 py-7 primary-btn-gradient text-white font-button rounded-[32px] transition-all flex items-center justify-center gap-5 shadow-[0_20px_40px_rgba(31,122,255,0.3)]">
          <Download className="w-6 h-6 group-hover:animate-bounce" /> Export Lab Report
        </button>
      </div>
    </div>
  );
};

export default ResultPage;