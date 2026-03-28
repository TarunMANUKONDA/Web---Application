import { useState } from 'react';
import { Screen, WoundImage, WoundCase } from '../types';
import { useAnalysis } from '../context/AnalysisContext';
import { useAppSettings } from '../context/AppSettingsContext';
import { 
  ChevronLeft, 
  Plus, 
  Search, 
  Trash2, 
  Clock, 
  ClipboardList, 
  ShieldCheck, 
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  X,
  FileText,
  } from 'lucide-react';

interface HistoryScreenProps {
  onNavigate: (screen: Screen) => void;
  onGoBack: () => void;
  history: WoundImage[];
  onSelectWound: (wound: WoundImage) => void;
}

export function HistoryScreen({ onNavigate, onGoBack }: HistoryScreenProps) {
  const { woundCases, createNewCase, setCurrentCase, deleteCase } = useAnalysis();
  const { t } = useAppSettings();
  const [showNewCaseModal, setShowNewCaseModal] = useState(false);
  const [newCaseName, setNewCaseName] = useState('');
  const [newCaseDesc, setNewCaseDesc] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [deletingCaseId, setDeletingCaseId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const formatDate = (dateString?: string) => {
    if (!dateString) return t('next');
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleCreateCase = async () => {
    if (!newCaseName.trim()) return;
    setIsCreating(true);
    try {
      const newCase = await createNewCase(newCaseName, newCaseDesc);
      setShowNewCaseModal(false);
      setNewCaseName('');
      setNewCaseDesc('');
      setCurrentCase(newCase);
      onNavigate('wound-progress');
    } catch (e) {
      console.error('Failed to create case', e);
    } finally {
      setIsCreating(false);
    }
  };

  const handleSelectCase = (woundCase: WoundCase) => {
    if (confirmDeleteId) { setConfirmDeleteId(null); return; }
    setCurrentCase(woundCase);
    onNavigate('wound-progress');
  };

  const handleDeletePress = (e: React.MouseEvent, caseId: string) => {
    e.stopPropagation();
    if (confirmDeleteId === caseId) {
      setDeletingCaseId(caseId);
      setConfirmDeleteId(null);
      deleteCase(caseId).finally(() => setDeletingCaseId(null));
    } else {
      setConfirmDeleteId(caseId);
    }
  };

  const handleCancelDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    setConfirmDeleteId(null);
  };

  const filteredCases = woundCases.filter(c =>
    c.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
    (c.description || '').toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const getRiskStyles = (risk?: string) => {
    switch (risk?.toLowerCase()) {
      case 'critical': return { bg: 'bg-red-50', text: 'text-red-600', dot: 'bg-red-500', icon: AlertTriangle };
      case 'infected': return { bg: 'bg-amber-50', text: 'text-amber-600', dot: 'bg-amber-500', icon: AlertCircle };
      case 'warning': return { bg: 'bg-yellow-50', text: 'text-yellow-600', dot: 'bg-yellow-500', icon: AlertCircle };
      default: return { bg: 'bg-success-50', text: 'text-success-600', dot: 'bg-success-500', icon: CheckCircle2 };
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onGoBack}
            className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 hover:shadow-md transition-all active:scale-95"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 font-display">Medical Case History</h1>
            <p className="text-slate-500 text-sm font-medium">{t('activeCases', { count: woundCases.length })} tracking in progress</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
           <div className="relative group flex-1 md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
              <input
                type="text"
                placeholder={t('searchCases')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-10 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-semibold text-slate-700 focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all outline-none shadow-sm"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500">
                  <X className="w-4 h-4" />
                </button>
              )}
           </div>
           <button
             onClick={() => setShowNewCaseModal(true)}
             className="h-12 px-6 bg-primary-600 text-white rounded-2xl font-bold text-sm shadow-xl shadow-primary-100 hover:bg-primary-700 hover:-translate-y-0.5 transition-all flex items-center gap-2 shrink-0"
           >
             <Plus className="w-5 h-5" />
             <span className="hidden sm:inline">New Case</span>
           </button>
        </div>
      </div>

      {/* Main Content */}
      {filteredCases.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCases.map((woundCase) => {
            const risk = getRiskStyles((woundCase as any).latest_risk);
            const RiskIcon = risk.icon;

            return (
              <div key={woundCase.id} className="relative group">
                 <div className="pro-card bg-white p-5 space-y-4 hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border border-slate-100 h-full flex flex-col" onClick={() => handleSelectCase(woundCase)}>
                    <div className="flex gap-4 items-start">
                       <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 shrink-0 relative">
                          {woundCase.latestImage ? (
                            <img src={woundCase.latestImage} alt={woundCase.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                               <FileText className="w-8 h-8 text-slate-200" />
                            </div>
                          )}
                          <div className={`absolute top-1.5 left-1.5 w-3 h-3 rounded-full border-2 border-white shadow-sm ${risk.dot}`} />
                       </div>

                       <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                             <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Case ID: {woundCase.id.slice(-6).toUpperCase()}
                             </span>
                             <div className={`px-2 py-0.5 rounded-md ${risk.bg} ${risk.text} text-[10px] font-bold flex items-center gap-1`}>
                                <RiskIcon className="w-3 h-3" />
                                {(woundCase as any).latest_risk || 'NORMAL'}
                             </div>
                          </div>
                          <h3 className="text-lg font-bold text-slate-800 truncate mb-1">{woundCase.name}</h3>
                          <div className="flex items-center gap-1.5 mb-2">
                             <div className="w-1.5 h-1.5 rounded-full bg-primary-400" />
                             <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                {woundCase.latestWoundType || 'Wound'}
                             </span>
                          </div>
                          <p className="text-xs text-slate-500 font-medium line-clamp-2 leading-relaxed">
                             {woundCase.description || 'No specialized clinical notes available for this case.'}
                          </p>
                       </div>
                    </div>

                    <div className="flex-1" />

                    <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                       <div className="flex items-center gap-4">
                          <div className="flex flex-col">
                             <span className="text-[10px] font-black text-slate-300 uppercase">Healing Score</span>
                             <span className="text-sm font-bold text-slate-700">{(woundCase as any).latest_score || 0}%</span>
                          </div>
                          <div className="flex flex-col">
                             <span className="text-[10px] font-black text-slate-300 uppercase">Daily Scans</span>
                             <span className="text-sm font-bold text-slate-700">{woundCase.woundCount}</span>
                          </div>
                       </div>
                       
                       <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-xl border border-dotted border-slate-200">
                          <Clock className="w-3.5 h-3.5" />
                          {formatDate(woundCase.createdAt)}
                       </div>
                    </div>
                 </div>

                 {/* Delete Button Overlay */}
                 <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                    {confirmDeleteId === woundCase.id ? (
                       <div className="flex gap-2 animate-in zoom-in-95 duration-200">
                          <button
                            onClick={(e) => handleDeletePress(e, woundCase.id)}
                            disabled={deletingCaseId === woundCase.id}
                            className="bg-red-600 text-white p-2 rounded-xl shadow-lg hover:bg-red-700 transition-colors"
                          >
                             <CheckCircle2 className="w-5 h-5" />
                          </button>
                          <button
                            onClick={handleCancelDelete}
                            className="bg-slate-800 text-white p-2 rounded-xl shadow-lg hover:bg-slate-900 transition-colors"
                          >
                             <X className="w-5 h-5" />
                          </button>
                       </div>
                    ) : (
                       <button
                         onClick={(e) => handleDeletePress(e, woundCase.id)}
                         className="bg-white text-slate-400 p-2 rounded-xl shadow-lg border border-slate-100 hover:text-red-600 hover:scale-110 transition-all"
                       >
                          <Trash2 className="w-5 h-5" />
                       </button>
                    )}
                 </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="pro-card bg-white p-20 text-center space-y-6">
           <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mx-auto border border-slate-100">
              <ClipboardList className="w-12 h-12 text-slate-200" />
           </div>
           <div className="max-w-md mx-auto space-y-2">
              <h3 className="text-2xl font-bold text-slate-800">
                {searchQuery ? t('noMatchingCases') : 'Initialize Your History'}
              </h3>
              <p className="text-slate-500 font-medium">
                {searchQuery
                  ? t('noMatchingDesc', { query: searchQuery })
                  : 'Start tracking your recovery by creating your first medical case folder.'}
              </p>
           </div>
           {!searchQuery && (
              <button
                onClick={() => setShowNewCaseModal(true)}
                className="inline-flex items-center gap-3 px-8 py-4 bg-primary-600 text-white rounded-2xl font-bold shadow-xl shadow-primary-100 hover:bg-primary-700 hover:-translate-y-1 transition-all"
              >
                <Plus className="w-5 h-5" />
                Create First Case
              </button>
           )}
           {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-primary-600 font-black uppercase text-xs tracking-widest hover:underline">
                Clear Search Results
              </button>
           )}
        </div>
      )}

      {/* New Case Modal */}
      {showNewCaseModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] w-full max-w-xl p-8 lg:p-12 shadow-2xl relative overflow-hidden border border-white/20 animate-in zoom-in-95 duration-500">
            <div className="relative z-10 flex items-center justify-between mb-10">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center">
                     <ClipboardList className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">{t('newWoundCase')}</h2>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Setup Clinical Folder</p>
                  </div>
               </div>
               <button onClick={() => setShowNewCaseModal(false)} className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-800 transition-colors">
                 <X className="w-5 h-5" />
               </button>
            </div>

            <div className="relative z-10 space-y-8">
              <div className="space-y-3">
                <label className="text-sm font-black text-slate-600 ml-1 uppercase tracking-widest">{t('caseNameLabel')}</label>
                <input
                  type="text"
                  placeholder={t('caseNamePlaceholder')}
                  className="w-full px-8 py-5 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-primary-500/20 rounded-3xl text-lg font-bold text-slate-800 focus:ring-0 transition-all outline-none"
                  value={newCaseName}
                  onChange={(e) => setNewCaseName(e.target.value)}
                  autoFocus
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-black text-slate-600 ml-1 uppercase tracking-widest">{t('descriptionOptional')}</label>
                <textarea
                  placeholder={t('notesPlaceholder')}
                  className="w-full px-8 py-5 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-primary-500/20 rounded-3xl text-slate-700 font-semibold focus:ring-0 transition-all outline-none h-32 resize-none"
                  value={newCaseDesc}
                  onChange={(e) => setNewCaseDesc(e.target.value)}
                />
              </div>

              <button
                onClick={handleCreateCase}
                disabled={!newCaseName.trim() || isCreating}
                className="w-full py-6 bg-primary-600 text-white rounded-3xl font-black text-xl shadow-2xl shadow-primary-200 hover:bg-primary-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-4 transition-all active:scale-95 group"
              >
                {isCreating ? (
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>INITIALIZE CASE</span>
                    <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform" />
                  </>
                )}
              </button>

              <div className="flex items-center gap-3 justify-center px-4 py-3 bg-slate-50 rounded-2xl">
                 <ShieldCheck className="w-4 h-4 text-slate-400" />
                 <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter text-center">
                    All medical data is encrypted and stored locally in compliance with clinic protocols.
                 </p>
              </div>
            </div>

            <ClipboardList className="absolute -bottom-20 -right-20 w-80 h-80 opacity-[0.03] text-primary-900 pointer-events-none" />
          </div>
        </div>
      )}
    </div>
  );
}
