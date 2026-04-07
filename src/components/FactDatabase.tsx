import React, { useState } from 'react';
import { Search, Plus, Filter, ExternalLink, ShieldCheck, History, Network } from 'lucide-react';
import { cn } from '../lib/utils';
import { FactEntry } from '../types';

const mockEntries: FactEntry[] = [
  {
    id: "1",
    claim: "Drinking bleach cures COVID-19 and neutralizes viral pathogens.",
    verdict: "False",
    source: "WHO, MoH",
    lastUpdated: "Oct 12, 2025",
    category: "Health",
    evidence: "The ingestion of sodium hypochlorite is toxic and causes severe esophageal burns. No clinical evidence exists for antiviral properties within the human bloodstream."
  },
  {
    id: "2",
    claim: "Global average temperature reached 1.5°C threshold in July 2025.",
    verdict: "True",
    source: "NOAA, Copernicus",
    lastUpdated: "Oct 10, 2025",
    category: "Climate"
  },
  {
    id: "3",
    claim: "Central Bank to launch digital currency by Q4 to replace physical notes.",
    verdict: "Misleading",
    source: "Reuters, RBI",
    lastUpdated: "Oct 09, 2025",
    category: "Economy"
  }
];

export default function FactDatabase() {
  const [selectedEntry, setSelectedEntry] = useState<FactEntry | null>(mockEntries[0]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex-1 max-w-2xl">
          <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 font-headline">Fact Repository</h2>
          <p className="text-on-surface-variant font-medium">Query the global verification database with AI-assisted sentiment analysis.</p>
        </div>
        <button className="signature-gradient text-white px-6 py-3.5 rounded-full font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
          <Plus className="w-5 h-5" />
          <span>Submit New Claim</span>
        </button>
      </div>

      <div className="relative group max-w-2xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
        <input 
          type="text" 
          placeholder="Search claims, keywords, or debunked myths..." 
          className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary/20 placeholder-on-surface-variant/60 text-lg transition-all ambient-shadow"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center bg-surface-container-low p-2 rounded-2xl">
        <div className="flex items-center px-4 py-2 bg-surface-container-lowest rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
          <Filter className="w-3 h-3 mr-2" />
          Filters
        </div>
        <select className="bg-transparent border-none text-sm font-bold focus:ring-0 text-on-surface-variant">
          <option>Category: All</option>
          <option>Politics</option>
          <option>Health</option>
          <option>Economy</option>
        </select>
        <div className="h-4 w-px bg-outline-variant/30"></div>
        <select className="bg-transparent border-none text-sm font-bold focus:ring-0 text-on-surface-variant">
          <option>Verdict: All</option>
          <option>True</option>
          <option>False</option>
          <option>Misleading</option>
        </select>
        <div className="ml-auto pr-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
          1,284 verified claims
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Table */}
        <div className="col-span-12 lg:col-span-8">
          <div className="bg-surface-container-lowest rounded-2xl overflow-hidden ambient-shadow">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low">
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">The Claim</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant text-center">Verdict</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Source</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant text-right">Last Sync</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low">
                {mockEntries.map((entry) => (
                  <tr 
                    key={entry.id} 
                    onClick={() => setSelectedEntry(entry)}
                    className={cn(
                      "group hover:bg-surface-container-high transition-colors cursor-pointer",
                      selectedEntry?.id === entry.id && "bg-surface-container-high"
                    )}
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          "w-1 h-10 rounded-full shrink-0",
                          entry.verdict === 'True' ? "bg-primary" : entry.verdict === 'False' ? "bg-error" : "bg-tertiary"
                        )}></div>
                        <div>
                          <p className="font-bold text-sm leading-snug">{entry.claim}</p>
                          <span className="inline-block mt-1 px-2 py-0.5 bg-surface-container-high rounded text-[10px] font-bold text-on-surface-variant uppercase">{entry.category}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className={cn(
                        "px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-tighter",
                        entry.verdict === 'True' ? "bg-primary/10 text-primary" : entry.verdict === 'False' ? "bg-error/10 text-error" : "bg-tertiary/10 text-tertiary"
                      )}>
                        {entry.verdict}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-xs font-bold text-on-surface-variant">{entry.source}</span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <p className="text-xs font-bold">{entry.lastUpdated}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Inspector */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {selectedEntry && (
            <div className="bg-surface-container-lowest p-6 rounded-2xl ambient-shadow border border-outline-variant/10 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex justify-between items-start mb-6">
                <span className="text-[10px] font-black bg-primary/10 text-primary px-2 py-0.5 rounded uppercase tracking-widest">Detailed Analysis</span>
                <button className="text-on-surface-variant hover:text-primary transition-colors">
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>
              
              <h3 className="text-xl font-extrabold mb-4 leading-tight font-headline">"{selectedEntry.claim}"</h3>
              
              <div className="space-y-4 mb-6">
                <div className="p-4 bg-surface-container-low rounded-xl">
                  <p className="text-[10px] font-black text-on-surface-variant uppercase mb-2 tracking-widest">Evidence Snippet</p>
                  <p className="text-xs text-on-surface leading-relaxed font-medium">
                    {selectedEntry.evidence || "Evidence verification in progress. Cross-referencing multiple authoritative sources."}
                  </p>
                </div>
                
                <div>
                  <p className="text-[10px] font-black text-on-surface-variant uppercase mb-3 tracking-widest">Verification Score</p>
                  <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                    <div className="bg-primary h-full" style={{ width: '98%' }}></div>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-[10px] font-bold text-on-surface-variant">Confidence</span>
                    <span className="text-[10px] font-black text-primary">98.4% Verified</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-outline-variant/20 pt-6">
                <p className="text-[10px] font-black text-on-surface-variant uppercase mb-4 tracking-widest">Version History</p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <History className="w-4 h-4 text-primary" />
                      <span className="text-xs font-bold">Updated Verdict</span>
                    </div>
                    <span className="text-[10px] text-on-surface-variant font-bold">2h ago</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-secondary text-white p-6 rounded-2xl ambient-shadow">
            <h4 className="text-sm font-bold mb-4 flex items-center gap-2 font-headline">
              <Network className="w-4 h-4" />
              Related Semantic Claims
            </h4>
            <div className="space-y-3">
              <div className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors cursor-pointer">
                <p className="text-xs font-bold line-clamp-2">"UV light internal treatment for respiratory viruses."</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-[9px] font-black uppercase tracking-widest opacity-80">Health</span>
                  <span className="text-[9px] font-black text-red-200 uppercase">Refuted</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
