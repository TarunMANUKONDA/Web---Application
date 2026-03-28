import { useState } from 'react';
import { Screen, WoundType } from '../types';
import { useAppSettings } from '../context/AppSettingsContext';
import { 
  ChevronLeft, 
  Info, 
  Clock, 
  Eye, 
  AlertTriangle, 
  CheckCircle2, 
  FileText, 
  Camera, 
  Sparkles,
  HeartPulse,
  Stethoscope,
  Microscope,
  Zap,
  X
} from 'lucide-react';

interface WoundDetailScreenProps {
  onNavigate: (screen: Screen) => void;
  woundType: WoundType | null;
}

export function WoundDetailScreen({ onNavigate, woundType }: WoundDetailScreenProps) {
  const { t } = useAppSettings();
  const [showImageModal, setShowImageModal] = useState(false);

  if (!woundType) {
    return (
      <div className="min-h-screen bg-medical-bg p-8 flex flex-col items-center justify-center space-y-4">
        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300">
           <Info className="w-8 h-8" />
        </div>
        <p className="text-slate-500 font-black uppercase tracking-widest text-xs">{t('noWoundTypeSelected')}</p>
      </div>
    );
  }

  const getWoundLabel = (field: string, defaultVal: string) => {
    let key = woundType.id;
    if (field === 'definition') key = `${woundType.id}Desc`;
    else if (field !== 'name') key = `${woundType.id}${field.charAt(0).toUpperCase() + field.slice(1)}`;
    const camelKey = key.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
    const translated = t(camelKey as any);
    return translated !== camelKey ? translated : defaultVal;
  };

  const healingTimeKeyMap: Record<string, string> = {
    '7-14 days': 'days7_14',
    '10-21 days': 'days10_21',
    '21-42 days': 'days21_42',
    '42-90+ days': 'days42_90',
    '14-28 days': 'days14_28',
    '7-21 days': 'days7_21',
    '14-28 days after drain removal': 'daysAfterRemoval'
  };

  const getWoundArray = (field: string, defaultArr: string[]) => {
    const content = getWoundLabel(field, '');
    if (content) return content.split(',').map(s => s.trim());
    return defaultArr;
  };

  const translatedHealingTime = t(healingTimeKeyMap[woundType.healingTime] as any || woundType.healingTime);

  return (
    <div className="max-w-4xl mx-auto p-4 lg:p-10 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header */}
      <div className="flex items-center gap-5">
        <button
          onClick={() => onNavigate('wound-types')}
          className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>
        <div>
          <h1 className="text-3xl font-black text-slate-800 font-display tracking-tight">{getWoundLabel('name', woundType.name)}</h1>
          <p className="text-slate-500 font-medium uppercase tracking-widest text-[10px]">
            {woundType.category === 'classification' ? t('classification') : t('woundType')} • CLINICAL PROFILE
          </p>
        </div>
      </div>

      {/* Hero Guidelines */}
      <div className="pro-card bg-primary-600 p-8 lg:p-10 relative overflow-hidden group border-none">
         <div className="relative z-10 flex items-center gap-8">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-2xl shrink-0">
               <Stethoscope className="w-8 h-8 text-white" />
            </div>
            <p className="text-white/90 font-bold text-sm leading-relaxed max-w-2xl">
              {t('generalClinicalGuidelines')}
            </p>
         </div>
         <Sparkles className="absolute -bottom-10 -right-10 w-48 h-48 text-white opacity-10 pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content Column */}
        <div className="lg:col-span-8 space-y-8">
           
           {/* Definition Card */}
           <div className="pro-card bg-white p-8 space-y-4 border-2 border-slate-50 shadow-xl">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
                    <FileText className="w-4 h-4" />
                 </div>
                 <h3 className="font-black text-slate-800 uppercase tracking-widest text-[10px]">{t('definition')}</h3>
              </div>
              <p className="text-slate-600 font-medium leading-relaxed italic border-l-4 border-slate-100 pl-6 py-1">
                {getWoundLabel('definition', woundType.definition)}
              </p>
           </div>

           {/* Appearance Breakdown */}
           <div className="pro-card bg-white p-8 space-y-6 border-2 border-slate-50 shadow-xl">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 bg-success-50 rounded-lg flex items-center justify-center text-success-600">
                    <Eye className="w-4 h-4" />
                 </div>
                 <h3 className="font-black text-slate-800 uppercase tracking-widest text-[10px]">
                    {woundType.category === 'type' ? 'Institutional Characteristics' : t('normalAppearance')}
                 </h3>
              </div>
              <div className="space-y-4">
                 {getWoundLabel('normalAppearance', woundType.normalAppearance).split('\n').map((item, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-white">
                       <CheckCircle2 className="w-5 h-5 text-success-500 shrink-0 mt-0.5" />
                       <span className="text-sm font-bold text-slate-700 leading-relaxed">{item}</span>
                    </div>
                 ))}
              </div>
           </div>

           {/* Evidence-Based Protocols */}
           <div className="pro-card bg-slate-900 p-8 lg:p-10 space-y-8 border-none text-white relative overflow-hidden group">
              <div className="relative z-10 space-y-8">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
                       <Zap className="w-6 h-6" />
                    </div>
                    <div>
                       <h3 className="text-xl font-black text-white tracking-tight">Clinical Protocols</h3>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">{t('basicCareSteps')}</p>
                    </div>
                 </div>

                 <div className="space-y-4">
                    {getWoundArray('careSteps', woundType.careSteps).map((step, index) => (
                      <div key={index} className="flex items-start gap-5 p-5 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                         <span className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center text-xs font-black shrink-0">
                            {index + 1}
                         </span>
                         <span className="text-sm font-medium text-slate-300 leading-relaxed">{step}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <Microscope className="absolute -bottom-10 -right-10 w-48 h-48 text-white opacity-[0.03] pointer-events-none group-hover:scale-105 transition-transform" />
           </div>
        </div>

        {/* Sidebar/Metadata Column */}
        <div className="lg:col-span-4 space-y-8">
           
           {/* Visual Reference & Timeline */}
           <div className="grid grid-cols-1 gap-6">
              {/* Timeline Card */}
              <div className="pro-card bg-white p-8 space-y-4 border-2 border-slate-50 shadow-xl">
                 <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">
                    <Clock className="w-6 h-6" />
                 </div>
                 <div>
                    <h4 className="font-black text-slate-800 text-sm tracking-tight">{t('healingTimeline')}</h4>
                    <p className="text-2xl font-black text-primary-600 tracking-tighter mt-1">{translatedHealingTime}</p>
                 </div>
              </div>

              {/* Reference Imagery Card */}
              <div 
                className="pro-card bg-white p-8 space-y-4 border-2 border-slate-50 shadow-xl cursor-pointer hover:border-primary-500 active:scale-95 transition-all group relative overflow-hidden"
                onClick={() => woundType.imageUrl && setShowImageModal(true)}
              >
                 <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                       <Camera className="w-6 h-6" />
                    </div>
                    {woundType.imageUrl && <span className="text-[8px] font-black text-primary-600 uppercase tracking-widest bg-primary-50 px-2 py-1 rounded-md animate-pulse">Tap to view</span>}
                 </div>
                 <div>
                    <h4 className="font-black text-slate-800 text-sm tracking-tight">{t('normalLook')}</h4>
                    <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-widest leading-relaxed">Structural Validation Reference</p>
                 </div>
                 {woundType.imageUrl && (
                   <div className="absolute inset-0 bg-primary-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                 )}
              </div>
           </div>

           {/* Examples Chip Gallery */}
           <div className="pro-card bg-white p-8 space-y-6 border-2 border-slate-50 shadow-xl">
              <h3 className="font-black text-slate-800 uppercase tracking-widest text-[10px]">{t('commonExamples')}</h3>
              <div className="flex flex-wrap gap-2">
                {getWoundArray('examples', woundType.examples).map((example, index) => (
                  <span
                    key={index}
                    className="bg-slate-50 text-slate-500 border border-slate-100 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all cursor-default"
                  >
                    {example}
                  </span>
                ))}
              </div>
           </div>

           {/* Warning Architecture */}
           <div className="pro-card bg-red-50 p-8 space-y-6 border-2 border-red-100 shadow-xl">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                    <AlertTriangle className="w-6 h-6" />
                 </div>
                 <h3 className="font-black text-red-900 uppercase tracking-widest text-[10px]">{t('dangerSigns')}</h3>
              </div>
              <div className="space-y-3">
                 {getWoundArray('dangerSigns', woundType.dangerSigns).map((sign, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-white/40 rounded-xl border border-white/60">
                       <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 shrink-0" />
                       <span className="text-xs font-bold text-red-700 leading-relaxed uppercase tracking-tight">{sign}</span>
                    </div>
                 ))}
              </div>
           </div>

           {/* Footer Notes */}
           {woundType.importantNotes && (
             <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 space-y-4">
                <div className="flex items-center gap-2">
                   <Info className="w-4 h-4 text-slate-400" />
                   <h3 className="font-black text-slate-400 uppercase tracking-widest text-[10px]">Security Metadata</h3>
                </div>
                <p className="text-xs font-medium text-slate-500 leading-relaxed">
                   {woundType.importantNotes}
                </p>
             </div>
           )}
        </div>
      </div>

      {/* Corporate Footnote */}
      <div className="flex flex-col items-center gap-6 pt-16 pb-20 opacity-30">
         <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-slate-400" />
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">SurgiAI Case Profile v2.1</p>
            <div className="h-px w-8 bg-slate-400" />
         </div>
         <HeartPulse className="w-4 h-4 text-slate-400" />
      </div>

      {/* Enhanced Image Modal */}
      {showImageModal && woundType.imageUrl && (
        <div 
          className="fixed inset-0 z-[100] bg-slate-900/95 flex flex-col items-center justify-center p-4 lg:p-20 backdrop-blur-xl animate-in fade-in duration-300"
          onClick={() => setShowImageModal(false)}
        >
          <div className="relative max-w-5xl w-full flex flex-col items-center animate-in zoom-in-95 duration-500">
            <div className="w-full flex justify-between items-center mb-8 px-4">
               <div className="space-y-1">
                  <h2 className="text-white font-black text-xl tracking-tight">{getWoundLabel('name', woundType.name)}</h2>
                  <p className="text-slate-400 text-xs font-black uppercase tracking-[0.4em]">Reference Specimen</p>
               </div>
               <button 
                 className="w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-2xl transition-all flex items-center justify-center active:scale-90"
                 onClick={() => setShowImageModal(false)}
               >
                 <X className="w-6 h-6" />
               </button>
            </div>
            <div className="relative group/modal">
               <img
                 src={woundType.imageUrl}
                 alt={getWoundLabel('name', woundType.name)}
                 className="w-full h-auto max-h-[70vh] object-contain rounded-3xl shadow-3xl border-4 border-white/10"
                 onClick={(e) => e.stopPropagation()}
               />
               <div className="absolute inset-0 rounded-3xl border-4 border-white/10 pointer-events-none" />
            </div>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.5em] mt-10">High-Fidelity Pathological Reference</p>
          </div>
        </div>
      )}
    </div>
  );
}
