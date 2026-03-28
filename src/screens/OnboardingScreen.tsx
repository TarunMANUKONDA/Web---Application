import { 
  ChevronRight, 
  ShieldCheck,
  Activity,
  Stethoscope,
  BarChart3,
  CheckCircle2,
  Focus,
  Zap,
  Clock,
  Lock
} from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  return (
    <div className="min-h-screen bg-[#050B14] overflow-hidden relative flex items-center justify-center font-sans">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[20%] -left-[10%] w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] -right-[10%] w-[400px] h-[400px] bg-cyan-600/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid pattern overlay (optional tech feel) */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      {/* Top Left Logo */}
      <div className="absolute top-8 left-8 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-700 z-50">
        <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center border border-primary-500/50 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
          <Focus className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight leading-none font-display">SurgiAI</h1>
          <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest leading-tight mt-1">AI-Powered Wound Care</p>
        </div>
      </div>

      <div className="w-full max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
        
        {/* Left Content Area */}
        <div className="flex-1 space-y-10 animate-in fade-in slide-in-from-left-8 duration-1000 delay-300 relative z-20 mt-20 lg:mt-0">
          <div className="space-y-4">
            <h2 className="text-5xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight font-display drop-shadow-2xl">
              Revolutionizing<br/>Wound Care <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-primary-400 to-indigo-400 italic font-medium">with AI</span>
            </h2>
            <p className="text-lg lg:text-xl text-slate-300 font-medium max-w-lg leading-relaxed pt-4">
              Advanced Clinical Tissue Analysis for Early Detection & Diagnosis.
            </p>
          </div>

          <div className="space-y-6 pt-4">
            <button 
              onClick={onComplete}
              className="px-8 py-4 bg-gradient-to-r from-primary-600 to-indigo-600 text-white rounded-2xl font-bold text-base shadow-[0_0_30px_rgba(59,130,246,0.3)] flex items-center gap-3 hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] transition-all group border border-white/10"
            >
              Get Started
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="flex items-center gap-8 pt-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-400">
                <ShieldCheck className="w-4 h-4 text-slate-500" />
                HIPAA Compliant
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-400">
                 <Zap className="w-4 h-4 text-slate-500" />
                 Powered by AI
              </div>
            </div>
          </div>
        </div>

        {/* Right Visual / Holographic Hud Area */}
        <div className="flex-1 relative w-full aspect-square max-w-[600px] animate-in fade-in zoom-in-95 duration-1000 delay-700 hidden md:block">
           
           {/* Center Glowing Scanner */}
           <div className="absolute inset-0 flex items-center justify-center">
              {/* Concentric rings */}
              <div className="absolute w-[90%] h-[90%] rounded-full border border-primary-500/10 shadow-[inset_0_0_50px_rgba(59,130,246,0.1)]" />
              <div className="absolute w-[80%] h-[80%] rounded-full border border-primary-400/20 animate-[spin_30s_linear_infinite]" />
              <div className="absolute w-[70%] h-[70%] rounded-full border border-dashed border-indigo-400/30 animate-[spin_20s_linear_infinite_reverse]" />
              <div className="absolute w-[50%] h-[50%] rounded-full border border-cyan-400/40 border-t-transparent animate-[spin_10s_linear_infinite]" />
              
              <div className="absolute w-[40%] h-[40%] rounded-full bg-slate-900/50 backdrop-blur-xl border border-primary-500/50 shadow-[0_0_80px_rgba(59,130,246,0.4)] flex items-center justify-center">
                 <Focus className="w-24 h-24 text-cyan-400 opacity-90 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
              </div>
              {/* Scan line */}
              <div className="absolute top-[20%] bottom-[20%] w-[1px] bg-gradient-to-b from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_rgba(34,211,238,1)] animate-[ping_3s_ease-in-out_infinite] left-[60%]" />
           </div>

           {/* Floating HUD Panels */}
           
           {/* Left Panel */}
           <div className="absolute top-[25%] -left-[15%] w-64 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl shadow-indigo-900/50 overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-red-500 to-amber-500" />
              <h3 className="text-white font-bold text-sm tracking-wide mb-4">Tissue Scan Analysis</h3>
              
              <div className="space-y-3">
                 <div className="flex items-center gap-2 text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_5px_#ef4444]" />
                    <span className="text-red-400">Infection Risk Detected</span>
                 </div>
                 <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-success-500" />
                    Granulation: Stable
                 </div>
                 
                 {/* Mini visual placeholder */}
                 <div className="w-full h-24 mt-4 rounded-xl border border-white/10 bg-[#0A101C] relative overflow-hidden group-hover:border-primary-500/30 transition-colors">
                    <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-500/40 via-transparent to-transparent animate-pulse" />
                    <Stethoscope className="absolute inset-0 m-auto w-8 h-8 text-white/20" />
                 </div>
              </div>
           </div>

           {/* Right Panel */}
           <div className="absolute top-[40%] -right-[15%] w-72 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl shadow-indigo-900/50">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
                 <h3 className="text-white font-bold text-sm tracking-wide">AI Clinical Report</h3>
                 <Lock className="w-3 h-3 text-slate-500" />
              </div>

              <div className="space-y-5">
                 <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400">Risk Assessment</span>
                    <span className="px-2 py-0.5 bg-red-500/10 text-[10px] font-bold tracking-wider rounded text-red-500 border border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]">High Risk</span>
                 </div>
                 
                 <div className="flex items-center justify-between text-xs bg-white/5 p-2 rounded-lg border border-white/5">
                    <span className="text-slate-300 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary-400" /> Classification</span>
                    <span className="text-cyan-300 font-bold">99.8% Accuracy</span>
                 </div>

                 {/* Charts area */}
                 <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-2">
                       <span className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold block border-b border-white/10 pb-1">Healing Profile</span>
                       <div className="h-12 flex items-end justify-between px-1 gap-1">
                          <div className="w-full bg-primary-500/30 h-[30%] rounded-sm" />
                          <div className="w-full bg-primary-500/50 h-[45%] rounded-sm" />
                          <div className="w-full bg-primary-500/70 h-[70%] rounded-sm" />
                          <div className="w-full bg-cyan-400 h-[100%] rounded-sm shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
                          <div className="w-full bg-cyan-400/80 h-[85%] rounded-sm" />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <span className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold block border-b border-white/10 pb-1">Thermography</span>
                       <div className="h-12 bg-[#0A101C] rounded-lg flex items-center justify-center border border-white/5 overflow-hidden relative">
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent animate-[slide_2s_linear_infinite]" />
                          <Activity className="w-6 h-6 text-cyan-500 relative z-10" />
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Bottom Footer Area */}
      <div className="absolute bottom-0 w-full p-5 border-t border-white/10 bg-slate-900/40 backdrop-blur-md animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-1000 z-30">
         <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-16 text-sm font-medium text-slate-300">
            
            <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400">
                  <Focus className="w-4 h-4" />
               </div>
               <span className="text-white font-bold text-base">99.8%</span> Accuracy
            </div>

            <div className="hidden sm:block w-px h-6 bg-white/10" />

            <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400">
                  <Clock className="w-4 h-4" />
               </div>
               <span className="text-white font-bold text-base">24/7</span> Monitoring
            </div>

            <div className="hidden sm:block w-px h-6 bg-white/10" />

            <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-primary-500/10 flex items-center justify-center border border-primary-500/20 text-primary-400">
                  <BarChart3 className="w-4 h-4" />
               </div>
               <span className="text-white font-bold text-base">Detailed</span> Insights
            </div>

         </div>
      </div>
    </div>
  );
}
