import { useState, useRef, useEffect } from 'react';
import { Screen } from '../types';
import { useAuth } from '../context/AuthContext';
import { useAppSettings } from '../context/AppSettingsContext';
import { 
  ChevronLeft, 
  ShieldCheck, 
  Zap, 
  Clock, 
  RefreshCcw, 
  AlertCircle,
  Sparkles,
  HeartPulse,
  Info,
  } from 'lucide-react';

interface OTPVerificationScreenProps {
    email: string;
    initialMessage?: string;
    onNavigate: (screen: Screen) => void;
    onVerified: () => void;
}

export function OTPVerificationScreen({ email, initialMessage, onNavigate, onVerified }: OTPVerificationScreenProps) {
    const { verifyOTP, resendOTP } = useAuth();
    const { t } = useAppSettings();
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timer, setTimer] = useState(60);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleChange = (index: number, value: string) => {
        if (value.length > 1) value = value[value.length - 1];
        if (!/^\d*$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        if (value && index < 5) inputRefs.current[index + 1]?.focus();
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) inputRefs.current[index - 1]?.focus();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const otpString = otp.join('');
        if (otpString.length < 6) { setError(t('verifyOTP')); return; }
        setIsLoading(true);
        setError('');
        const result = await verifyOTP(email, otpString);
        if (result.success) onVerified(); else setError(result.error || 'Verification failed');
        setIsLoading(false);
    };

    const handleResend = async () => {
        if (timer > 0 || isResending) return;
        setIsResending(true);
        const result = await resendOTP(email);
        if (result.success) { setTimer(60); setError(''); } else setError(result.error || 'Failed to resend code');
        setIsResending(false);
    };

    return (
        <div className="min-h-screen bg-medical-bg flex flex-col items-center justify-center p-6 lg:p-12">
            <div className="max-w-xl w-full space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Header Profile */}
                <div className="flex items-center gap-5">
                    <button
                        onClick={() => onNavigate('signup')}
                        className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95"
                    >
                        <ChevronLeft className="w-7 h-7" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-black text-slate-800 font-display tracking-tight">{t('verifyEmail')}</h1>
                        <p className="text-slate-500 font-medium text-sm">Security Verification Protocol</p>
                    </div>
                </div>

                <div className="pro-card bg-white p-10 lg:p-14 space-y-10 border-2 border-slate-50 shadow-3xl relative overflow-hidden text-center">
                    {/* Visual Focus */}
                    <div className="space-y-4">
                       <div className="w-20 h-20 bg-primary-50 rounded-[2rem] flex items-center justify-center mx-auto border-4 border-white shadow-xl">
                          <ShieldCheck className="w-10 h-10 text-primary-600" />
                       </div>
                       <div className="max-w-xs mx-auto space-y-2">
                          <p className="text-slate-500 font-medium text-sm leading-relaxed">
                            {initialMessage || (
                              <>
                                {t('verificationCodeSent')} <span className="text-slate-800 font-black">{email}</span>
                              </>
                            )}
                          </p>
                       </div>
                    </div>

                    {/* Verification Logic */}
                    <form onSubmit={handleSubmit} className="space-y-10">
                        <div className="space-y-6">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">{t('enterVerificationCode')}</label>
                           <div className="flex gap-3 justify-center">
                             {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) => { inputRefs.current[index] = el; }}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    className="w-14 h-18 text-center text-2xl font-black bg-slate-50 border-2 border-slate-50 rounded-2xl focus:bg-white focus:border-primary-500 focus:outline-none transition-all text-slate-800 shadow-inner"
                                />
                             ))}
                           </div>
                        </div>

                        {error && (
                            <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-center gap-3 text-red-600 text-xs font-black uppercase tracking-tight animate-in shake">
                                <AlertCircle className="w-4 h-4" />
                                {error}
                            </div>
                        )}

                        <div className="space-y-6">
                           <button
                             type="submit"
                             disabled={isLoading || otp.join('').length < 6}
                             className="w-full h-20 bg-primary-600 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.3em] shadow-2xl shadow-primary-200 flex items-center justify-center gap-4 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50"
                           >
                             {isLoading ? <Zap className="w-5 h-5 animate-pulse" /> : t('verifyOTP')}
                           </button>

                           {/* Resend Logic Hub */}
                           <div className="flex flex-col items-center gap-4">
                              <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">{t('didntReceiveCode')}</p>
                              {timer > 0 ? (
                                <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full border border-slate-100">
                                   <Clock className="w-3 h-3 text-slate-400" />
                                   <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{t('resendIn', { s: timer })}</span>
                                </div>
                              ) : (
                                <button
                                    onClick={handleResend}
                                    disabled={isResending}
                                    className="flex items-center gap-2 text-primary-600 font-black text-[10px] uppercase tracking-widest hover:text-primary-700 transition-colors disabled:opacity-50"
                                >
                                    {isResending ? <RefreshCcw className="w-3 h-3 animate-spin" /> : <RefreshCcw className="w-3 h-3" />}
                                    {isResending ? t('resending') : t('resendCode')}
                                </button>
                              )}
                           </div>
                        </div>
                    </form>
                    
                    <Sparkles className="absolute -bottom-10 -right-10 w-48 h-48 text-primary-500 opacity-[0.03] pointer-events-none" />
                </div>

                {/* Safety Advisory Banner */}
                <div className="pro-card bg-indigo-50 p-6 flex items-start gap-4 border-2 border-indigo-100">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm shrink-0">
                       <Info className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] font-bold text-indigo-700 leading-relaxed uppercase tracking-tight">
                        {t('securityNote')}
                    </p>
                </div>

                {/* Institutional Footer */}
                <div className="flex flex-col items-center gap-6 pt-6 opacity-30">
                   <div className="flex items-center gap-3">
                      <div className="h-px w-8 bg-slate-400" />
                      <p className="text-[10px] font-black text-slate-800 uppercase tracking-[0.4em]">SurgiAI Access Control</p>
                      <div className="h-px w-8 bg-slate-400" />
                   </div>
                   <HeartPulse className="w-4 h-4 text-slate-400" />
                </div>
            </div>
            
            {/* Ambient Background Elements */}
            <div className="fixed -bottom-64 -right-64 w-full h-[500px] bg-primary-500 opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />
            <div className="fixed -top-64 -left-64 w-full h-[500px] bg-indigo-500 opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />
        </div>
    );
}
