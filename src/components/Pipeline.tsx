import React from 'react';
import { CloudDownload, Filter, Brain, Search as SearchIcon, ShieldCheck, Send, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Pipeline() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-4xl font-extrabold text-on-surface font-headline tracking-tight mb-2">Pipeline Optimization</h2>
          <p className="text-on-surface-variant max-w-xl font-medium">Real-time oversight of the AI claim verification lifecycle. Manage throughput and reduce latency.</p>
        </div>
        <div className="bg-surface-container-low px-6 py-4 rounded-2xl flex flex-col items-end ambient-shadow">
          <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">System Health</span>
          <span className="text-primary font-black text-xl font-headline">99.98% Active</span>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-12 gap-6 mb-8">
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-8 rounded-2xl ambient-shadow flex items-center justify-between border border-outline-variant/10">
          <div className="flex flex-col flex-1 max-w-md">
            <div className="flex justify-between mb-3">
              <label className="text-sm font-bold text-on-surface uppercase tracking-wider">Filtering Strength</label>
              <span className="text-sm text-primary font-black">72%</span>
            </div>
            <input type="range" className="w-full h-2 bg-surface-container rounded-full appearance-none cursor-pointer accent-primary" defaultValue={72} />
            <div className="flex justify-between mt-2 text-[10px] font-black text-on-surface-variant uppercase tracking-widest">
              <span>Aggressive</span>
              <span>Balanced</span>
              <span>Lax</span>
            </div>
          </div>
          <div className="h-12 w-px bg-outline-variant/20 mx-10"></div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-sm font-bold text-on-surface">Real-time Optimization</p>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">AI-driven scaling</p>
            </div>
            <button className="w-14 h-7 bg-primary rounded-full relative flex items-center px-1 transition-all">
              <div className="w-5 h-5 bg-white rounded-full ml-auto shadow-sm"></div>
            </button>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 signature-gradient text-white p-8 rounded-2xl ambient-shadow flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="w-5 h-5 text-white/70" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/80">Average Latency</span>
          </div>
          <div className="text-5xl font-black font-headline">142<span className="text-xl font-normal opacity-70 ml-1">ms</span></div>
        </div>
      </div>

      {/* Pipeline Flow */}
      <section className="bg-surface-container-low rounded-3xl p-12 relative overflow-hidden pipeline-track">
        <div className="relative z-10 flex flex-nowrap items-start justify-between gap-6 overflow-x-auto pb-10">
          <PipelineStage 
            icon={<CloudDownload className="w-5 h-5" />}
            title="Input"
            desc="Social/News APIs Ingestion"
            metrics={[{ label: 'Latency', value: '12ms' }, { label: 'Req/s', value: '1.2k' }]}
            active
          />
          <PipelineStage 
            icon={<Filter className="w-5 h-5" />}
            title="Preprocessing"
            desc="Noise & Duplicate Removal"
            metrics={[{ label: 'Latency', value: '8ms' }, { label: 'Dropped', value: '14%' }]}
          />
          <PipelineStage 
            icon={<Brain className="w-5 h-5" />}
            title="Extraction"
            desc="NLP/LLM Entity Mapping"
            metrics={[{ label: 'Latency', value: '45ms' }, { label: 'GPU Load', value: '62%' }]}
            active
          />
          <PipelineStage 
            icon={<SearchIcon className="w-5 h-5" />}
            title="Matching"
            desc="Vector Database Search"
            metrics={[{ label: 'Latency', value: '31ms' }, { label: 'Recall', value: '0.992' }]}
          />
          <PipelineStage 
            icon={<ShieldCheck className="w-5 h-5" />}
            title="Verification"
            desc="Engine Logic Validation"
            metrics={[{ label: 'Latency', value: '38ms' }, { label: 'Confidence', value: '94.8%' }]}
          />
          <PipelineStage 
            icon={<Send className="w-5 h-5" />}
            title="Output"
            desc="Alerts & Dashboard Push"
            metrics={[{ label: 'Latency', value: '8ms' }, { label: 'Up-time', value: '100%' }]}
          />
        </div>
        
        {/* Progress Line */}
        <div className="absolute bottom-10 left-12 right-12 h-1.5 bg-surface-container-high rounded-full overflow-hidden">
          <div className="h-full bg-primary w-1/3 shadow-[0_0_12px_rgba(54,80,160,0.5)] animate-pulse"></div>
        </div>
      </section>

      {/* Resource Usage */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-surface-container-lowest p-8 rounded-2xl ambient-shadow border border-outline-variant/10">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-8">Current Resource Usage</h3>
          <div className="space-y-8">
            <ResourceBar label="NLP Engine (V100 Cluster)" value={84} color="tertiary" />
            <ResourceBar label="Vector Store (Pinecone Enterprise)" value={42} color="primary" />
            <ResourceBar label="Buffer Pipeline (Redis)" value={19} color="secondary" />
          </div>
        </div>

        <div className="bg-surface-container-low p-8 rounded-2xl flex flex-col justify-center">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6">Edge Node Distribution</h3>
          <div className="flex items-end justify-between gap-3 h-40">
            {[40, 85, 55, 30, 95, 65, 75].map((h, i) => (
              <div 
                key={i} 
                className={cn(
                  "w-full rounded-t-xl transition-all duration-1000",
                  i % 2 === 0 ? "bg-surface-container-high" : "bg-primary/60"
                )} 
                style={{ height: `${h}%` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PipelineStage({ icon, title, desc, metrics, active }: any) {
  return (
    <div className="flex-shrink-0 w-52 group">
      <div className={cn(
        "bg-surface-container-lowest p-6 rounded-2xl ambient-shadow border-l-4 transition-all group-hover:-translate-y-2",
        active ? "border-primary" : "border-outline-variant/30"
      )}>
        <div className="flex items-center gap-3 mb-4">
          <div className={cn("text-primary", !active && "opacity-40")}>{icon}</div>
          <h4 className="text-[10px] font-black text-on-surface uppercase tracking-widest">{title}</h4>
        </div>
        <p className="text-[10px] text-on-surface-variant leading-relaxed mb-6 font-bold">{desc}</p>
        <div className="space-y-3">
          {metrics.map((m: any) => (
            <div key={m.label} className="flex justify-between items-center">
              <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-tighter">{m.label}</span>
              <span className="text-[9px] font-black text-primary">{m.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResourceBar({ label, value, color }: any) {
  const colors = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    tertiary: "bg-tertiary"
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
        <span>{label}</span>
        <span className={cn("text-", color)}>{value}%</span>
      </div>
      <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
        <div className={cn("h-full transition-all duration-1000", colors[color as keyof typeof colors])} style={{ width: `${value}%` }}></div>
      </div>
    </div>
  );
}
