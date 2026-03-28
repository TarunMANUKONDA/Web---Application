import { useEffect, useState } from 'react';
import { AppAlert, notificationService } from '../services/NotificationService';
import { 
  AlertTriangle, 
  Info, 
  Bell, 
  X, 
  Activity, 
  ShieldAlert,
  Sparkles
} from 'lucide-react';

const SEVERITY_CONFIG: Record<string, { bg: string; border: string; icon: any; color: string; badge: string }> = {
    critical: {
        bg: 'bg-red-50/95',
        border: 'border-red-100',
        icon: ShieldAlert,
        color: 'text-red-600',
        badge: 'bg-red-600'
    },
    infection: {
        bg: 'bg-amber-50/95',
        border: 'border-amber-100',
        icon: Activity,
        color: 'text-amber-600',
        badge: 'bg-amber-600'
    },
    warning: {
        bg: 'bg-amber-50/95',
        border: 'border-amber-100',
        icon: AlertTriangle,
        color: 'text-amber-600',
        badge: 'bg-amber-600'
    },
    reminder: {
        bg: 'bg-primary-50/95',
        border: 'border-primary-100',
        icon: Bell,
        color: 'text-primary-600',
        badge: 'bg-primary-600'
    },
    info: {
        bg: 'bg-slate-50/95',
        border: 'border-slate-100',
        icon: Info,
        color: 'text-slate-600',
        badge: 'bg-slate-900'
    },
};

export function AlertBanner() {
    const [alerts, setAlerts] = useState<AppAlert[]>([]);

    useEffect(() => {
        return notificationService.subscribe(setAlerts);
    }, []);

    if (alerts.length === 0) return null;

    const visible = alerts.slice(0, 3);

    return (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[10000] w-full max-w-xl flex flex-col gap-3 px-6 pointer-events-none animate-in fade-in slide-in-from-top-4 duration-500">
            {visible.map((alert) => {
                const config = SEVERITY_CONFIG[alert.severity] ?? SEVERITY_CONFIG.info;
                const Icon = config.icon;
                
                return (
                    <div
                        key={alert.id}
                        className={`
                          ${config.bg} ${config.border} backdrop-blur-xl
                          border-2 rounded-[2rem] shadow-3xl p-4 lg:p-6
                          pointer-events-auto relative overflow-hidden group
                          animate-in slide-in-from-top-2 duration-300
                        `}
                    >
                        <div className="flex items-start gap-5 relative z-10">
                            {/* Status Icon */}
                            <div className={`w-12 h-12 rounded-2xl ${config.badge} flex items-center justify-center text-white shadow-lg shrink-0`}>
                                <Icon className="w-6 h-6" />
                            </div>

                            {/* Content Breakdown */}
                            <div className="flex-1 min-w-0 space-y-1">
                                <div className="flex items-center gap-3">
                                   <p className={`font-black text-xs uppercase tracking-widest ${config.color}`}>
                                       {alert.severity === 'critical' ? 'Urgent Protocol' : 'Clinical Advisory'}
                                   </p>
                                   <div className="h-1 w-1 rounded-full bg-slate-300" />
                                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">v4.2 AI Verified</span>
                                </div>
                                <h3 className="font-black text-slate-800 text-sm tracking-tight leading-tight">
                                    {alert.title}
                                </h3>
                                <p className="text-xs font-medium text-slate-500 leading-relaxed">
                                    {alert.message}
                                </p>
                            </div>

                            {/* Action: Dismiss */}
                            <button
                                onClick={() => notificationService.dismiss(alert.id)}
                                className="w-10 h-10 bg-white/50 backdrop-blur-md rounded-xl flex items-center justify-center text-slate-400 hover:bg-white hover:text-slate-900 transition-all active:scale-95 group/btn border border-white"
                            >
                                <X className="w-5 h-5 group-hover/btn:rotate-90 transition-transform" />
                            </button>
                        </div>
                        
                        {/* Decorative Detail */}
                        <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                           <Sparkles className="w-24 h-24" />
                        </div>
                    </div>
                );
            })}

            {/* Pagination Metadata */}
            {alerts.length > 3 && (
                <div className="flex justify-center pointer-events-auto">
                    <div className="bg-slate-900/90 backdrop-blur-lg px-4 py-2 rounded-full border border-white/10 shadow-2xl flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse" />
                        <span className="text-[9px] font-black text-white uppercase tracking-[0.2em]">
                           {alerts.length - 3} Additional clinical alerts queued
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
}
