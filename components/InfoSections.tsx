
import React, { useState } from 'react';
import { Newspaper, Image as ImageIcon, Video, Mic, Search, ShieldCheck, Zap, Activity, ChevronDown, CheckCircle2, Terminal, Fingerprint, Play } from 'lucide-react';

interface LabDetail {
  analyzes: string;
  example: string;
  method: string;
}

const AnimatedIcon = ({ type, icon: Icon }: { type: 'text' | 'image' | 'video' | 'audio', icon: any }) => {
  return (
    <div className="relative w-10 h-10 flex items-center justify-center">
      <Icon className="w-10 h-10 relative z-10" />
      
      {type === 'text' && (
        <div className="absolute top-1/2 left-1/2 translate-x-3 -translate-y-1/2 w-[2px] h-6 bg-current animate-cursor opacity-0 group-hover:opacity-100 transition-opacity" />
      )}
      
      {type === 'image' && (
        <div className="absolute inset-0 overflow-hidden rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-full h-[2px] bg-current/40 animate-pixel-scan blur-[1px]" />
        </div>
      )}
      
      {type === 'video' && (
        <div className="absolute inset-x-0 bottom-[-4px] h-[2px] bg-current/20 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="h-full bg-current/60 animate-timeline origin-left" />
        </div>
      )}
      
      {type === 'audio' && (
        <div className="absolute bottom-[-6px] flex items-end gap-[2px] opacity-0 group-hover:opacity-100 transition-opacity">
          {[1, 2, 3].map((i) => (
            <div 
              key={i} 
              className="w-[2px] bg-current/60 rounded-full animate-wave" 
              style={{ height: `${8 + i * 4}px`, animationDelay: `${i * 0.2}s` }} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

const InfoCard = ({ 
  title, 
  type,
  icon: Icon, 
  description, 
  colorClass, 
  glowClass, 
  accentColor,
  details
}: { 
  title: string, 
  type: 'text' | 'image' | 'video' | 'audio',
  icon: any, 
  description: string, 
  colorClass: string, 
  glowClass: string, 
  accentColor: string,
  details: LabDetail
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      onClick={() => setIsExpanded(!isExpanded)}
      className={`p-8 rounded-[40px] border border-white/5 bg-[#0B1C2D]/40 backdrop-blur-2xl transition-all duration-700 group shadow-lg hover:shadow-2xl cursor-pointer ${glowClass} ${isExpanded ? 'ring-2 ring-white/10 bg-[#0B1C2D]/60' : 'hover:-translate-y-4 hover:scale-[1.02]'} relative overflow-hidden`}
    >
      {/* Intensifying Background Gradient */}
      <div 
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none bg-[radial-gradient(circle_at_50%_-20%,var(--glow-color),transparent_70%)]`} 
        style={{ '--glow-color': `${accentColor}25` } as any} 
      />
      
      <div className="relative z-10 space-y-6">
        <div className="flex items-start justify-between">
          <div className={`w-20 h-20 rounded-3xl flex items-center justify-center bg-black/40 border border-white/5 ${colorClass} group-hover:scale-110 group-hover:rotate-[5deg] transition-all duration-700 shadow-xl group-hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]`}>
            <AnimatedIcon type={type} icon={Icon} />
          </div>
          <ChevronDown className={`w-6 h-6 text-slate-600 transition-transform duration-500 ${isExpanded ? 'rotate-180 text-white' : 'group-hover:text-slate-400'}`} />
        </div>
        
        <div className="space-y-4">
          <h3 className="text-2xl font-hero text-slate-400 group-hover:text-white transition-colors duration-500 tracking-tight uppercase">
            {title}
          </h3>
          
          <p className="text-slate-500 text-sm leading-relaxed font-body group-hover:text-slate-300 transition-colors duration-500">
            {description}
          </p>
        </div>

        {/* Expanded Content Area */}
        <div className={`grid transition-all duration-700 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100 mt-8' : 'grid-rows-[0fr] opacity-0 mt-0'} overflow-hidden`}>
          <div className="min-h-0 space-y-8 pt-8 border-t border-white/5">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Search className="w-4 h-4 text-[#4ED7F1]" />
                <h4 className="text-[10px] font-hero text-slate-400 uppercase tracking-[0.2em]">What it analyzes</h4>
              </div>
              <p className="text-xs text-slate-300 font-body leading-relaxed pl-7">
                {details.analyzes}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Terminal className="w-4 h-4 text-[#2EFF9A]" />
                <h4 className="text-[10px] font-hero text-slate-400 uppercase tracking-[0.2em]">Example Output</h4>
              </div>
              <div className="bg-black/40 rounded-2xl p-4 border border-white/5 ml-7">
                <p className="text-[11px] font-confidence text-[#2EFF9A] leading-relaxed">
                  {details.example}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Fingerprint className="w-4 h-4 text-[#1F7AFF]" />
                <h4 className="text-[10px] font-hero text-slate-400 uppercase tracking-[0.2em]">Detection Method</h4>
              </div>
              <p className="text-xs text-slate-300 font-body leading-relaxed pl-7">
                {details.method}
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-3 h-3 text-[#1F7AFF]" />
            <span className="text-[10px] font-subheading uppercase tracking-[0.2em] text-slate-500">Neural Nodal Active</span>
          </div>
          <div className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: accentColor }} />
        </div>
      </div>
    </div>
  );
};

const InfoSections: React.FC = () => {
  return (
    <div className="space-y-24 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <InfoCard 
          title="Text Lab"
          type="text"
          icon={Newspaper}
          colorClass="text-[#2EFF9A]"
          glowClass="hover:shadow-[#2EFF9A]/10"
          accentColor="#2EFF9A"
          description="Multilingual analysis for English, Hindi, Gujarati, and Bengali. Detects propaganda markers and linguistic variance."
          details={{
            analyzes: "Linguistic patterns, cross-domain bias, multilingual syntax, and factual grounding mismatch.",
            example: "TRUELENS_LOG: Detected 84% probability of sentiment manipulation in Gujarati artifact cluster.",
            method: "Multilingual Transformer Architecture + Real-time News Grounding Engine."
          }}
        />
        <InfoCard 
          title="Image Lab"
          type="image"
          icon={ImageIcon}
          colorClass="text-[#1F7AFF]"
          glowClass="hover:shadow-[#1F7AFF]/10"
          accentColor="#1F7AFF"
          description="Identify GAN artifacts, diffusion signatures, and pixel-level inconsistencies in synthetic images."
          details={{
            analyzes: "Pixel entropy density, GAN training signatures, and anatomical consistency logical flaws.",
            example: "TRUELENS_LOG: Anomaly detected in iris reflection symmetry; signature: Midjourney v6.1 verified.",
            method: "Deep CNN-based Artifact Mapping + Spectral Domain Scrutiny."
          }}
        />
        <InfoCard 
          title="Video Lab"
          type="video"
          icon={Video}
          colorClass="text-[#4ED7F1]"
          glowClass="hover:shadow-[#4ED7F1]/10"
          accentColor="#4ED7F1"
          description="Detect temporal anomalies, lip-sync glitches, and facial landmark warping in deepfake videos."
          details={{
            analyzes: "Temporal coherence, facial landmark jitter, and lip-sync synchronization artifacts.",
            example: "TRUELENS_LOG: Frame sequence 422-488 shows 12ms sync lag in facial mesh vs audio packet.",
            method: "3D Face Mesh Forensic Analysis + Temporal Consistency Transformers."
          }}
        />
        <InfoCard 
          title="Audio Lab"
          type="audio"
          icon={Mic}
          colorClass="text-[#FF5C5C]"
          glowClass="hover:shadow-[#FF5C5C]/10"
          accentColor="#FF5C5C"
          description="Expose neural voice cloning, synthesis signatures, and unnatural prosody in suspicious audio."
          details={{
            analyzes: "Spectral density variations, prosody artifacts, and neural vocoder metallic signatures.",
            example: "TRUELENS_LOG: Synthesized breath markers detected; signature match: ElevenLabs v2.5 profile.",
            method: "Neural Vocoder Fingerprinting + Mel-Spectrogram Anomaly Detection."
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-10 font-body">
        <div className="flex gap-6 items-start p-10 rounded-[40px] bg-white/5 border border-white/5 backdrop-blur-sm shadow-xl hover:bg-white/[0.08] transition-all group">
          <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-[#1F7AFF]/10 flex items-center justify-center text-[#1F7AFF] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
            <Search className="w-7 h-7" />
          </div>
          <div className="space-y-3">
            <h4 className="text-xl font-hero text-white uppercase tracking-tight group-hover:text-[#4ED7F1] transition-colors">Auto-Detection</h4>
            <p className="text-sm text-slate-500 leading-relaxed font-body">System intelligently categorizes media types and routes them to specialized neural processing units.</p>
          </div>
        </div>
        <div className="flex gap-6 items-start p-10 rounded-[40px] bg-white/5 border border-white/5 backdrop-blur-sm shadow-xl hover:bg-white/[0.08] transition-all group">
          <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-[#2EFF9A]/10 flex items-center justify-center text-[#2EFF9A] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="space-y-3">
            <h4 className="text-xl font-hero text-white uppercase tracking-tight group-hover:text-[#2EFF9A] transition-colors">Forensic Scoring</h4>
            <p className="text-sm text-slate-500 leading-relaxed font-body">Every verdict is backed by a 0-100 confidence score derived from multi-layered artifact verification.</p>
          </div>
        </div>
        <div className="flex gap-6 items-start p-10 rounded-[40px] bg-white/5 border border-white/5 backdrop-blur-sm shadow-xl hover:bg-white/[0.08] transition-all group">
          <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-[#4ED7F1]/10 flex items-center justify-center text-[#4ED7F1] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
            <Activity className="w-7 h-7" />
          </div>
          <div className="space-y-3">
            <h4 className="text-xl font-hero text-white uppercase tracking-tight group-hover:text-[#4ED7F1] transition-colors">Technical Proof</h4>
            <p className="text-sm text-slate-500 leading-relaxed font-body">Reports include highlighted regions, timestamp analysis, and detailed anomaly descriptions for total transparency.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoSections;
