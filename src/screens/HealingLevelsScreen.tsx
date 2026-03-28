import { Screen } from '../types';
import { healingStages, careMatrix } from '../data/woundData';
import { useAppSettings } from '../context/AppSettingsContext';
import { 
  ChevronLeft, 
  Activity, 
  Zap, 
  Clock, 
  ClipboardList, 
  Layers, 
  Camera, 
  ShieldAlert,
  HeartPulse
} from 'lucide-react';

interface HealingLevelsScreenProps {
  onNavigate: (screen: Screen) => void;
}

const levelConfigs: Record<number, { color: string, bg: string, border: string, text: string }> = {
  1: { color: 'bg-red-500', bg: 'bg-red-50', border: 'border-red-100', text: 'text-red-600' },
  2: { color: 'bg-amber-500', bg: 'bg-amber-50', border: 'border-amber-100', text: 'text-amber-600' },
  3: { color: 'bg-success-500', bg: 'bg-success-50', border: 'border-success-100', text: 'text-success-600' },
  4: { color: 'bg-primary-500', bg: 'bg-primary-50', border: 'border-primary-100', text: 'text-primary-600' },
};

export function HealingLevelsScreen({ onNavigate }: HealingLevelsScreenProps) {
  const { t } = useAppSettings();

  return (
    <div className="max-w-4xl mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => onNavigate('home')}
          className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 font-display">{t('healingLevelSystem')}</h1>
          <p className="text-slate-500 text-sm font-medium">{t('recoveryTracking')}</p>
        </div>
      </div>

      {/* Discovery Hero */}
      <div className="pro-card bg-slate-900 p-8 lg:p-12 relative overflow-hidden group">
         <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-20 h-20 bg-primary-500 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-primary-500/20">
               <Layers className="w-10 h-10 text-white" />
            </div>
            <div className="space-y-2 text-center md:text-left">
               <h2 className="text-3xl font-black text-white tracking-tight">The 4-Stage Physiological Cycle</h2>
               <p className="text-slate-400 font-medium max-w-xl leading-relaxed">
                 Traditional clinical recovery follows a distinct four-stage pathway. Understanding these bio-mechanical changes helps in optimizing care protocols.
               </p>
            </div>
         </div>
         <Layers className="absolute -bottom-10 -right-10 w-48 h-48 text-white opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
      </div>

      {/* Detailed Stage Breakdown */}
      <div className="space-y-6">
         <div className="flex items-center justify-between">
            <h3 className="font-black text-slate-800 uppercase tracking-[0.2em] text-xs">Physiological Modalities</h3>
            <span className="px-3 py-1 bg-slate-50 rounded-lg text-[10px] font-black text-slate-400 border border-slate-100">
               DETAILED TRACKING
            </span>
         </div>

         <div className="grid grid-cols-1 gap-6">
           {healingStages.map((stage) => {
             const stageKey = stage.stage.toLowerCase();
             const config = levelConfigs[stage.level] || levelConfigs[1];
             return (
               <div key={stage.stage} className="pro-card bg-white p-8 lg:p-10 flex flex-col md:flex-row gap-8 relative group transition-all hover:bg-slate-50">
                  <div className="md:w-1/3 space-y-6">
                     <div className={`w-16 h-16 rounded-2xl ${config.bg} flex items-center justify-center ${config.text} shadow-sm group-hover:scale-110 transition-transform`}>
                        <div className="text-3xl">{stage.icon}</div>
                     </div>
                     <div className="space-y-1">
                        <div className="flex items-center gap-2">
                           <span className={`px-2 py-0.5 rounded-md text-[10px] font-black text-white uppercase ${config.color}`}>
                             STAGE {stage.level}
                           </span>
                           <h3 className="text-xl font-black text-slate-800 tracking-tight">{t(stageKey as any)}</h3>
                        </div>
                        <p className="text-sm font-medium text-slate-400">{t(`${stageKey}Time` as any)} Interval</p>
                     </div>
                  </div>

                  <div className="flex-1 space-y-6">
                     <p className="text-slate-600 font-medium leading-relaxed italic border-l-4 border-slate-100 pl-4">
                       "{t(`${stageKey}Desc` as any)}"
                     </p>

                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className={`p-4 rounded-2xl ${config.bg} border-2 border-white space-y-2`}>
                           <div className="flex items-center gap-2">
                              <Camera className={`w-4 h-4 ${config.text}`} />
                              <span className={`text-[10px] font-black uppercase tracking-widest ${config.text}`}>Clinical Presentation</span>
                           </div>
                           <p className="text-xs font-bold text-slate-700 leading-relaxed">{t(`${stageKey}Appearance` as any)}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-white border border-slate-100 space-y-2">
                           <div className="flex items-center gap-2">
                              <ClipboardList className="w-4 h-4 text-slate-400" />
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocol Priority</span>
                           </div>
                           <p className="text-xs font-bold text-slate-700 leading-relaxed">{t(`${stageKey}Care` as any)}</p>
                        </div>
                     </div>
                  </div>
               </div>
             );
           })}
         </div>
      </div>

      {/* Care Matrix Table Redesigned */}
      <div className="space-y-6">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
               <Activity className="w-5 h-5 text-indigo-600" />
            </div>
            <h3 className="font-black text-slate-800 uppercase tracking-widest text-sm font-display">{t('healingCareMatrix')}</h3>
         </div>

         <div className="pro-card bg-white overflow-hidden border-2 border-slate-50">
            <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse">
                  <thead>
                     <tr className="bg-slate-900 border-b border-slate-800">
                        <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t('Stage Domain')}</th>
                        <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t('Operational Directive')}</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                     {careMatrix.map((item) => {
                       const stageKey = item.stage.split(' ')[0].toLowerCase();
                       return (
                         <tr key={item.stage} className="group hover:bg-slate-50/50 transition-colors">
                           <td className="p-6 font-black text-slate-800 text-sm whitespace-nowrap">{t(stageKey as any)}</td>
                           <td className="p-6 text-sm font-medium text-slate-500 leading-relaxed">{t(`${stageKey}Care` as any)}</td>
                         </tr>
                       );
                     })}
                  </tbody>
               </table>
            </div>
         </div>
      </div>

      {/* Progress Visualization (Timeline) */}
      <div className="pro-card bg-white p-8 lg:p-12 space-y-10">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
               <Clock className="w-5 h-5 text-primary-600" />
            </div>
            <h3 className="font-black text-slate-800 uppercase tracking-widest text-sm font-display">Temporal Healing Curve</h3>
         </div>

         <div className="relative pl-8">
            <div className="absolute left-[3.4rem] top-0 bottom-0 w-1.5 bg-slate-100 rounded-full" />
            <div className="absolute left-[3.4rem] top-0 h-1/3 w-1.5 bg-gradient-to-b from-red-500 via-amber-500 to-success-500 rounded-full animate-in slide-in-from-top-full duration-1000 fill-mode-forwards" />
            
            <div className="space-y-14">
               {healingStages.map((stage) => {
                 const stageKey = stage.stage.toLowerCase();
                 const config = levelConfigs[stage.level] || levelConfigs[1];
                 return (
                   <div key={stage.stage} className="flex items-center gap-8 relative group">
                      <div className={`w-14 h-14 rounded-2xl bg-white border-4 ${config.border} shadow-xl z-20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-500`}>
                         {stage.icon}
                      </div>
                      <div className="space-y-1 group-hover:translate-x-1 transition-transform">
                         <p className="text-lg font-black text-slate-800 tracking-tight">{t(stageKey as any)}</p>
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                           <Zap className={`w-3 h-3 ${config.text}`} />
                           Temporal Cycle: {t(`${stageKey}Time` as any)}
                         </p>
                      </div>
                   </div>
                 );
               })}
            </div>
         </div>
      </div>

      {/* Reference Library */}
      <div className="space-y-6">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
               <Camera className="w-5 h-5 text-indigo-600" />
            </div>
            <h3 className="font-black text-slate-800 uppercase tracking-widest text-sm font-display">Visual Diagnostic Library</h3>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="pro-card bg-white overflow-hidden group">
               <div className="relative h-48 lg:h-56 bg-slate-100 italic flex items-center justify-center text-slate-300">
                  <img src="/early-stage.jpg" alt="Clinical" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[10px] font-black text-red-500 border border-red-50">HEMOSTASIS PHASE</div>
               </div>
               <div className="p-6 space-y-2">
                  <h4 className="font-black text-slate-800">Initial Incision Site</h4>
                  <p className="text-xs font-medium text-slate-400 leading-relaxed italic">{t('inflammatoryAppearance')}</p>
               </div>
            </div>

            <div className="pro-card bg-white overflow-hidden group">
               <div className="relative h-48 lg:h-56 bg-slate-100 italic flex items-center justify-center text-slate-300">
                  <img src="/mid-stage.png" alt="Clinical" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[10px] font-black text-success-500 border border-success-50">PROLIFERATIVE PHASE</div>
               </div>
               <div className="p-6 space-y-2">
                  <h4 className="font-black text-slate-800">Granulation Progress</h4>
                  <p className="text-xs font-medium text-slate-400 leading-relaxed italic">{t('proliferativeAppearance')}</p>
               </div>
            </div>
         </div>

         <div className="bg-amber-50 rounded-[2.5rem] p-8 mt-8 border border-amber-100 flex gap-6 items-center pt-8 pb-12">
             <ShieldAlert className="w-6 h-6 text-amber-500 shrink-0" />
             <div className="space-y-1">
                <h5 className="text-[10px] font-black text-amber-900 uppercase tracking-widest">Protocol Adherence Warning</h5>
                <p className="text-sm text-amber-800 font-bold leading-relaxed">
                  Deviation from stage-specific cleaning and dressing protocols may extend maturation windows or increase risk of site complications. Consult clinical staff if progression stalls.
                </p>
             </div>
         </div>
      </div>

      <div className="flex items-center justify-center gap-3 py-8 opacity-30">
         <HeartPulse className="w-4 h-4 text-slate-400" />
         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Surgical Recovery Standards v4.2</p>
      </div>
    </div>
  );
}
