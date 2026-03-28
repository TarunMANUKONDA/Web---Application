import { useState, useRef, useEffect } from 'react';
import { Screen } from '../types';
import { AIAssistantService, AIResponse } from '../services/AIAssistantService';
import { 
  ChevronLeft, 
  Zap, 
  Send, 
  Info, 
  AlertTriangle, 
  CheckCircle2, 
  Apple, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';

interface AIAssistanceScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function AIAssistanceScreen({ onNavigate }: AIAssistanceScreenProps) {
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentResponse, setCurrentResponse] = useState<AIResponse | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentResponse, isTyping]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || isTyping) return;
    
    const query = inputText.trim();
    setInputText('');
    setCurrentQuestion(query);
    setCurrentResponse(null);
    setIsTyping(true);
    
    try {
      const response = await AIAssistantService.askOllama(query);
      setCurrentResponse(response);
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleBack = () => {
    if (currentResponse) {
      setCurrentResponse(null);
      setCurrentQuestion(null);
    } else {
      onNavigate('home');
    }
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 p-4 lg:p-6 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-all active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-100">
                  <Zap className="w-5 h-5 text-white" />
               </div>
               <div>
                  <h1 className="font-bold text-slate-800 tracking-tight">AI Clinical Assistant</h1>
                  <div className="flex items-center gap-1.5">
                     <span className={`w-2 h-2 rounded-full ${(currentResponse && !currentResponse.isAI) ? 'bg-amber-500' : 'bg-success-500 animate-pulse'}`}></span>
                     <p className={`text-[10px] font-bold uppercase tracking-widest ${(currentResponse && !currentResponse.isAI) ? 'text-amber-500' : 'text-primary-500'}`}>
                        {(currentResponse && !currentResponse.isAI) ? 'Fallback Mode' : 'Online'}
                     </p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto bg-slate-50/50">
        <div className="max-w-4xl mx-auto p-4 lg:p-10 min-h-full flex flex-col">
          {!currentQuestion && !isTyping ? (
             <div className="flex-1 flex flex-col items-center justify-center space-y-12 py-12">
                <div className="text-center space-y-4 max-w-2xl px-6">
                   <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-600 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
                     <Sparkles className="w-3 h-3" />
                     Smart Diagnostics
                   </div>
                   <h2 className="text-4xl lg:text-5xl font-black text-slate-800 leading-tight tracking-tight">
                      How can I assist your <br/>
                      <span className="text-primary-600 bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-400">recovery today?</span>
                   </h2>
                   <p className="text-slate-500 text-lg font-medium">
                      Immediate guidance for surgical wound management and recovery protocols.
                   </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl px-6">
                   <button 
                     onClick={() => setInputText("What is the best diet for wound healing?")}
                     className="pro-card p-6 bg-white hover:bg-primary-50 border border-slate-100 hover:border-primary-200 transition-all text-left flex gap-4 group active:scale-[0.98]"
                   >
                      <div className="w-12 h-12 bg-success-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
                         <Apple className="w-6 h-6 text-success-600" />
                      </div>
                      <div>
                         <h4 className="font-bold text-slate-800">Healing Nutrition</h4>
                         <p className="text-xs text-slate-400 font-medium mt-1">Foods that accelerate tissue repair and immune response.</p>
                      </div>
                   </button>

                   <button 
                     onClick={() => setInputText("How to identify a wound infection?")}
                     className="pro-card p-6 bg-white hover:bg-primary-50 border border-slate-100 hover:border-primary-200 transition-all text-left flex gap-4 group active:scale-[0.98]"
                   >
                      <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
                         <AlertTriangle className="w-6 h-6 text-red-600" />
                      </div>
                      <div>
                         <h4 className="font-bold text-slate-800">Infection Red-Flags</h4>
                         <p className="text-xs text-slate-400 font-medium mt-1">Crucial signs that require immediate surgical consult.</p>
                      </div>
                   </button>
                </div>

                <div className="flex items-center gap-2 px-6 py-3 bg-slate-100 rounded-2xl text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                   <ShieldCheck className="w-3.5 h-3.5" />
                   Fully Private & HIPPA Compliant Processing
                </div>
             </div>
          ) : (
             <div className="space-y-8 py-6">
                {/* User Message */}
                <div className="flex justify-end pr-2 md:pr-0">
                   <div className="bg-slate-800 text-white px-6 py-4 rounded-3xl rounded-tr-none max-w-[85%] lg:max-w-[70%] shadow-xl shadow-slate-100 animate-in slide-in-from-right-4 duration-300">
                      <p className="font-bold leading-relaxed">{currentQuestion}</p>
                   </div>
                </div>

                {/* AI Message */}
                {isTyping ? (
                   <div className="flex gap-4 animate-in slide-in-from-left-4 duration-300">
                      <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white shrink-0 shadow-lg">
                         <Zap className="w-5 h-5" />
                      </div>
                      <div className="bg-white px-6 py-4 rounded-3xl rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-1.5 min-w-[80px]">
                         <span className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce"></span>
                         <span className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                         <span className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                      </div>
                   </div>
                ) : currentResponse && (
                   <div className="flex flex-col gap-6 animate-in slide-in-from-left-4 duration-500">
                      <div className="flex gap-4">
                         <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary-50">
                            <Zap className="w-5 h-5" />
                         </div>
                         <div className="bg-white p-6 lg:p-10 rounded-[2.5rem] rounded-tl-none border border-slate-100 shadow-sm flex-1 space-y-6 relative overflow-hidden group">
                            <div className="relative z-10 prose prose-slate prose-lg max-w-none prose-p:font-semibold prose-p:text-slate-700 prose-p:leading-relaxed">
                               {currentResponse.message.split('\n').map((line, i) => {
                                  if (!line.trim()) return <div key={i} className="h-4" />;
                                  const isHeader = line.startsWith('**') || (line.toUpperCase() === line && line.length > 5);
                                  return (
                                     <p key={i} className={isHeader ? 'text-xl font-black text-slate-800 pt-4 mb-2 flex items-center gap-3' : 'mb-3'}>
                                        {isHeader && <div className="w-1.5 h-6 bg-primary-500 rounded-full" />}
                                        {line.replace(/\*\*/g, '')}
                                     </p>
                                  );
                               })}
                            </div>
                            
                            <div className="relative z-10 pt-6 border-t border-slate-50 flex items-center justify-between text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em]">
                               <div className="flex items-center gap-2">
                                  <CheckCircle2 className="w-3 h-3 text-success-500" />
                                  <span>Generated by SurgiAI v2.0</span>
                                </div>
                                <span>Instructional Use Only</span>
                            </div>

                            <Zap className="absolute -bottom-10 -right-10 w-48 h-48 opacity-[0.02] text-primary-900 -rotate-12 transition-transform group-hover:rotate-0 duration-700" />
                         </div>
                      </div>

                      {/* Fallback Warning */}
                      {!currentResponse.isAI && (
                         <div className="ml-14 bg-amber-50 border border-amber-100 rounded-[2rem] p-6 space-y-4 animate-in fade-in duration-500">
                            <div className="flex gap-4">
                               <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm shrink-0 border border-amber-100">
                                  <AlertTriangle className="w-6 h-6 text-amber-500" />
                               </div>
                               <div>
                                  <h4 className="font-bold text-amber-900 uppercase tracking-widest text-xs mb-1">AI Bridge Connection Failure</h4>
                                  <p className="text-sm text-amber-800 font-medium leading-relaxed">
                                     The primary AI service is currently unreachable. I am providing localized medical knowledge as a fallback.
                                  </p>
                               </div>
                            </div>
                         </div>
                      )}

                      {/* Disclaimer */}
                      <div className="ml-14 bg-slate-800 text-slate-300 rounded-[2rem] p-6 lg:p-8 flex gap-5">
                         <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                            <Info className="w-5 h-5 text-white" />
                         </div>
                         <div className="space-y-1">
                            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Medical Disclaimer</span>
                            <p className="text-xs font-medium leading-relaxed italic opacity-80">
                               {currentResponse.disclaimer}
                            </p>
                         </div>
                      </div>
                   </div>
                )}
                <div ref={chatEndRef} className="pb-32" />
             </div>
          )}
        </div>
      </div>

      {/* Input Bar */}
      <div className="p-4 lg:p-6 bg-white border-t border-slate-100 sticky bottom-0 z-30">
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-50 border-2 border-slate-100 rounded-[2.5rem] p-2 flex items-center gap-2 focus-within:border-primary-500/20 focus-within:bg-white focus-within:shadow-2xl focus-within:shadow-primary-100 transition-all">
             <input
               type="text"
               value={inputText}
               onChange={(e) => setInputText(e.target.value)}
               onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
               placeholder="Ask anything about your recovery..."
               className="flex-1 bg-transparent border-none px-6 py-4 text-slate-700 font-bold placeholder:text-slate-400 outline-none ring-0 focus:ring-0"
             />
             <button
               onClick={handleSendMessage}
               disabled={!inputText.trim() || isTyping}
               className={`w-14 h-14 rounded-full flex items-center justify-center transition-all active:scale-95 ${
                 !inputText.trim() || isTyping ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-primary-600 text-white shadow-lg shadow-primary-100 hover:bg-primary-700 hover:-translate-y-0.5'
               }`}
             >
               <Send className="w-6 h-6 ml-0.5" />
             </button>
          </div>
          <div className="mt-3 text-center">
             <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Press ENTER to send your question</p>
          </div>
        </div>
      </div>
    </div>
  );
}
