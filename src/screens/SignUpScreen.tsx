import { useState } from 'react';
import { Screen } from '../types';
import { useAuth } from '../context/AuthContext';
import { useAppSettings } from '../context/AppSettingsContext';
import {
  User,
  Mail,
  Phone,
  Calendar,
  Users,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import logo1 from '../assets/sse_logo_1.png';
import logo2 from '../assets/sse_logo_2.png';

interface SignUpScreenProps {
  onNavigate: (screen: Screen) => void;
  onSignupSuccess?: (email: string, message?: string) => void;
}

export function SignUpScreen({ onNavigate, onSignupSuccess }: SignUpScreenProps) {
  const { signup } = useAuth();
  const { t } = useAppSettings();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const getPasswordRequirements = () => {
    return [
      { id: 'length', met: password.length >= 8, label: t('passReqLength') },
      { id: 'upperLower', met: /[a-z]/.test(password) && /[A-Z]/.test(password), label: t('passReqUpperLower') },
      { id: 'number', met: /[0-9]/.test(password), label: t('passReqNumber') },
      { id: 'special', met: /[^a-zA-Z0-9]/.test(password), label: t('passReqSpecial') },
    ];
  };

  const getPasswordStrength = () => {
    if (!password) return { strength: 0, label: '', color: 'bg-slate-200' };

    const reqs = getPasswordRequirements();
    const metCount = reqs.filter(r => r.met).length;
    const strength = (metCount / reqs.length) * 100;

    if (strength <= 25) return { strength, label: t('weak'), color: 'bg-red-500' };
    if (strength <= 50) return { strength, label: t('fair'), color: 'bg-orange-500' };
    if (strength <= 75) return { strength, label: t('good'), color: 'bg-yellow-500' };
    return { strength, label: t('strong'), color: 'bg-success-500' };
  };

  const passwordRequirements = getPasswordRequirements();
  const passwordStrength = getPasswordStrength();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name && !/^[a-zA-Z\s]+$/.test(name)) {
      setError(t('onlyAlphabetsError') || 'Only alphabets allow');
      return;
    }

    if (!name || !email || !password || !confirmPassword || !phone || !age || !gender) {
      setError(t('fillFieldsError'));
      return;
    }

    if (phone.length !== 10) {
      setError(t('phoneLengthError') || 'Phone number must be exactly 10 digits');
      return;
    }

    if (!/^[6789]/.test(phone)) {
      setError(t('invalidNumberError') || 'Invalid number! Must start with 6, 7, 8, or 9');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError(t('invalidEmailError'));
      return;
    }

    if (password.length < 8) {
      setError(t('passwordMinLengthError'));
      return;
    }

    if (password !== confirmPassword) {
      setError(t('passwordsDoNotMatchError'));
      return;
    }

    if (!agreeTerms) {
      setError(t('agreeTermsError'));
      return;
    }

    setIsLoading(true);
    const result = await signup(name, email, password, phone, parseInt(age), gender);
    setIsLoading(false);

    if (result.success) {
      onSignupSuccess?.(email, result.otp_sent ? undefined : result.message);
    } else {
      setError(result.error || result.message || t('signupFailedError'));
    }
  };

  return (
    <div className="min-h-screen bg-vibrant-primary flex items-center justify-center p-4 lg:p-8 relative overflow-hidden font-sans">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 -ml-32 -mt-32 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 -mr-32 -mb-32 w-80 h-80 bg-success-400/20 rounded-full blur-3xl animate-pulse delay-700"></div>

      {/* Top Branding (Desktop Only) */}
      <div className="absolute top-8 left-8 right-8 hidden lg:flex justify-between items-center z-10 font-display">
        <div className="flex items-center gap-3">
          <img src={logo1} alt="Logo 1" className="h-12 w-auto brightness-110" />
          <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>
          <span className="text-lg font-bold text-slate-800">SurgiAI <span className="text-primary-600">Pro</span></span>
        </div>
        <img src={logo2} alt="Logo 2" className="h-12 w-auto brightness-110" />
      </div>

      <div className="w-full max-w-[1000px] h-full max-h-[900px] bg-white/80 backdrop-blur-2xl rounded-[3rem] shadow-2xl shadow-slate-200/50 overflow-hidden border border-white/50 relative z-10 flex flex-col transition-all duration-500">

        {/* Scrollable Container */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8 lg:p-12">

          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-10">
              <button
                onClick={() => onNavigate('login')}
                className="w-12 h-12 bg-white rounded-2xl shadow-md flex items-center justify-center text-slate-400 hover:text-primary-600 hover:shadow-lg transition-all"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div className="text-right">
                <h1 className="text-2xl lg:text-3xl font-bold text-slate-800 font-display">{t('createAccount')}</h1>
                <p className="text-slate-500 font-medium">{t('joinSurgiAI')}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Info Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 px-1">
                  <div className="w-1 h-4 bg-primary-500 rounded-full"></div>
                  <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Personal Details</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">{t('fullName')}</label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                        <User className="w-5 h-5" />
                      </div>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('fullNamePlaceholder')}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all outline-none"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">{t('email')}</label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                        <Mail className="w-5 h-5" />
                      </div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('emailPlaceholder')}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all outline-none"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">{t('phone')}</label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                        <Phone className="w-5 h-5" />
                      </div>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '');
                          if (val.length <= 10) setPhone(val);
                        }}
                        maxLength={10}
                        placeholder={t('phonePlaceholder')}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Age */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">{t('age')}</label>
                      <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <input
                          type="number"
                          value={age}
                          onChange={(e) => setAge(e.target.value)}
                          placeholder="25"
                          className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all outline-none"
                        />
                      </div>
                    </div>
                    {/* Gender */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">{t('gender')}</label>
                      <div className="relative group">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors pointer-events-none">
                          <Users className="w-5 h-5" />
                        </div>
                        <select
                          value={gender}
                          onChange={(e) => setGender(e.target.value)}
                          className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all outline-none appearance-none"
                        >
                          <option value="">Select</option>
                          <option value="Male">{t('male')}</option>
                          <option value="Female">{t('female')}</option>
                          <option value="Other">{t('other')}</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 px-1">
                  <div className="w-1 h-4 bg-primary-500 rounded-full"></div>
                  <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Security</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Password */}
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-700 ml-1">{t('password')}</label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                        <Lock className="w-5 h-5" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-12 pr-12 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>

                    {/* Password Strength Meter */}
                    {password && (
                      <div className="pro-card p-4 space-y-3 bg-white/50 border-slate-100">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Strength</span>
                          <span className={`text-[10px] font-black uppercase ${passwordStrength.color.replace('bg-', 'text-')}`}>
                            {passwordStrength.label}
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${passwordStrength.color} transition-all duration-500 ease-out`}
                            style={{ width: `${passwordStrength.strength}%` }}
                          ></div>
                        </div>
                        <div className="grid grid-cols-1 gap-1.5">
                          {passwordRequirements.map((req) => (
                            <div key={req.id} className="flex items-center gap-2">
                              {req.met ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-success-500" />
                              ) : (
                                <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-200" />
                              )}
                              <span className={`text-xs font-semibold ${req.met ? 'text-slate-600' : 'text-slate-400'}`}>
                                {req.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-700 ml-1">{t('confirmPassword')}</label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className={`w-full pl-12 pr-4 py-4 bg-slate-50/50 border rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary-100 transition-all outline-none ${confirmPassword
                            ? (password === confirmPassword ? 'border-success-200 focus:border-success-500' : 'border-red-200 focus:border-red-500')
                            : 'border-slate-200 focus:border-primary-500'
                          }`}
                      />
                      {confirmPassword && password === confirmPassword && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-success-500">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Terms & Actions */}
              <div className="space-y-6 pt-4">
                <div className="flex items-start gap-3 px-1">
                  <button
                    type="button"
                    onClick={() => setAgreeTerms(!agreeTerms)}
                    className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 ${agreeTerms ? 'bg-primary-600 border-primary-600 shadow-lg shadow-primary-200' : 'border-slate-300 bg-white'
                      }`}
                  >
                    {agreeTerms && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </button>
                  <p className="text-sm font-medium text-slate-600 leading-relaxed">
                    {t('agreeTerms')} <span className="text-primary-600 cursor-pointer hover:underline">Terms of Service</span> and <span className="text-primary-600 cursor-pointer hover:underline">Privacy Policy</span>.
                  </p>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    <p className="text-sm font-bold text-red-600">{error}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-xl shadow-primary-100 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70 group"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>{t('processing')}...</span>
                      </>
                    ) : (
                      <>
                        <span>{t('signUp')}</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>

                  <p className="text-center md:text-left text-slate-500 font-medium ml-2">
                    {t('alreadyHaveAccount')}{' '}
                    <button
                      onClick={() => onNavigate('login')}
                      className="text-primary-600 font-bold hover:underline"
                    >
                      {t('signIn')}
                    </button>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Modal Footer Branding */}
        <div className="bg-slate-50 border-t border-slate-100 p-6 flex items-center justify-between px-12">
          <div className="flex items-center gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
            <img src={logo1} alt="Logo 1" className="h-8 w-auto" />
            <img src={logo2} alt="Logo 2" className="h-8 w-auto" />
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Powered by <span className="text-primary-600">SIMATS Engineering</span>
          </p>
        </div>
      </div>
    </div>
  );
}
