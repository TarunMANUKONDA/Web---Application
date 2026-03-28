import { useState } from 'react';
import { Screen } from '../types';
import { AIAssistantService, AIResponse } from '../services/AIAssistantService';
import { useAppSettings } from '../context/AppSettingsContext';
import { 
  ChevronLeft, 
  ChevronRight,
  Search, 
  HelpCircle, 
  Activity, 
  ShieldCheck, 
  Stethoscope, 
  Zap, 
  BookOpen,
  Sparkles,
  Info,
  Clock,
  HeartPulse,
  Syringe,
  Apple,
  ShieldAlert
} from 'lucide-react';

interface FAQScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function FAQScreen({ onNavigate }: FAQScreenProps) {
  const { t } = useAppSettings();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentResponse, setCurrentResponse] = useState<AIResponse | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<string | null>(null);

  const categorizedQuestions = AIAssistantService.getQuestionsByCategory();
  const categories = Object.keys(categorizedQuestions);

  const handleSelectQuestion = (question: string) => {
    setCurrentQuestion(question);
    const response = AIAssistantService.getResponse(question);

    if (response.messageKey) {
      response.message = t(response.messageKey as any);
    }
    if (response.disclaimerKey) {
      response.disclaimer = t(response.disclaimerKey as any);
    }

    setCurrentResponse(response);
  };

  const handleBack = () => {
    if (currentResponse) {
      setCurrentResponse(null);
      setCurrentQuestion(null);
    } else if (selectedCategory) {
      setSelectedCategory(null);
    } else {
      onNavigate('home');
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Basic Care': return Info;
      case 'Symptoms & Signs': return Search;
      case 'Infection Concerns': return ShieldAlert;
      case 'Stitches & Sutures': return Syringe;
      case 'Pain Management': return Activity;
      case 'Activity & Lifestyle': return Zap;
      case 'Healing & Timeline': return Clock;
      case 'Nutrition & Factors': return Apple;
      case 'Scar Care': return Sparkles;
      case 'Emergency & Medical': return HeartPulse;
      default: return HelpCircle;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Basic Care': return 'bg-primary-50 text-primary-600 border-primary-100';
      case 'Symptoms & Signs': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      case 'Infection Concerns': return 'bg-red-50 text-red-600 border-red-100';
      case 'Stitches & Sutures': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Pain Management': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'Activity & Lifestyle': return 'bg-success-50 text-success-600 border-success-100';
      case 'Healing & Timeline': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Nutrition & Factors': return 'bg-orange-50 text-orange-600 border-orange-100';
      case 'Scar Care': return 'bg-pink-50 text-pink-600 border-pink-100';
      case 'Emergency & Medical': return 'bg-rose-50 text-rose-600 border-rose-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  const CategoryIcon = selectedCategory ? getCategoryIcon(selectedCategory) : HelpCircle;

  return (
    <div className="max-w-4xl mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleBack}
          className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 font-display">
            {currentQuestion ? "Clinical Insight" : "Medical Knowledge Base"}
          </h1>
          <p className="text-slate-500 text-sm font-medium">
            {currentQuestion ? "Expert validated guidance" : selectedCategory ? t(selectedCategory as any) : "Select a clinical category to explore"}
          </p>
        </div>
      </div>

      {/* VIEW 1: CATEGORY GRID */}
      {!selectedCategory && !currentResponse && (
        <div className="space-y-10 animate-in fade-in duration-500">
          {/* Discovery Hero */}
          <div className="bg-primary-600 rounded-[3rem] p-10 lg:p-14 relative overflow-hidden group shadow-xl">
            <div className="relative z-10 space-y-3">
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center">
                     <BookOpen className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-[10px] font-black text-primary-400 uppercase tracking-[0.3em]">Patient Educational Portal</span>
               </div>
               <h2 className="text-4xl font-black text-white tracking-tight">Clinical Support Center</h2>
               <p className="text-slate-400 font-medium max-w-xl text-lg leading-relaxed">
                 Access our comprehensive library of peer-reviewed surgical wound management protocols and symptoms documentation.
               </p>
            </div>
            <HelpCircle className="absolute -bottom-16 -right-16 w-64 h-64 text-white opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
            <div className="absolute top-0 right-0 p-8">
               <Sparkles className="w-8 h-8 text-primary-500 opacity-20 animate-pulse" />
            </div>
          </div>

          <div className="space-y-6">
             <div className="flex items-center justify-between">
                <h3 className="font-black text-slate-800 uppercase tracking-[0.2em] text-xs font-display">Specialized Domains</h3>
                <span className="px-3 py-1 bg-slate-50 rounded-lg text-[10px] font-black text-slate-400 border border-slate-100">
                   {categories.length} MODULES
                </span>
             </div>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
               {categories.map((category) => {
                 const Icon = getCategoryIcon(category);
                 const colorStyles = getCategoryColor(category);
                 return (
                   <button
                     key={category}
                     onClick={() => setSelectedCategory(category)}
                     className={`pro-card p-6 lg:p-8 text-left transition-all hover:scale-[1.02] border-2 border-transparent hover:border-white shadow-sm hover:shadow-xl group flex items-start gap-6 bg-white`}
                   >
                     <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${colorStyles.split(' ').slice(0, 2).join(' ')} group-hover:scale-110 transition-transform`}>
                        <Icon className="w-7 h-7" />
                     </div>
                     <div className="space-y-1">
                        <h3 className="font-black text-slate-800 tracking-tight group-hover:text-primary-600 transition-colors">{t(category as any)}</h3>
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                          {categorizedQuestions[category].length} Clinical Modules
                        </p>
                     </div>
                   </button>
                 );
               })}
             </div>
          </div>

          <div className="bg-amber-50 rounded-[2.5rem] p-8 lg:p-10 border border-amber-100 flex gap-8 items-center pt-8 pb-12">
             <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-amber-500 shadow-xl shadow-amber-200 border border-amber-50 shrink-0">
                <HeartPulse className="w-8 h-8 font-black" />
             </div>
             <div className="space-y-1">
                <h4 className="text-[10px] font-black text-amber-900 uppercase tracking-widest">Urgent Medical Directive</h4>
                <p className="text-sm text-amber-800 font-bold leading-relaxed max-w-2xl">
                  If you are experiencing acute hemorrhaging, respiratory distress, or severe localized swelling at the surgical site, terminate use of this app and contact emergency services or your primary surgeon immediately.
                </p>
             </div>
          </div>
        </div>
      )}

      {/* VIEW 2: QUESTION LIST */}
      {selectedCategory && !currentResponse && (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className={`p-8 lg:p-12 flex flex-col md:flex-row items-center gap-8 ${getCategoryColor(selectedCategory)} border-none shadow-xl`}>
            <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center shadow-lg">
               <CategoryIcon className="w-10 h-10" />
            </div>
            <div className="space-y-1 text-center md:text-left">
               <h2 className="text-3xl font-black tracking-tight">{t(selectedCategory as any)}</h2>
               <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">Directory of Clinical Interrogatives</p>
            </div>
          </div>

          <div className="space-y-4">
            {categorizedQuestions[selectedCategory].map((question, index) => (
              <button
                key={index}
                onClick={() => handleSelectQuestion(question)}
                className="w-full pro-card bg-white p-6 lg:p-8 text-left flex items-center gap-6 group hover:translate-x-2 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <span className="flex-1 text-slate-700 font-black tracking-tight text-lg group-hover:text-slate-900">{question}</span>
                <ChevronRight className="w-6 h-6 text-slate-200 group-hover:text-primary-600 transition-colors" />
              </button>
            ))}
          </div>

          <button
            onClick={() => setSelectedCategory(null)}
            className="w-full py-6 text-slate-400 font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:text-primary-600 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            {t('backToCategories')}
          </button>
        </div>
      )}

      {/* VIEW 3: ANSWER VIEW */}
      {currentResponse && (
        <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
          <div className="pro-card bg-white border-2 border-slate-50 overflow-hidden shadow-2xl">
            <div className="p-10 lg:p-14 bg-slate-900 text-white space-y-6">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                 </div>
                 <span className="text-[10px] font-black text-primary-400 uppercase tracking-widest">Validated Response</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-black leading-tight tracking-tight">{currentQuestion}</h2>
            </div>

            <div className="p-10 lg:p-14 space-y-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-success-50 rounded-2xl flex items-center justify-center text-success-600 shadow-sm">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="space-y-0.5">
                   <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">Protocol Guidance</h4>
                   <p className="text-xs font-bold text-slate-400">Automated Clinical Intelligence Response</p>
                </div>
              </div>

              <div className="space-y-6">
                {currentResponse.message.split('\n').map((line, i) => (
                  <p key={i} className={`leading-relaxed ${line.startsWith('**') ? 'text-xl font-black text-slate-800 mt-10 mb-4' : 'text-slate-600 font-medium text-lg'}`}>
                    {line.replace(/\*\*/g, '')}
                  </p>
                ))}
              </div>

              <div className="pt-10 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-6">

                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 flex items-center justify-center bg-slate-50 rounded-xl">
                      <Stethoscope className="w-5 h-5 text-slate-400" />
                   </div>
                   <div className="space-y-0.5">
                      <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Source Protocol</p>
                      <p className="text-sm font-black text-slate-700 text-right">Standard Clinical Guidelines</p>
                   </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary-50 rounded-[2.5rem] p-8 lg:p-10 border border-primary-100 flex gap-6 mt-12 mb-12">
             <Info className="w-6 h-6 text-primary-600 shrink-0 mt-1" />
             <p className="text-sm text-primary-900 font-bold leading-relaxed italic">
               "{currentResponse.disclaimer}"
             </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-12">
            <button
              onClick={() => setCurrentResponse(null)}
              className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-3 active:scale-95"
            >
              <Search className="w-4 h-4" />
              Explore More FAQ's
            </button>

            <button
              onClick={() => {
                setCurrentResponse(null);
                setSelectedCategory(null);
              }}
              className="w-full py-6 bg-white text-slate-400 rounded-[2rem] font-black text-sm uppercase tracking-widest border border-slate-100 hover:bg-slate-50 transition-all active:scale-95"
            >
              Return Home
            </button>
          </div>
        </div>
      )}

      {/* Bottom Legal Disclaimer */}
      {!currentResponse && (
        <div className="flex flex-col items-center gap-3 pt-4 pb-12 opacity-30">
           <HeartPulse className="w-4 h-4 text-slate-400" />
           <p className="text-[10px] font-black text-slate-400 text-center uppercase tracking-[0.2em] max-w-sm leading-relaxed">
             Educational Support Module • Not a Substitute for Professional Medical Diagnostics
           </p>
        </div>
      )}
    </div>
  );
}
