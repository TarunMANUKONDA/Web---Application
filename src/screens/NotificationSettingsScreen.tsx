import { Screen } from '../types';
import { useAppSettings } from '../context/AppSettingsContext';
import { 
  ChevronLeft, 
  Bell, 
  Mail, 
  ShieldAlert, 
  Info,
  Clock,
  Sparkles
} from 'lucide-react';

interface NotificationSettingsScreenProps {
    onNavigate: (screen: Screen) => void;
}

export function NotificationSettingsScreen({ onNavigate }: NotificationSettingsScreenProps) {
    const { settings, updateNotificationSetting } = useAppSettings();

    const notificationOptions = [
        {
            key: 'push' as const,
            title: 'Critical & Infection Alerts',
            description: 'Instant alerts when your wound shows infection or critical signs',
            icon: <ShieldAlert className="w-5 h-5 text-red-500" />,
            color: 'bg-red-50'
        },
        {
            key: 'email' as const,
            title: 'Email Notifications',
            description: 'Receive analysis summaries and care advice by email',
            icon: <Mail className="w-5 h-5 text-indigo-500" />,
            color: 'bg-indigo-50'
        },
        {
            key: 'dailyTips' as const,
            title: 'Daily Care Tips',
            description: 'Daily wound care reminder at 9 AM — new tip each day',
            icon: <Sparkles className="w-5 h-5 text-success-500" />,
            color: 'bg-success-50'
        },
        {
            key: 'progressReminders' as const,
            title: 'Scan Reminders',
            description: 'Reminders to upload a new scan when overdue',
            icon: <Clock className="w-5 h-5 text-amber-500" />,
            color: 'bg-amber-50'
        },
    ];

    return (
        <div className="max-w-4xl mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => onNavigate('profile')}
                    className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary-600 transition-all active:scale-95"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 font-display">Clinical Alerts</h1>
                    <p className="text-slate-500 text-sm font-medium">Manage your notification ecosystem</p>
                </div>
            </div>

            {/* Notification Settings */}
            <div className="pro-card bg-white p-6 lg:p-10 space-y-2">
                {notificationOptions.map((option, index) => (
                    <div
                        key={option.key}
                        className={`flex items-center justify-between py-6 ${index !== notificationOptions.length - 1 ? 'border-b border-slate-50' : ''}`}
                    >
                        <div className="flex items-center gap-5">
                            <div className={`w-12 h-12 ${option.color} rounded-2xl flex items-center justify-center shrink-0`}>
                                {option.icon}
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-bold text-slate-800 tracking-tight">{option.title}</h3>
                                <p className="text-xs text-slate-400 font-medium leading-relaxed max-w-md">{option.description}</p>
                            </div>
                        </div>

                        {/* Toggle Switch */}
                        <button
                            onClick={() => updateNotificationSetting(option.key, !settings.notifications[option.key])}
                            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 outline-none focus:ring-4 focus:ring-primary-100 ${
                              settings.notifications[option.key] ? 'bg-primary-600' : 'bg-slate-200'
                            }`}
                        >
                            <span
                                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${
                                  settings.notifications[option.key] ? 'translate-x-6' : 'translate-x-1'
                                }`}
                            />
                        </button>
                    </div>
                ))}
            </div>

            {/* Info Section */}
            <div className="bg-primary-50 rounded-[2.5rem] p-8 lg:p-10 border border-primary-100 relative overflow-hidden group">
                <div className="relative z-10 flex gap-6">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary-600 shadow-sm shrink-0">
                        <Info className="w-7 h-7" />
                    </div>
                    <div className="space-y-2">
                        <h4 className="text-lg font-black text-primary-900 tracking-tight">Notification Protocol</h4>
                        <p className="text-sm text-primary-700 font-medium leading-relaxed max-w-2xl">
                          Enabling clinical alerts ensures you never miss a critical scan window. Our AI monitoring system runs in the background to provide real-time safety updates and healing optimization tips directly to your device.
                        </p>
                    </div>
                </div>
                <Bell className="absolute -bottom-10 -right-10 w-40 h-40 opacity-5 text-primary-900 group-hover:rotate-12 transition-transform duration-700" />
            </div>

            <div className="flex items-center justify-center gap-3 pt-4">
               <ShieldAlert className="w-4 h-4 text-slate-300" />
               <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Global Medical Notification Standard Compliant</p>
            </div>
        </div>
    );
}
