import { Screen } from '../types';
import { dailyCareTips } from '../data/woundData';
import { useAppSettings } from '../context/AppSettingsContext';
import { 
  ChevronLeft, 
  Sparkles, 
  CheckCircle2, 
  Droplets, 
  Activity, 
  Camera, 
  Bandage, 
  ShieldAlert, 
  Info,
  Zap,
  Flame,
  Stethoscope,
  HeartPulse
} from 'lucide-react';

interface DailyTipsScreenProps {
  onNavigate: (screen: Screen) => void;
}

const tipIcons = [
  <Droplets className="w-5 h-5 text-blue-500" />,
  <Bandage className="w-5 h-5 text-primary-500" />,
  <Sparkles className="w-5 h-5 text-amber-500" />,
  <Flame className="w-5 h-5 text-red-500" />,
  <Droplets className="w-5 h-5 text-primary-400" />,
  <Activity className="w-5 h-5 text-success-500" />,
  <HeartPulse className="w-5 h-5 text-indigo-500" />,
  <Camera className="w-5 h-5 text-slate-400" />,
  <Stethoscope className="w-5 h-5 text-slate-600" />,
  <CheckCircle2 className="w-5 h-5 text-success-600" />
];

export function DailyTipsScreen({ onNavigate }: DailyTipsScreenProps) {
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
          <h1 className="text-2xl font-bold text-slate-800 font-display">{t('dailyTipsTitle')}</h1>
          <p className="text-slate-500 text-sm font-medium">{t('dailyTipsDesc')}</p>
        </div>
      </div>

      {/* Hero: Today's Focus */}
      <div className="bg-primary-600 rounded-[3rem] p-8 lg:p-10 relative overflow-hidden group shadow-xl">
         <div className="relative z-10 space-y-8">
            <div className="flex items-center gap-4">
               <div className="w-14 h-14 bg-primary-500 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                  <Sparkles className="w-7 h-7 text-white" />
               </div>
               <div className="space-y-0.5">
                  <h3 className="text-white text-xl font-black tracking-tight">{t('todayFocus')}</h3>
                  <p className="text-primary-400 text-[10px] font-black uppercase tracking-[0.2em]">{t('todayFocusDesc')}</p>
               </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
               <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col items-center text-center space-y-3 hover:bg-white/10 transition-all cursor-default group/item">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-primary-400 group-hover/item:text-white transition-colors">
                    <Bandage className="w-6 h-6" />
                  </div>
                  <p className="text-[10px] font-black text-white uppercase tracking-widest leading-relaxed">{t('changeDressing')}</p>
               </div>
               <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col items-center text-center space-y-3 hover:bg-white/10 transition-all cursor-default group/item">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-primary-400 group-hover/item:text-white transition-colors">
                    <Droplets className="w-6 h-6" />
                  </div>
                  <p className="text-[10px] font-black text-white uppercase tracking-widest leading-relaxed">{t('stayHydrated')}</p>
               </div>
               <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col items-center text-center space-y-3 hover:bg-white/10 transition-all cursor-default group/item">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-primary-400 group-hover/item:text-white transition-colors">
                    <Camera className="w-6 h-6" />
                  </div>
                  <p className="text-[10px] font-black text-white uppercase tracking-widest leading-relaxed">{t('takePhoto')}</p>
               </div>
            </div>
         </div>
         <Sparkles className="absolute -bottom-16 -right-16 w-64 h-64 text-white opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
         <div className="absolute top-0 right-0 p-8">
            <Zap className="w-8 h-8 text-primary-500 opacity-20 animate-pulse" />
         </div>
      </div>

      {/* Daily Tips Feed */}
      <div className="space-y-6">
         <h3 className="font-black text-slate-800 uppercase tracking-[0.2em] text-xs">Curated Medical Guidance</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dailyCareTips.slice(0, 10).map((_, index) => (
              <div key={index} className="pro-card bg-white p-5 flex items-center gap-5 hover:translate-x-1 transition-all duration-300 border-l-4 border-l-slate-100 hover:border-l-primary-500">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                  {tipIcons[index % tipIcons.length]}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-700 leading-relaxed">{t(`tip${index + 1}` as any)}</p>
                </div>
              </div>
            ))}
         </div>
      </div>

      {/* Clinical Guidelines Section */}
      <div className="space-y-6">
         <h3 className="font-black text-slate-800 uppercase tracking-[0.2em] text-xs font-display">{t('medicalCareGuidelines')}</h3>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Clean Section */}
            <div className="pro-card bg-white p-6 space-y-6 border-t-4 border-t-success-500">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-success-50 rounded-2xl flex items-center justify-center text-success-600">
                     <Bandage className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-black text-slate-800 tracking-tight">{t('clean')}</h4>
               </div>
               <div className="space-y-3">
                  <div className="flex items-start gap-3">
                     <div className="w-1.5 h-1.5 bg-success-400 rounded-full mt-1.5 shrink-0" />
                     <p className="text-xs font-bold text-slate-500 leading-relaxed">{t('hemostasisCare').split(',')[1]?.trim() || 'Dry environment required'}</p>
                  </div>
                  <div className="flex items-start gap-3">
                     <div className="w-1.5 h-1.5 bg-success-400 rounded-full mt-1.5 shrink-0" />
                     <p className="text-xs font-bold text-slate-500 leading-relaxed">{t('cleanDesc')}</p>
                  </div>
               </div>
            </div>

            {/* Warning Section */}
            <div className="pro-card bg-white p-6 space-y-6 border-t-4 border-t-amber-500">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600">
                     <Info className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-black text-slate-800 tracking-tight">{t('contaminated')}</h4>
               </div>
               <div className="space-y-3">
                  <div className="flex items-start gap-3">
                     <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5 shrink-0" />
                     <p className="text-xs font-bold text-slate-500 leading-relaxed">{t('contaminatedDesc')}</p>
                  </div>
               </div>
            </div>

            {/* Critical Section */}
            <div className="pro-card bg-white p-6 space-y-6 border-t-4 border-t-red-500">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600">
                     <ShieldAlert className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-black text-slate-800 tracking-tight">{t('infected')}</h4>
               </div>
               <div className="space-y-3">
                  <div className="flex items-start gap-3">
                     <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-1.5 shrink-0" />
                     <p className="text-xs font-bold text-slate-500 leading-relaxed">{t('infectedDesc')}</p>
                  </div>
               </div>
            </div>

            {/* Graft Section */}
            <div className="pro-card bg-white p-6 space-y-6 border-t-4 border-t-indigo-500">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                     <Activity className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-black text-slate-800 tracking-tight">{t('graftSite')}</h4>
               </div>
               <div className="space-y-3">
                  <div className="flex items-start gap-3">
                     <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-1.5 shrink-0" />
                     <p className="text-xs font-bold text-slate-500 leading-relaxed">{t('graftSiteDesc')}</p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Safety Protocol */}
      <div className="bg-amber-50 rounded-[2.5rem] p-8 lg:p-10 border border-amber-100 flex flex-col md:flex-row gap-8 items-center text-center md:text-left pt-8 pb-12">
          <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-amber-500 shadow-xl shadow-amber-200 border border-amber-50 shrink-0">
             <ShieldAlert className="w-8 h-8" />
          </div>
          <div className="space-y-1">
             <h4 className="text-[10px] font-black text-amber-900 uppercase tracking-widest">Medical Safety Directive</h4>
             <p className="text-sm text-amber-800 font-bold leading-relaxed italic">
               "{t('safetyNote')}"
             </p>
          </div>
      </div>
      
      <div className="flex items-center justify-center gap-3 py-4 opacity-30">
         <Zap className="w-4 h-4 text-slate-400" />
         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Medical Standards Applied</p>
      </div>
    </div>
  );
}
