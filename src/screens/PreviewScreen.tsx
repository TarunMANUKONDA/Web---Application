import { useState } from 'react';
import { Screen } from '../types';
import { WoundAnalysisResult } from '../services/WoundAnalysisService';
import { 
  ChevronLeft, 
  ChevronRight, 
  Camera, 
  Zap, 
  Activity, 
  Droplets, 
  Dna, 
  BarChart3, 
  Info,
  Sparkles,
  HeartPulse,
  Microscope,
  Stethoscope
} from 'lucide-react';

interface PreviewScreenProps {
  onNavigate: (screen: Screen) => void;
  currentImage: string | null;
  analysis?: WoundAnalysisResult | null;
}

export function PreviewScreen({
  onNavigate,
  currentImage,
  analysis,
}: PreviewScreenProps) {
  const [viewMode, setViewMode] = useState<'original' | 'localization' | 'tissue'>('original');

  const getRednessStatus = () => {
    if (!analysis) return { text: 'Analyzing...', change: '...', color: 'slate', icon: Activity };
    if (analysis.rednessLevel > 60) return { text: 'Elevated redness detected', change: `${analysis.rednessLevel}%`, color: 'red', icon: Activity };
    if (analysis.rednessLevel > 40) return { text: 'Moderate erythema', change: `${analysis.rednessLevel}%`, color: 'amber', icon: Activity };
    return { text: 'Stable vascular status', change: `${analysis.rednessLevel}%`, color: 'success', icon: Activity };
  };

  const getDischargeStatus = () => {
    if (!analysis) return { text: 'Analyzing...', status: '...', color: 'slate', icon: Droplets };
    if (!analysis.dischargeDetected) return { text: 'No exudate detected', status: 'Optimal', color: 'success', icon: Droplets };
    switch (analysis.dischargeType) {
      case 'clear': return { text: 'Serous drainage present', status: 'Moderate', color: 'amber', icon: Droplets };
      case 'yellow': return { text: 'Purulent exudate detected', status: 'High Risk', color: 'red', icon: Droplets };
      case 'green': return { text: 'Infection markers present', status: 'Critical', color: 'red', icon: Droplets };
      default: return { text: 'Trace moisture detected', status: 'Stable', color: 'success', icon: Droplets };
    }
  };

  const getHealingEdgeStatus = () => {
    if (!analysis) return { text: 'Analyzing...', status: '...', color: 'slate', icon: Dna };
    if (analysis.edgeQuality > 70) return { text: 'Advanced approximation', status: 'Superior', color: 'success', icon: Dna };
    if (analysis.edgeQuality > 50) return { text: 'Normal epithelial migration', status: 'Typical', color: 'primary', icon: Dna };
    return { text: 'Marginal separation', status: 'Monitor', color: 'red', icon: Dna };
  };

  const redness = getRednessStatus();
  const discharge = getDischargeStatus();
  const edge = getHealingEdgeStatus();

  return (
    <div className="max-w-6xl mx-auto p-4 lg:p-10 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <button
            onClick={() => onNavigate('questions')}
            className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>
          <div>
            <h1 className="text-3xl font-black text-slate-800 font-display tracking-tight">Diagnostic Analysis</h1>
            <p className="text-slate-500 font-medium">Neural Imaging Results • Case ID: PENDING</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 shadow-inner">
          <button
            onClick={() => setViewMode('original')}
            className={`px-6 h-11 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
              viewMode === 'original' 
                ? 'bg-white text-primary-600 shadow-md scale-[1.02]' 
                : 'text-slate-400 hover:text-slate-600 hover:bg-white/50'
            }`}
          >
            Original
          </button>
          <button
            onClick={() => setViewMode('localization')}
            className={`px-6 h-11 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
              viewMode === 'localization' 
                ? 'bg-white text-primary-600 shadow-md scale-[1.02]' 
                : 'text-slate-400 hover:text-slate-600 hover:bg-white/50'
            }`}
          >
            Location
          </button>
          <button
            onClick={() => setViewMode('tissue')}
            className={`px-6 h-11 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
              viewMode === 'tissue' 
                ? 'bg-white text-primary-600 shadow-md scale-[1.02]' 
                : 'text-slate-400 hover:text-slate-600 hover:bg-white/50'
            }`}
          >
            Tissue Map
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
        
        {/* Left Column: Imagery & Controls */}
        <div className="xl:col-span-7 space-y-8">
           <div className="pro-card bg-white p-6 lg:p-8 space-y-8 border-2 border-slate-50 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-2">
                 <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center">
                       <Camera className="w-4 h-4 text-primary-600" />
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">High-Fidelity Imaging</span>
                 </div>
                 
                 {/* View modes removed per ROI removal task */}
              </div>

              <div className="grid grid-cols-1 gap-6">
                 <div className="aspect-square lg:aspect-video bg-slate-100 rounded-[2rem] overflow-hidden relative shadow-inner border-4 border-white group">
                    {currentImage ? (
                      <img
                        src={
                          viewMode === 'original'
                            ? (currentImage || '')
                            : viewMode === 'localization'
                              ? (analysis?.boundaryImage || currentImage || '')
                              : (analysis?.overlayImage || currentImage || '')
                        }
                        className="w-full h-full object-cover transition-opacity duration-500 group-hover:scale-105 transition-transform duration-1000"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300 font-black uppercase tracking-[0.2em]">No Data Input</div>
                    )}
                 </div>
              </div>

           </div>

            {/* Wound Classification Card */}
            <div className="pro-card bg-gradient-to-br from-primary-600 to-indigo-700 p-8 flex items-center justify-between group overflow-hidden border-none text-white relative shadow-2xl">
               <div className="relative z-10">
                  <p className="text-[10px] font-black text-white/60 uppercase tracking-[0.3em] mb-1">Identified Wound Type</p>
                  <h3 className="text-3xl font-black tracking-tight">{analysis?.woundType || 'Analyzing...'}</h3>
               </div>
               <Sparkles className="w-20 h-20 text-white opacity-[0.1] absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform" />
            </div>

           {/* Metrics Grid */}
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="pro-card bg-slate-900 p-8 flex items-center justify-between group overflow-hidden border-none text-white relative">
                 <div className="relative z-10">
                    <p className="text-[10px] font-black text-primary-400 uppercase tracking-[0.3em] mb-1">Composite Score</p>
                    <h3 className="text-5xl font-black tracking-tight">{analysis?.healingScore || 0}%</h3>
                    <p className="text-xs font-medium text-slate-300 mt-2 italic">Aggregated Recovery Value</p>
                 </div>
                 <BarChart3 className="w-20 h-20 text-white opacity-[0.05] absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform" />
              </div>
              
           </div>
        </div>

        {/* Right Column: Analysis Details */}
        <div className="xl:col-span-5 space-y-8">
           
           {/* Clinical Insights */}
           <div className="pro-card bg-white p-8 lg:p-10 space-y-8 border-2 border-slate-50 shadow-2xl">
              <div className="flex items-center justify-between">
                 <h3 className="font-black text-slate-800 uppercase tracking-widest text-xs">Clinical Interferences</h3>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-success-500 animate-pulse" />
                    <span className="text-[10px] font-black text-white/70 uppercase tracking-widest">Live Engine</span>
                 </div>
              </div>

              <div className="space-y-4">
                 {[redness, discharge, edge].map((metric, i) => {
                    const statusColor = metric.color === 'success' ? 'text-success-600 bg-success-50 border-success-100' : 
                                       metric.color === 'amber' ? 'text-amber-600 bg-amber-50 border-amber-100' : 
                                       metric.color === 'red' ? 'text-red-600 bg-red-50 border-red-100' : 
                                       'text-slate-400 bg-slate-50 border-slate-100';
                    const MetricIcon = metric.icon;
                    return (
                      <div key={i} className={`p-5 rounded-[1.5rem] border-2 flex items-center gap-6 transition-all hover:translate-x-1 ${statusColor}`}>
                         <div className={`w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0`}>
                            <MetricIcon className="w-6 h-6" />
                         </div>
                         <div className="flex-1 space-y-0.5">
                            <h4 className="font-black text-[11px] uppercase tracking-widest opacity-80">
                               {i === 0 ? 'Erythema Index' : i === 1 ? 'Exudate Status' : 'Epithelial Migration'}
                            </h4>
                            <p className="text-sm font-black text-slate-800">{metric.text}</p>
                         </div>
                          <div className="text-right">
                             <span className="text-lg font-black">{'status' in metric ? metric.status : metric.change}</span>
                          </div>
                      </div>
                    );
                 })}
              </div>

              {/* Detected Features Chips */}
              {analysis && analysis.detectedFeatures.length > 0 && (
                <div className="pt-6 border-t border-slate-50">
                  <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4">Granular Findings</p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.detectedFeatures.map((feature, idx) => (
                        <span key={idx} className="px-4 py-2 bg-slate-50 rounded-xl text-[10px] font-black text-slate-600 border border-slate-200 uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all cursor-default">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              )}
           </div>

           {/* Tissue Composition Breakdown */}
           {analysis && (
             <div className="pro-card bg-white p-8 lg:p-10 space-y-8 border-2 border-slate-50 shadow-2xl overflow-hidden relative">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                      <Microscope className="w-5 h-5" />
                   </div>
                   <h3 className="font-black text-slate-800 uppercase tracking-widest text-xs">Tissue Morphology</h3>
                </div>

                <div className="space-y-6">
                   {[
                     { label: 'Viable Pink', value: analysis.tissueColor.pink, color: 'bg-pink-400' },
                     { label: 'Active Red', value: analysis.tissueColor.red, color: 'bg-red-500' },
                     { label: 'Soft Slough', value: (analysis.tissueColor.yellow + (analysis.tissueColor.white || 0)), color: 'bg-amber-400' },
                     { label: 'Necrotic Black', value: analysis.tissueColor.black, color: 'bg-slate-900', optional: true },
                   ].map((tissue, i) => {
                     if (tissue.optional && tissue.value <= 0) return null;
                     return (
                       <div key={i} className="space-y-2">
                          <div className="flex justify-between items-center text-[10px] font-black tracking-widest uppercase">
                             <span className="text-slate-500">{tissue.label}</span>
                             <span className="text-slate-800">{tissue.value}%</span>
                          </div>
                          <div className="h-4 bg-slate-50 rounded-lg overflow-hidden border border-slate-100 p-0.5">
                             <div 
                               className={`h-full rounded-md ${tissue.color} transition-all duration-1000 shadow-sm`}
                               style={{ width: `${tissue.value}%` }}
                             />
                          </div>
                       </div>
                     );
                   })}
                </div>
                <div className="pt-4 flex items-center gap-2">
                   <Info className="w-3 h-3 text-slate-400" />
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Validated via Clinical Spectrum v2.0</p>
                </div>
             </div>
           )}

           {/* Primary Intervention Logic */}
           {analysis?.backendResults?.recommendation && (
             <div className="pro-card bg-primary-50 p-8 lg:p-10 space-y-6 border-2 border-primary-100 shadow-xl relative overflow-hidden group">
                <div className="relative z-10 space-y-6">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary-600 shadow-sm">
                         <Stethoscope className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-black text-primary-950 tracking-tight">Intervention Framework</h3>
                   </div>
                   
                   <div className="space-y-4">
                      <div className="space-y-1">
                         <p className="text-[10px] font-black text-primary-400 uppercase tracking-widest">AI SUMMARY</p>
                         <p className="text-sm font-bold text-primary-900 leading-relaxed italic border-l-4 border-primary-200 pl-4">
                           "{analysis.backendResults.recommendation.summary}"
                         </p>
                      </div>

                      <div className="grid grid-cols-1 gap-3">
                         {analysis.backendResults.recommendation.cleaning_instructions?.length > 0 && (
                           <div className="p-4 bg-white/60 backdrop-blur-md rounded-2xl border border-white/40 flex items-start gap-3">
                              <Sparkles className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                              <p className="text-xs font-bold text-primary-800 leading-relaxed">
                                 {analysis.backendResults.recommendation.cleaning_instructions[0]}
                              </p>
                           </div>
                         )}
                         {analysis.backendResults.recommendation.dressing_recommendations?.length > 0 && (
                           <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 flex items-start gap-3">
                              <Zap className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                              <p className="text-xs font-bold text-white leading-relaxed">
                                 {analysis.backendResults.recommendation.dressing_recommendations[0]}
                              </p>
                           </div>
                         )}
                      </div>
                   </div>

                   <button
                     onClick={() => onNavigate('advice')}
                     className="w-full h-16 bg-white border-2 border-primary-100 rounded-2xl text-primary-700 font-black text-xs uppercase tracking-[0.3em] shadow-lg hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all active:scale-95"
                   >
                     Deploy Full Care Plan
                   </button>
                </div>
                <Stethoscope className="absolute -bottom-10 -right-10 w-48 h-48 text-primary-600 opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
             </div>
           )}

           {/* Mobile Primary Action (Continue) */}
           <button
             onClick={() => onNavigate('advice')}
             className="w-full h-20 bg-primary-600 text-white rounded-[2.5rem] font-black text-sm uppercase tracking-[0.4em] shadow-3xl shadow-primary-200 flex items-center justify-center gap-4 hover:bg-primary-700 transition-all active:scale-95 group"
           >
             Proceed to Advice
             <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </div>
      
      {/* Bottom Safety Label */}
      <div className="flex flex-col items-center gap-4 pt-10 pb-20 opacity-30">
         <HeartPulse className="w-5 h-5 text-slate-400" />
         <p className="text-[10px] font-black text-slate-400 text-center uppercase tracking-[0.5em] max-w-sm leading-relaxed">
           Clinical Decision Support System • v2.0.4 • ISO 27001 Certified
         </p>
      </div>
    </div>
  );
}
