import React from 'react';
import { Globe, ShieldCheck, History, Save, RefreshCcw, User, Moon, Globe2 } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Settings() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="mb-10">
        <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 font-headline">Configure Your Intelligent Layer</h2>
        <p className="text-on-surface-variant font-medium max-w-2xl">Refine how the Synthetix core processes regional nuances, local dialects, and vernacular translation accuracy.</p>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Model Tuning */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-2xl p-8 ambient-shadow relative overflow-hidden border border-outline-variant/10">
          <div className="absolute left-0 top-0 w-1.5 h-full signature-gradient"></div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold font-headline">Model Selection & Tuning</h3>
              <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mt-1">Linguistic Neural Engines</p>
            </div>
            <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black rounded-full uppercase tracking-widest">Enterprise Tier</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <ModelSelect label="Hindi (HI)" defaultValue="Synthetix-V3-Large" />
            <ModelSelect label="Tamil (TA)" defaultValue="Dravidian-Core-Beta" />
            <ModelSelect label="Bengali (BN)" defaultValue="Bengal-LLM-v2" />
          </div>

          <div className="bg-surface-container-low p-8 rounded-2xl border border-outline-variant/10">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h4 className="font-bold text-sm">Translation Confidence Threshold</h4>
                <p className="text-xs text-on-surface-variant font-medium">Minimum accuracy required for automated publication</p>
              </div>
              <span className="text-3xl font-black font-headline text-primary">85%</span>
            </div>
            <input type="range" className="w-full h-2 bg-outline-variant/30 rounded-full appearance-none cursor-pointer accent-primary" defaultValue={85} />
            <div className="flex justify-between mt-3 text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">
              <span>Strict Accuracy</span>
              <span>High Velocity</span>
            </div>
          </div>
        </div>

        {/* Regional Priority */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container-low rounded-2xl p-8 flex flex-col gap-6 ambient-shadow">
          <div>
            <h3 className="text-lg font-bold font-headline">Regional Priority</h3>
            <p className="text-xs text-on-surface-variant font-medium">Focus monitoring resources</p>
          </div>
          <div className="space-y-2">
            <PriorityToggle label="South Asia (Core)" active={true} />
            <PriorityToggle label="Southeast Asia" active={true} />
            <PriorityToggle label="Middle East (Levant)" active={false} />
            <PriorityToggle label="North Africa" active={false} />
          </div>
          <button className="mt-auto w-full py-3 rounded-xl border-2 border-primary/20 text-primary font-black text-[10px] uppercase tracking-[0.2em] hover:bg-primary/5 transition-all">
            Add Custom Region
          </button>
        </div>

        {/* Translation Engine */}
        <div className="col-span-12 lg:col-span-6 bg-surface-container-lowest rounded-2xl p-8 ambient-shadow border border-outline-variant/10">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <Globe2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-headline">Translation Engine</h3>
              <p className="text-xs text-on-surface-variant font-medium">Context-aware auto-translation layer</p>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="space-y-4">
              <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Context-Aware Nuance</label>
              <div className="flex p-1.5 bg-surface-container-low rounded-xl">
                <button className="flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all">Low</button>
                <button className="flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all">Medium</button>
                <button className="flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg bg-white shadow-sm text-primary">High</button>
              </div>
              <p className="text-[10px] text-on-surface-variant italic font-medium">Prioritizes cultural context over literal word-for-word translation.</p>
            </div>

            <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-outline-variant/10">
              <div>
                <h4 className="text-sm font-bold">Slang/Colloquialism Processing</h4>
                <p className="text-xs text-on-surface-variant font-medium">Detect and translate modern regional slang</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black text-primary uppercase tracking-widest">Active</span>
                <div className="w-10 h-5 bg-primary rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5 shadow-sm"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Account & Retention */}
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-8">
          <div className="bg-surface-container-lowest rounded-2xl p-8 ambient-shadow border border-outline-variant/10 flex-1">
            <h3 className="text-lg font-bold font-headline mb-6">Account Integrity</h3>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-full bg-primary-container flex items-center justify-center text-white font-black text-xl">AV</div>
              <div>
                <p className="text-base font-bold">Arjun Varma</p>
                <p className="text-xs text-on-surface-variant font-medium">Chief Data Curator • <span className="text-primary font-bold">Admin</span></p>
              </div>
              <button className="ml-auto text-xs font-black text-primary uppercase tracking-widest hover:underline">Edit</button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-surface-container-low rounded-xl">
                <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2">Theme</p>
                <div className="flex items-center gap-2">
                  <Moon className="w-4 h-4 text-on-surface-variant" />
                  <span className="text-xs font-bold">Light Mode</span>
                </div>
              </div>
              <div className="p-4 bg-surface-container-low rounded-xl">
                <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2">Language</p>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-on-surface-variant" />
                  <span className="text-xs font-bold">English (US)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-8 ambient-shadow border border-outline-variant/10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-lg font-bold font-headline">Data Retention</h3>
                <p className="text-xs text-on-surface-variant font-medium">Automated audit trail cleanup</p>
              </div>
              <History className="w-6 h-6 text-tertiary" />
            </div>
            <div className="flex gap-4">
              <select className="flex-1 bg-surface-container-low border-none rounded-xl p-3.5 text-sm font-bold focus:ring-2 focus:ring-primary/20">
                <option>30 Days (Standard)</option>
                <option>90 Days (Enterprise)</option>
                <option>Infinite (Archival)</option>
              </select>
              <button className="px-6 py-3.5 bg-surface-container-high rounded-xl text-xs font-black uppercase tracking-widest hover:bg-surface-container-highest transition-colors">
                Purge Now
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end items-center gap-6 pt-10 border-t border-outline-variant/10">
        <button className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant hover:text-on-surface transition-colors">Reset to Defaults</button>
        <button className="px-10 py-4 signature-gradient text-white rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
          Save System Changes
        </button>
      </div>
    </div>
  );
}

function ModelSelect({ label, defaultValue }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-1">{label}</label>
      <select className="w-full bg-surface-container-low border-none rounded-xl p-3.5 text-sm font-bold focus:ring-2 focus:ring-primary/20">
        <option>{defaultValue}</option>
        <option>Synthetix-V3-Large</option>
        <option>Llama-3-Vernacular</option>
      </select>
    </div>
  );
}

function PriorityToggle({ label, active }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl border border-outline-variant/10">
      <div className="flex items-center gap-3">
        <div className={cn("w-2 h-2 rounded-full", active ? "bg-primary" : "bg-outline-variant")}></div>
        <span className="text-sm font-bold">{label}</span>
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
