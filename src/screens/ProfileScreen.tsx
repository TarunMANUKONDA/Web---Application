import { useState, useEffect, useRef } from 'react';
import { Screen, User } from '../types';
import { useAuth } from '../context/AuthContext';
import { useAppSettings } from '../context/AppSettingsContext';
import {
  ChevronLeft,
  Camera,
  User as UserIcon,
  LogOut,
  Phone,
  Mail,
  Calendar,
  Activity,
  ShieldAlert,
  Lock,
  Bell,
  HelpCircle,
  Save,
  Edit3,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface ProfileScreenProps {
  onNavigate: (screen: Screen) => void;
  onLogout?: () => void;
  currentUser?: User | null;
}

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  bloodType: string;
  emergencyContact: string;
  emergencyPhone: string;
}

export function ProfileScreen({ onNavigate, onLogout, currentUser }: ProfileScreenProps) {
  const { updateProfile } = useAuth();
  const { profileImage, setProfileImage, t } = useAppSettings();
  const [isEditing, setIsEditing] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState<UserProfile>({
    name: currentUser?.name || 'John Doe',
    email: currentUser?.email || 'john.doe@email.com',
    phone: currentUser?.phone || '',
    dateOfBirth: currentUser?.dateOfBirth || '',
    bloodType: currentUser?.bloodType || 'Unknown',
    emergencyContact: currentUser?.emergencyContact || 'Not Set',
    emergencyPhone: currentUser?.emergencyPhone || ''
  });

  useEffect(() => {
    if (currentUser) {
      setProfile(prev => ({
        ...prev,
        name: currentUser.name || prev.name,
        email: currentUser.email || prev.email,
        phone: currentUser.phone || prev.phone,
        dateOfBirth: currentUser.dateOfBirth || prev.dateOfBirth,
        bloodType: currentUser.bloodType || prev.bloodType,
        emergencyContact: currentUser.emergencyContact || prev.emergencyContact,
        emergencyPhone: currentUser.emergencyPhone || prev.emergencyPhone,
      }));
    }
  }, [currentUser]);

  const [editedProfile, setEditedProfile] = useState<UserProfile>(profile);

  const handleSave = () => {
    if (editedProfile.name && !/^[a-zA-Z\s]+$/.test(editedProfile.name)) {
      alert(t('onlyAlphabetsError') || 'Only alphabets allow');
      return;
    }

    if (editedProfile.phone && editedProfile.phone.length !== 10) {
      alert(t('phoneLengthError') || 'Phone number must be exactly 10 digits');
      return;
    }
    if (editedProfile.phone && !/^[6789]/.test(editedProfile.phone)) {
      alert(t('invalidNumberError') || 'Invalid number! Must start with 6, 7, 8, or 9');
      return;
    }
    if (editedProfile.dateOfBirth > new Date().toISOString().split('T')[0]) {
      alert(t('futureDOBError') || 'Date of birth cannot be in the future');
      return;
    }
    setProfile(editedProfile);
    try {
      updateProfile({
        name: editedProfile.name,
        phone: editedProfile.phone,
        dateOfBirth: editedProfile.dateOfBirth,
        bloodType: editedProfile.bloodType,
        emergencyContact: editedProfile.emergencyContact,
        emergencyPhone: editedProfile.emergencyPhone,
        profileImage: profileImage,
      });
    } catch (e) {
      console.error('Failed to save user profile:', e);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setProfileImage(result);
        // Persist immediately to backend
        try {
          updateProfile({ profileImage: result });
        } catch (e) {
          console.error('Failed to sync profile image:', e);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not Set';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return dateString;

      return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      });
    } catch (e) {
      return dateString;
    }
  };



  return (
    <div className="max-w-4xl mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('home')}
            className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 font-display">User Profile</h1>
            <p className="text-slate-500 text-sm font-medium">Manage your medical identity</p>
          </div>
        </div>

        {!isEditing ? (
          <button
            onClick={() => { setEditedProfile(profile); setIsEditing(true); }}
            className="h-12 px-6 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold text-sm shadow-sm hover:shadow-md transition-all flex items-center gap-2 hover:border-primary-200 hover:text-primary-600"
          >
            <Edit3 className="w-4 h-4" />
            Edit Profile
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <button
              onClick={handleCancel}
              className="h-12 px-6 bg-slate-50 text-slate-400 rounded-2xl font-bold text-sm hover:bg-slate-100 transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="h-12 px-6 bg-success-600 text-white rounded-2xl font-bold text-sm shadow-xl shadow-success-100 hover:bg-success-700 hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Hero Section */}
      <div className="pro-card bg-white p-8 lg:p-12 relative overflow-hidden flex flex-col items-center text-center space-y-6">
        <div className="relative">
          <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl relative group">
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center">
                <span className="text-4xl text-white font-black">{(profile.name || 'U').charAt(0).toUpperCase()}</span>
              </div>
            )}
            {isEditing && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <Camera className="w-8 h-8 text-white" />
              </div>
            )}
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-success-500 rounded-2xl border-4 border-white flex items-center justify-center text-white shadow-lg">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="space-y-1">
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">{profile.name}</h2>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2">
            <Mail className="w-3.5 h-3.5" />
            {profile.email}
          </p>
        </div>

        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary-600 opacity-[0.02] rounded-full" />
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary-600 opacity-[0.02] rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Personal Details */}
        <div className="pro-card bg-white p-8 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-primary-600" />
            </div>
            <h3 className="font-black text-slate-800 uppercase tracking-widest text-sm">Personal Biographics</h3>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.name}
                    onChange={e => setEditedProfile({ ...editedProfile, name: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-primary-500/20 rounded-2xl font-bold text-slate-800 outline-none transition-all"
                  />
                ) : (
                  <div className="px-5 py-4 bg-slate-50/50 rounded-2xl font-bold text-slate-700 border border-slate-50">{profile.name}</div>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Mobile Connectivity</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editedProfile.phone}
                    onChange={e => setEditedProfile({ ...editedProfile, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                    placeholder="10-digit primary number"
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-primary-500/20 rounded-2xl font-bold text-slate-800 outline-none transition-all"
                  />
                ) : (
                  <div className="px-5 py-4 bg-slate-50/50 rounded-2xl font-bold text-slate-700 border border-slate-50 flex items-center gap-3">
                    <Phone className="w-4 h-4 text-slate-300" />
                    {profile.phone || 'Not Registered'}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Date of Birth</label>
                {isEditing ? (
                  <input
                    type="date"
                    max={new Date().toISOString().split('T')[0]}
                    value={editedProfile.dateOfBirth}
                    onChange={e => setEditedProfile({ ...editedProfile, dateOfBirth: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-primary-500/20 rounded-2xl font-bold text-slate-800 outline-none transition-all"
                  />
                ) : (
                  <div className="px-5 py-4 bg-slate-50/50 rounded-2xl font-bold text-slate-700 border border-slate-50 flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-slate-300" />
                    {formatDate(profile.dateOfBirth)}
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Blood Registry</label>
                {isEditing ? (
                  <select
                    value={editedProfile.bloodType}
                    onChange={e => setEditedProfile({ ...editedProfile, bloodType: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-primary-500/20 rounded-2xl font-bold text-slate-800 outline-none transition-all appearance-none cursor-pointer"
                  >
                    {['Unknown', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                ) : (
                  <div className="px-5 py-4 bg-slate-50/50 rounded-2xl font-bold text-slate-700 border border-slate-50 flex items-center gap-3">
                    <Activity className="w-4 h-4 text-slate-300" />
                    {profile.bloodType}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Emergency & Security */}
        <div className="space-y-8">
          <div className="pro-card bg-white p-8 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 text-orange-600" />
              </div>
              <h3 className="font-black text-slate-800 uppercase tracking-widest text-sm">Emergency Critical Contact</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Primary Guardian / Clinic</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.emergencyContact}
                    onChange={e => setEditedProfile({ ...editedProfile, emergencyContact: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-primary-500/20 rounded-2xl font-bold text-slate-800 outline-none transition-all"
                  />
                ) : (
                  <div className="px-5 py-4 bg-slate-50/50 rounded-2xl font-bold text-slate-700 border border-slate-50">{profile.emergencyContact}</div>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Emergency Direct Line</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editedProfile.emergencyPhone}
                    onChange={e => setEditedProfile({ ...editedProfile, emergencyPhone: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-transparent focus:bg-white focus:border-primary-500/20 rounded-2xl font-bold text-slate-800 outline-none transition-all"
                  />
                ) : (
                  <div className="px-5 py-4 bg-slate-50/50 rounded-2xl font-bold text-slate-700 border border-slate-50 flex items-center gap-3">
                    <Phone className="w-4 h-4 text-orange-400" />
                    {profile.emergencyPhone || 'Unconfigured'}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pro-card bg-slate-900 border-none p-8 relative overflow-hidden group">
            <div className="relative z-10 flex items-center gap-4 text-white">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-black text-white tracking-tight">Security Vault</h4>
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">End-to-End Encrypted Data</p>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white opacity-[0.03] rounded-full group-hover:scale-150 transition-transform duration-1000" />
          </div>
        </div>
      </div>

      {/* Interface Settings */}
      <div className="pro-card bg-white p-8 lg:p-12 space-y-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
            <Activity className="w-5 h-5 text-indigo-600" />
          </div>
          <h3 className="font-black text-slate-800 uppercase tracking-widest text-sm">Application Ecosystem</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-6">


            <div className="flex items-center justify-between group cursor-pointer" onClick={() => onNavigate('notification-settings')}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all ring-1 ring-slate-100 group-hover:ring-indigo-100">
                  <Bell className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Clinical Alerts</p>
                  <p className="text-xs text-slate-400 font-medium">Push, Email & Scheduling</p>
                </div>
              </div>
              <ChevronLeft className="w-5 h-5 text-slate-300 rotate-180" />
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between group cursor-pointer" onClick={() => onNavigate('help-support')}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary-50 group-hover:text-primary-600 transition-all ring-1 ring-slate-100 group-hover:ring-primary-100">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Help & Clinical Support</p>
                  <p className="text-xs text-slate-400 font-medium">FAQs, Guides & Live Chat</p>
                </div>
              </div>
              <ChevronLeft className="w-5 h-5 text-slate-300 rotate-180" />
            </div>

          </div>
        </div>
      </div>

      {/* Logout Action */}
      <div className="flex flex-col items-center gap-6 pt-8 pb-12">
        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="px-10 py-5 bg-red-50 text-red-600 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-red-600 hover:text-white hover:shadow-2xl hover:shadow-red-200 transition-all flex items-center gap-3 active:scale-95"
        >
          <LogOut className="w-5 h-5" />
          Terminate Session
        </button>
        <div className="flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest">
          <Zap className="w-4 h-4" />
          V1.0.4 • Stable Clinical Production
        </div>
      </div>

      {/* Logout Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[200] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="bg-white rounded-[3.5rem] w-full max-w-lg p-10 lg:p-14 shadow-2xl text-center space-y-8 border border-white/20 animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center mx-auto border border-red-100">
              <LogOut className="w-10 h-10 text-red-600" />
            </div>
            <div className="space-y-3">
              <h2 className="text-3xl font-black text-slate-800 tracking-tight">Confirm Sign Out?</h2>
              <p className="text-slate-500 font-medium leading-relaxed">
                Are you sure you want to end your current medical session? All locally cached progress is synchronized.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 py-5 bg-slate-50 text-slate-400 rounded-3xl font-bold hover:bg-slate-100 transition-all"
              >
                Stay Authenticated
              </button>
              <button
                onClick={onLogout}
                className="flex-1 py-5 bg-red-600 text-white rounded-3xl font-bold shadow-xl shadow-red-100 hover:bg-red-700 transition-all"
              >
                Yes, Terminate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
