import { Screen } from '../types';
import { 
  ChevronLeft, 
  Info, 
  HelpCircle, 
  MessageSquare, 
  Globe, 
  Mail, 
  ShieldCheck, 
  Zap, 
  Activity, 
  HeartPulse, 
  Stethoscope,
  Microscope,
  Sparkles
} from 'lucide-react';

interface HelpSupportScreenProps {
    onNavigate: (screen: Screen) => void;
}

export function HelpSupportScreen({ onNavigate }: HelpSupportScreenProps) {
    const features = [
        { title: 'AI Diagnostics', desc: 'Predictive wound classification and risk analysis.', icon: Microscope },
        { title: 'Infection Alerts', desc: 'Real-time detection of clinical inflammatory signs.', icon: ShieldCheck },
        { title: 'Protocols', desc: 'Personalized evidence-based care recommendations.', icon: Stethoscope },
        { title: 'Analytics', desc: 'High-fidelity progress tracking and clinical reporting.', icon: Activity }
    ];

    return (
        <div className="max-w-4xl mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => onNavigate('profile')}
                    className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 font-display">Support Matrix</h1>
                    <p className="text-slate-500 text-sm font-medium">Platform & Technical Assistance</p>
                </div>
            </div>

            {/* Support Hero */}
            <div className="pro-card bg-primary-600 p-10 lg:p-14 relative overflow-hidden group">
               <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                  <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-[2.5rem] flex items-center justify-center border border-white/20 shadow-2xl">
                     <HelpCircle className="w-12 h-12 text-white" />
                  </div>
                  <div className="space-y-3 text-center md:text-left">
                     <h2 className="text-3xl font-black text-white tracking-tight">How can we assist?</h2>
                     <p className="text-primary-100 font-medium max-w-xl text-lg leading-relaxed">
                       Our clinical support architecture is designed to provide immediate technical assistance and platform navigation guidance.
                     </p>
                  </div>
               </div>
               <Sparkles className="absolute -bottom-10 -right-10 w-48 h-48 text-white opacity-10 pointer-events-none group-hover:rotate-12 transition-transform duration-1000" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* About Section */}
                <div className="pro-card bg-white p-8 lg:p-10 space-y-8 border-2 border-slate-50 shadow-xl">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                          <Info className="w-6 h-6" />
                       </div>
                       <div className="space-y-0.5">
                          <h3 className="text-xl font-black text-slate-800 tracking-tight">Institutional Profile</h3>
                          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">ABOUT SURGIAI</p>
                       </div>
                    </div>
                    <div className="space-y-4">
                       <p className="text-slate-600 font-medium leading-relaxed italic">
                          "SurgiAI is a sophisticated digital health infrastructure engineered to bridge the gap between operative discharge and full patient maturation."
                       </p>
                       <p className="text-slate-500 font-medium text-sm leading-relaxed">
                          We utilize proprietary neural networks to analyze localized physiological trends, providing patients with a high-fidelity monitoring tool during critical healing windows.
                       </p>
                    </div>
                </div>

                {/* Contact Section */}
                <div className="pro-card bg-slate-900 p-8 lg:p-10 space-y-8 flex flex-col justify-between">
                    <div className="space-y-8">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-500/20">
                             <MessageSquare className="w-6 h-6" />
                          </div>
                          <div className="space-y-0.5">
                             <h3 className="text-xl font-black text-white tracking-tight">Technical Support</h3>
                             <p className="text-[10px] font-black text-primary-400 uppercase tracking-widest">CONNECT WITH US</p>
                          </div>
                       </div>
                       
                       <div className="space-y-4">
                           <a href="mailto:support@surgiae.ai" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group">
                               <Mail className="w-5 h-5 text-primary-400 group-hover:scale-110 transition-transform" />
                               <div className="space-y-0.5">
                                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Official Support</p>
                                  <p className="text-sm font-bold text-white">support@surgiai.tech</p>
                               </div>
                           </a>
                           <a href="https://www.surgiai.tech" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group">
                               <Globe className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition-transform" />
                               <div className="space-y-0.5">
                                  <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Digital Hub</p>
                                  <p className="text-sm font-bold text-white">www.surgiai.tech</p>
                               </div>
                           </a>
                       </div>
                    </div>

                    <button
                        onClick={() => onNavigate('chat')}
                        className="w-full mt-8 bg-primary-600 hover:bg-primary-700 text-white py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-3"
                    >
                        <Zap className="w-4 h-4" />
                        Initialize Support Chat
                    </button>
                </div>
            </div>

            {/* Feature Modules */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                   <h3 className="font-black text-slate-800 uppercase tracking-[0.2em] text-xs font-display">System Capabilities</h3>
                   <span className="px-3 py-1 bg-slate-50 rounded-lg text-[10px] font-black text-slate-400 border border-slate-100">
                      4 CORE ENGINES ACTIVE
                   </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                          <div key={index} className="pro-card bg-white p-6 space-y-4 hover:translate-y-[-4px] transition-all duration-300 border-b-4 border-slate-100 hover:border-primary-500 shadow-lg">
                              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-600">
                                 <Icon className="w-6 h-6" />
                              </div>
                              <div className="space-y-1">
                                 <h4 className="font-black text-slate-800 tracking-tight">{feature.title}</h4>
                                 <p className="text-xs font-medium text-slate-400 leading-relaxed">{feature.desc}</p>
                              </div>
                          </div>
                        );
                    })}
                </div>
            </div>

            {/* Versioning & Legal */}
            <div className="flex flex-col items-center gap-6 pt-16 pb-12 opacity-30">
               <div className="flex items-center gap-3">
                  <div className="h-px w-8 bg-slate-400" />
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">SurgiAI Platform v2.4.0</p>
                  <div className="h-px w-8 bg-slate-400" />
               </div>
               <div className="flex gap-8">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest cursor-pointer hover:text-slate-600">Terms of Care</span>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest cursor-pointer hover:text-slate-600">Privacy Protocol</span>
               </div>
               <HeartPulse className="w-4 h-4 text-slate-400" />
            </div>
        </div>
    );
}
