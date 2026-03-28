import { Screen, WoundType } from '../types';
import { woundTypes } from '../data/woundData';
import { useAppSettings } from '../context/AppSettingsContext';
import { 
  ChevronLeft, 
  Info, 
  ChevronRight, 
  ShieldAlert, 
  Activity, 
  Stethoscope, 
  Bandage, 
  Zap,
  Microscope,
  Baby,
  Dna,
  Heart,
  Hospital
} from 'lucide-react';

interface WoundTypesScreenProps {
  onNavigate: (screen: Screen) => void;
  onSelectType: (woundType: WoundType) => void;
}

const idToKeyMap: Record<string, string> = {
  'clean': 'clean',
  'clean-contaminated': 'cleanContaminated',
  'contaminated': 'contaminated',
  'infected': 'infected',
  'post-surgical-incisions': 'postSurgicalIncisions',
  'cesarean-section': 'cesareanSection',
  'orthopedic-surgery': 'orthopedicSurgery',
  'cardiac-surgery': 'cardiacSurgery',
  'abdominal-surgery': 'abdominalSurgery'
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

const categoryIcons: Record<string, any> = {
  'clean': Bandage,
  'clean-contaminated': Info,
  'contaminated': Microscope,
  'infected': ShieldAlert,
  'post-surgical-incisions': Stethoscope,
  'cesarean-section': Baby,
  'orthopedic-surgery': Dna,
  'cardiac-surgery': Heart,
  'abdominal-surgery': Hospital
};

export function WoundTypesScreen({ onNavigate, onSelectType }: WoundTypesScreenProps) {
  const { t } = useAppSettings();

  const getWoundName = (id: string, defaultName: string) => {
    const key = idToKeyMap[id];
    if (key) {
      const translated = t(key as any);
      return translated !== key ? translated : defaultName;
    }
    return defaultName;
  };

  const getWoundDesc = (id: string, defaultDesc: string) => {
    const key = `${idToKeyMap[id]}Desc`;
    if (key) {
      const translated = t(key as any);
      return translated !== key ? translated : defaultDesc;
    }
    return defaultDesc;
  };

  const classifications = woundTypes.filter(w => w.category === 'classification');
  const types = woundTypes.filter(w => w.category === 'type');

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
          <h1 className="text-2xl font-bold text-slate-800 font-display">{t('woundTypeTitle')}</h1>
          <p className="text-slate-500 text-sm font-medium">{t('educationalGuide')}</p>
        </div>
      </div>

      {/* Discovery Banner */}
      <div className="bg-vibrant-primary rounded-[3rem] p-10 lg:p-14 text-white shadow-pro-lg relative overflow-hidden group">
         <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center border-2 border-white/20 text-white shadow-2xl">
               <Info className="w-10 h-10" />
            </div>
            <div className="space-y-3 text-center md:text-left">
               <h4 className="text-3xl font-black text-white tracking-tight">Anatomical Library</h4>
               <p className="text-primary-100/90 text-lg font-medium leading-relaxed max-w-2xl">
                 Understanding wound classification is critical for monitoring inflammatory responses and clinical interventions.
               </p>
            </div>
         </div>
         <Microscope className="absolute -bottom-10 -right-10 w-48 h-48 text-white opacity-[0.05] pointer-events-none group-hover:scale-125 transition-transform duration-1000 animate-float" />
      </div>

      {/* Wound Classifications */}
      <div className="space-y-6">
         <div className="flex items-center justify-between">
            <h2 className="font-black text-slate-800 uppercase tracking-[0.2em] text-xs font-display">{t('classificationTitle')}</h2>
            <span className="px-3 py-1 bg-slate-50 rounded-lg text-[10px] font-black text-slate-400 border border-slate-100">
               4 CATEGORIES
            </span>
         </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
           {classifications.map((wound) => {
             const Icon = categoryIcons[wound.id] || Bandage;
             return (
               <button
                 key={wound.id}
                 onClick={() => onSelectType(wound)}
                 className="pro-card bg-white p-6 lg:p-8 text-left group hover:translate-y-[-4px] transition-all duration-300 border-b-4 border-b-transparent hover:border-b-primary-500 overflow-hidden"
               >
                 <div className="h-40 -mx-6 lg:-mx-8 -mt-6 lg:-mt-8 mb-6 overflow-hidden relative bg-slate-100">
                   {wound.imageUrl ? (
                     <img 
                       src={wound.imageUrl} 
                       alt={getWoundName(wound.id, wound.name)}
                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                     />
                   ) : (
                     <div className="w-full h-full flex items-center justify-center text-slate-300">
                       <Icon className="w-10 h-10" />
                     </div>
                   )}
                   <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white border border-white/20 group-hover:bg-white group-hover:text-primary-600 transition-all">
                     <Icon className="w-5 h-5" />
                   </div>
                 </div>
                 <h3 className="text-lg font-black text-slate-800 tracking-tight mb-2 group-hover:text-primary-600 transition-colors">
                   {getWoundName(wound.id, wound.name)}
                 </h3>
                 <p className="text-xs text-slate-400 font-bold leading-relaxed line-clamp-2">
                   {getWoundDesc(wound.id, wound.definition)}
                 </p>
               </button>
             );
           })}
         </div>
      </div>

      {/* Wound Types (Surgical Procedures) */}
      <div className="space-y-6 pb-12">
         <div className="flex items-center justify-between">
            <h2 className="font-black text-slate-800 uppercase tracking-[0.2em] text-xs font-display">Specialized Surgical Classes</h2>
            <span className="px-3 py-1 bg-indigo-50 rounded-lg text-[10px] font-black text-indigo-400 border border-indigo-100">
               {types.length} PROTOCOLS
            </span>
         </div>
         <div className="space-y-4">
           {types.map((wound) => {
             const Icon = categoryIcons[wound.id] || Zap;
             return (
               <button
                 key={wound.id}
                 onClick={() => onSelectType(wound)}
                 className="w-full pro-card bg-white p-6 lg:p-8 text-left group hover:bg-slate-50 transition-all duration-300"
               >
                 <div className="flex items-center gap-6">
                   <div className="w-24 h-24 bg-slate-50 rounded-[1.5rem] flex items-center justify-center shrink-0 group-hover:bg-white transition-colors border border-transparent group-hover:border-slate-100 shadow-sm overflow-hidden relative">
                     {wound.imageUrl ? (
                       <img 
                         src={wound.imageUrl} 
                         alt={getWoundName(wound.id, wound.name)}
                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                       />
                     ) : (
                       <Icon className="w-8 h-8 text-slate-600 group-hover:text-primary-600" />
                     )}
                   </div>
                   <div className="flex-1 space-y-1">
                     <h3 className="text-xl font-black text-slate-800 tracking-tight group-hover:translate-x-1 transition-transform">{getWoundName(wound.id, wound.name)}</h3>
                     <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{wound.subtitle}</p>
                        <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-lg">
                           <Activity className="w-3 h-3 text-slate-400" />
                           <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.1em]">
                             {t('healingTimeline')}: {t(healingTimeKeyMap[wound.healingTime] as any || wound.healingTime)}
                           </span>
                        </div>
                     </div>
                   </div>
                   <div className="w-10 h-10 rounded-full flex items-center justify-center text-slate-300 group-hover:text-primary-600 group-hover:translate-x-1 transition-all">
                      <ChevronRight className="w-6 h-6" />
                   </div>
                 </div>
               </button>
             );
           })}
         </div>
      </div>

      {classifications.length === 0 && types.length === 0 && (
        <div className="pro-card bg-white p-20 text-center flex flex-col items-center space-y-4">
           <Microscope className="w-12 h-12 text-slate-100" />
           <p className="text-slate-400 font-black uppercase tracking-widest text-xs">{t('noMatchingCases' as any)}</p>
        </div>
      )}

      <div className="flex items-center justify-center gap-3 py-4 opacity-50">
         <ShieldAlert className="w-4 h-4 text-slate-300" />
         <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Medical Classification Standards API v2.0</p>
      </div>
    </div>
  );
}
