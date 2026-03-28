import { useState } from 'react';
import { Screen } from '../types';
import { useAuth } from '../context/AuthContext';
import { useAppSettings } from '../context/AppSettingsContext';
import { 
  Heart, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  ArrowRight,
  PlusCircle
} from 'lucide-react';
import logo1 from '../assets/sse_logo_1.png';
import logo2 from '../assets/sse_logo_2.png';

interface LoginScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function LoginScreen({ onNavigate }: LoginScreenProps) {
  const { login } = useAuth();
  const { t } = useAppSettings();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError(t('fillFieldsError'));
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError(t('invalidEmailError'));
      return;
    }

    setIsLoading(true);
    const result = await login(email, password);
    setIsLoading(false);

    if (result.success) {
      onNavigate('home');
    } else {
      setError(result.error || t('loginFailedError'));
    }
  };

  return (
    <div className="min-h-screen bg-vibrant-primary flex items-center justify-center p-4 lg:p-8 relative overflow-hidden font-sans">
      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-80 h-80 bg-indigo-400/20 rounded-full blur-3xl animate-pulse delay-700"></div>

      {/* Top Branding (Desktop Only) */}
      <div className="absolute top-8 left-8 right-8 hidden lg:flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
           <img src={logo1} alt="Logo 1" className="h-14 w-auto brightness-110" />
           <div className="h-10 w-[1px] bg-slate-200 mx-2"></div>
           <span className="text-xl font-black font-display text-slate-800 uppercase tracking-tighter">AI-Surgical <span className="text-primary-600">Wound Care</span></span>
        </div>
        <img src={logo2} alt="Logo 2" className="h-14 w-auto brightness-110" />
      </div>

      <div className="w-full max-w-[1100px] grid grid-cols-1 lg:grid-cols-2 bg-white/70 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl shadow-slate-200/50 overflow-hidden border border-white/50 relative z-10 transition-all duration-500 hover:shadow-primary-100/30">
        
        {/* Left Side: Illustration / Info (Desktop) */}
        <div className="hidden lg:flex flex-col justify-center p-12 bg-primary-600 text-white relative">
           <div className="relative z-10 space-y-8">
              <div className="bg-white/10 w-20 h-20 rounded-3xl flex items-center justify-center backdrop-blur-md shadow-inner border border-white/10">
                 <Heart className="w-10 h-10 text-white fill-white" />
              </div>
              <div className="space-y-4">
                 <h2 className="text-4xl font-bold font-display leading-tight">{t('welcomeBack')}</h2>
                 <p className="text-primary-100 text-lg leading-relaxed opacity-90">
                    Access your personalized wound care dashboard and track your healing journey with AI-powered precision.
                 </p>
              </div>
              <div className="pt-8 grid grid-cols-1">
                 <div className="space-y-1">
                    <p className="text-2xl font-bold">24/7</p>
                    <p className="text-sm text-primary-100/70 uppercase tracking-wider font-semibold">AI Support</p>
                 </div>
              </div>
           </div>
           
           {/* Abstract pattern */}
           <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
              <PlusCircle className="absolute -bottom-10 -right-10 w-64 h-64 rotate-12" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-[40px] border-white/20 rounded-full scale-150"></div>
           </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          {/* Mobile Header */}
          <div className="lg:hidden text-center mb-8">
            <div className="flex justify-center mb-4">
               <div className="bg-primary-600 w-16 h-16 rounded-[22px] flex items-center justify-center shadow-lg shadow-primary-200">
                  <Heart className="w-8 h-8 text-white fill-white" />
               </div>
            </div>
            <h1 className="text-2xl font-bold text-slate-800">{t('welcomeBack')}</h1>
            <p className="text-slate-500 mt-1">{t('signInToContinue')}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 max-w-sm mx-auto w-full">
            <div className="space-y-4">
              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">
                  {t('email')}
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('emailPlaceholder')}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all outline-none"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-sm font-bold text-slate-700">
                    {t('password')}
                  </label>
                  <button
                    type="button"
                    onClick={() => onNavigate('forgot-password')}
                    className="text-primary-600 text-xs font-bold hover:underline"
                  >
                    {t('forgotPassword')}
                  </button>
                </div>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t('passwordPlaceholder')}
                    className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-100 rounded-xl p-3 flex items-center gap-2 animate-in fade-in slide-in-from-top-1 duration-200">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                <p className="text-xs font-semibold text-red-600">{error}</p>
              </div>
            )}

            {/* Status Info */}
            <div className="flex items-center gap-2 text-[10px] text-slate-400 uppercase tracking-widest font-bold px-1">
               <ShieldCheck className="w-3 h-3 text-success-500" />
               {t('protectedEncryption')}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary-100 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 group"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>{t('processing')}...</span>
                </>
              ) : (
                <>
                  <span>{t('signIn')}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            {/* Sign Up Link */}
            <p className="text-center text-slate-500 text-sm pt-4">
              {t('dontHaveAccount')}{' '}
              <button
                onClick={() => onNavigate('signup')}
                className="text-primary-600 font-bold hover:underline"
              >
                {t('signUp')}
              </button>
            </p>
          </form>

          {/* Footer Branding */}
          <div className="mt-auto pt-12 space-y-4">
             <div className="flex flex-col items-center gap-2">
                <p className="text-[10px] text-slate-400 text-center max-w-xs leading-relaxed">
                   {t('bySigningIn')} <span className="text-primary-500 cursor-pointer">{t('termsConditions')}</span> {t('and')} <span className="text-primary-500 cursor-pointer">{t('privacyPolicy')}</span>
                </p>
                <div className="h-[1px] w-12 bg-slate-100"></div>
                <p className="text-[10px] text-slate-500 font-bold tracking-tight uppercase">
                   Powered by <span className="text-primary-600">SIMATS Engineering</span>
                </p>
             </div>
          </div>
        </div>
      </div>

      {/* Mobile Branding (Bottom) */}
      <div className="absolute bottom-6 left-0 right-0 lg:hidden flex flex-col items-center gap-4 px-6">
         <div className="flex items-center gap-4 brightness-90 opacity-60">
            <img src={logo1} alt="Logo 1" className="h-10 w-auto" />
            <img src={logo2} alt="Logo 2" className="h-10 w-auto" />
         </div>
      </div>
    </div>
  );
}
