
import React, { useState, useEffect } from 'react';
import { ShieldAlert, Mail, Lock, User, ArrowRight, Eye, EyeOff, RefreshCcw, X, Cpu } from 'lucide-react';

interface Props {
  onLogin: (user: {name: string, email: string}) => void;
  initialMode?: 'login' | 'signup';
  onClose?: () => void;
}

const AuthPage: React.FC<Props> = ({ onLogin, initialMode = 'login', onClose }) => {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    setIsLogin(initialMode === 'login');
  }, [initialMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLogin && password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    
    setIsLoading(true);
    
    // Simulate a short authentication delay
    setTimeout(() => {
      onLogin({
        name: isLogin ? (email.split('@')[0] || 'Agent X') : name,
        email: email
      });
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-[#0E1117] flex items-center justify-center p-6 z-[200] overflow-hidden font-body animate-fade-in">
      {/* Subtle Background Ambiance */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#1F7AFF]/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#4ED7F1]/10 blur-[120px] rounded-full" />
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:30px_30px]" />

      <div className="w-full max-w-md relative z-10 animate-slide-up">
        {/* App Branding */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1F7AFF] to-[#0B1C2D] flex items-center justify-center shadow-xl shadow-[#1F7AFF]/20 border border-white/10 transition-transform hover:scale-105 duration-300">
            <ShieldAlert className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-hero tracking-tighter text-white">True<span className="text-[#1F7AFF]">lens</span></h1>
        </div>

        {/* Focused Card */}
        <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/[0.05] rounded-[32px] p-8 md:p-10 shadow-2xl relative overflow-hidden">
          {/* Close Trigger */}
          {onClose && (
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/5 text-slate-500 hover:text-white transition-all z-20"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          <div className="space-y-1 mb-8">
            <h2 className="text-2xl font-hero text-white tracking-tight">
              {isLogin ? 'Sign in to your account' : 'Create your account'}
            </h2>
            <p className="text-sm text-slate-400 font-subheading">
              {isLogin ? 'Enter your credentials to access the lab' : 'Join the trusted AI verification platform'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-hero uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-600 group-focus-within:text-[#1F7AFF] transition-colors" />
                  <input 
                    required
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Doe" 
                    className="w-full bg-[#030712]/50 border border-white/[0.08] rounded-2xl py-3.5 pl-11 pr-5 text-white outline-none focus:ring-2 focus:ring-[#1F7AFF]/30 focus:border-[#1F7AFF]/50 transition-all font-body placeholder:text-slate-800 text-sm"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[11px] font-hero uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-600 group-focus-within:text-[#1F7AFF] transition-colors" />
                <input 
                  required
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="agent@truelens.ai" 
                  className="w-full bg-[#030712]/50 border border-white/[0.08] rounded-2xl py-3.5 pl-11 pr-5 text-white outline-none focus:ring-2 focus:ring-[#1F7AFF]/30 focus:border-[#1F7AFF]/50 transition-all font-body placeholder:text-slate-800 text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[11px] font-hero uppercase tracking-widest text-slate-500">Password</label>
                {isLogin && (
                  <button type="button" className="text-[11px] text-[#1F7AFF] hover:text-[#4ED7F1] transition-colors font-semibold">Forgot password?</button>
                )}
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-600 group-focus-within:text-[#1F7AFF] transition-colors" />
                <input 
                  required
                  type={showPassword ? 'text' : 'password'} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full bg-[#030712]/50 border border-white/[0.08] rounded-2xl py-3.5 pl-11 pr-11 text-white outline-none focus:ring-2 focus:ring-[#1F7AFF]/30 focus:border-[#1F7AFF]/50 transition-all font-body placeholder:text-slate-800 text-sm"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-white transition-colors p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-hero uppercase tracking-widest text-slate-500 ml-1">Confirm Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-600 group-focus-within:text-[#1F7AFF] transition-colors" />
                  <input 
                    required
                    type={showConfirmPassword ? 'text' : 'password'} 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••" 
                    className="w-full bg-[#030712]/50 border border-white/[0.08] rounded-2xl py-3.5 pl-11 pr-11 text-white outline-none focus:ring-2 focus:ring-[#1F7AFF]/30 focus:border-[#1F7AFF]/50 transition-all font-body placeholder:text-slate-800 text-sm"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-white transition-colors p-1"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            <button 
              disabled={isLoading}
              type="submit" 
              className="w-full py-4 bg-gradient-to-r from-[#1F7AFF] to-[#358cff] hover:from-[#358cff] hover:to-[#4ED7F1] text-white rounded-2xl font-button uppercase tracking-widest text-xs shadow-xl shadow-[#1F7AFF]/20 transition-all duration-300 hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70 mt-4"
            >
              {isLoading ? (
                <RefreshCcw className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="text-sm text-slate-500 transition-colors group"
            >
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <span className="text-[#1F7AFF] group-hover:text-[#4ED7F1] font-hero font-bold transition-colors">
                {isLogin ? 'Sign up' : 'Sign in'}
              </span>
            </button>
          </div>
        </div>

        {/* Footnote */}
        <div className="mt-8 text-center flex items-center justify-center gap-2 text-slate-600 text-[10px] uppercase tracking-[0.2em] opacity-50">
          <Cpu className="w-3 h-3" /> Secure Neural Encryption Protocol
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
