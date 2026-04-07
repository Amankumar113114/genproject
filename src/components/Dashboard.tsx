import React from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  Zap, 
  CheckCircle2, 
  ArrowUpRight,
  Twitter,
  Facebook,
  MessageSquare
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { cn } from '../lib/utils';

const trendData = [
  { time: '08:00', value: 30 },
  { time: '10:00', value: 45 },
  { time: '12:00', value: 25 },
  { time: '14:00', value: 60 },
  { time: '16:00', value: 85 },
  { time: '18:00', value: 70 },
  { time: 'Current', value: 95 },
];

const sourceData = [
  { name: 'Twitter', value: 45, color: '#3650a0' },
  { name: 'Facebook', value: 25, color: '#5069bb' },
  { name: 'WhatsApp', value: 15, color: '#495c95' },
  { name: 'News', value: 15, color: '#c3c6d7' },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="mb-10">
        <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 font-headline">Nerve Center</h2>
        <p className="text-on-surface-variant font-medium">Real-time status of the Intelligent Fact-Check Layer</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface-container-lowest p-6 rounded-2xl border-l-4 border-primary ambient-shadow">
          <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Total Processed</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-black font-headline tracking-tighter">1,240,582</span>
            <span className="text-xs text-primary font-bold mb-1 flex items-center"><ArrowUpRight className="w-3 h-3" /> +4.2%</span>
          </div>
          <div className="mt-4 h-1 w-full bg-surface-container-high rounded-full overflow-hidden">
            <div className="h-full bg-primary" style={{ width: '75%' }}></div>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl border-l-4 border-tertiary ambient-shadow">
          <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Misinformation Rate</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-black font-headline tracking-tighter">8.4%</span>
            <span className="text-xs text-error font-bold mb-1 flex items-center">↑ 0.3%</span>
          </div>
          <div className="mt-4 h-1 w-full bg-surface-container-high rounded-full overflow-hidden">
            <div className="h-full bg-tertiary" style={{ width: '28%' }}></div>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl border-l-4 border-primary-container ambient-shadow">
          <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Processing Speed</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-black font-headline tracking-tighter">12.5k</span>
            <span className="text-xs text-on-surface-variant mb-1">items/min</span>
          </div>
          <div className="mt-4 h-1 w-full bg-surface-container-high rounded-full overflow-hidden">
            <div className="h-full bg-primary-container" style={{ width: '89%' }}></div>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl border-l-4 border-error ambient-shadow">
          <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Active Alerts</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-black font-headline tracking-tighter text-error">14</span>
            <AlertTriangle className="w-6 h-6 text-error mb-1 ml-auto" />
          </div>
          <p className="text-[10px] text-on-surface-variant mt-4 font-semibold uppercase tracking-wider">6 immediate reviews required</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Live Feed Preview */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-headline">Live Intelligence Feed</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-surface-container-high rounded-full text-[10px] font-bold uppercase tracking-wider">Real-time</span>
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-bold uppercase tracking-wider animate-pulse">Updating</span>
            </div>
          </div>

          <div className="space-y-3">
            <FeedItem 
              id="X9284-A"
              title="Social Media Post #X9284-A"
              content="Reported miracle cure for viral outbreak spreading rapidly across encrypted messaging platforms in North Mumbai."
              status="flagged"
              time="2 mins ago"
              source="Twitter"
              icon={<Twitter className="w-4 h-4" />}
            />
            <FeedItem 
              id="CB-102"
              title="News Release: Central Bank"
              content="Official statement regarding interest rate adjustments for the upcoming quarter. Matches source records."
              status="verified"
              time="5 mins ago"
              source="PTI News"
              icon={<Zap className="w-4 h-4" />}
            />
            <FeedItem 
              id="FB-0021"
              title="Facebook Thread #FB-0021"
              content="Cluster of 12 similar posts regarding regional policy changes. NLP processing in progress."
              status="pending"
              time="8 mins ago"
              source="Facebook"
              icon={<Facebook className="w-4 h-4" />}
            />
          </div>
        </div>

        {/* High-Risk Alerts Panel */}
        <div className="bg-surface-container-low rounded-2xl p-6 ambient-shadow flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold font-headline">High-Risk Alerts</h3>
            <span className="w-6 h-6 rounded-full bg-error flex items-center justify-center text-[10px] text-white font-bold">14</span>
          </div>
          
          <div className="space-y-4 flex-1">
            <AlertCard 
              severity="high"
              title="Electoral disinformation spike detected in West Bengal."
              desc="Mass sharing of manipulated voting site addresses detected across 400+ groups."
              time="Active Now"
            />
            <AlertCard 
              severity="medium"
              title="Stock market volatility rumor originating from bot-farm."
              desc="Suspected coordinated attack targeting energy sector entities."
              time="15m ago"
            />
          </div>

          <div className="mt-6 pt-6 border-t border-outline-variant/20">
            <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-primary" />
                <p className="text-[10px] font-bold text-primary uppercase tracking-wider">AI Insight</p>
              </div>
              <p className="text-xs text-primary leading-relaxed font-medium">Predicting a 15% increase in misinformation related to regional holidays over the next 48 hours.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-surface-container-lowest p-6 rounded-2xl ambient-shadow">
          <h4 className="text-sm font-bold mb-6 font-headline uppercase tracking-widest text-on-surface-variant">Misinformation Trends</h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e6e8ea" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 600, fill: '#434655' }} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: 'none', boxShadow: '0 8px 32px rgba(0,0,0,0.05)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3650a0" 
                  strokeWidth={4} 
                  dot={{ r: 4, fill: '#3650a0', strokeWidth: 0 }} 
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl ambient-shadow">
          <h4 className="text-sm font-bold mb-6 font-headline uppercase tracking-widest text-on-surface-variant">Source Distribution</h4>
          <div className="h-64 w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-black font-headline">84k</span>
              <span className="text-[8px] font-bold uppercase tracking-tighter text-on-surface-variant">Total Items</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {sourceData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-[10px] font-bold text-on-surface-variant">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FeedItem({ id, title, content, status, time, source, icon }: any) {
  const statusStyles = {
    flagged: "bg-error/10 text-error border-error/20",
    verified: "bg-primary/10 text-primary border-primary/20",
    pending: "bg-surface-container-high text-on-surface-variant border-outline-variant/20"
  };

  return (
    <div className={cn(
      "bg-surface-container-lowest p-4 rounded-xl flex gap-4 items-start border-l-4 transition-all hover:bg-surface-container-low group",
      status === 'flagged' ? "border-error" : status === 'verified' ? "border-primary" : "border-outline-variant"
    )}>
      <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 text-on-surface-variant">
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <p className="text-sm font-bold">{title}</p>
          <span className={cn("text-[10px] px-2 py-0.5 rounded font-black uppercase tracking-widest", statusStyles[status as keyof typeof statusStyles])}>
            {status}
          </span>
        </div>
        <p className="text-xs text-on-surface-variant mt-1 leading-relaxed line-clamp-2">{content}</p>
        <div className="mt-2 flex items-center gap-3 text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">
          <span className="flex items-center gap-1">🕒 {time}</span>
          <span className="flex items-center gap-1">🌐 {source}</span>
        </div>
      </div>
    </div>
  );
}

function AlertCard({ severity, title, desc, time }: any) {
  const color = severity === 'high' ? 'error' : 'tertiary';
  
  return (
    <div className={cn("bg-surface-container-lowest p-4 rounded-xl ambient-shadow border-t-2", `border-${color}`)}>
      <div className="flex justify-between mb-2">
        <span className={cn("text-[10px] font-black tracking-widest uppercase", `text-${color}`)}>{severity} Priority</span>
        <span className="text-[10px] text-on-surface-variant font-bold">{time}</span>
      </div>
      <p className="text-sm font-bold leading-snug">{title}</p>
      <p className="text-xs text-on-surface-variant mt-2 mb-4 line-clamp-2">{desc}</p>
      <button className="signature-gradient w-full py-2.5 rounded-full text-white text-[10px] font-black uppercase tracking-widest hover:opacity-90 transition-opacity">
        Review Dashboard
      </button>
    </div>
  );
}
