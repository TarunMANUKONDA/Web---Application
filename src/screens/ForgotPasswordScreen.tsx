import { useState } from 'react';
import { Screen } from '../types';
import { useAppSettings } from '../context/AppSettingsContext';
import { 
  ChevronLeft, 
  Mail, 
  ShieldCheck, 
  Lock, 
  Eye, 
  EyeOff, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  HeartPulse,
  Key
} from 'lucide-react';

const API_HOST = import.meta.env.VITE_API_HOST || 'http://180.235.121.253:8108';
const BASE_URL = API_HOST.startsWith('http') ? API_HOST : `https://${API_HOST}`;

interface ForgotPasswordScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function ForgotPasswordScreen({ onNavigate }: ForgotPasswordScreenProps) {
  const { t } = useAppSettings();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [step, setStep] = useState<'email' | 'code' | 'password'>('email');
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email) { setError(t('enterEmailError')); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError(t('invalidEmailError')); return; }

    setIsLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/forgot-password?email=${encodeURIComponent(email)}`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) { setError(data.detail || t('sendResetCodeError')); return; }
      setStep('code');
    } catch (err) {
      setError(t('networkError'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0];
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    if (value && index < 5) document.getElementById(`code-${index + 1}`)?.focus();
  };

  const handleCodeKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) document.getElementById(`code-${index - 1}`)?.focus();
  };

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const fullCode = code.join('');
    if (fullCode.length !== 6) { setError(t('enterCompleteCodeError')); return; }

    setIsLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/verify-reset-otp?email=${encodeURIComponent(email)}&otp_code=${encodeURIComponent(fullCode)}`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) { setError(data.detail || t('invalidCodeError')); return; }
      setStep('password');
    } catch (err) {
      setError(t('networkError'));
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (newPassword.length < 8) { setError(t('passwordMinLengthError')); return; }
    if (newPassword !== confirmPassword) { setError(t('passwordsDoNotMatchError')); return; }

    setIsLoading(true);
    const fullCode = code.join('');
    try {
      const res = await fetch(`${BASE_URL}/api/reset-password?email=${encodeURIComponent(email)}&otp_code=${encodeURIComponent(fullCode)}&new_password=${encodeURIComponent(newPassword)}`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) { setError(data.detail || t('resetPasswordError')); return; }
      setIsSuccess(true);
    } catch (err) {
      setError(t('networkError'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    setCode(['', '', '', '', '', '']);
    setError('');
    try { await fetch(`${BASE_URL}/api/forgot-password?email=${encodeURIComponent(email)}`, { method: 'POST' }); } catch (err) {}
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-medical-bg flex items-center justify-center p-6 animate-in fade-in duration-700">
        <div className="pro-card bg-white p-12 lg:p-16 max-w-md w-full text-center space-y-8 shadow-3xl border-2 border-slate-50">
          <div className="w-24 h-24 bg-success-50 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl shadow-success-500/10 border-4 border-white">
            <CheckCircle2 className="w-12 h-12 text-success-600" />
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">{t('passwordResetSuccess')}</h1>
            <p className="text-slate-500 font-medium leading-relaxed">{t('passwordResetSuccessDesc')}</p>
          </div>
          <button
            onClick={() => onNavigate('login')}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white h-20 rounded-[2rem] font-black text-sm uppercase tracking-[0.3em] shadow-2xl shadow-primary-200 transition-all active:scale-95"
          >
            {t('signInNow')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-medical-bg flex items-center justify-center p-6 lg:p-12">
      <div className="max-w-xl w-full space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Progress Header */}
        <div className="space-y-8">
           <div className="flex items-center gap-5">
              <button
                onClick={() => step === 'email' ? onNavigate('login') : setStep(step === 'password' ? 'code' : 'email')}
                className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
              <div>
                <h1 className="text-3xl font-black text-slate-800 font-display tracking-tight">
                  {step === 'email' && t('forgotPasswordTitle')}
                  {step === 'code' && t('verificationCodeTitle')}
                  {step === 'password' && t('newPasswordTitle')}
                </h1>
                <p className="text-slate-500 font-medium text-sm">Security & Access Governance</p>
              </div>
           </div>

           <div className="p-2 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border-2 border-slate-50">
             <div className="flex items-center gap-1">
                {[
                  { key: 'email', label: t('email') },
                  { key: 'code', label: t('verify') },
                  { key: 'password', label: t('reset') }
                ].map((s, i) => (
                  <div key={s.key} className="flex-1 flex flex-col items-center gap-2">
                     <div className={`h-2 rounded-full w-full transition-all duration-500 ${
                       (step === 'email' && i === 0) || 
                       (step === 'code' && i <= 1) || 
                       (step === 'password' && i <= 2) 
                       ? 'bg-primary-600' : 'bg-slate-100'
                     }`} />
                     <span className={`text-[9px] font-black uppercase tracking-widest ${
                       (step === 'email' && i === 0) || 
                       (step === 'code' && i === 1) || 
                       (step === 'password' && i === 2) 
                       ? 'text-primary-600' : 'text-slate-300'
                     }`}>
                       {s.label}
                     </span>
                  </div>
                ))}
             </div>
           </div>
        </div>

        <div className="pro-card bg-white p-10 lg:p-14 space-y-10 border-2 border-slate-50 shadow-3xl relative overflow-hidden">
           {/* Visual Context */}
           <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto border-4 border-white shadow-xl">
                 {step === 'email' && <Mail className="w-8 h-8 text-primary-600" />}
                 {step === 'code' && <ShieldCheck className="w-8 h-8 text-success-600" />}
                 {step === 'password' && <Key className="w-8 h-8 text-indigo-600" />}
              </div>
              <p className="text-slate-500 font-medium text-sm leading-relaxed max-w-sm mx-auto">
                 {step === 'email' && t('enterEmailDesc')}
                 {step === 'code' && t('verificationCodeDesc')}
                 {step === 'password' && t('newPasswordDesc')}
              </p>
           </div>

           {/* Forms */}
           {step === 'email' && (
             <form onSubmit={handleEmailSubmit} className="space-y-6">
                <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('email')}</label>
                   <div className="relative group">
                      <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary-500 transition-colors" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('emailPlaceholder')}
                        className="w-full h-16 pl-16 pr-6 bg-slate-50 border-2 border-slate-50 rounded-3xl focus:bg-white focus:border-primary-500 focus:outline-none transition-all font-bold text-slate-800"
                      />
                   </div>
                </div>
                {error && <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-center gap-3 text-red-600 text-xs font-black uppercase tracking-tight"><AlertCircle className="w-4 h-4" />{error}</div>}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-20 bg-primary-600 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.3em] shadow-2xl shadow-primary-200 flex items-center justify-center gap-3 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50"
                >
                  {isLoading ? <Zap className="w-5 h-5 animate-pulse" /> : t('sendVerificationCode')}
                  {!isLoading && <ArrowRight className="w-5 h-5" />}
                </button>
             </form>
           )}

           {step === 'code' && (
             <form onSubmit={handleCodeSubmit} className="space-y-10">
                <div className="space-y-6">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block text-center">{t('enterVerificationCode')}</label>
                   <div className="flex gap-3 justify-center">
                     {code.map((digit, index) => (
                       <input
                         key={index}
                         id={`code-${index}`}
                         type="text"
                         inputMode="numeric"
                         maxLength={1}
                         value={digit}
                         onChange={(e) => handleCodeChange(index, e.target.value)}
                         onKeyDown={(e) => handleCodeKeyDown(index, e)}
                         className="w-14 h-16 text-center text-2xl font-black bg-slate-50 border-2 border-slate-50 rounded-2xl focus:bg-white focus:border-success-500 focus:outline-none transition-all text-slate-800 shadow-inner"
                       />
                     ))}
                   </div>
                </div>
                {error && <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-center gap-3 text-red-600 text-xs font-black uppercase tracking-tight"><AlertCircle className="w-4 h-4" />{error}</div>}
                <div className="space-y-6">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-20 bg-success-600 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.3em] shadow-2xl shadow-success-200 flex items-center justify-center gap-3 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50"
                  >
                    {isLoading ? <Zap className="w-5 h-5 animate-pulse" /> : t('verifyCode')}
                  </button>
                  <p className="text-center text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                    {t('didntReceiveCode')}{' '}
                    <button type="button" onClick={handleResendCode} className="text-primary-600">{t('resendCode')}</button>
                  </p>
                </div>
             </form>
           )}

           {step === 'password' && (
             <form onSubmit={handlePasswordSubmit} className="space-y-6">
                <div className="space-y-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('newPasswordTitle')}</label>
                      <div className="relative group">
                         <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary-500 transition-colors" />
                         <input
                           type={showPassword ? 'text' : 'password'}
                           value={newPassword}
                           onChange={(e) => setNewPassword(e.target.value)}
                           className="w-full h-16 pl-16 pr-16 bg-slate-50 border-2 border-slate-50 rounded-3xl focus:bg-white focus:border-primary-500 focus:outline-none transition-all font-bold text-slate-800"
                         />
                         <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-600 transition-colors">
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                         </button>
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{t('confirmPassword')}</label>
                      <div className="relative group">
                         <ShieldCheck className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                         <input
                           type={showPassword ? 'text' : 'password'}
                           value={confirmPassword}
                           onChange={(e) => setConfirmPassword(e.target.value)}
                           className="w-full h-16 pl-16 pr-6 bg-slate-50 border-2 border-slate-50 rounded-3xl focus:bg-white focus:border-indigo-500 focus:outline-none transition-all font-bold text-slate-800"
                         />
                      </div>
                   </div>
                </div>
                {error && <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-center gap-3 text-red-600 text-xs font-black uppercase tracking-tight"><AlertCircle className="w-4 h-4" />{error}</div>}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-20 bg-indigo-600 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.3em] shadow-2xl shadow-indigo-200 flex items-center justify-center gap-3 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-50"
                >
                  {isLoading ? <Zap className="w-5 h-5 animate-pulse" /> : t('resetPassword')}
                </button>
             </form>
           )}

           <Sparkles className="absolute -bottom-10 -right-10 w-48 h-48 text-primary-500 opacity-[0.03] pointer-events-none" />
        </div>

        {/* Footer Support */}
        <div className="flex flex-col items-center gap-4 pt-10 opacity-30">
           <HeartPulse className="w-5 h-5 text-slate-400" />
           <p className="text-[10px] font-black text-slate-800 text-center uppercase tracking-[0.5em]">Identity Security Management • ISO 27001</p>
        </div>
      </div>
    </div>
  );
}
