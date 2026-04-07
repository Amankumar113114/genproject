import React from 'react';
import { Bell, ShieldAlert, Mail, MessageSquare, Webhook, Zap, ChevronRight, Search, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

const mockAlerts = [
  {
    id: "1",
    severity: "high",
    title: "Viral post claiming health miracle fruit cures terminal illness without surgery.",
    reason: "High semantic match to known medical hoax",
    confidence: 94,
    time: "2 mins ago"
  },
  {
    id: "2",
    severity: "medium",
    title: "Financial trend alert: AI-generated deepfake of CEO announcing massive dividend.",
    reason: "Anomaly detected in voice frequency patterns",
    confidence: 78,
    time: "15 mins ago"
  },
  {
    id: "3",
    severity: "low",
    title: "Historical inaccuracy found in viral infographic regarding the 1920s.",
    reason: "Date discrepancy with archival primary sources",
    confidence: 62,
    time: "1 hour ago"
  }
];

export default function Alerts() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 font-headline">Alerts Management</h2>
          <p className="text-on-surface-variant font-medium">Monitor and respond to high-priority misinformation flags.</p>
        </div>
        <button className="bg-primary text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity">
          <Zap className="w-5 h-5" />
          <span>Quick Action</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Settings */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-surface-container-low p-6 rounded-2xl space-y-6 ambient-shadow">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-lg font-headline">Global Notification Settings</h3>
            </div>
            
            <div className="space-y-4">
              <NotificationToggle 
                icon={<Mail className="w-4 h-4" />}
                label="Email Alerts"
                desc="Instant digest of high-severity flags"
                active={true}
              />
              <NotificationToggle 
                icon={<MessageSquare className="w-4 h-4" />}
                label="SMS Notifications"
                desc="Critical 24/7 emergency response"
                active={false}
              />
            </div>

            <div className="pt-4 border-t border-outline-variant/20">
              <button className="w-full py-3 bg-surface-container-high text-on-surface text-xs font-black uppercase tracking-widest rounded-xl hover:bg-surface-container-highest transition-colors">
                Configure Webhooks
              </button>
            </div>
          </div>

          <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-primary" />
              <p className="text-[10px] font-black text-primary uppercase tracking-widest">AI Curator Note</p>
            </div>
            <p className="text-sm text-secondary font-medium leading-relaxed">
              Currently monitoring 14,202 active sources. Anomaly detection sensitivity is set to 85% for medical categories.
            </p>
          </div>
        </div>

        {/* Alerts List */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-surface-container-low p-4 rounded-2xl flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant text-sm" />
              <select className="w-full bg-surface-container-lowest border-none rounded-xl pl-10 pr-4 py-2 text-sm font-bold focus:ring-2 focus:ring-primary/20 appearance-none">
                <option>Severity: All</option>
                <option>High Severity</option>
                <option>Medium Severity</option>
              </select>
            </div>
            <button className="p-2 bg-surface-container-lowest rounded-xl hover:bg-surface-container-high transition-colors">
              <RefreshCw className="w-5 h-5 text-on-surface-variant" />
            </button>
          </div>

          <div className="space-y-4">
            {mockAlerts.map((alert) => (
              <AlertItem key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function NotificationToggle({ icon, label, desc, active }: any) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-lowest border border-outline-variant/10">
      <div className="flex items-center gap-3">
        <div className="text-secondary">{icon}</div>
        <div>
          <p className="font-bold text-sm">{label}</p>
          <p className="text-[10px] text-on-surface-variant font-medium">{desc}</p>
        </div>
      </div>
      <div className={cn(
        "w-10 h-5 rounded-full relative cursor-pointer transition-colors",
        active ? "bg-primary" : "bg-outline-variant"
      )}>
        <div className={cn(
          "w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all",
          active ? "left-5.5" : "left-0.5"
        )}></div>
      </div>
    </div>
  );
}

function AlertItem({ alert }: any) {
  const severityColors = {
    high: "from-error to-error/60",
    medium: "from-orange-500 to-orange-400",
    low: "from-yellow-400 to-yellow-300"
  };

  return (
    <div className="bg-surface-container-lowest p-6 rounded-2xl relative overflow-hidden group shadow-sm transition-all hover:shadow-xl hover:shadow-on-surface/5">
      <div className={cn("absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b", severityColors[alert.severity as keyof typeof severityColors])}></div>
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-3">
            <span className={cn(
              "px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest rounded-full",
              alert.severity === 'high' ? "bg-error/10 text-error" : alert.severity === 'medium' ? "bg-orange-100 text-orange-600" : "bg-yellow-100 text-yellow-700"
            )}>
              {alert.severity} Severity
            </span>
            <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">
              {alert.time}
            </span>
          </div>
          <h4 className="font-bold text-lg font-headline text-on-surface leading-tight">{alert.title}</h4>
          <div className="bg-surface-container-high px-3 py-1.5 rounded-lg text-[10px] font-bold text-on-surface-variant flex items-center gap-2">
            <ShieldAlert className="w-3 h-3" />
            Reason: {alert.reason}
          </div>
          <div className="flex items-center gap-3">
            <div className="h-1.5 w-32 bg-surface-container-high rounded-full overflow-hidden">
              <div className={cn("h-full", alert.severity === 'high' ? "bg-error" : "bg-primary")} style={{ width: `${alert.confidence}%` }}></div>
            </div>
            <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Confidence: {alert.confidence}%</span>
          </div>
        </div>
        <div className="flex flex-row md:flex-col items-center justify-end gap-3 min-w-max">
          <button className="px-5 py-2 text-xs font-bold text-primary border-2 border-primary/20 rounded-full hover:bg-primary/5 transition-colors">
            Mark as Reviewed
          </button>
          <button className="px-8 py-2 text-xs font-bold bg-primary text-white rounded-full hover:opacity-90 shadow-lg shadow-primary/20 transition-all">
            Escalate
          </button>
        </div>
      </div>
    </div>
  );
}
