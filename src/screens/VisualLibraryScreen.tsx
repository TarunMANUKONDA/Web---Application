import { useState } from 'react';
import { Screen } from '../types';
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ShieldAlert, 
  ChevronLeft, 
  ArrowRightLeft, 
  Info, 
  Zap, 
  ChevronRight,
  Maximize2,
  Search,
  BookOpen,
  HeartPulse
} from 'lucide-react';
import { useAppSettings } from '../context/AppSettingsContext';

interface VisualLibraryScreenProps {
  onNavigate: (screen: Screen) => void;
}

type WoundType = 'normal' | 'delayed' | 'infected' | 'critical';

interface WoundCategory {
  id: WoundType;
  titleKey: string;
  descriptionKey: string;
  takeawayKey: string;
  color: string;
  bg: string;
  border: string;
  text: string;
  icon: any;
  imageUrl: string;
  moreImages: string[];
  detailedSigns: string[];
}

const WOUND_TYPES: WoundCategory[] = [
  {
    id: 'normal',
    titleKey: 'normalHealing',
    descriptionKey: 'proliferativeAppearance',
    takeawayKey: 'normalHealingTakeaway',
    color: '#27AE60',
    bg: 'bg-success-50',
    border: 'border-success-100',
    text: 'text-success-600',
    icon: CheckCircle2,
    imageUrl: '/images/healing 1.jpg',
    moreImages: [
      '/images/healing progress 3.png',
      '/images/healing 4 (1).jpg'
    ],
    detailedSigns: [
      'signNormal1',
      'signNormal2',
      'signNormal3',
      'signNormal4',
      'signNormal5'
    ]
  },
  {
    id: 'delayed',
    titleKey: 'delayedHealing',
    descriptionKey: 'hemostasisAppearance',
    takeawayKey: 'delayedHealingTakeaway',
    color: '#F2C94C',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    text: 'text-amber-600',
    icon: Clock,
    imageUrl: '/images/healing delay 1.jpeg',
    moreImages: [
      '/images/delay 2.jpeg',
      '/images/healing delay 1.jpeg'
    ],
    detailedSigns: [
      'signDelayed1',
      'signDelayed2',
      'signDelayed3',
      'signDelayed4',
      'signDelayed5',
      'signDelayed6'
    ]
  },
  {
    id: 'infected',
    titleKey: 'infectedWound',
    descriptionKey: 'inflammatoryAppearance',
    takeawayKey: 'infectedTakeaway',
    color: '#F2994A',
    bg: 'bg-orange-50',
    border: 'border-orange-100',
    text: 'text-orange-600',
    icon: AlertTriangle,
    imageUrl: '/images/infected-896.jpg',
    moreImages: [
      '/images/infected-110.jpg',
      '/images/infected 2.webp'
    ],
    detailedSigns: [
      'signInfected1',
      'signInfected2',
      'signInfected3',
      'signInfected4',
      'signInfected5'
    ]
  },
  {
    id: 'critical',
    titleKey: 'critical',
    descriptionKey: 'maturationAppearance',
    takeawayKey: 'criticalTakeaway',
    color: '#EB5757',
    bg: 'bg-red-50',
    border: 'border-red-100',
    text: 'text-red-600',
    icon: ShieldAlert,
    imageUrl: '/images/critical-62.jpg',
    moreImages: [
      '/images/critical-57.jpg',
      '/images/critical 2.jpeg'
    ],
    detailedSigns: [
      'signCritical1',
      'signCritical2',
      'signCritical3',
      'signCritical4'
    ]
  }
];

export function VisualLibraryScreen({ onNavigate }: VisualLibraryScreenProps) {
  const { t } = useAppSettings();
  const [selectedType, setSelectedType] = useState<WoundCategory | null>(null);
  const [compareMode, setCompareMode] = useState(false);
  const [compareTypeIds, setCompareTypeIds] = useState<[WoundType, WoundType]>(['normal', 'infected']);

  if (selectedType) {
    const TypeIcon = selectedType.icon;
    return (
      <div className="max-w-4xl mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSelectedType(null)}
            className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 font-display">{t(selectedType.titleKey as any)}</h1>
            <p className="text-slate-500 text-sm font-medium">Detailed Clinical Reference</p>
          </div>
        </div>

        <div className="pro-card bg-white overflow-hidden shadow-2xl border-2 border-slate-50">
          <div className="relative h-64 lg:h-96 group overflow-hidden">
            <img
              src={selectedType.imageUrl}
              alt={t(selectedType.titleKey as any)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8 lg:p-12">
               <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 bg-white rounded-2xl flex items-center justify-center ${selectedType.text} shadow-xl`}>
                     <TypeIcon className="w-8 h-8" />
                  </div>
                  <div className="space-y-0.5">
                     <span className="text-[10px] font-black text-white/60 uppercase tracking-[0.3em]">Diagnostic Focus</span>
                     <h3 className="text-2xl font-black text-white tracking-tight">{t(selectedType.titleKey as any)}</h3>
                  </div>
               </div>
            </div>
          </div>

          <div className="p-8 lg:p-12 space-y-10">
             <div className="space-y-4">
                <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-2">
                   <Info className="w-3.5 h-3.5" />
                   Clinical Description
                </h4>
                <p className="text-slate-700 font-medium text-lg leading-relaxed">
                   {t(selectedType.descriptionKey as any)}
                </p>
             </div>

             <div className={`p-8 rounded-[2rem] border-2 ${selectedType.bg} ${selectedType.border} relative overflow-hidden group`}>
                <div className="relative z-10 space-y-2">
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{t('takeaway')}</p>
                   <p className={`text-xl font-black tracking-tight ${selectedType.text}`}>{t(selectedType.takeawayKey as any)}</p>
                </div>
                <Zap className={`absolute -bottom-10 -right-10 w-32 h-32 opacity-[0.05] ${selectedType.text} group-hover:scale-125 transition-transform duration-700`} />
             </div>

             <div className="space-y-6">
                <div className="flex items-center justify-between">
                   <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Procedural Indicators</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedType.detailedSigns.map((sign, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-white">
                       <div className={`w-2 h-2 rounded-full shrink-0 shadow-sm`} style={{ backgroundColor: selectedType.color }} />
                       <span className="text-sm font-bold text-slate-600 leading-snug">{t(sign as any)}</span>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </div>

        <div className="space-y-6">
           <h3 className="font-black text-slate-800 uppercase tracking-widest text-xs">{t('tapForMore')}</h3>
           <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
             {selectedType.moreImages.map((img, idx) => (
               <div key={idx} className="pro-card bg-white aspect-[4/3] relative group overflow-hidden border-2 border-slate-50 shadow-lg">
                  <img src={img} alt="Reference" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-primary-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                     <Maximize2 className="w-8 h-8 text-white" />
                  </div>
               </div>
             ))}
           </div>
        </div>

        <div className="bg-amber-50 rounded-[2.5rem] p-8 mt-8 border border-amber-100 flex gap-6 items-center pt-8 pb-12">
            <ShieldAlert className="w-6 h-6 text-amber-500 shrink-0" />
            <div className="space-y-1">
               <h5 className="text-[10px] font-black text-amber-900 uppercase tracking-widest">Clinical Disclaimer</h5>
               <p className="text-sm text-amber-800 font-bold leading-relaxed">
                 "{t('emergencyContactDoc')}"
               </p>
            </div>
        </div>

        <button
          onClick={() => setSelectedType(null)}
          className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-slate-800 active:scale-95 transition-all shadow-xl shadow-slate-200"
        >
          {t('woundTypes')}
        </button>
      </div>
    );
  }

  if (compareMode) {
    return (
      <div className="max-w-6xl mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in zoom-in-95 duration-500">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCompareMode(false)}
              className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 font-display">{t('compareTypes')}</h1>
              <p className="text-slate-500 text-sm font-medium">Bilateral Clinical Analysis</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {compareTypeIds.map((typeId, idx) => {
            const type = WOUND_TYPES.find(w => w.id === typeId)!;
            const TypeIcon = type.icon;
            return (
              <div key={idx} className="space-y-6 animate-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${idx * 150}ms` }}>
                <div className="relative group">
                   <select
                     value={typeId}
                     onChange={(e) => {
                       const newTypes = [...compareTypeIds] as [WoundType, WoundType];
                       newTypes[idx] = e.target.value as WoundType;
                       setCompareTypeIds(newTypes);
                     }}
                     className="w-full h-16 pl-6 pr-12 bg-white border-2 border-slate-100 rounded-2xl font-black text-slate-800 shadow-sm outline-none focus:border-primary-500 transition-all appearance-none cursor-pointer"
                   >
                     {WOUND_TYPES.map(w => (
                       <option key={w.id} value={w.id}>{t(w.titleKey as any)}</option>
                     ))}
                   </select>
                   <ChevronRight className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 rotate-90 pointer-events-none" />
                </div>

                <div className="pro-card bg-white overflow-hidden border-2 border-slate-50 shadow-xl group">
                  <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
                    <img src={type.imageUrl} alt={t(type.titleKey as any)} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                    <div className={`absolute top-4 right-4 w-12 h-12 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center ${type.text} shadow-lg border border-white/50`}>
                       <TypeIcon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="p-8 space-y-6">
                    <div className="space-y-1">
                       <h3 className="text-xl font-black text-slate-800 tracking-tight">{t(type.titleKey as any)}</h3>
                       <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Anatomy Scan Reference</p>
                    </div>
                    <p className="text-sm font-medium text-slate-500 leading-relaxed h-20 overflow-hidden line-clamp-3">
                      {t(type.descriptionKey as any)}
                    </p>
                    <div className={`p-5 rounded-2xl ${type.bg} border ${type.border} relative overflow-hidden`}>
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Inference Key</span>
                       <p className={`text-sm font-black tracking-tight ${type.text}`}>{t(type.takeawayKey as any)}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => setCompareMode(false)}
          className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-slate-800 active:scale-95 transition-all shadow-xl shadow-slate-200 mt-12 mb-12"
        >
          {t('exitCompare')}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 lg:p-8 space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('home')}
            className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 font-display">{t('visualGallery')}</h1>
            <p className="text-slate-500 text-sm font-medium">{t('educationalGuide')}</p>
          </div>
        </div>

        <button
          onClick={() => setCompareMode(true)}
          className="h-12 px-6 bg-primary-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-primary-200 hover:bg-primary-700 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 active:scale-95"
        >
          <ArrowRightLeft className="w-4 h-4" />
          {t('compareTypes')}
        </button>
      </div>

      {/* Discovery Hero */}
      <div className="bg-primary-600 rounded-[3rem] p-10 lg:p-14 relative overflow-hidden group shadow-xl">
         <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="w-24 h-24 bg-white/10 rounded-[2.5rem] flex items-center justify-center border-2 border-white/20 text-white shadow-2xl shadow-primary-500/10">
               <BookOpen className="w-10 h-10" />
            </div>
            <div className="space-y-3 text-center md:text-left">
               <h2 className="text-3xl font-black text-white tracking-tight">Clinical Reference Library</h2>
               <p className="text-primary-200 font-medium max-w-2xl text-lg leading-relaxed">
                 {t('compareWounds')}
               </p>
            </div>
         </div>
         <Search className="absolute -bottom-10 -right-10 w-48 h-48 text-white opacity-5 pointer-events-none group-hover:scale-125 transition-transform duration-1000" />
      </div>

      {/* Imagery Catalog */}
      <div className="space-y-8">
         <div className="flex items-center justify-between">
            <h3 className="font-black text-slate-800 uppercase tracking-[0.2em] text-xs font-display">Archived Clinical References</h3>
            <span className="px-3 py-1 bg-slate-50 rounded-lg text-[10px] font-black text-slate-400 border border-slate-100">
               4 CORE REGIMENS
            </span>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
           {WOUND_TYPES.map((category) => {
             const TypeIcon = category.icon;
             return (
               <button
                 key={category.id}
                 onClick={() => setSelectedType(category)}
                 className="group text-left pro-card bg-white overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col border-2 border-transparent hover:border-primary-100"
               >
                 <div className="h-64 lg:h-72 relative overflow-hidden bg-slate-100">
                   <img
                     src={category.imageUrl}
                     alt={t(category.titleKey as any)}
                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                   <div className="absolute top-6 right-6 w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white shadow-xl border border-white/20 group-hover:bg-white group-hover:text-primary-600 transition-all duration-300">
                      <TypeIcon className="w-7 h-7" />
                   </div>
                   <div className="absolute bottom-6 left-6 right-6">
                      <div className="flex items-center gap-3 mb-1">
                         <div className={`w-2.5 h-2.5 rounded-full`} style={{ backgroundColor: category.color }} />
                         <span className="text-[10px] font-black text-white/50 uppercase tracking-[0.3em]">Module Active</span>
                      </div>
                      <h4 className="text-2xl font-black text-white tracking-tight">{t(category.titleKey as any)}</h4>
                   </div>
                 </div>

                 <div className="p-8 lg:p-10 space-y-8">
                   <p className="text-slate-600 font-medium text-lg leading-relaxed line-clamp-3">
                     {t(category.descriptionKey as any)}
                   </p>

                   <div className={`p-6 rounded-[2rem] ${category.bg} border-2 ${category.border} relative overflow-hidden`}>
                     <div className="flex items-center gap-3 mb-2">
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('takeaway')}</span>
                       <div className="h-px flex-1 bg-slate-200/50" />
                     </div>
                     <p className={`font-black tracking-tight ${category.text}`}>
                       {t(category.takeawayKey as any)}
                     </p>
                     <Zap className={`absolute -bottom-8 -right-8 w-24 h-24 opacity-[0.03] ${category.text}`} />
                   </div>

                   <div className="flex items-center justify-between pt-2">
                     <span className="text-[10px] font-black text-primary-600 uppercase tracking-widest group-hover:translate-x-1 transition-transform">{t('tapForMore')}</span>
                     <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-primary-600 group-hover:text-white group-hover:rotate-45 transition-all">
                        <Maximize2 className="w-5 h-5" />
                     </div>
                   </div>
                 </div>
               </button>
             );
           })}
         </div>
      </div>

      {/* Safety Directive */}
      <div className="flex flex-col items-center gap-10 pt-16 pb-20 mt-12 border-t border-slate-50">
          <div className="bg-amber-50 rounded-[3rem] p-10 lg:p-12 border border-amber-100 flex flex-col md:flex-row gap-10 items-center text-center md:text-left shadow-xl shadow-amber-50">
             <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-amber-500 shadow-2xl shadow-amber-200 border border-amber-50 shrink-0">
                <ShieldAlert className="w-10 h-10" />
             </div>
             <div className="space-y-2">
                <h4 className="text-[10px] font-black text-amber-900 uppercase tracking-widest">Global Safety Directive</h4>
                <p className="text-base text-amber-800 font-bold leading-relaxed italic max-w-2xl">
                  "{t('safetyNote')}"
                </p>
             </div>
          </div>
          
          <div className="flex items-center justify-center gap-3 opacity-30">
             <HeartPulse className="w-4 h-4 text-slate-400" />
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest tracking-[0.3em]">Curated Clinical Data Stream • v1.1.2</p>
          </div>
      </div>
    </div>
  );
}
