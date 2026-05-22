
import React, { useState, useEffect } from 'react';
import { 
  Database, Shield, Zap, Cpu, ArrowRight, ChevronRight, Globe, 
  CheckCircle2, Activity, BarChart3, X, FileSearch, Fingerprint, 
  Lock, Layout, Eye, AlertCircle
} from 'lucide-react';

const ArchitectureDiagram: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const [neuralStatusIndex, setNeuralStatusIndex] = useState(0);

  const neuralMessages = [
    "Analyzing patterns...",
    "Cross-checking sources...",
    "Computing confidence...",
    "Scanning GAN signatures...",
    "Decoding metadata...",
    "Verifying structural integrity..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setNeuralStatusIndex((prev) => (prev + 1) % neuralMessages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    {
      id: 0,
      title: "Media Ingest",
      subtitle: "Step 1: Collection",
      icon: Database,
      color: "#1F7AFF",
      description: "Verification begins with the intake of suspicious artifacts. Truelens extracts metadata, digital signatures, and performs high-speed data normalization.",
      features: ["Multilingual OCR", "Metadata Scraping", "Packet Validation"],
      storyTrigger: "Capturing signal artifacts...",
      expandedDetails: {
        process: "Securely bridges raw digital artifacts into the TrueLens ecosystem. Every input is hashed and validated against known deepfake databases.",
        specifications: [
          "Accepts Text, Image, Audio, Video",
          "Automated Format Detection",
          "Secure P2P Encrypted Upload",
          "Metadata Preservation Layer"
        ],
        exampleOutput: "Source: viral_tweet_ocr.png | Detected Language: Gujarati | Status: Buffered",
        visualTitle: "Signal Normalization",
        visualType: "list"
      }
    },
    {
      id: 1,
      title: "Neural Core",
      subtitle: "Step 2: Analysis",
      icon: Cpu,
      color: "#4ED7F1",
      description: "The engine deconstructs media layer-by-layer. It hunts for pixel irregularities, GAN signatures, and semantic logical fallacies invisible to humans.",
      features: ["GAN Artifact Mapping", "Sentiment Logic Check", "Deep Pattern Sync"],
      storyTrigger: neuralMessages[neuralStatusIndex],
      expandedDetails: {
        process: "Our proprietary transformer-based forensic model scrutinizes content for generative signatures. It cross-references millions of GAN training patterns.",
        specifications: [
          "Pixel-Level Entropy Mapping",
          "Temporal Consistency Checks",
          "Logical Grounding Verification",
          "Spectral Audio Analysis"
        ],
        exampleOutput: "Signature Match: Stable Diffusion v2.1 detected in background texture nodes.",
        visualTitle: "Artifact Heatmap",
        visualType: "heatmap"
      }
    },
    {
      id: 2,
      title: "Forensic Report",
      subtitle: "Step 3: Verdict",
      icon: Shield,
      color: "#2EFF9A",
      description: "Findings are translated into a human-readable report. You receive clear visual proof, confidence scores, and verified grounding sources.",
      features: ["Proof Heatmaps", "Confidence Scoring", "Grounding Sources"],
      storyTrigger: "Final truth revealed to operator.",
      expandedDetails: {
        process: "Synthesizes raw neural findings into a court-admissible forensic report. Every verdict is backed by traceable logic and verified source grounding.",
        specifications: [
          "PDF/JSON Forensic Export",
          "Visual Highlight Maps",
          "Source Reference Grounding",
          "Chain of Custody Tracking"
        ],
        exampleOutput: "Verdict: 98.4% Confidence Score. Synthesis markers identified in facial landmarks.",
        visualTitle: "Confidence Matrix",
        visualType: "score"
      }
    }
  ];

  return (
    <div className="w-full py-24 px-6 animate-fade-in font-body relative">
      <div className="max-w-6xl mx-auto space-y-24">
        
        {/* Interactive Header */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1F7AFF]/10 border border-[#1F7AFF]/20 text-[#1F7AFF] text-[10px] font-hero uppercase tracking-[0.2em] mb-2">
            Interactive Journey
          </div>
          <h2 className="text-5xl md:text-7xl font-hero text-white tracking-tighter uppercase">The Forensic <span className="text-[#1F7AFF]">Flow</span></h2>
          <p className="text-slate-500 text-lg font-subheading">A step-by-step journey through our neural verification pipeline. Click nodes to expand technical details.</p>
        </div>

        {/* Visual Pipeline */}
        <div className="relative bg-[#0B1C2D]/30 backdrop-blur-2xl border border-white/5 rounded-[56px] p-12 md:p-20 shadow-2xl overflow-hidden">
          {/* Connecting Lines with Flow Animation */}
          <div className="absolute top-1/2 left-0 w-full h-1 -translate-y-24 hidden md:block">
            <div className="relative h-full w-full">
              <div className="absolute top-0 left-[20%] w-[30%] h-full bg-white/5 overflow-hidden rounded-full">
                <div 
                  className={`h-full bg-gradient-to-r from-[#1F7AFF] to-[#4ED7F1] transition-all duration-1000 ease-in-out ${activeStep >= 1 ? 'w-full translate-x-0' : 'w-0 -translate-x-full'}`}
                />
                {activeStep === 0 && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1F7AFF]/40 to-transparent animate-[scanning_1.5s_linear_infinite]" />
                )}
              </div>
              <div className="absolute top-0 left-[50%] w-[30%] h-full bg-white/5 overflow-hidden rounded-full">
                <div 
                  className={`h-full bg-gradient-to-r from-[#4ED7F1] to-[#2EFF9A] transition-all duration-1000 ease-in-out ${activeStep >= 2 ? 'w-full translate-x-0' : 'w-0 -translate-x-full'}`}
                />
                {activeStep === 1 && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#4ED7F1]/40 to-transparent animate-[scanning_1.5s_linear_infinite]" />
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === index;
              const isPast = activeStep > index;

              return (
                <div key={step.id} className="relative flex flex-col items-center group">
                  {/* Neural Core Centerpiece Effect */}
                  {index === 1 && isActive && (
                    <div className="absolute inset-0 flex items-center justify-center -translate-y-4">
                      <div className="w-48 h-48 rounded-full bg-[#4ED7F1]/5 blur-[60px] animate-pulse" />
                      <div className="absolute w-40 h-40 border border-[#4ED7F1]/20 rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]" />
                      <div className="absolute w-32 h-32 border border-[#4ED7F1]/10 rounded-full animate-[ping_4s_linear_infinite]" />
                    </div>
                  )}

                  <button
                    onClick={() => {
                      setActiveStep(index);
                      setExpandedStep(index);
                    }}
                    onMouseEnter={() => setActiveStep(index)}
                    className={`relative z-10 w-24 h-24 md:w-36 md:h-36 rounded-[40px] flex items-center justify-center transition-all duration-700 ${
                      isActive 
                        ? 'scale-110 shadow-[0_0_80px_rgba(78,215,241,0.2)] bg-[#0B1C2D] border-2 rotate-3 translate-y-[-8px]' 
                        : isPast 
                          ? 'bg-[#1F7AFF]/10 border border-[#1F7AFF]/30 opacity-80' 
                          : 'bg-[#0B1C2D]/40 border border-white/5 opacity-40 hover:opacity-100 hover:scale-105'
                    }`}
                    style={{ 
                      borderColor: isActive ? step.color : undefined,
                    }}
                  >
                    {isActive && (
                      <div className="absolute inset-[-12px] rounded-[50px] border-2 border-dashed animate-[spin_10s_linear_infinite] opacity-40" style={{ borderColor: step.color }} />
                    )}
                    <Icon 
                      className={`w-10 h-10 md:w-16 md:h-16 transition-all duration-500 ${
                        isActive ? 'animate-pulse text-white' : isPast ? 'text-[#1F7AFF]' : 'text-slate-600'
                      }`} 
                      style={{ color: isActive ? step.color : undefined }}
                    />
                    
                    {/* Pulsing indicator to signal clickability */}
                    <div className="absolute bottom-2 right-2 w-3 h-3 bg-white/20 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>

                  <div className={`mt-10 text-center transition-all duration-700 ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-40'}`}>
                    <h4 className="text-lg font-hero text-white uppercase tracking-widest group-hover:text-[#4ED7F1] transition-colors">{step.title}</h4>
                    <p className="text-[10px] text-slate-500 font-subheading uppercase tracking-[0.3em] mt-1">{step.subtitle}</p>
                    {isActive && (
                       <div className="h-4 overflow-hidden mt-3">
                         <p key={step.storyTrigger} className="text-[9px] text-[#4ED7F1] uppercase tracking-[0.2em] font-bold animate-slide-up">
                           {step.storyTrigger}
                         </p>
                       </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Story Content Card */}
          <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center animate-slide-up" key={activeStep}>
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/5 border border-white/5">
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: steps[activeStep].color }} />
                  <span className="text-[10px] font-hero uppercase tracking-[0.2em] text-slate-400">System Status: {activeStep === 1 ? 'PROCESSING' : 'READY'}</span>
                </div>
                <h3 className="text-4xl md:text-5xl font-hero text-white tracking-tight leading-tight uppercase">
                  {activeStep === 0 && "Capture raw signals from any source."}
                  {activeStep === 1 && "Deconstruct reality with neural forensics."}
                  {activeStep === 2 && "Synthesizing truth into binary proof."}
                </h3>
                <p className="text-slate-400 text-xl leading-relaxed font-body font-light">
                  {steps[activeStep].description}
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                {steps[activeStep].features.map((feature, i) => (
                  <button 
                    key={i} 
                    onClick={() => setExpandedStep(activeStep)}
                    className="px-5 py-3 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3 group/feat transition-all hover:bg-white/10 hover:scale-105"
                  >
                    <Zap className="w-4 h-4 text-[#4ED7F1] transition-transform group-hover/feat:rotate-12" />
                    <span className="text-xs font-hero uppercase tracking-widest text-slate-300 group-hover:text-white">{feature}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative group perspective-1000 cursor-pointer" onClick={() => setExpandedStep(activeStep)}>
              <div className="absolute inset-0 bg-[#4ED7F1]/10 blur-[100px] rounded-full opacity-20 group-hover:opacity-40 transition-opacity" />
              <div className="relative bg-[#0E1117] border border-white/5 rounded-[48px] p-10 md:p-14 shadow-2xl space-y-10 overflow-hidden transform group-hover:rotate-y-1 transition-transform duration-700">
                <div className="scan-line absolute inset-x-0 w-full z-20 opacity-20" />
                
                <div className="space-y-8">
                  <div className="flex items-center justify-between border-b border-white/5 pb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-red-500/50" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                      <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                    <span className="text-[10px] font-confidence text-slate-600 uppercase tracking-widest">truelens_kernel_v3.1</span>
                  </div>

                  <div className="space-y-8 font-confidence text-sm leading-relaxed min-h-[160px]">
                    {activeStep === 0 && (
                      <div className="space-y-3 animate-fade-in">
                        <p className="text-[#1F7AFF] flex items-center gap-3"><ChevronRight className="w-4 h-4" /> [INGEST] Loading payload...</p>
                        <p className="text-slate-500 ml-7">Type: Video Artifact / Audio: Cloned?</p>
                        <p className="text-[#2EFF9A] flex items-center gap-3 animate-pulse"><CheckCircle2 className="w-4 h-4" /> Signal normalized. Passing to Core.</p>
                      </div>
                    )}
                    {activeStep === 1 && (
                      <div className="space-y-6 animate-fade-in">
                        <div className="flex items-center justify-between">
                          <p className="text-[#4ED7F1] flex items-center gap-3"><Activity className="w-4 h-4 animate-pulse" /> [ANALYSIS] Deep Neural Sync...</p>
                          <span className="text-[10px] text-slate-600 animate-pulse">CYCLE: {neuralStatusIndex + 1}/6</span>
                        </div>
                        
                        <div className="grid grid-cols-6 gap-2 h-16 items-end px-2">
                          {[...Array(6)].map((_, i) => (
                            <div key={i} className="flex-1 bg-white/5 rounded-t-lg relative overflow-hidden h-full">
                              <div 
                                className={`absolute bottom-0 w-full bg-[#4ED7F1]/40 rounded-t-lg transition-all duration-1000 ease-in-out`}
                                style={{ height: `${Math.random() * 80 + 20}%` }}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#4ED7F1]/20 to-transparent animate-pulse" />
                            </div>
                          ))}
                        </div>

                        <div className="ml-7 space-y-4">
                           <div className="flex justify-between items-center text-slate-500 text-[11px]">
                             <span className="flex items-center gap-2"><BarChart3 className="w-3 h-3" /> Artifact Entropy</span>
                             <span className="text-[#4ED7F1] font-bold">CALCULATING...</span>
                           </div>
                           <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                             <div className="h-full bg-gradient-to-r from-[#1F7AFF] to-[#4ED7F1] w-full animate-[progress_3s_linear_infinite]" />
                           </div>
                        </div>
                      </div>
                    )}
                    {activeStep === 2 && (
                      <div className="space-y-4 animate-fade-in">
                        <p className="text-[#2EFF9A] flex items-center gap-3"><CheckCircle2 className="w-4 h-4" /> [FINAL] Verdict synthesis complete.</p>
                        <div className="p-6 rounded-3xl bg-red-500/10 border border-red-500/20 space-y-4 backdrop-blur-sm">
                          <p className="text-red-400 font-hero uppercase tracking-widest text-xs">STATUS: SYNTHETIC MEDIA DETECTED</p>
                          <div className="flex justify-between text-[11px] text-slate-500 uppercase tracking-widest">
                            <span>Final Certainty Score</span>
                            <span className="text-white">98.4%</span>
                          </div>
                        </div>
                        <p className="text-slate-600 text-[10px] flex items-center gap-2 italic"><Globe className="w-3 h-3" /> Grounding: AP/Reuters confirmed data mismatch.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Expanded Detail View (The "Premium" Expandable Content) */}
        {expandedStep !== null && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 animate-fade-in">
            <div className="absolute inset-0 bg-[#0E1117]/90 backdrop-blur-xl" onClick={() => setExpandedStep(null)} />
            
            <div className="relative w-full max-w-5xl bg-[#0B1C2D] border border-white/10 rounded-[56px] shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden animate-slide-up flex flex-col md:flex-row max-h-[90vh]">
              {/* Left Panel: Narrative & Specs */}
              <div className="flex-1 p-10 md:p-16 space-y-12 overflow-y-auto">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-[#1F7AFF]">
                      {React.createElement(steps[expandedStep].icon, { className: "w-8 h-8" })}
                    </div>
                    <div>
                      <h3 className="text-3xl font-hero text-white tracking-tight uppercase">{steps[expandedStep].title}</h3>
                      <p className="text-[10px] text-slate-500 uppercase tracking-[0.4em]">{steps[expandedStep].subtitle}</p>
                    </div>
                  </div>
                  <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent" />
                </div>

                <div className="space-y-6">
                  <h4 className="text-sm font-hero text-slate-400 uppercase tracking-widest flex items-center gap-3">
                    <FileSearch className="w-4 h-4 text-[#1F7AFF]" /> Core Process
                  </h4>
                  <p className="text-slate-300 text-lg leading-relaxed font-body">
                    {steps[expandedStep].expandedDetails.process}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {steps[expandedStep].expandedDetails.specifications.map((spec, i) => (
                    <div key={i} className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 group hover:bg-white/10 transition-all">
                      <div className="w-2 h-2 rounded-full bg-[#1F7AFF] shadow-[0_0_10px_#1F7AFF]" />
                      <span className="text-xs font-hero uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">{spec}</span>
                    </div>
                  ))}
                </div>

                <div className="p-8 rounded-[32px] bg-black/40 border border-white/5 space-y-4">
                  <h5 className="text-[10px] font-confidence text-[#1F7AFF] uppercase tracking-widest flex items-center gap-3">
                    <Activity className="w-4 h-4" /> Lab Trace Output
                  </h5>
                  <p className="text-xs font-confidence text-slate-500 leading-relaxed italic">
                    "{steps[expandedStep].expandedDetails.exampleOutput}"
                  </p>
                </div>
              </div>

              {/* Right Panel: Simulated Visualization */}
              <div className="w-full md:w-[45%] bg-[#081523] border-l border-white/5 p-10 md:p-16 flex flex-col justify-center gap-10">
                <div className="space-y-2">
                  <h4 className="text-[10px] font-hero text-slate-500 uppercase tracking-[0.4em]">{steps[expandedStep].expandedDetails.visualTitle}</h4>
                  <div className="h-1 w-20 bg-[#1F7AFF] rounded-full" />
                </div>

                {/* Dynamic Visual Content */}
                <div className="flex-grow flex items-center justify-center min-h-[300px]">
                  {steps[expandedStep].expandedDetails.visualType === 'list' && (
                    <div className="w-full space-y-4">
                      {['IMAGE', 'VIDEO', 'AUDIO', 'TEXT'].map((type, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                          <span className="text-xs font-confidence text-slate-500">{type} INTERFACE</span>
                          <Lock className="w-4 h-4 text-[#2EFF9A]" />
                        </div>
                      ))}
                      <div className="text-center pt-4">
                        <span className="text-[10px] font-hero text-[#1F7AFF] uppercase tracking-widest animate-pulse">Auto-detect ready</span>
                      </div>
                    </div>
                  )}

                  {steps[expandedStep].expandedDetails.visualType === 'heatmap' && (
                    <div className="relative w-full aspect-square bg-black/40 rounded-3xl overflow-hidden p-4 border border-white/5 group">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_60%,rgba(78,215,241,0.2)_0%,transparent_50%)]" />
                      <div className="grid grid-cols-10 grid-rows-10 gap-1 h-full w-full">
                        {[...Array(100)].map((_, i) => (
                          <div 
                            key={i} 
                            className={`rounded-sm transition-all duration-1000 ${Math.random() > 0.8 ? 'bg-red-500/30' : 'bg-white/5'}`} 
                            style={{ animationDelay: `${Math.random() * 2}s` }}
                          />
                        ))}
                      </div>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-[#4ED7F1]/50 rounded-full animate-ping" />
                      <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1 bg-black/80 rounded-lg border border-red-500/30">
                        <AlertCircle className="w-3 h-3 text-red-500" />
                        <span className="text-[9px] font-confidence text-red-400">ANOMALY: POSITIVE</span>
                      </div>
                    </div>
                  )}

                  {steps[expandedStep].expandedDetails.visualType === 'score' && (
                    <div className="flex flex-col items-center gap-10 w-full">
                      <div className="relative flex items-center justify-center">
                        <div className="absolute inset-0 bg-[#2EFF9A]/10 blur-[60px] rounded-full" />
                        <div className="w-48 h-48 border-[10px] border-white/5 rounded-full relative">
                          <div className="absolute inset-[-10px] border-[10px] border-[#2EFF9A] rounded-full border-t-transparent animate-[spin_2s_linear_infinite]" />
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-5xl font-confidence text-white">98.4</span>
                            <span className="text-[10px] font-hero text-slate-500 uppercase tracking-widest">Confidence</span>
                          </div>
                        </div>
                      </div>
                      <div className="w-full space-y-3">
                        <div className="flex justify-between text-[10px] font-hero text-slate-600 uppercase tracking-widest">
                          <span>Verified sources</span>
                          <span>12/12</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-[#2EFF9A] w-full shadow-[0_0_15px_#2EFF9A]" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => setExpandedStep(null)}
                  className="w-full py-4 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white rounded-2xl font-button uppercase tracking-widest text-xs transition-all border border-white/10"
                >
                  Return to Pipeline
                </button>
              </div>

              <button 
                onClick={() => setExpandedStep(null)}
                className="absolute top-8 right-8 p-3 rounded-full bg-black/40 text-slate-500 hover:text-white transition-all z-20 border border-white/10"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}

        {/* Action Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between p-12 bg-white/5 border border-white/5 rounded-[48px] gap-10 hover:bg-white/[0.07] transition-all">
           <div className="space-y-2 text-center md:text-left">
             <h5 className="text-white text-2xl font-hero uppercase tracking-widest">Join the taskforce</h5>
             <p className="text-slate-500 text-lg font-light">Equip your team with the world's most advanced synthetic detection lab.</p>
           </div>
           <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto">
             <button className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white rounded-[24px] font-button uppercase tracking-widest text-xs transition-all border border-white/10 hover:scale-105">
               View Case Archives
             </button>
             <button className="px-10 py-5 primary-btn-gradient text-white rounded-[24px] font-button uppercase tracking-widest text-xs transition-all shadow-xl shadow-[#1F7AFF]/20 hover:scale-105 group">
               Open Lab Terminal <ArrowRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureDiagram;
