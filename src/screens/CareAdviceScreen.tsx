import { Screen, PatientAnswers } from '../types';
import { WoundAnalysisResult, CareRecommendation } from '../services/WoundAnalysisService';
import {
  ChevronLeft,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Droplets,
  Zap,
  Info,
  Activity,
  Apple,
  Shield,
  ArrowRight,
  Clock,
  ClipboardList,
  ShieldAlert,
  Stethoscope
} from 'lucide-react';

interface CareAdviceScreenProps {
  onNavigate: (screen: Screen) => void;
  patientAnswers: PatientAnswers | null;
  onSaveToHistory: () => void;
  analysis?: WoundAnalysisResult | null;
  recommendations?: CareRecommendation[];
}

export function CareAdviceScreen({ 
  onNavigate, 
  patientAnswers, 
  onSaveToHistory,
  analysis,
  recommendations = []
}: CareAdviceScreenProps) {
  const getRiskLevel = () => {
    if (analysis) {
      return analysis.riskLevel;
    }
    const hasInfectionSigns = patientAnswers?.discharge === 'yellow' || 
                              patientAnswers?.discharge === 'green' || 
                              patientAnswers?.fever || 
                              patientAnswers?.rednessSpread;
    return hasInfectionSigns ? 'warning' : 'normal';
  };

  const riskLevel = getRiskLevel();

  const getRiskConfig = () => {
    switch (riskLevel) {
      case 'normal':
        return {
          bg: 'bg-success-50',
          border: 'border-success-100',
          text: 'text-success-600',
          darkText: 'text-success-900',
          icon: CheckCircle2,
          label: 'Optimal Recovery',
          message: 'Wound appears to be healing normally with no immediate complications.'
        };
      case 'warning':
        return {
          bg: 'bg-amber-50',
          border: 'border-amber-100',
          text: 'text-amber-600',
          darkText: 'text-amber-900',
          icon: AlertCircle,
          label: 'Active Monitoring',
          message: 'Minor variations detected. Maintain close observation of clinical signs.'
        };
      case 'infected':
        return {
          bg: 'bg-red-50',
          border: 'border-red-100',
          text: 'text-red-600',
          darkText: 'text-red-900',
          icon: AlertTriangle,
          label: 'Potential Infection',
          message: 'Clinical markers suggest possible infection. Consult your physician.'
        };
      case 'critical':
        return {
          bg: 'bg-red-100',
          border: 'border-red-200',
          text: 'text-red-700',
          darkText: 'text-red-950',
          icon: ShieldAlert,
          label: 'CRITICAL ALERT',
          message: 'Severe clinical indicators detected. Seek emergency medical attention.'
        };
      default:
        return {
          bg: 'bg-slate-50',
          border: 'border-slate-100',
          text: 'text-slate-400',
          darkText: 'text-slate-900',
          icon: Info,
          label: 'Assessment Pending',
          message: 'Insufficient data to determine current clinical status.'
        };
    }
  };

  const risk = getRiskConfig();
  const RiskIcon = risk.icon;

  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500 text-white shadow-red-100';
      case 'high': return 'bg-amber-500 text-white shadow-amber-100';
      case 'medium': return 'bg-primary-500 text-white shadow-primary-100';
      default: return 'bg-slate-500 text-white shadow-slate-100';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Wound Cleaning': return Droplets;
      case 'Wound Dressing': return Shield;
      case 'Nutrition': return Apple;
      case 'Pain Management': return Activity;
      case 'Warning Signs': return AlertTriangle;
      case 'Activity & Rest': return Zap;
      default: return ClipboardList;
    }
  };

  const getNextScanTime = () => {
    if (analysis) {
      switch (analysis.riskLevel) {
        case 'critical': return 'Immediate Re-evaluation';
        case 'infected': return 'Within 12 Hours';
        case 'warning': return 'Within 12-24 Hours';
        default: return 'Standard 24h Window';
      }
    }
    return 'Standard 24h Window';
  };

  return (
    <div className="max-w-4xl mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => onNavigate('progress')}
          className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 font-display">Clinical Care Advice</h1>
          <p className="text-slate-500 text-sm font-medium">AI-driven personalized recovery protocol</p>
        </div>
      </div>

      {/* Risk Banner */}
      <div className="pro-card p-6 lg:p-8 border-2 group" style={{ backgroundColor: analysis?.statusColor + '10' || 'white', borderColor: analysis?.statusColor || '#e2e8f0' }}>
         <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="w-16 h-16 rounded-2xl bg-white shadow-xl flex items-center justify-center mb-0 transition-transform group-hover:scale-110 duration-500" style={{ border: `2px solid ${analysis?.statusColor || '#e2e8f0'}` }}>
               <RiskIcon className="w-8 h-8" style={{ color: analysis?.statusColor || '#94a3b8' }} />
            </div>
            <div className="space-y-1">
               <span className="text-[10px] font-black uppercase tracking-[0.3em]" style={{ color: analysis?.statusColor || '#94a3b8' }}>{analysis?.statusLabel || 'Assessment Pending'}</span>
               <h2 className="text-2xl font-black tracking-tight" style={{ color: analysis?.statusColor || '#0f172a' }}>
                 {analysis?.statusLabel === 'Low Risk' ? 'Optimal Recovery: Healing normally' : 
                  analysis?.statusLabel === 'Monitor Closely' ? 'Active Monitoring: Minor variations detected' :
                  analysis?.statusLabel === 'Infected / High Risk' ? 'Potential Infection: Consult your physician' :
                  analysis?.statusLabel === 'Critical Urgent' ? 'CRITICAL ALERT: Emergency medical attention' :
                  'Assessment in progress...'}
               </h2>
            </div>
         </div>
      </div>

      {/* Condition Matrix */}
      <div className="pro-card bg-white p-6 lg:p-10 space-y-8">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
               <ClipboardList className="w-5 h-5 text-slate-400" />
            </div>
            <h3 className="font-black text-slate-800 uppercase tracking-widest text-sm">Clinical Matrix Summary</h3>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            <div className="flex items-center justify-between py-4 border-b border-slate-50">
               <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">Diagnostic Window</span>
               <span className="text-sm font-black text-slate-700">{patientAnswers?.daysSinceSurgery || 0} D.P.S.</span>
            </div>
            {analysis && (
              <>
                <div className="flex items-center justify-between py-4 border-b border-slate-50">
                   <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">Healing Phase</span>
                   <span className="text-sm font-black text-slate-700 capitalize">{analysis.healingStage}</span>
                </div>
                <div className="flex items-center justify-between py-4 border-b border-slate-50">
                   <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">AI Vitality Score</span>
                   <span className="text-sm font-black text-primary-600">{analysis.overallHealth}%</span>
                </div>
              </>
            )}
            <div className="flex items-center justify-between py-4 border-b border-slate-50">
               <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">Pain Threshold</span>
               <span className={`text-sm font-black ${patientAnswers?.painLevel === 'severe' ? 'text-red-500' : 'text-slate-700'} capitalize`}>
                 {patientAnswers?.painLevel || 'Standard'}
               </span>
            </div>
            <div className="flex items-center justify-between py-4 border-b border-slate-50">
               <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">Detected Exudate</span>
               <span className="text-sm font-black text-slate-700 capitalize">
                 {analysis?.dischargeDetected ? analysis.dischargeType : (patientAnswers?.discharge || 'None')}
               </span>
            </div>
         </div>
      </div>

      {/* Recommendations */}
      <div className="space-y-6">
         <div className="flex items-center justify-between">
            <h3 className="font-black text-slate-800 uppercase tracking-[0.2em] text-xs">Direct Care Protocols</h3>
            <span className="px-3 py-1 bg-primary-50 rounded-lg text-[10px] font-black text-primary-600 border border-primary-100">
               {recommendations.length || 4} ACTIVE DIRECTIVES
            </span>
         </div>

         <div className="grid grid-cols-1 gap-6">
            {recommendations.length > 0 ? recommendations.map((rec, index) => {
              const CategorIcon = getCategoryIcon(rec.category);
              return (
                <div key={index} className="pro-card bg-white p-8 space-y-8 flex flex-col md:flex-row gap-8 relative overflow-hidden group">
                   <div className="md:w-3/5 space-y-8 relative z-10">
                      <div className="flex items-center gap-4">
                         <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg ${getPriorityStyles(rec.priority)}`}>
                            <CategorIcon className="w-7 h-7" />
                         </div>
                         <div className="space-y-1">
                            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{rec.category}</span>
                            <h4 className="text-xl font-black text-slate-800 tracking-tight">{rec.title}</h4>
                         </div>
                      </div>
                      
                      <p className="text-slate-500 font-medium leading-relaxed">
                        {rec.description}
                      </p>

                      {rec.frequency && (
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                           <Clock className="w-4 h-4 text-slate-400" />
                           <span className="text-xs font-black text-slate-600 uppercase tracking-widest">Interval: {rec.frequency}</span>
                        </div>
                      )}
                   </div>

                   <div className="flex-1 bg-slate-50 rounded-[2rem] p-6 space-y-4 relative z-10 border border-white">
                      <h5 className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4 flex items-center gap-2">
                         <ClipboardList className="w-3.5 h-3.5" />
                         Action Sequence
                      </h5>
                      <div className="space-y-4">
                         {rec.steps.slice(0, 4).map((step, idx) => (
                           <div key={idx} className="flex gap-4 items-start">
                              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[10px] font-black text-slate-400 shadow-sm border border-slate-100 shrink-0">
                                 {idx + 1}
                              </div>
                              <span className="text-xs font-bold text-slate-600 leading-relaxed">{step}</span>
                           </div>
                         ))}
                      </div>
                   </div>

                   {rec.warnings.length > 0 && (
                     <div className="absolute top-0 right-0 p-4">
                        <div className="px-3 py-1 bg-red-50 text-red-500 rounded-lg text-[10px] font-black uppercase flex items-center gap-2 border border-red-100">
                           <AlertTriangle className="w-3 h-3" />
                           Priority: {rec.priority}
                        </div>
                     </div>
                   )}
                   <CategorIcon className="absolute -bottom-10 -right-10 w-48 h-48 opacity-[0.02] text-slate-900 pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
                </div>
              );
            }) : (
              /* Static Fallback Redesigned */
              <div className="pro-card bg-white p-8 lg:p-12 space-y-8">
                 <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-20 h-20 bg-primary-50 rounded-[2rem] flex items-center justify-center shrink-0">
                       <Stethoscope className="w-10 h-10 text-primary-600" />
                    </div>
                    <div className="space-y-2 text-center md:text-left">
                       <h3 className="text-2xl font-black text-slate-800 tracking-tight">Standard Recovery Protocol</h3>
                       <p className="text-slate-500 font-medium max-w-xl">
                         Our basic care directives cover immediate post-operative wound maintenance until full AI inference is concluded.
                       </p>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                    <div className="p-6 bg-slate-50 rounded-[2rem] space-y-4 border border-slate-100 group hover:bg-white transition-colors hover:shadow-xl hover:shadow-slate-100">
                       <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all">
                          <Droplets className="w-5 h-5" />
                       </div>
                       <h4 className="font-bold text-slate-800">Cleaning</h4>
                       <p className="text-xs text-slate-500 font-medium leading-relaxed">Sterile saline environment, gentle pat irrigation technique.</p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-[2rem] space-y-4 border border-slate-100 group hover:bg-white transition-colors hover:shadow-xl hover:shadow-slate-100">
                       <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-success-600 group-hover:bg-success-600 group-hover:text-white transition-all">
                          <Shield className="w-5 h-5" />
                       </div>
                       <h4 className="font-bold text-slate-800">Protection</h4>
                       <p className="text-xs text-slate-500 font-medium leading-relaxed">Change dressings every 24h or immediately if strike-through occurs.</p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-[2rem] space-y-4 border border-slate-100 group hover:bg-white transition-colors hover:shadow-xl hover:shadow-slate-100">
                       <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                          <Apple className="w-5 h-5" />
                       </div>
                       <h4 className="font-bold text-slate-800">Metabolic</h4>
                       <p className="text-xs text-slate-500 font-medium leading-relaxed">High protein & Vit-C intake to support collagen synthesis.</p>
                    </div>
                 </div>
              </div>
            )}
         </div>
      </div>

      {/* Suggested Interval */}
      <div className="pro-card p-6 bg-slate-900 text-white relative overflow-hidden group">
         <div className="relative z-10 flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
                  <Clock className="w-6 h-6" />
               </div>
               <div className="space-y-0.5">
                  <p className="text-[10px] font-black text-white/70 uppercase tracking-widest">Next Inference Window</p>
                  <p className="text-lg font-black tracking-tight">{getNextScanTime()}</p>
               </div>
            </div>
            <Zap className="w-8 h-8 text-primary-400 group-hover:scale-125 transition-transform duration-500" />
         </div>
      </div>

      {/* Action Tray */}
      <div className="flex flex-col gap-8 pt-4 pb-12">
         <button
           onClick={() => { onSaveToHistory(); onNavigate('home'); }}
           className="w-full py-6 bg-primary-600 text-white rounded-[2.5rem] font-black text-xl shadow-2xl shadow-primary-200 hover:bg-primary-700 active:scale-95 transition-all flex items-center justify-center gap-4"
         >
           SAVE & RETURN HOME
           <ArrowRight className="w-6 h-6" />
         </button>

         <div className="bg-amber-50 rounded-3xl p-6 flex gap-4 border border-amber-100">
            <ShieldAlert className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
               <p className="text-[10px] font-black text-amber-700 uppercase tracking-widest">Safety Affirmation</p>
               <p className="text-xs font-bold text-amber-900 leading-relaxed">
                 This plan is AI-generated Clinical Decision Support. If fever exceeding 101°F or severe spreading redness occurs, bypass this directive and seek immediate clinical intervention.
               </p>
            </div>
         </div>
      </div>
    </div>
  );
}
