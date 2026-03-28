import React from 'react';
import { 
  Home, 
  History, 
  MessageSquare, 
  BookOpen, 
  User, 
  PlusCircle, 
  HelpCircle,
  Menu,
  X,
  Bell,
  Sprout,
  Activity
} from 'lucide-react';
import { Screen } from '../types';
import { useAppSettings } from '../context/AppSettingsContext';
import { useAuth } from '../context/AuthContext';

interface MainLayoutProps {
  children: React.ReactNode;
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ 
  children, 
  currentScreen, 
  onNavigate 
}) => {
  const { t } = useAppSettings();
  const { user } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  // Define navigation items based on existing screens
  const navItems = [
    { id: 'home' as Screen, label: 'Home', icon: Home },
    { id: 'history' as Screen, label: t('woundHistory'), icon: History },
    { id: 'chat' as Screen, label: t('aiAssistant'), icon: MessageSquare },
    { id: 'wound-types' as Screen, label: t('woundTypes'), icon: BookOpen },
    { id: 'daily-tips' as Screen, label: t('dailyCareTips'), icon: Bell },
    { id: 'profile' as Screen, label: t('personalInfo'), icon: User },
    { id: 'faqs' as Screen, label: t('faqs'), icon: HelpCircle },
  ];

  const activeItem = navItems.find(item => item.id === currentScreen) || navItems[0];

  return (
    <div className="flex h-screen bg-medical-bg overflow-hidden font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-80 h-full glass-panel border-r-0 relative z-20">
        <div className="p-10 flex flex-col h-full">
          <div className="flex items-center gap-4 group cursor-pointer mb-14" onClick={() => onNavigate('home')}>
            <div className="w-14 h-14 bg-vibrant-primary rounded-[1.25rem] flex items-center justify-center shadow-pro-lg group-hover:scale-110 transition-all duration-500 overflow-hidden relative">
              <Sprout className="w-8 h-8 text-white relative z-10" />
              <div className="absolute inset-0 bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tighter uppercase font-display leading-tight">AI-Surgical <div className="text-primary-600">Wound Care</div></h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-emerald animate-pulse" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t('woundCareToolShort')}</p>
              </div>
            </div>
          </div>

          <nav className="space-y-3 flex-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-4 px-6 py-4 rounded-[1.25rem] transition-all duration-300 relative group overflow-hidden ${
                    isActive 
                      ? 'bg-vibrant-primary text-white shadow-pro-lg translate-x-1' 
                      : 'text-slate-500 hover:bg-white hover:text-primary-600 hover:translate-x-1'
                  }`}
                >
                  <Icon className={`w-5 h-5 transition-transform duration-500 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                  <span className={`text-sm font-black tracking-tight ${isActive ? 'opacity-100' : 'opacity-80'}`}>
                    {item.label}
                  </span>
                  
                  {isActive && (
                    <div className="absolute right-3 w-1.5 h-1.5 bg-white rounded-full shadow-glow-primary" />
                  )}
                  
                  {!isActive && (
                    <div className="absolute inset-0 bg-primary-50 opacity-0 group-hover:opacity-100 -z-10 transition-opacity" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-8 border-t border-slate-100">
            <div className="bg-primary-900/5 backdrop-blur-md rounded-[2.5rem] p-6 border border-primary-500/5 relative overflow-hidden group">
              <div className="relative z-10 space-y-4">
                 <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent-emerald shrink-0" />
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">System Operational</p>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-vibrant-primary flex items-center justify-center text-white font-black text-xs shadow-lg overflow-hidden">
                      {user?.profileImage ? (
                        <img src={user.profileImage} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        user?.name?.[0] || 'U'
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-black text-slate-800 truncate leading-none uppercase tracking-tight">{user?.name || 'User'}</p>
                      <p className="text-[10px] font-bold text-slate-400 truncate mt-1">{user?.email || t('personalInfoShort')}</p>
                    </div>
                 </div>
              </div>
              <Activity className="absolute -bottom-6 -right-6 w-24 h-24 text-primary-500 opacity-[0.03] pointer-events-none group-hover:rotate-12 transition-transform duration-1000" />
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)}>
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm" />
          <aside className="fixed inset-y-0 left-0 flex flex-col w-72 max-w-[85%] bg-white shadow-2xl animate-in slide-in-from-left duration-300">
            <div className="flex items-center justify-between h-16 px-6 border-b border-medical-border">
              <div className="flex items-center gap-2">
                 <PlusCircle className="w-6 h-6 text-primary-600" />
                 <span className="text-lg font-black font-display uppercase tracking-tight">AI-Surgical <span className="text-primary-600">Wound Care</span></span>
              </div>
              <button onClick={() => setIsSidebarOpen(false)} className="p-2 -mr-2 text-slate-400 hover:text-slate-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center px-4 py-3 text-base font-medium rounded-xl ${
                    currentScreen === item.id
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <item.icon className={`mr-4 h-6 w-6 ${currentScreen === item.id ? 'text-primary-600' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="p-6 border-t border-medical-border">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-lg shadow-md overflow-hidden">
                    {user?.profileImage ? (
                      <img src={user.profileImage} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      user?.name?.[0] || 'U'
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">{user?.name || 'User'}</p>
                    <p className="text-sm text-slate-500">{user?.email}</p>
                  </div>
               </div>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top Navigation / Mobile Header */}
        <header className="flex-shrink-0 h-16 bg-white border-b border-medical-border flex items-center justify-between px-4 lg:px-8 shadow-sm z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-lg lg:text-xl font-semibold text-slate-800 font-display">
              {activeItem?.label}
            </h1>
          </div>
          
          <div className="flex items-center gap-2 lg:gap-4">
             {/* Global Scan Button - Desktop Shortcut */}
             <button 
                onClick={() => onNavigate('upload' as Screen)}
                className="hidden lg:flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-xl shadow-md transition-all active:scale-95"
             >
                <PlusCircle className="w-4 h-4" />
                <span>New Scan</span>
             </button>
             
             <div className="h-8 w-[1px] bg-medical-border mx-1 hidden lg:block"></div>
             
             <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
             </button>
             
             <button 
               onClick={() => onNavigate('profile')}
               className="w-9 h-9 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden transition-transform hover:scale-105 active:scale-95"
             >
                {user?.profileImage ? (
                  <img src={user.profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary-100 text-primary-600 text-xs font-bold">
                    {user?.name?.[0] || 'U'}
                  </div>
                )}
             </button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-y-auto relative bg-medical-bg scroll-smooth">
          <div className="max-w-[1600px] mx-auto min-h-full">
            {children}
          </div>
        </main>

        {/* Mobile Bottom Navigation - High Fidelity */}
        <nav className="lg:hidden flex-shrink-0 bg-white/90 backdrop-blur-xl border-t border-medical-border px-4 py-2 pb-safe z-30">
          <div className="flex items-center justify-between max-w-lg mx-auto">
            {navItems.slice(0, 5).map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="flex flex-col items-center justify-center p-2 min-w-[64px] transition-all relative"
              >
                <div className={`p-1.5 rounded-xl transition-all duration-300 ${
                  currentScreen === item.id ? 'bg-primary-600 text-white scale-110 shadow-lg shadow-primary-200' : 'text-slate-400'
                }`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className={`text-[10px] mt-1 font-semibold transition-colors ${
                  currentScreen === item.id ? 'text-primary-600' : 'text-slate-400'
                }`}>
                  {item.label}
                </span>
                {currentScreen === item.id && (
                  <span className="absolute -top-2 w-1 h-1 bg-primary-600 rounded-full"></span>
                )}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
};
