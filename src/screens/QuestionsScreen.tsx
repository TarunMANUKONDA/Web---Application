import { useState } from 'react';
import { Screen, PatientAnswers } from '../types';
import { useAnalysis } from '../context/AnalysisContext';
import { useAppSettings } from '../context/AppSettingsContext';
import { 
  ChevronLeft, 
  AlertCircle, 
  Activity, 
  Droplets, 
  Thermometer, 
  Waves, 
  ClipboardCheck,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Stethoscope,
  ChevronRight,
  ShieldCheck,
  History,
  Scale
} from 'lucide-react';

interface QuestionsScreenProps {
  onNavigate: (screen: Screen) => void;
  onSubmit: (answers: PatientAnswers) => void | Promise<void>;
}

export function QuestionsScreen({ onNavigate, onSubmit }: QuestionsScreenProps) {
  const { currentAnalysis, setPatientAnswers } = useAnalysis();
  const { t } = useAppSettings();
  const [isLoading, setIsLoading] = useState(false);
  const [answers, setAnswers] = useState<PatientAnswers>({
    daysSinceSurgery: 0,
    painLevel: 'none',
    discharge: 'no',
    fever: false,
    rednessSpread: false,
    dressingChanged: true
  });

  const handleSubmit = async () => {
    setIsLoading(true);
    setPatientAnswers({
      daysSinceSurgery: answers.daysSinceSurgery,
      painLevel: answers.painLevel,
      discharge: answers.discharge,
      fever: answers.fever,
      rednessSpread: answers.rednessSpread,
      dressingChanged: answers.dressingChanged,
    });

    try {
      await onSubmit(answers);
    } catch (error) {
      console.error("Submission failed:", error);
      setIsLoading(false);
    }
  };

  const getAIInsight = () => {
    if (!currentAnalysis) return null;
    const insights: string[] = [];
    if (currentAnalysis.rednessLevel > 60) insights.push('Elevated redness detected in image');
    if (currentAnalysis.dischargeDetected) insights.push(`${currentAnalysis.dischargeType} discharge visible`);
    if (currentAnalysis.tissueColor.yellow > 20) insights.push('Possible slough tissue present');
    return insights.length > 0 ? insights : null;
  };

  const aiInsights = getAIInsight();

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header */}
      <div className="flex items-center gap-6">
        <button
          onClick={() => onNavigate('upload')}
          className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 hover:shadow-xl hover:border-primary-100 transition-all active:scale-95 group"
        >
          <ChevronLeft className="w-7 h-7 group-hover:-translate-x-1 transition-transform" />
        </button>
        <div>
           <div className="inline-flex px-3 py-1 bg-primary-50 rounded-lg border border-primary-100 mb-2">
              <span className="text-[10px] font-black text-primary-600 uppercase tracking-widest leading-none">Diagnostic Assessment v4.1</span>
           </div>
           <h1 className="text-3xl font-black text-slate-800 font-display tracking-tight leading-none">{t('medicalAssessment')}</h1>
           <p className="text-slate-500 text-sm font-medium mt-1">Clinical Assessment • Step 2 of 4</p>
        </div>
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Form */}
        <div className="lg:col-span-8 space-y-6">
           {/* Section 1: Post-Op Stats */}
            <div className="pro-card p-10 bg-white space-y-8 relative overflow-hidden group border border-slate-100/50">
               <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center font-black text-lg border border-slate-100 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">01</div>
                    <div>
                       <h3 className="text-xl font-black text-slate-800 font-display tracking-tight leading-none">Post-Operative Chronology</h3>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Temporal Data Entry</p>
                    </div>
                  </div>
               </div>
               
               <div className="space-y-6 relative z-10">
                  <div className="flex flex-col gap-2">
                     <label className="text-sm font-bold text-slate-600 uppercase tracking-wide">Days Passed Since Procedure</label>
                     <div className="flex items-center gap-6">
                        <div className="relative flex-1 max-w-sm">
                           <input
                             type="number"
                             min="0"
                             value={answers.daysSinceSurgery}
                             onChange={(e) => setAnswers({ ...answers, daysSinceSurgery: parseInt(e.target.value) || 0 })}
                             className="w-full pl-8 pr-24 py-6 bg-slate-50 border-2 border-slate-100 rounded-3xl text-3xl font-black text-slate-800 focus:ring-8 focus:ring-primary-50 focus:border-primary-500 transition-all outline-none shadow-inner"
                             placeholder="0"
                           />
                           <div className="absolute right-6 top-1/2 -translate-y-1/2 px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-100">
                              <span className="text-slate-400 font-black text-xs uppercase tracking-[0.2em]">Days</span>
                           </div>
                        </div>
                        <div className="hidden md:flex flex-col">
                           <p className="text-xs text-slate-400 font-black uppercase tracking-widest leading-relaxed">Phase: {answers.daysSinceSurgery < 3 ? 'Inflammatory' : answers.daysSinceSurgery < 10 ? 'Proliferative' : 'Remodeling'}</p>
                           <div className="h-1.5 w-32 bg-slate-100 rounded-full mt-2 overflow-hidden">
                              <div 
                                className="h-full bg-primary-500 transition-all duration-700" 
                                style={{ width: `${Math.min((answers.daysSinceSurgery / 14) * 100, 100)}%` }} 
                              />
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="p-5 bg-amber-50/50 rounded-2xl border border-amber-100/50 flex gap-4">
                     <History className="w-5 h-5 text-amber-500 flex-shrink-0" />
                     <p className="text-xs text-amber-700 font-bold leading-relaxed">{t('photoInstruction').split('.')[0]}. Essential for baseline analysis.</p>
                  </div>
               </div>
               <Activity className="absolute -bottom-10 -right-10 w-48 h-48 opacity-[0.03] text-primary-900 pointer-events-none" />
            </div>

           {/* Section 2: Pain Assessment */}
            <div className="pro-card p-10 bg-white space-y-8 border border-slate-100/50">
               <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center font-black text-lg border border-slate-100">02</div>
                  <div>
                    <h3 className="text-xl font-black text-slate-800 font-display tracking-tight leading-none">Pain Index Measurement</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Subjective Comfort Level</p>
                  </div>
               </div>
 
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {([
                     { value: 'none', label: 'Zero', desc: 'No discomfort', icon: CheckCircle2, active: 'bg-emerald-500 text-white shadow-[0_20px_40px_rgba(16,185,129,0.2)]' },
                     { value: 'mild', label: 'Moderate', desc: 'Tolerable pain', icon: AlertCircle, active: 'bg-amber-500 text-white shadow-[0_20px_40px_rgba(245,158,11,0.2)]' },
                     { value: 'severe', label: 'Escalated', desc: 'Acute distress', icon: AlertTriangle, active: 'bg-rose-500 text-white shadow-[0_20px_40px_rgba(244,63,94,0.2)] animate-pulse' }
                  ] as const).map((option) => (
                     <button
                        key={option.value}
                        onClick={() => setAnswers({ ...answers, painLevel: option.value })}
                        className={`p-8 rounded-[2.5rem] border-2 text-left transition-all relative group overflow-hidden active:scale-[0.98] ${
                          answers.painLevel === option.value ? `${option.active} border-transparent` : 'bg-slate-50 border-slate-100 hover:border-primary-200'
                        }`}
                     >
                        <option.icon className={`w-10 h-10 mb-6 transition-transform group-hover:scale-110 ${answers.painLevel === option.value ? 'text-white' : 'text-slate-400'}`} />
                        <h4 className="font-black text-lg font-display tracking-tight mb-1">{option.label}</h4>
                        <p className={`text-[10px] font-black uppercase tracking-widest ${answers.painLevel === option.value ? 'text-white/70' : 'text-slate-400'}`}>{option.desc}</p>
                        
                        {answers.painLevel === option.value && (
                           <div className="absolute top-4 right-4 animate-in zoom-in">
                              <CheckCircle2 className="w-6 h-6 text-white/50" />
                           </div>
                        )}
                     </button>
                  ))}
               </div>
            </div>

           {/* Section 3: Fluid/Drainage & Fever */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="pro-card p-10 bg-white space-y-8 border border-slate-100/50">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center font-black text-lg border border-slate-100">03</div>
                    <div>
                       <h3 className="text-xl font-black text-slate-800 font-display tracking-tight leading-none">Exudate Analysis</h3>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Discharge Morphology</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                     {([
                        { value: 'no', label: 'Dry (None)', icon: Waves, color: 'bg-slate-50 text-slate-600' },
                        { value: 'clear', label: 'Clear / Watery', icon: Droplets, color: 'bg-blue-50 text-blue-600' },
                        { value: 'yellow', label: 'Serosanguinous', icon: AlertCircle, color: 'bg-amber-50 text-amber-600' },
                        { value: 'green', label: 'Purulent / Odor', icon: AlertTriangle, color: 'bg-rose-50 text-rose-600' }
                     ] as const).map((option) => (
                        <button
                           key={option.value}
                           onClick={() => setAnswers({ ...answers, discharge: option.value })}
                           className={`w-full p-5 rounded-2xl flex items-center justify-between border-2 transition-all group active:scale-[0.98] ${
                             answers.discharge === option.value 
                               ? 'bg-primary-600 text-white border-transparent shadow-xl shadow-primary-100' 
                               : 'bg-white border-slate-100 hover:border-primary-100 hover:bg-slate-50'
                           }`}
                        >
                           <div className="flex items-center gap-4">
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                                answers.discharge === option.value ? 'bg-white/20' : option.color
                              }`}>
                                 <option.icon className="w-5 h-5" />
                              </div>
                              <span className="font-black text-sm tracking-tight">{option.label}</span>
                           </div>
                           {answers.discharge === option.value && (
                              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                                 <CheckCircle2 className="w-4 h-4" />
                              </div>
                           )}
                        </button>
                     ))}
                  </div>
               </div>

               <div className="pro-card p-10 bg-white space-y-8 border border-slate-100/50 relative overflow-hidden">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center font-black text-lg border border-slate-100">04</div>
                    <div>
                       <h3 className="text-xl font-black text-slate-800 font-display tracking-tight leading-none">Vitals & Fever</h3>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Systemic Indicators</p>
                    </div>
                  </div>
                  <div className="space-y-6 pt-2">
                     <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Self-Reported Body Temp</label>
                        <div className="flex gap-4 p-2 bg-slate-50 rounded-[2rem] border border-slate-100">
                           <button
                             onClick={() => setAnswers({ ...answers, fever: false })}
                             className={`flex-1 py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-widest transition-all ${!answers.fever ? 'bg-white text-emerald-600 shadow-xl border border-slate-100' : 'text-slate-400'}`}
                           >
                              {t('no').toUpperCase()} FEVER
                           </button>
                           <button
                             onClick={() => setAnswers({ ...answers, fever: true })}
                             className={`flex-1 py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-widest transition-all ${answers.fever ? 'bg-rose-600 text-white shadow-xl shadow-rose-200' : 'text-slate-400'}`}
                           >
                              ACTIVE FEVER
                           </button>
                        </div>
                     </div>
                     
                     {answers.fever && (
                        <div className="p-6 bg-rose-50 rounded-3xl border border-rose-100 flex gap-4 animate-in slide-in-from-top-4 duration-500">
                           <Thermometer className="w-6 h-6 text-rose-500 flex-shrink-0" />
                           <div className="space-y-1">
                              <p className="text-xs font-black text-rose-600 uppercase tracking-widest">Clinical Protocol Required</p>
                              <p className="text-[10px] text-rose-500 font-bold leading-relaxed italic">Confirm temperature exceeds 100.4°F (38°C). Contact provider if persistent.</p>
                           </div>
                        </div>
                     )}
 
                     <div className="pt-6 border-t border-slate-100">
                        <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
                           <span>Systemic Load</span>
                           <span className={answers.fever ? "text-rose-500" : "text-emerald-500"}>{answers.fever ? 'Elevated' : 'Nominal'}</span>
                        </div>
                        <div className="h-2 w-full bg-slate-50 rounded-full mt-3 overflow-hidden border border-slate-100">
                           <div className={`h-full transition-all duration-1000 ${answers.fever ? 'bg-rose-500 w-full' : 'bg-emerald-500 w-1/4'}`} />
                        </div>
                     </div>
                  </div>
                  <Scale className="absolute -bottom-10 -left-10 w-48 h-48 opacity-[0.02] text-slate-900 pointer-events-none" />
               </div>
           </div>

           {/* Section 4: Redness and Dressing */}            <div className="pro-card p-12 bg-slate-900 text-white space-y-10 relative overflow-hidden group border border-white/5">
               <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                     <div className="flex items-center gap-5">
                        <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center font-black text-lg border border-white/10">05</div>
                        <h3 className="text-xl font-black font-display tracking-tight">Erythema Extension</h3>
                     </div>
                     <p className="text-sm text-slate-300 font-medium leading-relaxed italic">Is the boundary of redness expanding significantly? (Erythema refers to skin redness)</p>
                     <div className="flex gap-3">
                        <button 
                          onClick={() => setAnswers({...answers, rednessSpread: false})} 
                          className={`flex-1 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border-2 ${!answers.rednessSpread ? 'border-primary-500 bg-primary-500/10 text-primary-400' : 'border-white/5 bg-white/5 text-white/40 hover:text-white'}`}
                        >
                           Confined
                        </button>
                        <button 
                          onClick={() => setAnswers({...answers, rednessSpread: true})} 
                          className={`flex-1 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border-2 ${answers.rednessSpread ? 'border-rose-500 bg-rose-600 text-white shadow-2xl shadow-rose-900/50' : 'border-white/5 bg-white/5 text-white/40 hover:text-rose-400'}`}
                        >
                           Expanding
                        </button>
                     </div>
                  </div>
 
                  <div className="space-y-6">
                     <div className="flex items-center gap-5">
                        <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center font-black text-lg border border-white/10">06</div>
                        <h3 className="text-xl font-black font-display tracking-tight">Sterile Protocol</h3>
                     </div>
                     <p className="text-sm text-slate-300 font-medium leading-relaxed italic">Has the required clinical dressing change been performed within this 24-hour cycle?</p>
                     <div className="flex gap-3">
                        <button 
                          onClick={() => setAnswers({...answers, dressingChanged: true})} 
                          className={`flex-1 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border-2 ${answers.dressingChanged ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' : 'border-white/5 bg-white/5 text-white/40 hover:text-white'}`}
                        >
                           Compliant
                        </button>
                        <button 
                          onClick={() => setAnswers({...answers, dressingChanged: false})} 
                          className={`flex-1 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border-2 ${!answers.dressingChanged ? 'border-amber-500 bg-amber-500/10 text-amber-400' : 'border-white/5 bg-white/5 text-white/40 hover:text-amber-400'}`}
                        >
                           Deferred
                        </button>
                     </div>
                  </div>
               </div>
               <ClipboardCheck className="absolute -bottom-16 -right-16 w-64 h-64 opacity-5 rotate-12 group-hover:rotate-0 transition-transform duration-[2000ms]" />
               <div className="absolute top-0 left-0 w-1/3 h-[2px] bg-gradient-to-r from-transparent via-primary-500/50 to-transparent animate-shimmer" />
            </div>
        </div>

        {/* Right Side: Insights and Submit */}
        <div className="lg:col-span-4 space-y-6">
           {/* AI Diagnostic Summary */}           <div className="pro-card p-10 bg-vibrant-primary text-white space-y-10 relative overflow-hidden group shadow-[0_30px_60px_rgba(79,70,229,0.3)]">
              <div className="relative z-10 flex items-center justify-between">
                 <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-xl group-hover:scale-110 transition-transform">
                       <Zap className="w-8 h-8" />
                    </div>
                    <div>
                       <h4 className="font-black text-lg font-display tracking-tight leading-none mb-1">Clinic Assistant AI</h4>
                       <p className="text-[10px] uppercase font-black tracking-[0.2em] opacity-60">Visual Triage Feedback</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/10 backdrop-blur-md">
                    <div className="w-1.5 h-1.5 bg-success-400 rounded-full animate-pulse" />
                    <span className="text-[9px] font-black tracking-widest uppercase">Verified</span>
                 </div>
              </div>
 
              <div className="relative z-10 space-y-6">
                 {aiInsights ? (
                    <div className="space-y-6">
                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70">Clinical Observations</p>
                       <div className="grid grid-cols-1 gap-4">
                          {aiInsights.map((insight, idx) => (
                             <div key={idx} className="flex gap-4 p-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 items-center animate-in slide-in-from-right-4 transition-all hover:bg-white/20" style={{ animationDelay: `${idx * 150}ms` }}>
                                <CheckCircle2 className="w-5 h-5 text-success-300 flex-shrink-0" />
                                <span className="text-sm font-black tracking-tight leading-snug">{insight}</span>
                             </div>
                          ))}
                       </div>
                    </div>
                 ) : (
                    <div className="text-center py-10 space-y-6 bg-white/5 rounded-[2.5rem] border border-white/10 backdrop-blur-sm">
                       <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto border border-white/5 shadow-inner">
                          <Stethoscope className="w-10 h-10 opacity-40 rotate-12" />
                       </div>
                       <div className="space-y-2">
                          <p className="text-sm font-black tracking-tight font-display">No Visible Anomalies</p>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 leading-relaxed px-8">Photo analysis correlates with standard healing metrics. Proceed with questionnaire.</p>
                       </div>
                    </div>
                 )}
              </div>
 
              <Stethoscope className="absolute -bottom-20 -left-20 w-64 h-64 opacity-10 -rotate-12 pointer-events-none" />
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
           </div>

           {/* Submit Card */}           <div className="pro-card p-12 bg-white border border-slate-100/50 shadow-2xl space-y-10 relative overflow-hidden">
              <div className="space-y-4">
                 <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                    <ShieldCheck className="w-4 h-4 text-primary-500" />
                    Security Verification
                 </div>
                 <h4 className="font-black text-slate-800 text-2xl tracking-tight leading-none font-display">Generate Diagnosis</h4>
                 <p className="text-xs text-slate-400 font-bold leading-relaxed uppercase tracking-widest">Aggregate current data and receive clinical care directives.</p>
              </div>
 
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className={`w-full py-8 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.3em] flex items-center justify-center gap-4 transition-all active:scale-[0.98] group relative overflow-hidden shadow-2xl ${
                  isLoading ? 'bg-slate-100 text-slate-300' : 'bg-primary-600 text-white shadow-primary-200 hover:bg-primary-700'
                }`}
              >
                 <span className="relative z-10">
                   {isLoading ? 'Processing Protocol...' : 'Finalize Assessment'}
                 </span>
                 {!isLoading && <ChevronRight className="w-5 h-5 group-hover:translate-x-3 transition-transform relative z-10" />}
                 <div className="absolute inset-x-0 bottom-0 h-1.5 bg-white/20 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </button>
 
              <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100/50 relative overflow-hidden">
                 <div className="relative z-10 flex gap-4">
                    <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                    <p className="text-[10px] text-slate-500 leading-relaxed font-bold uppercase tracking-widest opacity-80">
                      {t('safetyNote')}
                    </p>
                 </div>
                 <div className="absolute bottom-0 right-0 w-24 h-24 bg-primary-50 -mb-12 -mr-12 rounded-full opacity-50" />
              </div>
            </div>
         </div>
      </div>
    </div>
  );
}
