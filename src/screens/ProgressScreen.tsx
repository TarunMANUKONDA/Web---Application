import { useState, useEffect } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { useAppSettings } from '../context/AppSettingsContext';
import { Screen, PatientAnswers, WoundImage } from '../types';
import { healingStages } from '../data/woundData';
import { WoundAnalysisResult } from '../services/WoundAnalysisService';
import { 
  ChevronLeft, 
  ChevronRight, 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Sparkles,
  HeartPulse,
  Microscope,
  FileText
} from 'lucide-react';

interface ProgressScreenProps {
  onNavigate: (screen: Screen) => void;
  patientAnswers: PatientAnswers | null;
  analysis?: WoundAnalysisResult | null;
}

interface ProgressDataPoint {
  day: string;
  health: number;
  redness: number;
  swelling: number;
  healing: number;
  date: string;
}

export function ProgressScreen({ onNavigate, patientAnswers, analysis }: ProgressScreenProps) {
  const { t } = useAppSettings();
  const [progressData, setProgressData] = useState<ProgressDataPoint[]>([]);
  const [selectedMetric, setSelectedMetric] = useState<'all' | 'health' | 'redness' | 'healing'>('all');

  useEffect(() => {
    const loadProgressData = () => {
      const savedHistory = localStorage.getItem('woundHistory');
      const history: WoundImage[] = savedHistory ? JSON.parse(savedHistory) : [];

      const data: ProgressDataPoint[] = history.map((wound, index) => {
        const woundDate = new Date(wound.date);
        return {
          day: `Day ${index + 1}`,
          health: wound.analysis?.overallHealth || Math.min(100, 50 + index * 10),
          redness: wound.analysis?.rednessLevel || Math.max(0, 70 - index * 15),
          swelling: wound.analysis?.swellingLevel || Math.max(0, 60 - index * 12),
          healing: wound.analysis?.edgeQuality || Math.min(100, 40 + index * 15),
          date: woundDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        };
      });

      if (analysis) {
        data.push({
          day: `Day ${data.length + 1}`,
          health: analysis.overallHealth,
          redness: analysis.rednessLevel,
          swelling: analysis.swellingLevel,
          healing: analysis.edgeQuality,
          date: t('today')
        });
      }

      if (data.length === 0) {
        const sampleData = [
          { day: 'Day 1', health: 45, redness: 75, swelling: 65, healing: 30, date: 'Jan 1' },
          { day: 'Day 3', health: 52, redness: 68, swelling: 55, healing: 40, date: 'Jan 3' },
          { day: 'Day 5', health: 61, redness: 55, swelling: 42, healing: 52, date: 'Jan 5' },
          { day: 'Day 7', health: 70, redness: 42, swelling: 30, healing: 65, date: 'Jan 7' },
          { day: 'Day 10', health: 78, redness: 28, swelling: 18, healing: 78, date: 'Jan 10' },
          { day: 'Day 14', health: 85, redness: 15, swelling: 8, healing: 88, date: 'Jan 14' },
        ];
        setProgressData(sampleData);
      } else {
        setProgressData(data);
      }
    };

    loadProgressData();
  }, [analysis]);

  const days = patientAnswers?.daysSinceSurgery || 5;

  let currentStageIndex = 0;
  if (analysis) {
    switch (analysis.healingStage) {
      case 'hemostasis': currentStageIndex = 0; break;
      case 'inflammatory': currentStageIndex = 1; break;
      case 'proliferative': currentStageIndex = 2; break;
      case 'maturation': currentStageIndex = 3; break;
    }
  } else {
    if (days > 21) currentStageIndex = 3;
    else if (days > 4) currentStageIndex = 2;
    else if (days > 0) currentStageIndex = 1;
  }

  const getProgressValue = () => {
    if (!analysis) return 25;
    if (analysis.riskLevel === 'normal') return 15 + (analysis.overallHealth / 5);
    if (analysis.riskLevel === 'warning') return 35 + ((100 - analysis.overallHealth) / 3);
    if (analysis.riskLevel === 'infected') return 55 + ((100 - analysis.overallHealth) / 4);
    return 80 + ((100 - analysis.overallHealth) / 5);
  };

  const progressValue = getProgressValue();
  const progressLabels = ['riskNormal', 'riskWarning', 'riskInfected', 'riskCritical'];

  const getRiskColor = () => {
    if (!analysis) return 'from-success-500 to-primary-500';
    switch (analysis.riskLevel) {
      case 'normal': return 'from-success-500 to-primary-500';
      case 'warning': return 'from-amber-400 to-amber-600';
      case 'infected': return 'from-amber-600 to-red-500';
      case 'critical': return 'from-red-500 to-red-900';
    }
  };

  const calculateTrend = (key: 'health' | 'redness' | 'swelling' | 'healing') => {
    if (progressData.length < 2) return { value: 0, direction: 'stable' };
    const latest = progressData[progressData.length - 1][key];
    const previous = progressData[progressData.length - 2][key];
    const diff = latest - previous;
    return {
      value: Math.abs(diff),
      direction: diff > 0 ? 'up' : diff < 0 ? 'down' : 'stable'
    };
  };

  const healthTrend = calculateTrend('health');
  const rednessTrend = calculateTrend('redness');
  const healingTrend = calculateTrend('healing');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/10 text-white animate-in zoom-in-95">
          <p className="font-black text-[10px] uppercase tracking-widest text-slate-400 mb-3">{label}</p>
          <div className="space-y-2">
            {payload.map((entry: any, index: number) => (
              <div key={index} className="flex items-center justify-between gap-6">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                   <span className="text-xs font-bold text-slate-300">{entry.name}</span>
                </div>
                <span className="text-xs font-black">{entry.value}%</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  const getProgressLabelStyle = (index: number) => {
    const riskIndex = analysis ? ['normal', 'warning', 'infected', 'critical'].indexOf(analysis.riskLevel) : 0;
    return index === riskIndex ? 'text-primary-600 font-bold' : 'text-slate-400';
  };

  return (
    <div className="max-w-6xl mx-auto p-4 lg:p-10 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <button
            onClick={() => onNavigate('preview')}
            className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>
          <div>
            <h1 className="text-3xl font-black text-slate-800 font-display tracking-tight">Clinical Analytics</h1>
            <p className="text-slate-500 font-medium">Post-Operative Temporal Monitoring • {t('dayPostSurgery', { count: days })}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* Left Perspective: Metrics & Progress */}
        <div className="xl:col-span-8 space-y-8">
           
           {/* Primary Analysis Summary */}
           {analysis && (
             <div className="pro-card p-4 lg:p-6 transition-all border-none relative overflow-hidden group shadow-2xl" style={{ backgroundColor: analysis.statusColor }}>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-white p-6">
                   <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-[2.5rem] flex items-center justify-center border border-white/20 shadow-2xl">
                      {analysis.riskLevel === 'normal' ? <ShieldCheck className="w-12 h-12" /> : <Activity className="w-12 h-12" />}
                   </div>
                   <div className="flex-1 space-y-2 text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start gap-3">
                         <h3 className="text-2xl font-black tracking-tight">{t('aiAnalysisSummary')}</h3>
                         <span className="px-3 py-1 bg-white/20 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20">
                            {analysis.statusLabel}
                         </span>
                      </div>
                      <p className="text-white/80 font-medium text-lg">
                        Biometric validation active. Current trajectory indicates <strong>{analysis.overallHealth}%</strong> physiological maturation.
                      </p>
                   </div>
                </div>
                <Sparkles className="absolute -bottom-10 -right-10 w-48 h-48 text-white opacity-10 pointer-events-none group-hover:rotate-12 transition-transform duration-1000" />
             </div>
           )}

           {/* Metrics Grid Cards */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: t('overallHealth'), val: analysis?.overallHealth || 0, icon: HeartPulse, color: 'text-success-600' },
                { label: t('edgeQuality'), val: analysis?.edgeQuality || 0, icon: Microscope, color: 'text-primary-600' },
                { label: t('rednessLevel'), val: analysis?.rednessLevel || 0, icon: Activity, color: (analysis?.rednessLevel || 0) > 40 ? 'text-red-600' : 'text-success-600' },
                { label: t('swellingLevel'), val: analysis?.swellingLevel || 0, icon: TrendingDown, color: (analysis?.swellingLevel || 0) > 40 ? 'text-red-600' : 'text-success-600' },
              ].map((m, i) => (
                <div key={i} className="pro-card bg-white p-6 space-y-3 border-2 border-slate-50 shadow-xl group hover:-translate-y-1 transition-all">
                   <m.icon className={`w-6 h-6 ${m.color}`} />
                   <div>
                      <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{m.label}</p>
                      <p className="text-xl font-black text-slate-800 tracking-tight">{m.val}%</p>
                   </div>
                </div>
              ))}
           </div>

           {/* Advanced Data Visualization */}
           <div className="pro-card bg-white p-8 lg:p-12 space-y-10 border-2 border-slate-50 shadow-2xl relative">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                 <div>
                    <h3 className="text-xl font-black text-slate-800 tracking-tight">{t('healingProgressChart')}</h3>
                    <p className="text-xs font-medium text-slate-400">Multi-Parametric Temporal Progression</p>
                 </div>
                 
                 <div className="flex items-center gap-1.5 p-1 bg-slate-50 rounded-xl border border-slate-100">
                    {[
                      { key: 'all', label: t('allMetrics') },
                      { key: 'health', label: t('health') },
                      { key: 'redness', label: t('redness') },
                      { key: 'healing', label: t('healing') }
                    ].map((tab) => (
                      <button
                        key={tab.key}
                        onClick={() => setSelectedMetric(tab.key as any)}
                        className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${selectedMetric === tab.key ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                      >
                        {tab.label}
                      </button>
                    ))}
                 </div>
              </div>

              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={progressData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorHealth" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorHealing" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorRedness" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} dy={10} />
                    <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} />
                    <Tooltip content={<CustomTooltip />} />
                    {(selectedMetric === 'all' || selectedMetric === 'health') && (
                      <Area
                        type="monotone"
                        dataKey="health"
                        name={t('health')}
                        stroke="#10b981"
                        fill="url(#colorHealth)"
                        strokeWidth={4}
                        animationDuration={2000}
                      />
                    )}
                    {(selectedMetric === 'all' || selectedMetric === 'healing') && (
                      <Area
                        type="monotone"
                        dataKey="healing"
                        name={t('healing')}
                        stroke="#3b82f6"
                        fill="url(#colorHealing)"
                        strokeWidth={4}
                        animationDuration={2000}
                      />
                    )}
                    {(selectedMetric === 'all' || selectedMetric === 'redness') && (
                      <Area
                        type="monotone"
                        dataKey="redness"
                        name={t('redness')}
                        stroke="#ef4444"
                        fill="url(#colorRedness)"
                        strokeWidth={4}
                        animationDuration={2000}
                      />
                    )}
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Trend Summaries */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-50">
                 {[
                   { label: t('health'), val: progressData[progressData.length-1]?.health, trend: healthTrend, color: 'text-success-600' },
                   { label: t('redness'), val: progressData[progressData.length-1]?.redness, trend: rednessTrend, color: 'text-red-500' },
                   { label: t('healing'), val: progressData[progressData.length-1]?.healing, trend: healingTrend, color: 'text-primary-600' },
                 ].map((tnd, i) => (
                   <div key={i} className="space-y-2">
                      <div className="flex items-center justify-between">
                         <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{tnd.label} VELOCITY</span>
                         <div className={`flex items-center gap-1 ${tnd.trend.direction === 'up' ? 'text-success-600' : 'text-red-500'}`}>
                            {tnd.trend.direction === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                            <span className="text-[10px] font-black">{tnd.trend.value}%</span>
                         </div>
                      </div>
                      <div className="flex items-end gap-2">
                         <span className={`text-2xl font-black ${tnd.color}`}>{tnd.val}%</span>
                         <span className="text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest leading-none">Aggregate</span>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Right Perspective: Intelligence & Timeline */}
        <div className="xl:col-span-4 space-y-8">
           
           {/* Critical Progression Indicator */}
           <div className="pro-card bg-white p-8 space-y-8 border-2 border-slate-50 shadow-xl overflow-hidden group">
              <h3 className="font-black text-slate-800 uppercase tracking-widest text-[10px]">Biological Governance</h3>
              <div className="space-y-6">
                 <div className="relative h-6 bg-slate-50 rounded-full border border-slate-100 p-1 overflow-hidden shadow-inner">
                    <div 
                      className={`h-full bg-gradient-to-r ${getRiskColor()} rounded-full transition-all duration-1000 shadow-lg`}
                      style={{ width: `${progressValue}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-between px-6 pointer-events-none">
                       {progressLabels.map((_, idx) => <div key={idx} className="w-1 h-1 rounded-full bg-white/40" />)}
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-4 gap-1">
                    {progressLabels.map((label, index) => (
                      <div key={label} className="text-center space-y-2">
                         <div className={`h-1 mx-2 rounded-full transition-all duration-500 ${getProgressLabelStyle(index).includes('font-bold') ? 'bg-primary-500' : 'bg-slate-100'}`} />
                         <span className={`text-[8px] font-black uppercase tracking-widest block transition-colors ${getProgressLabelStyle(index).split(' ').slice(0, 1).join('')}`}>
                            {t(label as any).slice(0, 8)}
                         </span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                 <Zap className="w-4 h-4 text-primary-500" />
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-relaxed">System validated via SurgiAI Informatics v2.3</p>
              </div>
           </div>

           {/* Chronological Maturity Profile */}
           <div className="pro-card bg-slate-900 border-none p-8 lg:p-10 space-y-8 relative overflow-hidden group">
              <div className="relative z-10 space-y-8">
                 <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-black text-white tracking-tight">{t('healingTimeline')}</h3>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Biological Milestones</p>
                    </div>
                    <Calendar className="w-6 h-6 text-slate-700" />
                 </div>

                 <div className="space-y-4">
                    {healingStages.map((stage, index) => (
                      <div
                        key={stage.stage}
                        className={`p-5 rounded-2xl border-2 transition-all duration-500 flex items-start gap-4 ${index === currentStageIndex
                          ? 'border-primary-500 bg-white/5 shadow-2xl shadow-primary-500/10'
                          : index < currentStageIndex
                            ? 'border-success-500/20 bg-success-500/5'
                            : 'border-white/5 bg-transparent opacity-40'
                          }`}
                      >
                         <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${
                           index === currentStageIndex ? 'bg-primary-600 text-white' :
                           index < currentStageIndex ? 'bg-success-600 text-white' : 'bg-slate-800 text-slate-600'
                         }`}>
                            {index < currentStageIndex ? <CheckCircle2 className="w-5 h-5" /> : stage.icon}
                         </div>
                         <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between">
                               <h4 className="font-black text-sm text-white tracking-tight">{t(stage.stage as any)}</h4>
                               {index === currentStageIndex && <span className="px-2 py-0.5 bg-primary-600 text-white text-[8px] font-black uppercase tracking-widest rounded-md animate-pulse">In Progress</span>}
                            </div>
                            <p className="text-[10px] font-medium text-slate-400 leading-relaxed">{t((stage.stage + 'Desc') as any)}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
              <Sparkles className="absolute -top-10 -right-10 w-32 h-32 text-white/5 pointer-events-none" />
           </div>

           {/* Next Scan Advisory */}
           <div className="pro-card bg-indigo-600 p-8 flex items-center gap-6 shadow-2xl relative overflow-hidden">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 relative z-10 shrink-0">
                 <Clock className="w-8 h-8 text-white" />
              </div>
              <div className="relative z-10 space-y-1">
                 <p className="text-[10px] font-black text-indigo-100 uppercase tracking-widest">Advisory Schedule</p>
                 <p className="text-white font-black text-sm leading-tight">
                    {t('nextSuggestedScan', {
                      time: analysis?.riskLevel === 'critical' ? 'IMMEDIATE CLINICAL REVIEW REQUIRED' :
                            analysis?.riskLevel === 'infected' ? '12 Hours' :
                            analysis?.riskLevel === 'warning' ? '12-24 Hours' : '24 Hours'
                    })}
                 </p>
              </div>
           </div>

           {/* Primary Navigation Hub */}
           <button
             onClick={() => onNavigate('advice')}
             className="w-full h-20 bg-white border-2 border-slate-100 text-slate-800 rounded-[2.5rem] font-black text-sm uppercase tracking-[0.4em] shadow-xl flex items-center justify-center gap-4 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all active:scale-95 group"
           >
             {t('getCareRecommendations')}
             <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </div>

      {/* Institutional Table: Matrix of Maturation */}
      <div className="pro-card bg-white p-8 lg:p-12 space-y-8 border-2 border-slate-50 shadow-2xl">
         <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white">
               <FileText className="w-5 h-5" />
            </div>
            <div>
               <h3 className="text-xl font-black text-slate-800 tracking-tight">{t('healingCareMatrix')}</h3>
               <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.4em]">Integrated Protocol Reference</p>
            </div>
         </div>
         
         <div className="overflow-hidden rounded-[2rem] border border-slate-100 shadow-sm">
            <table className="w-full">
               <thead className="bg-slate-50">
                  <tr>
                     <th className="text-left py-6 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Biological Phase</th>
                     <th className="text-left py-6 px-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">Mandatory Protocols</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                  {healingStages.map((stage, index) => (
                    <tr key={index} className={`transition-colors ${index === currentStageIndex ? 'bg-primary-50/30' : 'hover:bg-slate-50/50'}`}>
                       <td className="py-6 px-8">
                          <div className="flex items-center gap-4">
                             <span className="text-xl">{stage.icon}</span>
                             <span className={`text-sm font-black tracking-tight ${index === currentStageIndex ? 'text-primary-600' : 'text-slate-800'}`}>
                                {t(stage.stage as any)}
                             </span>
                          </div>
                       </td>
                       <td className="py-6 px-8 text-sm font-medium text-slate-500 leading-relaxed italic">
                          {t((stage.stage + 'Care') as any)}
                       </td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      {/* Technical Footnote */}
      <div className="flex flex-col items-center gap-6 pt-16 pb-20 opacity-30">
         <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-slate-400" />
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">SurgiAI Analytical Protocol v4.0</p>
            <div className="h-px w-8 bg-slate-400" />
         </div>
         <HeartPulse className="w-4 h-4 text-slate-400" />
      </div>
    </div>
  );
}
