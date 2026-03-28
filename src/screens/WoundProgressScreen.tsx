import { useState, useRef, useMemo } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Screen, WoundImage, PatientAnswers } from '../types';
import { useAnalysis } from '../context/AnalysisContext';
import { WoundAnalysisResult } from '../services/WoundAnalysisService';
import { useAppSettings } from '../context/AppSettingsContext';
import { reportGenerator } from '../utils/ReportGenerator';
import { backendAPI } from '../services/BackendAPIService';
import { 
  ChevronLeft, 
  Share2, 
  Camera, 
  TrendingUp, 
  AlertTriangle, 
  AlertCircle,
  CheckCircle2, 
  X, 
  Maximize2, 
  Activity, 
  FileText, 
  ShieldCheck,
  Zap,
  Microscope,
  Info,
  Download,
  Stethoscope
} from 'lucide-react';

interface WoundProgressScreenProps {
  onNavigate: (screen: Screen) => void;
  onGoBack: () => void;
  woundHistory: WoundImage[];
  onAddNewScan: (image: WoundImage) => void;
  selectedWound?: WoundImage | null;
}

export function WoundProgressScreen({ onGoBack, woundHistory, onAddNewScan }: WoundProgressScreenProps) {
  const { t, showToast } = useAppSettings();
  const {
    isAnalyzing,
    analyzeImage,
    compareWithPrevious,
    woundHistory: contextHistory,
    addWoundToHistory,
    currentCase
  } = useAnalysis();

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [uploadedAnalysis, setUploadedAnalysis] = useState<WoundAnalysisResult | null>(null);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const [showWoundDetailModal, setShowWoundDetailModal] = useState(false);
  const [selectedWoundForDetail, setSelectedWoundForDetail] = useState<any>(null);
  const [imageView, setImageView] = useState<'original' | 'boundary' | 'overlay'>('original');
  const [showReportOptions, setShowReportOptions] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [answers, setAnswers] = useState<PatientAnswers>({
    daysSinceSurgery: 0,
    painLevel: 'none',
    discharge: 'no',
    fever: false,
    rednessSpread: false,
    dressingChanged: true,
  });
  const [showQuestions, setShowQuestions] = useState(false);

  const actualHistory = contextHistory.length > 0 ? contextHistory.map(w => ({
    id: w.id,
    url: w.imageData,
    date: new Date(w.timestamp),
    status: w.analysis.riskLevel as any,
    healingStage: w.analysis.healingStage,
    analysis: w.analysis,
    comparison: w.comparison
  })) : woundHistory;

  const sortedHistory = useMemo(() => {
    if (!actualHistory || actualHistory.length === 0) return [];
    return [...actualHistory].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [actualHistory]);

  const currentScore = sortedHistory.length > 0 ? (
    sortedHistory[0].analysis?.healingScore || 0
  ) : 0;

  const firstScan = sortedHistory[sortedHistory.length - 1];
  const firstScore = sortedHistory.length > 0 ? firstScan.analysis?.healingScore || 0 : 0;

  const improvement = sortedHistory.length > 0 && (sortedHistory[0] as any).comparison
    ? (sortedHistory[0] as any).comparison.improvement
    : (currentScore - firstScore);

  const chartData = useMemo(() => {
    if (!sortedHistory || sortedHistory.length === 0) return [];
    const chronologicalHistory = [...sortedHistory].reverse();
    return chronologicalHistory.map((scan) => ({
      date: new Date(scan.date).toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' }),
      score: Math.min(100, Math.max(0, scan.analysis?.healingScore || 0)),
    }));
  }, [sortedHistory]);

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const getStatusMessage = (scan: any): string => {
    if (scan.analysis?.statusLabel) return scan.analysis.statusLabel;
    const score = scan.analysis?.healingScore || 0;
    if (score >= 80) return 'Healing excellently — keep it up!';
    if (score >= 65) return 'Healing well — maintain your routine';
    if (score >= 50) return 'Stable — continue treatment as directed';
    if (score >= 35) return 'Needs monitoring — review care steps';
    if (score >= 20) return 'Stalled — consider medical consultation';
    return 'At risk — seek medical attention';
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result as string;
        setUploadedImageUrl(imageUrl);
        setShowQuestions(true);
        setAnalysisComplete(false);
        setShowUploadModal(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStartAnalysis = async () => {
    if (!uploadedImageUrl || !currentCase) return;

    try {
      const analysis = await analyzeImage(uploadedImageUrl, currentCase.id, answers);

      if (analysis.backendResults?.isInvalidImage) {
        showToast(analysis.backendResults.error || "Invalid Image: This does not appear to be a clinical wound photo.", "error");
        setUploadedImageUrl(null);
        setShowQuestions(false);
        return;
      }

      let comparison = null;
      if (sortedHistory.length > 0) {
        comparison = compareWithPrevious(analysis);
        if (comparison) {
          (analysis as any).improvement = comparison.improvement;
        }
      }

      setUploadedAnalysis(analysis);
      setShowQuestions(false);
      setAnalysisComplete(true);
    } catch (error) {
      console.error('Error analyzing image:', error);
      showToast('Failed to analyze image. Please try again.', 'error');
    }
  };

  const handleConfirmSave = async () => {
    if (!uploadedAnalysis || !uploadedImageUrl) return;
    
    try {
      const woundId = uploadedAnalysis.backendResults?.upload?.wound_id;
      if (woundId) {
        await backendAPI.confirmWound(woundId.toString());
        await addWoundToHistory(uploadedImageUrl, uploadedAnalysis, answers, (uploadedAnalysis as any).improvement);
        
        const newScan: WoundImage = {
          id: woundId.toString(),
          caseId: currentCase?.id || '',
          url: uploadedImageUrl,
          date: new Date(),
          status: uploadedAnalysis.riskLevel as any,
          healingStage: uploadedAnalysis.healingStage,
          analysis: uploadedAnalysis,
        };
        onAddNewScan(newScan);
        
        showToast('Scan saved to history successfully', 'success');
        setShowUploadModal(false);
        setUploadedImageUrl(null);
      }
    } catch (err) {
      console.error("Failed to save scan:", err);
      showToast('Failed to save scan to history', 'error');
    }
  };

  const handleDownloadReport = async () => {
    if (!currentCase || sortedHistory.length === 0) return;
    setShowReportOptions(false);
    try {
      await reportGenerator.downloadReport(currentCase, sortedHistory, currentScore, improvement, t, showToast);
    } catch (e) {
      showToast('Failed to generate report', 'error');
    }
  };

  const handleShareReport = async () => {
    if (!currentCase || sortedHistory.length === 0) return;
    setShowReportOptions(false);
    try {
      await reportGenerator.shareReport(currentCase, sortedHistory, currentScore, improvement, t, showToast);
    } catch (e) {
      showToast('Failed to share report', 'error');
    }
  };

  const updateAnswer = (field: keyof PatientAnswers, value: any) => {
    setAnswers(prev => ({ ...prev, [field]: value }));
  };

  if (!woundHistory || (woundHistory.length === 0 && contextHistory.length === 0)) {
    return (
      <div className="max-w-4xl mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <div className="flex items-center gap-4">
          <button onClick={onGoBack} className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 font-display">Case Detailed History</h1>
            <p className="text-slate-500 text-sm font-medium">Initialize your tracking journey</p>
          </div>
        </div>

        <div className="pro-card bg-white p-20 text-center space-y-8 border border-slate-100 shadow-xl shadow-slate-100">
          <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mx-auto border border-slate-100">
            <Microscope className="w-12 h-12 text-slate-200" />
          </div>
          <div className="max-w-md mx-auto space-y-3">
             <h2 className="text-3xl font-black text-slate-800 tracking-tight">No Clinical Scans Yet</h2>
             <p className="text-slate-500 font-medium leading-relaxed">
               Capture or upload your first wound photo to begin real-time healing tracking and AI analysis.
             </p>
          </div>
          <button 
            onClick={() => fileInputRef.current?.click()} 
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary-600 text-white rounded-2xl font-bold shadow-xl shadow-primary-100 hover:bg-primary-700 hover:-translate-y-1 transition-all"
          >
            <Camera className="w-6 h-6" />
            Capture First Scan
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" capture="environment" onChange={handleFileSelect} className="hidden" />
        </div>
      </div>
    );
  }

  const riskStyles = sortedHistory[0]?.analysis?.riskLevel === 'critical' 
    ? { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-200', icon: AlertTriangle }
    : sortedHistory[0]?.analysis?.riskLevel === 'infected'
    ? { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200', icon: AlertCircle }
    : { bg: 'bg-success-50', text: 'text-success-600', border: 'border-success-200', icon: CheckCircle2 };

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button onClick={onGoBack} className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-3xl font-black text-slate-800 font-display tracking-tight truncate max-w-xs md:max-w-md">
              {currentCase ? currentCase.name : 'Case Analysis'}
            </h1>
            <p className="text-slate-500 text-sm font-medium">Monitoring recovery since {formatDate(new Date(currentCase?.createdAt || Date.now()))}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowReportOptions(true)} 
            className="h-12 px-6 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold text-sm shadow-sm hover:shadow-md transition-all flex items-center gap-2 hover:border-primary-200 hover:text-primary-600"
          >
            <Share2 className="w-4 h-4" />
            Clinical Report
          </button>
          <button 
            onClick={() => fileInputRef.current?.click()} 
            className="h-12 px-6 bg-primary-600 text-white rounded-2xl font-bold text-sm shadow-xl shadow-primary-100 hover:bg-primary-700 hover:-translate-y-0.5 transition-all flex items-center gap-2"
          >
            <Camera className="w-4 h-4" />
            New Scan
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" capture="environment" onChange={handleFileSelect} className="hidden" />
        </div>
      </div>

      {/* Healed Banner */}
      {(currentCase?.status === 'Healed' || currentScore >= 95) && (
        <div className="pro-card p-8 bg-success-600 text-white relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-8 transform group-hover:scale-110 transition-transform duration-700 opacity-10">
              <CheckCircle2 className="w-40 h-40" />
           </div>
           <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left text-white">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shrink-0 border-4 border-white/30">
                 <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                 <h2 className="text-3xl font-black mb-2 tracking-tight">Wound Successfully Recovered</h2>
                 <p className="text-success-50 font-medium leading-relaxed max-w-2xl">
                   Clinical analysis indicates the surgical site has achieved full tissue closure. No further monitoring is required for this specific case.
                 </p>
                 <div className="mt-6 flex gap-4">
                    <span className="px-5 py-2 bg-white/10 rounded-xl font-black text-xs uppercase tracking-widest border border-white/20">Final Score: {currentScore}%</span>
                    <span className="px-5 py-2 bg-success-500 rounded-xl font-black text-xs uppercase tracking-widest border border-white/10">Status: Concluded</span>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
         {/* Score Card */}
         <div className="lg:col-span-4 pro-card p-8 bg-white space-y-8 relative overflow-hidden group">
            <div className="flex items-center justify-between">
               <h3 className="font-black text-slate-800 text-[10px] uppercase tracking-[0.2em]">Heal Quotient</h3>
               <div className={`px-4 py-1.5 rounded-xl ${riskStyles.bg} ${riskStyles.text} text-[10px] font-black flex items-center gap-2 border ${riskStyles.border} shadow-sm`}>
                  <riskStyles.icon className="w-3.5 h-3.5" />
                  {(sortedHistory[0]?.analysis?.riskLevel || 'Normal').toUpperCase()}
               </div>
            </div>
            
            <div className="flex items-end gap-3 py-4">
               <span className="text-8xl font-black text-slate-800 leading-none font-display tracking-tight">
                 {currentScore}
               </span>
               <div className="pb-2">
                  <span className="text-2xl font-black text-slate-300 leading-none">%</span>
                  <div className="flex items-center gap-1 text-success-500 mt-2 bg-success-50/50 px-2 py-1 rounded-lg">
                     <TrendingUp className="w-3.5 h-3.5" />
                     <span className="text-[10px] font-black">+{improvement}%</span>
                  </div>
               </div>
            </div>

            <div className="space-y-6 pt-6 border-t border-slate-50">
               <p className="text-sm text-slate-500 font-medium leading-relaxed">
                 {getStatusMessage(sortedHistory[0])}
               </p>
               <div className="w-full bg-slate-50 rounded-full h-3 overflow-hidden p-0.5 border border-slate-100/50 shadow-inner">
                  <div 
                    className="h-full bg-vibrant-primary rounded-full transition-all duration-1000 relative" 
                    style={{ width: `${currentScore}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse" />
                  </div>
               </div>
            </div>
            <Zap className="absolute -bottom-8 -left-8 w-40 h-40 opacity-[0.03] text-primary-900 group-hover:scale-110 transition-transform duration-1000" />
         </div>

         {/* Chart Card */}
         <div className="lg:col-span-8 pro-card p-8 bg-white space-y-8">
            <div className="flex items-center justify-between">
               <div>
                  <h3 className="font-black text-slate-800 text-[10px] uppercase tracking-[0.2em]">Clinical Chronology</h3>
                  <p className="text-slate-400 text-[10px] font-bold mt-1 uppercase tracking-widest opacity-60">Temporal healing analytics</p>
               </div>
               <div className="flex gap-2">
                  <div className="flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-xl border border-primary-100">
                     <div className="w-2 h-2 rounded-full bg-primary-600 shadow-[0_0_8px_rgba(79,70,229,0.5)]" />
                     <span className="text-[10px] font-black text-primary-600 tracking-widest uppercase">Clinical Score</span>
                  </div>
               </div>
            </div>

            <div className="h-[240px] w-full pt-4">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={chartData}>
                   <defs>
                     <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15}/>
                       <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                   <XAxis 
                     dataKey="date" 
                     axisLine={false} 
                     tickLine={false} 
                     tick={{ fontSize: 9, fontWeight: 900, fill: '#cbd5e1' }}
                     dy={15}
                   />
                   <YAxis 
                     domain={[0, 100]} 
                     axisLine={false} 
                     tickLine={false} 
                     tick={{ fontSize: 9, fontWeight: 900, fill: '#cbd5e1' }}
                     dx={-15}
                   />
                   <Tooltip 
                     contentStyle={{ 
                       borderRadius: '1.25rem', 
                       border: '1px solid #f1f5f9', 
                       boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.05)',
                       padding: '16px 20px',
                       fontFamily: 'Outfit, sans-serif'
                     }}
                     itemStyle={{ fontWeight: 900, color: '#4f46e5', fontSize: '14px' }}
                     labelStyle={{ fontWeight: 700, color: '#94a3b8', fontSize: '10px', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                   />
                   <Area 
                     type="monotone" 
                     dataKey="score" 
                     stroke="#4f46e5" 
                     strokeWidth={5} 
                     fillOpacity={1} 
                     fill="url(#scoreGrad)"
                     dot={{ r: 5, fill: '#fff', strokeWidth: 3, stroke: '#4f46e5' }}
                     activeDot={{ r: 7, strokeWidth: 4, stroke: '#fff', fill: '#4f46e5' }}
                     animationDuration={1500}
                   />
                 </AreaChart>
               </ResponsiveContainer>
            </div>
         </div>
      </div>

      {/* History List */}
      <div className="pro-card p-10 bg-white space-y-10 border border-slate-100/50">
         <div className="flex items-center justify-between">
            <div>
               <h3 className="font-black text-slate-800 text-[10px] uppercase tracking-[0.2em]">Clinical History</h3>
               <p className="text-slate-400 text-[10px] font-bold mt-1 uppercase tracking-widest opacity-60">Full longitudinal case record</p>
            </div>
            <span className="px-4 py-1.5 bg-slate-50 rounded-xl text-[10px] font-black text-slate-500 border border-slate-100/50 shadow-sm">
               {sortedHistory.length} TOTAL CAPTURES
            </span>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedHistory.map((scan) => (
              <div 
                key={scan.id} 
                onClick={() => { setSelectedWoundForDetail(scan); setShowWoundDetailModal(true); setImageView('original'); }}
                className="group relative bg-slate-50/30 hover:bg-white border border-slate-100/50 p-6 rounded-[2.5rem] transition-all cursor-pointer hover:shadow-2xl hover:shadow-slate-200/40 flex gap-6 items-center"
              >
                 <div className="w-24 h-24 rounded-3xl overflow-hidden shrink-0 border border-slate-200/50 relative shadow-inner">
                    <img src={scan.url} className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors flex items-center justify-center backdrop-blur-[2px] opacity-0 group-hover:opacity-100">
                       <Maximize2 className="w-7 h-7 text-white drop-shadow-lg" />
                    </div>
                 </div>
                 
                 <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center justify-between">
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest opacity-70">
                          {formatDate(scan.date)}
                       </span>
                       <div className={`w-2 h-2 rounded-full ${scan.status === 'critical' ? 'bg-red-500' : scan.status === 'warning' || scan.status === 'infected' ? 'bg-amber-500' : 'bg-success-500'} shadow-sm`} />
                    </div>
                    <p className="font-black text-slate-800 text-2xl leading-none font-display tracking-tight">
                       {scan.analysis?.healingScore || 0}<span className="text-xs font-black text-slate-300 ml-1">%</span>
                    </p>
                    <div className="inline-flex px-2 py-0.5 bg-white/50 border border-slate-100 rounded-lg">
                       <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest truncate">
                          {scan.analysis?.healingStage || 'Inference Pending'}
                       </p>
                    </div>
                 </div>
              </div>
            ))}
         </div>
      </div>

      {/* Upload/Symptom Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] w-full max-w-xl overflow-hidden shadow-2xl relative border border-white/20 animate-in zoom-in-95 duration-500 max-h-[90vh] flex flex-col">
            <div className="p-8 pb-4 flex items-center justify-between shrink-0">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center">
                     <Activity className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">Clinical Assessment</h2>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Processing Scan Metadata</p>
                  </div>
               </div>
               <button onClick={() => { setShowUploadModal(false); setUploadedImageUrl(null); }} className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-800 transition-colors">
                 <X className="w-5 h-5" />
               </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 pt-4 space-y-8">
               {uploadedImageUrl && (
                 <div className="relative group">
                    <img src={uploadedImageUrl} className="w-full h-48 object-cover rounded-[2rem] shadow-sm border border-slate-100" />
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/20 to-transparent rounded-b-[2rem]">
                       <span className="text-[10px] font-black text-white uppercase tracking-[0.2em] shadow-sm">IMAGE BUFFER READY</span>
                    </div>
                 </div>
               )}

               {showQuestions ? (
                 <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-primary-50 p-6 rounded-[2.5rem] flex items-start gap-4 border border-primary-100">
                       <Info className="w-6 h-6 text-primary-600 mt-1" />
                       <div className="space-y-1">
                          <h4 className="font-black text-primary-900 leading-tight">Patient Context Required</h4>
                          <p className="text-sm text-primary-700 font-medium">Please finalize clinical symptoms to ensure precise AI scoring.</p>
                       </div>
                    </div>

                    <div className="space-y-6">
                       {/* Pain Assessment */}
                       <div className="space-y-4">
                         <label className="text-sm font-black text-slate-600 ml-1 uppercase tracking-widest">Pain Level Assessment</label>
                         <div className="grid grid-cols-4 gap-3">
                           {['none', 'mild', 'moderate', 'severe'].map((level) => (
                             <button 
                               key={level} 
                               onClick={() => updateAnswer('painLevel', level)} 
                               className={`py-4 rounded-2xl text-[10px] font-black transition-all border-2 ${
                                 answers.painLevel === level ? 'bg-primary-600 text-white border-transparent shadow-xl' : 'bg-slate-50 text-slate-400 border-transparent hover:border-slate-100'
                               }`}
                             >
                               {level.toUpperCase()}
                             </button>
                           ))}
                         </div>
                       </div>

                       {/* Symptoms Toggles */}
                       <div className="grid grid-cols-2 gap-4">
                          <button 
                            onClick={() => updateAnswer('fever', !answers.fever)}
                            className={`p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-3 ${
                              answers.fever ? 'bg-red-50 border-red-100 text-red-600' : 'bg-slate-50 border-transparent text-slate-400'
                            }`}
                          >
                             <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${answers.fever ? 'bg-red-500 text-white' : 'bg-white text-slate-200'}`}>
                                <Activity className="w-5 h-5" />
                             </div>
                             <span className="text-[10px] font-black uppercase tracking-widest">Running Fever</span>
                          </button>

                          <button 
                            onClick={() => updateAnswer('rednessSpread', !answers.rednessSpread)}
                            className={`p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-3 ${
                              answers.rednessSpread ? 'bg-amber-50 border-amber-100 text-amber-600' : 'bg-slate-50 border-transparent text-slate-400'
                            }`}
                          >
                             <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${answers.rednessSpread ? 'bg-amber-500 text-white' : 'bg-white text-slate-200'}`}>
                                <AlertTriangle className="w-5 h-5" />
                             </div>
                             <span className="text-[10px] font-black uppercase tracking-widest">Redness Growth</span>
                          </button>
                       </div>

                       {/* Discharge */}
                       <div className="space-y-4">
                         <label className="text-sm font-black text-slate-600 ml-1 uppercase tracking-widest">Exudate Analysis</label>
                         <div className="grid grid-cols-2 gap-3">
                           {['no', 'serous', 'bloody', 'purulent'].map((type) => (
                             <button 
                               key={type} 
                               onClick={() => updateAnswer('discharge', type)} 
                               className={`px-6 py-4 rounded-2xl border-2 text-left transition-all ${
                                 answers.discharge === type ? 'bg-primary-600 text-white border-transparent shadow-xl translate-y-[-2px]' : 'bg-slate-50 text-slate-400 border-transparent hover:border-slate-100'
                               }`}
                             >
                                <p className="text-[10px] font-black uppercase tracking-widest leading-none">{type === 'no' ? 'Clinical Secession' : type.toUpperCase()}</p>
                                <p className={`text-[10px] font-bold mt-1.5 opacity-60 ${answers.discharge === type ? 'text-white' : 'text-slate-400'}`}>
                                  {type === 'no' ? 'No active discharge' : `Observed ${type}`}
                                </p>
                             </button>
                           ))}
                         </div>
                       </div>
                    </div>

                    <button 
                      onClick={handleStartAnalysis} 
                      disabled={isAnalyzing} 
                      className="w-full py-6 bg-primary-600 text-white rounded-3xl font-black text-xl shadow-2xl shadow-primary-200 hover:bg-primary-700 active:scale-95 transition-all flex items-center justify-center gap-4"
                    >
                      {isAnalyzing ? (
                        <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <Zap className="w-6 h-6" />
                          RUN AI DIAGNOSTICS
                        </>
                      )}
                    </button>
                 </div>
               ) : analysisComplete ? (
                 <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500 pb-8">
                    <div className="text-center space-y-2">
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Analysis Concluded</span>
                       <div className="text-8xl font-black text-slate-800 tracking-tighter" style={{ color: uploadedAnalysis?.statusColor }}>
                          {uploadedAnalysis?.healingScore}<span className="text-3xl font-black text-slate-200 ml-1">%</span>
                       </div>
                       <p className="text-sm font-bold text-slate-500">Healing Vitality Score</p>
                    </div>

                    <div className="bg-slate-50 rounded-[2.5rem] p-8 space-y-6 border border-slate-100">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                             <TrendingUp className="w-6 h-6 text-primary-600" />
                          </div>
                          <div>
                             <h4 className="font-black text-slate-800 tracking-tight">Healing Trajectory</h4>
                             <p className="text-xs font-bold text-slate-400">Comparing current scan with clinical baseline.</p>
                          </div>
                       </div>
                       
                       <div className="p-4 bg-white rounded-2xl flex items-center justify-between border border-slate-50">
                          <span className="text-xs font-black text-slate-800 uppercase">Improvement Delta</span>
                          <span className="px-3 py-1 bg-success-50 text-success-600 text-xs font-black rounded-lg">+{improvement}%</span>
                       </div>
                    </div>

                    <div className="flex flex-col gap-4">
                       <button 
                         onClick={handleConfirmSave} 
                         className="w-full py-6 bg-primary-600 text-white rounded-3xl font-black text-xl shadow-2xl shadow-primary-200 hover:bg-primary-700 active:scale-95 transition-all"
                       >
                         SAVE TO CLINICAL HISTORY
                       </button>
                       <button 
                         onClick={() => { setShowUploadModal(false); setUploadedImageUrl(null); }} 
                         className="w-full py-6 bg-white text-slate-400 rounded-3xl font-black text-xs uppercase tracking-widest hover:text-red-500 transition-colors"
                       >
                         Discard Scan Result
                       </button>
                    </div>
                 </div>
               ) : (
                 <div className="py-20 flex flex-col items-center justify-center text-center space-y-6">
                    <div className="relative">
                       <div className="w-24 h-24 border-8 border-slate-50 border-t-primary-600 rounded-full animate-spin" />
                       <div className="absolute inset-0 flex items-center justify-center">
                          <Zap className="w-8 h-8 text-primary-200" />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <h3 className="text-xl font-bold text-slate-800">Processing Diagnostic Pipeline</h3>
                       <p className="text-sm text-slate-400 font-medium">Running tissue segmentation and symptom weighting...</p>
                    </div>
                 </div>
               )}
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showWoundDetailModal && selectedWoundForDetail && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-xl z-[100] flex items-center justify-center p-0 lg:p-8" onClick={() => setShowWoundDetailModal(false)}>
           <div className="bg-white w-full h-full lg:h-auto lg:max-w-5xl lg:rounded-[3.5rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl animate-in zoom-in-95 duration-500" onClick={e => e.stopPropagation()}>
              
              {/* LEFT: Image Section */}
              <div className="relative lg:w-3/5 bg-slate-900 group">
                 <img
                   src={
                     imageView === 'boundary' && selectedWoundForDetail.analysis?.boundaryImage ? selectedWoundForDetail.analysis.boundaryImage :
                       imageView === 'overlay' && selectedWoundForDetail.analysis?.overlayImage ? selectedWoundForDetail.analysis.overlayImage :
                         selectedWoundForDetail.url
                   }
                   alt="Wound Detail"
                   className="w-full h-auto lg:h-full object-contain"
                 />
                 
                 <div className="absolute top-6 left-6 right-6 flex items-center justify-between pointer-events-none">
                    <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20">
                       <p className="text-[10px] font-black text-white uppercase tracking-widest">
                          {formatDate(selectedWoundForDetail.date)} • {formatTime(selectedWoundForDetail.date)}
                       </p>
                    </div>
                    <button onClick={() => setShowWoundDetailModal(false)} className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-2xl flex items-center justify-center text-white pointer-events-auto transition-all transition-colors">
                       <X className="w-6 h-6" />
                    </button>
                 </div>

                 {/* Layer Toggles */}
                 <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 p-2 bg-slate-900/40 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl transition-all">
                    {(['original', 'boundary', 'overlay'] as const).map((view) => (
                      <button
                        key={view}
                        onClick={() => setImageView(view)}
                        className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          imageView === view ? 'bg-white text-slate-900 shadow-xl' : 'text-white/60 hover:text-white'
                        }`}
                      >
                        {view}
                      </button>
                    ))}
                 </div>
              </div>

              {/* RIGHT: Detail Section */}
              <div className="flex-1 shrink-0 p-8 lg:p-12 overflow-y-auto bg-white">
                 <div className="space-y-12">
                    <div className="flex items-start justify-between">
                       <div className="space-y-1">
                          <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Clinical Assessment</span>
                          <h2 className="text-6xl font-black text-slate-800 tracking-tighter" style={{ color: selectedWoundForDetail.analysis?.statusColor }}>
                             {selectedWoundForDetail.analysis?.healingScore}<span className="text-xl ml-1 font-black opacity-30">%</span>
                          </h2>
                          <div className="flex items-center gap-2 mt-2">
                             <div className="w-2 h-2 rounded-full bg-success-500 animate-pulse" />
                             <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Healing Phase Optimized</span>
                          </div>
                       </div>
                       <div className={`px-4 py-2 rounded-2xl border ${riskStyles.bg} ${riskStyles.text} ${riskStyles.border} font-black text-[10px] uppercase tracking-widest`}>
                          {selectedWoundForDetail.analysis?.riskLevel} Risk
                       </div>
                    </div>

                     {/* Severity Level + Label (tissue-based) */}
                     {(selectedWoundForDetail.analysis?.severityLevel || selectedWoundForDetail.analysis?.severityLabel) && (() => {
                       const sev = (selectedWoundForDetail.analysis?.severityLevel || '').toLowerCase();
                       const sevColors: Record<string, { bg: string; text: string; dot: string }> = {
                         critical: { bg: 'bg-red-50',    text: 'text-red-700',    dot: 'bg-red-500' },
                         high:     { bg: 'bg-amber-50',  text: 'text-amber-700',  dot: 'bg-amber-500' },
                         moderate: { bg: 'bg-yellow-50', text: 'text-yellow-700', dot: 'bg-yellow-500' },
                         low:      { bg: 'bg-success-50',text: 'text-success-700',dot: 'bg-success-500' },
                       };
                       const sc = sevColors[sev] || sevColors.moderate;
                       return (
                         <div className={`flex items-center gap-3 px-5 py-3 rounded-2xl border ${sc.bg}`}>
                           <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${sc.dot}`} />
                           <span className={`text-[11px] font-black uppercase tracking-widest ${sc.text}`}>
                             {selectedWoundForDetail.analysis?.severityLevel}
                             {selectedWoundForDetail.analysis?.severityLabel && (
                               <span className="font-medium opacity-70"> • {selectedWoundForDetail.analysis.severityLabel}</span>
                             )}
                           </span>
                         </div>
                       );
                     })()}

                    {/* Technical Breakdown */}
                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-5 rounded-[2rem] bg-slate-50 border border-slate-100 space-y-4">
                          <p className="text-[10px] font-black text-slate-300 uppercase underline decoration-primary-500 underline-offset-4">Tissue Profile</p>
                          <div className="space-y-2.5">
                             {['Red', 'Pink', 'Yellow', 'Black'].map(color => {
                               const val = (selectedWoundForDetail.analysis?.tissueColor?.[color.toLowerCase() as keyof typeof selectedWoundForDetail.analysis.tissueColor] || 0);
                               return (
                                 <div key={color} className="flex items-center justify-between">
                                   <div className="flex items-center gap-2.5">
                                      <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: color.toLowerCase() }} />
                                      <span className="text-xs font-bold text-slate-600">{color}</span>
                                   </div>
                                   <span className="text-xs font-black text-slate-800">{val}%</span>
                                 </div>
                               );
                             })}
                          </div>
                       </div>

                       <div className="p-5 rounded-[2rem] bg-slate-50 border border-slate-100 space-y-4">
                          <p className="text-[10px] font-black text-slate-300 uppercase underline decoration-primary-500 underline-offset-4">Metric Analysis</p>
                          <div className="space-y-4">
                             <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-600">Redness</span>
                                <span className="text-xs font-black text-slate-800">{selectedWoundForDetail.analysis?.rednessLevel}%</span>
                             </div>
                             <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-600">Swelling</span>
                                <span className="text-xs font-black text-slate-800">{selectedWoundForDetail.analysis?.swellingLevel}%</span>
                             </div>
                             <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-600">Discharge</span>
                                <span className="text-xs font-black text-amber-600 uppercase">
                                   {selectedWoundForDetail.analysis?.dischargeType === 'none' ? 'None' : 'Detected'}
                                </span>
                             </div>
                          </div>
                       </div>
                    </div>

                    {/* Recommendation */}
                    {selectedWoundForDetail.analysis?.backendResults?.recommendation && (
                       <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 space-y-8 relative overflow-hidden group">
                          <div className="relative z-10 flex items-center gap-4">
                             <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white ring-1 ring-white/20">
                                <Stethoscope className="w-6 h-6" />
                             </div>
                             <div>
                                <h4 className="font-black text-white tracking-tight">Clinical Directives</h4>
                                <p className="text-[10px] font-bold text-white/70 uppercase tracking-widest">Actionable Care Protocol</p>
                             </div>
                          </div>
                          
                          <p className="relative z-10 text-sm font-medium text-slate-300 leading-relaxed italic border-l-2 border-white/20 pl-6">
                             {selectedWoundForDetail.analysis.backendResults.recommendation.summary}
                          </p>

                          <div className="relative z-10 space-y-3">
                             <h5 className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] mb-4">Patient Check-list</h5>
                             {[...(selectedWoundForDetail.analysis.backendResults.recommendation.cleaning_instructions || []), ...(selectedWoundForDetail.analysis.backendResults.recommendation.dressing_recommendations || [])].slice(0, 4).map((item, idx) => (
                               <div key={idx} className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                                  <CheckCircle2 className="w-4 h-4 text-primary-400 mt-0.5" />
                                  <span className="text-xs font-bold text-white/80">{typeof item === 'string' ? item : item.text}</span>
                               </div>
                             ))}
                          </div>
                          <Zap className="absolute -bottom-12 -right-12 w-48 h-48 opacity-10 -rotate-12 transition-transform group-hover:rotate-0 duration-1000" />
                       </div>
                    )}

                    <div className="pt-6 flex items-center justify-center gap-3">
                       <ShieldCheck className="w-4 h-4 text-slate-300" />
                       <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Validated Clinical Diagnostic Output</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Report Options Sheet */}
      {showReportOptions && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-end justify-center" onClick={() => setShowReportOptions(false)}>
          <div className="bg-white w-full max-w-xl rounded-t-[4rem] p-10 lg:p-14 animate-in slide-in-from-bottom-full duration-500 shadow-2xl relative border-t border-white/20" onClick={e => e.stopPropagation()}>
            <div className="w-16 h-1.5 bg-slate-100 rounded-full mx-auto mb-10" />
            
            <div className="flex items-center gap-4 mb-10">
               <div className="w-16 h-16 bg-primary-50 rounded-[2rem] flex items-center justify-center">
                  <FileText className="w-8 h-8 text-primary-600" />
               </div>
               <div>
                 <h2 className="text-3xl font-black text-slate-800 tracking-tight">Generate Evidence</h2>
                 <p className="text-slate-400 text-sm font-medium">Download or share documented healing progress.</p>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                onClick={handleShareReport} 
                className="group flex flex-col p-8 bg-slate-50 hover:bg-white border-2 border-transparent hover:border-primary-500/20 rounded-[3rem] text-left transition-all active:scale-95 hover:shadow-2xl hover:shadow-primary-100/50"
              >
                 <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all mb-6 ring-1 ring-slate-100">
                    <Share2 className="w-6 h-6" />
                 </div>
                 <h4 className="font-black text-slate-800 text-lg leading-tight mb-2">Clinical Share</h4>
                 <p className="text-sm font-bold text-slate-400">Securely transmit PDF data directly to your surgeon.</p>
              </button>

              <button 
                onClick={handleDownloadReport} 
                className="group flex flex-col p-8 bg-slate-50 hover:bg-white border-2 border-transparent hover:border-primary-500/20 rounded-[3rem] text-left transition-all active:scale-95 hover:shadow-2xl hover:shadow-primary-100/50"
              >
                 <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-600 group-hover:bg-slate-800 group-hover:text-white transition-all mb-6 ring-1 ring-slate-100">
                    <Download className="w-6 h-6" />
                 </div>
                 <h4 className="font-black text-slate-800 text-lg leading-tight mb-2">Export Record</h4>
                 <p className="text-sm font-bold text-slate-400">Save a high-fidelity recovery report to local storage.</p>
              </button>
            </div>
            
            <button 
              onClick={() => setShowReportOptions(false)} 
              className="w-full mt-10 py-6 font-black text-slate-300 text-xs tracking-[0.3em] uppercase transition-colors hover:text-slate-800"
            >
              Cancel Operation
            </button>

            <FileText className="absolute top-10 right-10 w-40 h-40 opacity-[0.02] text-primary-900 pointer-events-none" />
          </div>
        </div>
      )}
    </div>
  );
}
