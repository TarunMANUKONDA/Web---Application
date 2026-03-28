import { Screen } from '../types';
import { 
  ChevronLeft, 
  ShieldCheck, 
  Lock, 
  Eye, 
  FileText, 
  Scale, 
  Zap, 
  Info,
  HeartPulse,
  Database,
  UserCheck,
  ShieldAlert
} from 'lucide-react';

interface LegalScreenProps {
    onNavigate: (screen: Screen) => void;
    type: 'privacy' | 'terms';
}

export function LegalScreen({ onNavigate, type }: LegalScreenProps) {
    const isPrivacy = type === 'privacy';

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
                    <h1 className="text-2xl font-bold text-slate-800 font-display">
                        {isPrivacy ? 'Privacy Governance' : 'Clinical Service Terms'}
                    </h1>
                    <p className="text-slate-500 text-sm font-medium">Certification Version 4.2.0 • Last Revised Feb 2026</p>
                </div>
            </div>

            {/* Legal Hero */}
            <div className="pro-card bg-slate-900 p-8 lg:p-14 relative overflow-hidden group border-none">
               <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                  <div className="w-20 h-20 bg-primary-500 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-primary-500/20">
                     {isPrivacy ? <ShieldCheck className="w-10 h-10 text-white" /> : <Scale className="w-10 h-10 text-white" />}
                  </div>
                  <div className="space-y-2 text-center md:text-left">
                     <h2 className="text-3xl font-black text-white tracking-tight">Compliance & Data Integrity</h2>
                     <p className="text-slate-400 font-medium max-w-xl leading-relaxed">
                       SurgiAI maintains rigorous adherence to medical data standards and international privacy protocols. Our documentation ensures complete transparency in clinical interactions.
                     </p>
                  </div>
               </div>
               <ShieldCheck className="absolute -bottom-10 -right-10 w-48 h-48 text-white opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
            </div>

            <div className="pro-card bg-white p-8 lg:p-12 space-y-12 border-2 border-slate-50 shadow-xl">
                {isPrivacy ? (
                    <div className="space-y-12">
                        <section className="space-y-4">
                            <div className="flex items-center gap-4">
                               <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                                  <Database className="w-5 h-5" />
                               </div>
                               <h3 className="text-xl font-black text-slate-800 tracking-tight">1. Clinical Data Harvesting</h3>
                            </div>
                            <p className="text-slate-600 font-medium leading-relaxed pl-14">
                               We collect high-resolution wound imagery and associated physiological parameters provided during diagnostic sessions. This information is utilized exclusively for neural network training and individual healing trajectory analysis.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <div className="flex items-center gap-4">
                               <div className="w-10 h-10 bg-success-50 rounded-xl flex items-center justify-center text-success-600">
                                  <Eye className="w-5 h-5" />
                               </div>
                               <h3 className="text-xl font-black text-slate-800 tracking-tight">2. Algorithmic Processing</h3>
                            </div>
                            <div className="pl-14 space-y-4">
                                <p className="text-slate-600 font-medium leading-relaxed">Stored diagnostic imagery is processed for:</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                   <div className="p-4 rounded-2xl bg-slate-50 border border-white font-bold text-xs text-slate-700 flex items-center gap-3">
                                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                                      Healing Latency Analysis
                                   </div>
                                   <div className="p-4 rounded-2xl bg-slate-50 border border-white font-bold text-xs text-slate-700 flex items-center gap-3">
                                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                                      Predictive Risk Profiling
                                   </div>
                                   <div className="p-4 rounded-2xl bg-slate-50 border border-white font-bold text-xs text-slate-700 flex items-center gap-3">
                                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                                      Clinical Reporting
                                   </div>
                                   <div className="p-4 rounded-2xl bg-slate-50 border border-white font-bold text-xs text-slate-700 flex items-center gap-3">
                                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                                      Temporal Progression
                                   </div>
                                </div>
                            </div>
                        </section>

                        <section className="space-y-4">
                            <div className="flex items-center gap-4">
                               <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600">
                                  <Lock className="w-5 h-5" />
                               </div>
                               <h3 className="text-xl font-black text-slate-800 tracking-tight">3. Security Infrastructure</h3>
                            </div>
                            <p className="text-slate-600 font-medium leading-relaxed pl-14">
                               All data transmissions utilize end-to-end clinical encryption. Our storage architecture is hosted on physically isolated, SOC2-compliant healthcare clusters, ensuring the highest level of confidentiality.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <div className="flex items-center gap-4">
                               <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                                  <UserCheck className="w-5 h-5" />
                               </div>
                               <h3 className="text-xl font-black text-slate-800 tracking-tight">4. Data Sovereignty</h3>
                            </div>
                            <p className="text-slate-600 font-medium leading-relaxed pl-14">
                               You retain full rights to your clinical record. Data extraction or deletion can be initiated via the profile management console or through direct coordination with our governance team.
                            </p>
                        </section>
                    </div>
                ) : (
                    <div className="space-y-12">
                        <section className="space-y-4">
                            <div className="flex items-center gap-4">
                               <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 shadow-sm">
                                  <ShieldAlert className="w-6 h-6" />
                               </div>
                               <h3 className="text-xl font-black text-slate-800 tracking-tight">Critical Medical Disclaimer</h3>
                            </div>
                            <div className="pl-16 space-y-4">
                               <p className="font-black text-red-600 text-lg leading-relaxed uppercase tracking-tight">
                                  ALGORITHM ASSISTANCE IS NOT A SUBSTITUTE FOR PROFESSIONAL SURGICAL DIAGNOSTICS.
                                </p>
                                <p className="text-slate-600 font-medium leading-relaxed">
                                   This platform serves as a supportive educational and monitoring utility. Always defer to the direct clinical advice of your presiding physician or authorized healthcare provider.
                                </p>
                            </div>
                        </section>

                        <section className="space-y-4">
                            <div className="flex items-center gap-4">
                               <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                                  <Zap className="w-5 h-5" />
                               </div>
                               <h3 className="text-xl font-black text-slate-800 tracking-tight">AI Operational Boundaries</h3>
                            </div>
                            <p className="text-slate-600 font-medium leading-relaxed pl-14">
                               The inference models utilized by SurgiAI are probabilistic in nature. Inaccuracies may occur due to environmental lighting, image resolution, or atypical physiological presentations. Never rely on this platform as a solo determinant for surgical intervention.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <div className="flex items-center gap-4">
                               <div className="w-10 h-10 bg-success-50 rounded-xl flex items-center justify-center text-success-600">
                                  <Info className="w-5 h-5" />
                               </div>
                               <h3 className="text-xl font-black text-slate-800 tracking-tight">User Stewardship</h3>
                            </div>
                            <p className="text-slate-600 font-medium leading-relaxed pl-14">
                               Users are responsible for the validity of the clinical input and the quality of imagery provided. Accurate results are directly correlated to the adherence of established scanning protocols.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <div className="flex items-center gap-4">
                               <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white">
                                  <FileText className="w-5 h-5" />
                               </div>
                               <h3 className="text-xl font-black text-slate-800 tracking-tight">Limitation of Governance</h3>
                            </div>
                            <p className="text-slate-600 font-medium leading-relaxed pl-14">
                               SurgiAI assumes no liability for adverse outcomes resulting from independent medical decisions made outside of professional clinical consultation. This utility is for outpatient monitoring support only.
                            </p>
                        </section>
                    </div>
                )}
            </div>

            <div className="flex flex-col items-center gap-6 pt-16 pb-12 opacity-30">
               <div className="flex items-center gap-3">
                  <div className="h-px w-8 bg-slate-400" />
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">SurgiAI Compliance Office</p>
                  <div className="h-px w-8 bg-slate-400" />
               </div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">&copy; 2026 SurgiAI Clinical Systems. Global Rights Reserved.</p>
               <HeartPulse className="w-4 h-4 text-slate-400" />
            </div>
        </div>
    );
}
