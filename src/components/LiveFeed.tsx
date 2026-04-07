import React, { useState } from 'react';
import { Search, Filter, Languages, AlertCircle, CheckCircle, Clock, MoreVertical, ShieldAlert, Globe } from 'lucide-react';
import { cn } from '../lib/utils';
import { FeedItem as FeedItemType } from '../types';

const mockFeed: FeedItemType[] = [
  {
    id: "X9284-A",
    source: "Twitter",
    timestamp: "2 mins ago",
    content: "चुनाव में धांधली की खबर पूरी तरह सच है। मतदान केंद्रों पर भारी पुलिस बल तैनात किया गया है और लोगों को डराया जा रहा है।",
    language: "Hindi",
    status: "flagged",
    risk: "high",
    author: "@investigative_eye",
    confidence: 98
  },
  {
    id: "RD-772",
    source: "Reddit",
    timestamp: "14 mins ago",
    content: "புதிய மின்சாரத் திட்டம் பற்றிய அதிகாரப்பூர்வ அறிவிப்பு இதோ. பயனாளிகள் அனைவரும் ஆன்லைனில் பதிவு செய்ய வேண்டும்.",
    language: "Tamil",
    status: "verified",
    risk: "low",
    author: "r/ChennaiPolitics",
    confidence: 99
  },
  {
    id: "TG-001",
    source: "Telegram",
    timestamp: "Just Now",
    content: "আজকের প্রতিবাদ মিছিলে কয়েক হাজার মানুষ যোগ দিয়েছেন। পরিস্থিতি আপাতত শান্ত।",
    language: "Bengali",
    status: "pending",
    risk: "medium",
    author: "@IndiaDailyUpdates",
    confidence: 96
  }
];

export default function LiveFeed() {
  const [search, setSearch] = useState("");

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10">
        <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 font-headline">Live Intelligence Feed</h2>
        <p className="text-on-surface-variant font-medium">Real-time surveillance and fact-check pipeline across decentralized networks.</p>
      </div>

      {/* Search & Filters */}
      <div className="sticky top-0 z-30 space-y-4 bg-surface/80 backdrop-blur-md py-4">
        <div className="bg-surface-container-low p-2 rounded-2xl shadow-sm flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Search keywords or semantic intent..." 
              className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all font-medium"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <FilterButton label="Language" />
            <FilterButton label="Source" />
            <FilterButton label="Risk Level" />
            <button className="p-3 bg-primary-container text-white rounded-xl hover:opacity-90 transition-all">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Feed List */}
      <div className="space-y-6">
        {mockFeed.map((item) => (
          <div key={item.id}>
            <FeedCard item={item} />
          </div>
        ))}

        {/* Loading State */}
        <div className="flex flex-col items-center py-12">
          <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
          <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Processing Inbound Data Stream...</p>
        </div>
      </div>
    </div>
  );
}

function FilterButton({ label }: { label: string }) {
  return (
    <button className="flex items-center gap-2 px-4 py-3 bg-surface-container-lowest rounded-xl text-sm font-bold text-on-surface-variant hover:bg-primary/5 transition-colors border border-outline-variant/10">
      {label}
      <span className="text-[10px]">▼</span>
    </button>
  );
}

function FeedCard({ item }: { item: FeedItemType }) {
  const [showTranslation, setShowTranslation] = useState(false);

  return (
    <article className={cn(
      "bg-surface-container-lowest rounded-2xl p-6 relative group transition-all hover:shadow-2xl hover:shadow-on-surface/5 border-l-4",
      item.status === 'flagged' ? "border-error" : item.status === 'verified' ? "border-primary" : "border-outline-variant"
    )}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
            <span className="text-lg font-bold text-primary">{item.source[0]}</span>
          </div>
          <div>
            <h4 className="font-bold text-on-surface text-sm">{item.source}</h4>
            <p className="text-xs text-on-surface-variant font-medium">{item.timestamp} • {item.author}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn(
            "px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-widest",
            item.status === 'flagged' ? "bg-error/10 text-error" : item.status === 'verified' ? "bg-primary/10 text-primary" : "bg-surface-container-high text-on-surface-variant"
          )}>
            {item.status}
          </span>
          <button className="p-1 hover:bg-surface-container-high rounded-lg transition-colors">
            <MoreVertical className="w-4 h-4 text-on-surface-variant" />
          </button>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-xl font-medium leading-relaxed mb-4 text-on-surface font-headline">
          {item.content}
        </p>
        
        <div className="space-y-3">
          <div className="flex items-center gap-4 p-3 bg-surface-container-low rounded-xl">
            <button 
              onClick={() => setShowTranslation(!showTranslation)}
              className="flex items-center gap-2 text-xs font-bold text-primary hover:opacity-80 transition-opacity"
            >
              <Languages className="w-4 h-4" />
              {showTranslation ? "Hide Translation" : "Show Translation"}
            </button>
            <div className="h-4 w-px bg-outline-variant/30"></div>
            <span className="text-[10px] text-on-surface-variant flex items-center gap-1 font-bold uppercase tracking-wider">
              <Globe className="w-3 h-3" />
              {item.language} (Confidence: {item.confidence}%)
            </span>
          </div>

          {showTranslation && (
            <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 animate-in fade-in slide-in-from-top-2 duration-300">
              <p className="text-sm text-primary font-medium italic">
                [AI Translation]: "The news of rigging in the election is completely true. Heavy police force has been deployed at the polling stations and people are being intimidated."
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-outline-variant/10">
        <div className="flex gap-2">
          <button className="px-5 py-2 bg-primary text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-primary/20 transition-all">Details</button>
          <button className="px-5 py-2 bg-surface-container-high text-on-surface text-xs font-bold rounded-full hover:bg-surface-container-highest transition-colors">Approve AI Label</button>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-error text-xs font-bold rounded-full hover:bg-error/5 transition-colors">
          <ShieldAlert className="w-4 h-4" />
          Escalate
        </button>
      </div>
    </article>
  );
}
