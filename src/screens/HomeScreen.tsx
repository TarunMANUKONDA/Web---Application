import { useState, useEffect } from 'react';
import { Screen } from '../types';
import { useAnalysis } from '../context/AnalysisContext';
import { useAppSettings } from '../context/AppSettingsContext';
import { 
  Plus, 
  MessageSquare, 
  ChevronRight, 
  BookOpen, 
  Image as ImageIcon, 
  Activity, 
  HelpCircle,
  AlertTriangle,
  Clock,
  HeartPulse
} from 'lucide-react';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const { createNewCase, setCurrentCase, refreshCases, woundCases } = useAnalysis();
  const { t } = useAppSettings();
  const [showCaseModal, setShowCaseModal] = useState(false);
  const [newCaseName, setNewCaseName] = useState('');
  const [selectedCaseId, setSelectedCaseId] = useState<string>('');
  const [mode, setMode] = useState<'create' | 'select'>('create');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    refreshCases();
  }, [refreshCases]);

  const handleStartUpload = () => {
    setShowCaseModal(true);
  };

  const handleProceed = async () => {
    setIsLoading(true);
    try {
      if (mode === 'create') {
        if (!newCaseName.trim()) return;
        const newCase = await createNewCase(newCaseName, t('createdFromHome'));
        if (newCase) {
          setCurrentCase(newCase);
          setShowCaseModal(false);
          onNavigate('upload');
        }
      } else {
        if (!selectedCaseId) return;
        const selected = woundCases.find(c => c.id.toString() === selectedCaseId);
        if (selected) {
          setCurrentCase(selected);
          setShowCaseModal(false);
          onNavigate('upload');
        }
      }
    } catch (error) {
      console.error("Error proceeding:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const recentCases = woundCases.slice(0, 3);

  return (
    <div className="p-4 lg:p-8 pb-24 lg:pb-8 max-w-7xl mx-auto space-y-8">
      
      {/* Welcome & Stats Row */}
      {/* Welcome & Stats Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-10">
           <section className="relative overflow-hidden bg-vibrant-primary rounded-[3.5rem] p-10 lg:p-14 text-white shadow-pro-lg group">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-12">
                 <div className="space-y-6">
                    <div className="inline-flex px-4 py-2 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-sm">
                       <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/90">{t('helloStayHealthy')}</span>
                    </div>
                    <h2 className="text-5xl font-black font-display tracking-tight leading-[1.1] max-w-xl">
                       {t('howCanWeHelp')}
                    </h2>
                    <p className="text-primary-100/90 text-lg font-medium max-w-md leading-relaxed">
                       Advanced AI diagnostics and medical-grade recovery protocol system.
                    </p>
                 </div>
                 <button
                    onClick={handleStartUpload}
                    className="flex flex-col items-center justify-center gap-4 p-8 bg-white text-primary-600 font-black rounded-[2.5rem] shadow-2xl transition-all hover:scale-105 active:scale-95 group-hover:shadow-glow-primary border-4 border-white/50"
                 >
                    <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center">
                       <Plus className="w-8 h-8" />
                    </div>
                    <span className="uppercase tracking-[0.2em] text-[10px]">{t('uploadWound')}</span>
                 </button>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-accent-violet/30 rounded-full blur-[100px] animate-pulse"></div>
              <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-primary-400/30 rounded-full blur-[80px]"></div>
              <Activity className="absolute bottom-8 right-12 w-48 h-48 text-white/5 -rotate-12 transition-transform group-hover:rotate-6 duration-1000 animate-float" />
           </section>

           {/* Recent Activity / Case Quick Links */}
           <div className="space-y-8 px-2">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                     <Clock className="w-5 h-5 text-primary-600" />
                  </div>
                  <h3 className="text-sm font-black text-slate-800 uppercase tracking-[0.2em]">
                     Active Repositories
                  </h3>
                </div>
                <button 
                  onClick={() => onNavigate('history')}
                  className="px-5 py-2.5 bg-slate-50 hover:bg-white border border-slate-100 rounded-full text-[10px] font-black text-primary-600 uppercase tracking-widest transition-all shadow-sm"
                >
                  History Archive
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {recentCases.length > 0 ? (
                    recentCases.map(wc => (
                       <button 
                        key={wc.id}
                        onClick={() => {
                          setCurrentCase(wc);
                          onNavigate('wound-progress');
                        }}
                        className="pro-card p-8 text-left group border-none ring-1 ring-slate-100 hover:ring-primary-500/20"
                      >
                         <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 group-hover:bg-vibrant-primary group-hover:text-white transition-all duration-500 group-hover:scale-110 shadow-sm border border-slate-100/50">
                            <ImageIcon className="w-7 h-7" />
                         </div>
                         <h4 className="font-black text-slate-900 truncate text-xl tracking-tight font-display mb-2">{wc.name}</h4>
                         <div className="flex items-center gap-2.5">
                            <div className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                               {wc.createdAt ? new Date(wc.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Analyzing...'}
                            </p>
                         </div>
                         <div className="mt-10 pt-6 border-t border-slate-50 flex items-center text-[10px] font-black text-primary-600 uppercase tracking-[0.2em] group-hover:translate-x-1 transition-transform">
                            Clinical Record <ChevronRight className="w-4 h-4 ml-auto" />
                         </div>
                       </button>
                    ))
                 ) : (
                    <div className="md:col-span-3 py-20 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-[3rem] bg-white/50 backdrop-blur-sm">
                       <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-pro mb-6 border border-slate-100">
                          <ImageIcon className="w-8 h-8 text-slate-200" />
                       </div>
                       <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Registry is currently empty</p>
                    </div>
                 )}
              </div>
           </div>
        </div>

        {/* Home Sidebar */}
        <div className="space-y-6">
           {/* Primary Assistant Card */}
           <button
              onClick={() => onNavigate('chat')}
              className="pro-card w-full p-8 text-left group bg-white border border-slate-100/50 relative overflow-hidden"
           >
              <div className="flex items-center gap-6 relative z-10">
                 <div className="w-16 h-16 bg-vibrant-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-xl shadow-primary-200 group-hover:scale-110 transition-all duration-500 group-hover:rotate-3">
                    <MessageSquare className="w-8 h-8 text-white" />
                 </div>
                 <div>
                    <h3 className="font-black text-slate-800 text-xl tracking-tight font-display">AI Assistant</h3>
                    <p className="text-slate-500 text-xs font-medium mt-1 uppercase tracking-widest opacity-60 leading-none">Clinical Decision Support</p>
                 </div>
              </div>
              <ChevronRight className="absolute top-1/2 -translate-y-1/2 right-8 w-6 h-6 text-slate-200 group-hover:text-primary-600 transition-all" />
           </button>

           <button
              onClick={() => onNavigate('daily-tips')}
              className="pro-card w-full p-6 text-left group border border-slate-100 shadow-sm bg-success-50/30"
           >
              <div className="flex items-start gap-4">
                 <div className="w-12 h-12 bg-success-500/10 rounded-2xl flex items-center justify-center flex-shrink-0 text-success-600 border border-success-100 shadow-sm">
                    <HeartPulse className="w-6 h-6" />
                 </div>
                 <div className="flex-1">
                    <h3 className="font-black text-slate-800 text-sm tracking-tight uppercase tracking-[0.1em]">{t('dailyCareTips')}</h3>
                    <p className="text-slate-500 text-xs font-medium mt-1 leading-relaxed">{t('dailyCareTipsDesc')}</p>
                 </div>
                 <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-success-600 mt-1 transition-colors" />
              </div>
           </button>

           {/* Quick Access Block */}
           <div className="bg-slate-50/50 rounded-[2.5rem] p-8 space-y-6 border border-slate-100/50">
              <h4 className="font-black text-slate-400 text-[10px] uppercase tracking-[0.2em] px-1">{t('learnMore')}</h4>
              <nav className="grid grid-cols-1 gap-3">
                 {[
                   { id: 'wound-types', label: t('woundTypes'), icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-50' },
                   { id: 'visual-library', label: t('visualReference'), icon: ImageIcon, color: 'text-orange-600', bg: 'bg-orange-50' },
                   { id: 'healing-levels', label: t('healingLevels'), icon: Activity, color: 'text-teal-600', bg: 'bg-teal-50' },
                   { id: 'faqs', label: 'FAQs', icon: HelpCircle, color: 'text-green-600', bg: 'bg-green-50' }
                 ].map((item) => (
                   <button
                      key={item.id}
                      onClick={() => onNavigate(item.id as Screen)}
                      className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group scale-100 hover:scale-[1.02] active:scale-95"
                   >
                      <div className={`w-10 h-10 ${item.bg} ${item.color} rounded-xl flex items-center justify-center shadow-sm`}>
                         <item.icon className="w-5 h-5" />
                      </div>
                      <span className="flex-1 text-sm font-black text-slate-700 text-left tracking-tight">{item.label}</span>
                      <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
                   </button>
                 ))}
              </nav>
           </div>
        </div>
      </div>

      {/* Footer Info / Safety Note */}
      <footer className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8 border-t border-slate-100">
         <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 flex gap-4">
            <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0" />
            <div className="space-y-1">
               <h5 className="font-bold text-amber-800 text-sm">Clinical Safety Note</h5>
               <p className="text-sm text-amber-700/80 leading-relaxed">
                  {t('safetyNote')}
               </p>
            </div>
         </div>
         
         <div className="flex flex-col justify-center text-center lg:text-right space-y-2">
            <p className="text-slate-400 text-sm">SurgiAI Wound Care System v1.2.0</p>
            <p className="text-slate-500 font-bold text-sm">Powered by SIMATS Engineering</p>
         </div>
      </footer>

      {/* Case Selection Modal */}
      {showCaseModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">{t('startNewAnalysis')}</h3>

            <div className="flex gap-2 mb-6 bg-slate-100 p-1.5 rounded-2xl">
              <button
                onClick={() => setMode('create')}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all ${mode === 'create' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {t('newCase')}
              </button>
              <button
                onClick={() => setMode('select')}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all ${mode === 'select' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {t('existingCase')}
              </button>
            </div>

            <div className="space-y-4">
              {mode === 'create' ? (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">{t('caseName')}</label>
                  <input
                    type="text"
                    value={newCaseName}
                    onChange={(e) => setNewCaseName(e.target.value)}
                    placeholder={t('caseNamePlaceholder')}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all outline-none"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">{t('selectCase')}</label>
                  <select
                    value={selectedCaseId}
                    onChange={(e) => setSelectedCaseId(e.target.value)}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all outline-none appearance-none"
                  >
                    <option value="">{t('selectCasePlaceholder')}</option>
                    {woundCases.map(wc => (
                      <option key={wc.id} value={wc.id.toString()}>{wc.name} ({new Date(wc.createdAt).toLocaleDateString()})</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 mt-8">
              <button
                onClick={handleProceed}
                disabled={isLoading || (mode === 'create' && !newCaseName) || (mode === 'select' && !selectedCaseId)}
                className="w-full py-4 px-6 rounded-2xl bg-primary-600 text-white font-bold hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary-100 transition-all active:scale-[0.98]"
              >
                {isLoading ? t('processing') : t('continue')}
              </button>
              <button
                onClick={() => setShowCaseModal(false)}
                className="w-full py-4 px-6 rounded-2xl text-slate-500 font-bold hover:bg-slate-50 transition-all"
              >
                {t('cancel')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
