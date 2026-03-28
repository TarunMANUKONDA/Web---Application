import { useRef, useState } from 'react';
import { Screen } from '../types';
import { useAnalysis } from '../context/AnalysisContext';
import { backendAPI } from '../services/BackendAPIService';
import { useAppSettings } from '../context/AppSettingsContext';
import {
   Camera,
   Image as ImageIcon,
   ChevronLeft,
   Info,
   CheckCircle,
   AlertCircle,
   Search,
   Scan,
   ShieldCheck,
   ChevronRight,
   RefreshCw,
   Home,
   Microscope
} from 'lucide-react';

interface UploadScreenProps {
   onNavigate: (screen: Screen) => void;
   onImageUpload: (imageUrl: string) => void;
   uploadedImage: string | null;
}

interface ValidationResult {
   isValid: boolean;
   isBlur: boolean;
   hasWound: boolean;
   isHealed?: boolean;
   blurScore?: number;
   woundConfidence?: number;
   message: string;
}

export function UploadScreen({ onNavigate, onImageUpload, uploadedImage }: UploadScreenProps) {
   const { t } = useAppSettings();
   const fileInputRef = useRef<HTMLInputElement>(null);
   const { setCurrentImage, analyzeImage, isAnalyzing, currentCase } = useAnalysis();
   const [previewAnalysis, setPreviewAnalysis] = useState<{
      detectedFeatures: string[];
      confidence: number;
   } | null>(null);
   const [isValidating, setIsValidating] = useState(false);
   const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

   const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
         const reader = new FileReader();
         reader.onloadend = async () => {
            const imageData = reader.result as string;
            onImageUpload(imageData);
            setCurrentImage(imageData);
            setPreviewAnalysis(null);
            setValidationResult(null);

            setIsValidating(true);
            try {
               const validation = await backendAPI.validateImage(imageData);
               setValidationResult({
                  isValid: validation.is_valid,
                  isBlur: validation.is_blur,
                  hasWound: validation.has_wound,
                  isHealed: validation.is_healed,
                  blurScore: validation.blur_score,
                  woundConfidence: validation.wound_confidence,
                  message: validation.message
               });

               if (validation.is_valid && !validation.is_healed) {
                  try {
                     const analysis = await analyzeImage(imageData, currentCase?.id);
                     setPreviewAnalysis({
                        detectedFeatures: analysis.detectedFeatures.slice(0, 3),
                        confidence: analysis.confidence,
                     });
                  } catch (error: any) {
                     console.error('Preview analysis failed:', error);
                     if (error.message && (error.message.includes("No active wound detected") || error.message.includes("non-wound image"))) {
                        setValidationResult({
                           isValid: false,
                           isBlur: false,
                           hasWound: false,
                           message: error.message
                        });
                     }
                  }
               }
            } catch (error) {
               console.error('Validation failed:', error);
               setValidationResult({
                  isValid: false,
                  isBlur: false,
                  hasWound: false,
                  message: '✗ Validation service unavailable. Please try again later.'
               });
            } finally {
               setIsValidating(false);
            }
         };
         reader.readAsDataURL(file);
      }
   };

   const handleCameraClick = () => {
      if (fileInputRef.current) {
         fileInputRef.current.setAttribute('capture', 'environment');
         fileInputRef.current.click();
      }
   };

   const handleGalleryClick = () => {
      if (fileInputRef.current) {
         fileInputRef.current.removeAttribute('capture');
         fileInputRef.current.click();
      }
   };

   const handleClearImage = () => {
      onImageUpload('');
      setCurrentImage(null);
      setPreviewAnalysis(null);
      setValidationResult(null);
   };

   return (
      <div className="max-w-7xl mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
         {/* Header */}
         <div className="flex items-center gap-6">
            <button
               onClick={() => onNavigate('home')}
               className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 hover:shadow-xl hover:border-primary-100 transition-all active:scale-95 group"
            >
               <ChevronLeft className="w-7 h-7 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
               <div className="inline-flex px-3 py-1 bg-primary-50 rounded-lg border border-primary-100 mb-2">
                  <span className="text-[10px] font-black text-primary-600 uppercase tracking-widest leading-none">Capture Protocol v2.5</span>
               </div>
               <h1 className="text-3xl font-black text-slate-800 font-display tracking-tight leading-none">{t('uploadWoundImage')}</h1>
               <p className="text-slate-500 text-sm font-medium mt-1">{currentCase?.name ? `Clinical Case: ${currentCase.name}` : t('photoInstruction')}</p>
            </div>
         </div>

         <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />

         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
            {/* Left Side: Preview and Instructions */}        <div className="lg:col-span-12 xl:col-span-8 flex flex-col gap-8">
               <div className="pro-card p-10 bg-white flex-1 flex flex-col min-h-[450px] border border-slate-100/50 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-8 relative z-10">
                     <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-primary-500 shadow-[0_0_8px_rgba(79,70,229,0.5)]" />
                        {t('imagePreview')}
                     </h3>
                     {uploadedImage && (
                        <button
                           onClick={handleClearImage}
                           className="px-4 py-2 bg-slate-50 text-slate-500 rounded-xl hover:bg-red-50 hover:text-red-500 transition-all font-black text-[10px] uppercase tracking-widest border border-slate-100/50"
                        >
                           Reset Capture
                        </button>
                     )}
                  </div>

                  <div className="relative flex-1 rounded-[3rem] overflow-hidden bg-slate-50/50 border-2 border-dashed border-slate-200/50 group flex items-center justify-center shadow-inner">
                     {uploadedImage ? (
                        <div className="relative w-full h-full flex items-center justify-center p-4">
                           <img src={uploadedImage} alt="Wound" className="max-w-full max-h-[550px] object-contain rounded-3xl shadow-2xl" />



                           {/* Overlays */}
                           {(isValidating || isAnalyzing) && (
                              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center">
                                 <div className="flex flex-col items-center gap-6 text-white text-center">
                                    <div className="relative">
                                       <div className="w-24 h-24 border-[6px] border-white/10 border-t-white rounded-full animate-spin"></div>
                                       <Search className="absolute inset-0 m-auto w-8 h-8 text-white animate-pulse" />
                                    </div>
                                    <div className="space-y-1">
                                       <p className="font-black text-2xl tracking-tight font-display">{isValidating ? t('validatingImage') : t('analyzingImage')}</p>
                                       <p className="text-white/60 text-xs font-bold uppercase tracking-[0.2em]">Clinical Neural Network active</p>
                                    </div>
                                 </div>
                              </div>
                           )}

                           {/* Error State */}
                           {validationResult && !isValidating && !validationResult.isValid && (
                              <div className="absolute inset-0 bg-red-950/80 backdrop-blur-md flex items-center justify-center p-8 text-center">
                                 <div className="bg-white rounded-[3rem] p-10 max-w-sm shadow-2xl animate-in zoom-in-95 border border-red-100">
                                    <div className="w-20 h-20 bg-red-50 text-red-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-100/50">
                                       <AlertCircle className="w-10 h-10" />
                                    </div>
                                    <h4 className="text-2xl font-black text-slate-800 mb-2 font-display">{t('validationFailed')}</h4>
                                    <p className="text-slate-500 mb-8 text-sm font-medium leading-relaxed">{validationResult.message}</p>
                                    <button
                                       onClick={handleClearImage}
                                       className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-red-100 uppercase tracking-widest text-xs"
                                    >
                                       {t('retakePhoto')}
                                    </button>
                                 </div>
                              </div>
                           )}

                           {/* Success / Healed State */}
                           {validationResult && !isValidating && validationResult.isValid && validationResult.isHealed && (
                              <div className="absolute inset-0 bg-success-950/80 backdrop-blur-md flex items-center justify-center p-8 text-center">
                                 <div className="bg-white rounded-[3rem] p-10 max-w-sm shadow-2xl animate-in zoom-in-95 border border-success-100">
                                    <div className="w-20 h-20 bg-success-50 text-success-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-success-100/50">
                                       <CheckCircle className="w-10 h-10" />
                                    </div>
                                    <h4 className="text-2xl font-black text-slate-800 mb-2 font-display uppercase tracking-tight">Regeneration Complete</h4>
                                    <p className="text-slate-500 mb-8 text-sm font-medium leading-relaxed">{validationResult.message}</p>
                                    <div className="space-y-3">
                                       <button onClick={handleClearImage} className="w-full bg-slate-50 text-slate-500 font-black py-4 rounded-2xl hover:bg-slate-100 transition-all uppercase tracking-widest text-[10px] border border-slate-100">
                                          {t('uploadDifferent')}
                                       </button>
                                       <button onClick={() => onNavigate('home')} className="w-full bg-success-600 text-white font-black py-5 rounded-2xl hover:bg-success-700 shadow-xl shadow-success-200 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs">
                                          <Home className="w-5 h-5" /> {t('backToHome')}
                                       </button>
                                    </div>
                                 </div>
                              </div>
                           )}
                        </div>
                     ) : (
                        <div className="flex flex-col items-center gap-6 text-slate-300 group-hover:text-primary-400 transition-all duration-700">
                           <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center group-hover:bg-primary-50 transition-colors shadow-sm group-hover:scale-110 group-hover:rotate-3 duration-500 border border-slate-100">
                              <ImageIcon className="w-10 h-10" />
                           </div>
                           <div className="text-center space-y-1">
                              <p className="font-black text-2xl text-slate-400 font-display tracking-tight leading-none">{t('noImageSelected')}</p>
                              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Clinical capture required</p>
                           </div>
                           <div className="absolute bottom-10 inset-x-10 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div className="w-1/3 h-full bg-slate-200 animate-shimmer" />
                           </div>
                        </div>
                     )}
                  </div>
                  <Scan className="absolute -top-10 -right-10 w-40 h-40 opacity-[0.03] text-primary-900 pointer-events-none" />
               </div>


               <div className="pro-card p-10 bg-slate-900 text-white flex items-start gap-8 relative overflow-hidden group">
                  <div className="w-16 h-16 bg-white/10 text-white rounded-[1.5rem] flex items-center justify-center flex-shrink-0 backdrop-blur-md border border-white/10 group-hover:bg-primary-600 group-hover:border-primary-400 transition-all duration-500">
                     <Info className="w-8 h-8" />
                  </div>
                  <div className="space-y-4 relative z-10">
                     <div>
                        <h4 className="font-black text-white text-base tracking-tight font-display mb-1 uppercase tracking-[0.1em]">Clinical Documentation Protocol</h4>
                        <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">{t('photoInstruction')}</p>
                     </div>
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                        {[
                           { label: t('instructionFocus'), bg: 'bg-white/5 border-white/5' },
                           { label: t('instructionDistance'), bg: 'bg-white/5 border-white/5' },
                           { label: t('instructionLight'), bg: 'bg-white/5 border-white/5' },
                           { label: t('instructionClean'), bg: 'bg-white/5 border-white/5' }
                        ].map((item, idx) => (
                           <div key={idx} className={`px-4 py-3 rounded-2xl border ${item.bg} backdrop-blur-sm`}>
                              <p className="text-[10px] font-black text-white/70 uppercase tracking-widest text-center">{item.label}</p>
                           </div>
                        ))}
                     </div>
                  </div>
                  <ShieldCheck className="absolute top-1/2 -translate-y-1/2 -right-10 w-40 h-40 opacity-5 -rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
               </div>
            </div>

            {/* Right Side: Actions and Validation */}
            <div className="lg:col-span-12 xl:col-span-4 space-y-8">
               <div className="grid grid-cols-1 gap-6">
                  <button
                     onClick={handleCameraClick}
                     disabled={isAnalyzing || isValidating}
                     className="pro-card p-10 flex flex-col items-center gap-6 bg-vibrant-primary text-white transition-all group disabled:opacity-50 active:scale-95 shadow-2xl shadow-primary-200/40 relative overflow-hidden"
                  >
                     <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-[2rem] flex items-center justify-center group-hover:scale-110 transition-transform border border-white/20 shadow-xl relative z-10">
                        <Camera className="w-10 h-10" />
                     </div>
                     <div className="text-center relative z-10">
                        <p className="font-black text-2xl font-display tracking-tight leading-none mb-2">{t('camera')}</p>
                        <p className="text-[10px] text-white/60 font-black uppercase tracking-[0.2em]">{t('takePhotoNow')}</p>
                     </div>
                     <Scan className="absolute -bottom-10 -right-10 w-40 h-40 opacity-10 group-hover:rotate-12 transition-transform duration-700" />
                  </button>

                  <button
                     onClick={handleGalleryClick}
                     disabled={isAnalyzing || isValidating}
                     className="pro-card p-10 flex flex-col items-center gap-6 bg-white border border-slate-100/50 hover:shadow-2xl hover:shadow-slate-200/40 transition-all group disabled:opacity-50 active:scale-95"
                  >
                     <div className="w-20 h-20 bg-slate-50 text-slate-400 rounded-[2rem] flex items-center justify-center group-hover:text-primary-600 group-hover:bg-primary-50 transition-all border border-slate-100/50 group-hover:scale-110 duration-500 shadow-sm">
                        <ImageIcon className="w-10 h-10" />
                     </div>
                     <div className="text-center">
                        <p className="font-black text-2xl text-slate-800 font-display tracking-tight leading-none mb-2">{t('gallery')}</p>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">{t('chooseExisting')}</p>
                     </div>
                  </button>
               </div>
               {/* Results Preview Card */}
               {previewAnalysis && !isAnalyzing && validationResult?.isValid && (
                  <div className="pro-card p-10 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white space-y-8 overflow-hidden relative shadow-2xl">
                     <div className="relative z-10 flex items-center justify-between">
                        <div>
                           <h4 className="font-black uppercase text-[10px] tracking-[0.3em] text-primary-400 mb-1">Live Diagnostic Feed</h4>
                           <p className="text-white/40 text-[9px] font-black uppercase tracking-widest">Neural Analysis Active</p>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/10">
                           <span className="h-2 w-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
                           <span className="text-[9px] font-black tracking-widest uppercase">Live</span>
                        </div>
                     </div>

                     <div className="relative z-10 space-y-6">

                        <div className="space-y-4 pt-4 border-t border-white/5">
                           <p className="text-[10px] text-white/30 font-black uppercase tracking-widest">Detected Indicators</p>
                           <div className="flex flex-wrap gap-2">
                              {previewAnalysis.detectedFeatures.map((feature, idx) => (
                                 <span key={idx} className="px-4 py-2 bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10 text-white shadow-sm ring-1 ring-white/5">{feature}</span>
                              ))}
                           </div>
                        </div>
                     </div>

                     <Microscope className="absolute -bottom-16 -right-16 w-56 h-56 opacity-5 -rotate-12 group-hover:rotate-0 transition-transform duration-[2000ms]" />
                     <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-500/50 to-transparent animate-shimmer" />
                  </div>
               )}
               {/* Navigation Call to Action */}
               <div className="pro-card p-10 bg-white space-y-10 border border-slate-100/50">
                  <div className="space-y-4">
                     <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                        <ShieldCheck className={`w-4 h-4 ${validationResult?.isValid ? 'text-success-500' : 'text-slate-300'}`} />
                        Safety Protocol
                     </div>
                     <p className="text-sm font-bold text-slate-800 leading-relaxed font-display">
                        {isValidating ? 'Running encryption and quality validation protocols...' :
                           validationResult?.isValid ? 'Biometric quality and secure channel confirmed. Proceed to input.' :
                              'Awaiting high-resolution capture for automated clinical verification.'}
                     </p>
                  </div>

                  <button
                     onClick={() => uploadedImage && validationResult?.isValid && !validationResult?.isHealed && onNavigate('questions')}
                     disabled={!uploadedImage || isAnalyzing || isValidating || !validationResult?.isValid || validationResult?.isHealed}
                     className={`w-full py-6 px-10 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-4 overflow-hidden relative group active:scale-[0.98] ${uploadedImage && validationResult?.isValid && !validationResult?.isHealed && !isAnalyzing && !isValidating
                           ? 'bg-primary-600 text-white shadow-2xl shadow-primary-200 ring-4 ring-primary-50'
                           : 'bg-slate-50 text-slate-300 cursor-not-allowed border border-slate-100'
                        }`}
                  >
                     <span className="relative z-10">
                        {isValidating ? 'Validating...' :
                           validationResult?.isHealed ? 'Protocol Terminated' :
                              validationResult?.isValid ? 'Continue to Assessment' :
                                 'Awaiting Capture'}
                     </span>
                     {uploadedImage && validationResult?.isValid && !validationResult?.isHealed && !isAnalyzing && !isValidating && (
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                     )}
                     <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </button>
                  <div className="bg-amber-50/50 rounded-2xl p-6 flex gap-4 border border-amber-100/30">
                     <RefreshCw className="w-4 h-4 text-amber-500 mt-1 flex-shrink-0 animate-spin-slow" />
                     <p className="text-[10px] text-amber-700/80 leading-relaxed font-bold uppercase tracking-widest opacity-80">
                        {t('safetyNote')}
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
}
