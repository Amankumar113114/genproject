import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Download, FileText, TrendingUp, ShieldCheck, Clock, AlertCircle, Globe } from 'lucide-react';
import { cn } from '../lib/utils';

const volumeData = [
  { name: 'Oct 01', volume: 400, factCheck: 240 },
  { name: 'Oct 08', volume: 600, factCheck: 480 },
  { name: 'Oct 15', volume: 900, factCheck: 750 },
  { name: 'Oct 22', volume: 700, factCheck: 600 },
  { name: 'Oct 29', volume: 950, factCheck: 850 },
];

const languageData = [
  { name: 'Hindi', value: 42, color: '#3650a0' },
  { name: 'Tamil', value: 28, color: '#495c95' },
  { name: 'Bengali', value: 18, color: '#943700' },
  { name: 'English', value: 12, color: '#5069bb' },
];

export default function Analytics() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-10">
        <div className="space-y-1">
          <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">Global Intelligence</p>
          <h2 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface">Analytics Dashboard</h2>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 rounded-full border border-outline-variant/30 text-on-surface-variant font-semibold text-sm hover:bg-surface-container-high transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button className="px-6 py-2.5 rounded-full signature-gradient text-white font-semibold text-sm shadow-lg hover:opacity-90 transition-opacity flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Download PDF Report
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard 
          label="Detection Accuracy"
          value="96.4%"
          trend="+0.8%"
          desc="Verified against cross-referenced neural verification nodes."
          color="primary"
        />
        <KPICard 
          label="Verification Latency"
          value="14.2s"
          trend="Global Avg"
          desc="Reduced by 2.4s following pipeline optimization update."
          color="secondary"
        />
        <KPICard 
          label="False Positive Rate"
          value="1.22%"
          trend="Within Limit"
          desc="Monitoring risk-weighted outliers in regional dialects."
          color="tertiary"
        />
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Main Chart */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-low rounded-2xl p-8 ambient-shadow">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-xl font-bold text-on-surface font-headline">Volume vs. Response Efficiency</h3>
              <p className="text-sm text-on-surface-variant">Comparative analysis of misinformation surges vs verification throughput.</p>
            </div>
            <div className="flex items-center gap-4 bg-surface-container-high px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-primary"></div> Volume</span>
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-tertiary"></div> Fact-Check</span>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={volumeData}>
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3650a0" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3650a0" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e6e8ea" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 600 }} />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="volume" stroke="#3650a0" fillOpacity={1} fill="url(#colorVolume)" strokeWidth={3} />
                <Area type="monotone" dataKey="factCheck" stroke="#943700" fill="transparent" strokeWidth={3} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trending */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-2xl p-6 ambient-shadow">
          <h3 className="text-xs font-black text-on-surface-variant mb-6 uppercase tracking-[0.2em]">Trending Misinformation</h3>
          <div className="space-y-4">
            <TrendItem title="Election Tampering Claims" impact="High" status="Verified False" count="2.4k/hr" />
            <TrendItem title="Health Mandate Deepfakes" impact="Medium" status="Pending" count="1.8k/hr" />
            <TrendItem title="Regional Currency Hoax" impact="Low" status="Resolved" count="940/hr" />
            <TrendItem title="Infrastructure Failure AI Photos" impact="High" status="Critical Alert" count="3.1k/hr" />
          </div>
          <button className="w-full mt-8 py-3 text-xs font-black uppercase tracking-widest text-primary border-2 border-primary/10 rounded-xl hover:bg-primary/5 transition-colors">
            View All Trends
          </button>
        </div>
      </div>

      {/* Language Distribution */}
      <div className="bg-surface-container-low rounded-2xl p-8 ambient-shadow">
        <h3 className="text-xl font-bold text-on-surface font-headline mb-8">Language Distribution & Regional Intensity</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            {languageData.map(lang => (
              <div key={lang.name} className="space-y-2">
                <div className="flex justify-between text-xs font-black uppercase tracking-wider">
                  <span>{lang.name}</span>
                  <span>{lang.value}%</span>
                </div>
                <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                  <div className="h-full transition-all duration-1000" style={{ width: `${lang.value}%`, backgroundColor: lang.color }}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="md:col-span-3 h-64 rounded-2xl bg-surface-container-high relative overflow-hidden group">
            <div className="absolute inset-0 flex items-center justify-center">
              <Globe className="w-32 h-32 text-primary/10" />
              <div className="absolute top-1/4 left-1/4 w-12 h-12 bg-error/20 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
            </div>
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-4 rounded-xl border border-outline-variant/20 shadow-sm">
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-2">Threat Density</p>
              <div className="w-32 h-2 bg-gradient-to-r from-primary via-secondary to-tertiary rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KPICard({ label, value, trend, desc, color }: any) {
  const colors = {
    primary: "from-primary to-primary-container",
    secondary: "from-secondary to-secondary-container",
    tertiary: "from-tertiary to-error"
  };

  return (
    <div className="relative overflow-hidden bg-surface-container-lowest rounded-2xl p-6 flex flex-col justify-between h-44 ambient-shadow">
      <div className={cn("absolute left-0 top-0 h-full w-1 bg-gradient-to-b", colors[color as keyof typeof colors])}></div>
      <div>
        <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-2">{label}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-black font-headline text-on-surface">{value}</span>
          <span className="text-xs font-bold text-primary">{trend}</span>
        </div>
      </div>
      <p className="text-[10px] text-on-surface-variant/70 leading-relaxed italic font-medium">{desc}</p>
    </div>
  );
}

function TrendItem({ title, impact, status, count }: any) {
  return (
    <div className="flex justify-between items-center group cursor-pointer p-3 -m-3 rounded-xl hover:bg-surface-container-low transition-colors">
      <div className="space-y-1">
        <p className="text-sm font-bold text-on-surface">{title}</p>
        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{impact} Impact • {status}</p>
      </div>
      <span className="text-[10px] font-black text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-widest">{count}</span>
    </div>
  );
}
