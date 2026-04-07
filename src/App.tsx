import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Rss, 
  Database, 
  Bell, 
  BarChart3, 
  GitBranch, 
  Settings, 
  LogOut,
  HelpCircle,
  Search,
  Moon,
  User,
  Globe
} from 'lucide-react';
import { cn } from './lib/utils';

// Components
import Dashboard from './components/Dashboard';
import LiveFeed from './components/LiveFeed';
import FactDatabase from './components/FactDatabase';
import Alerts from './components/Alerts';
import Analytics from './components/Analytics';
import Pipeline from './components/Pipeline';
import SettingsPage from './components/Settings';

type Tab = 'dashboard' | 'feed' | 'database' | 'alerts' | 'analytics' | 'pipeline' | 'settings';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'feed', label: 'Live Feed', icon: Rss },
    { id: 'database', label: 'Fact Database', icon: Database },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'pipeline', label: 'Pipeline Optimization', icon: GitBranch },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      {/* Sidebar */}
      <aside className="w-64 bg-surface-container-low flex flex-col py-6 px-4 z-50 border-r border-outline-variant/10">
        <div className="mb-10 px-2 flex items-center gap-3">
          <div className="w-10 h-10 signature-gradient rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-black text-primary font-headline tracking-tight">Synthetix</h1>
            <p className="text-[10px] font-headline tracking-widest uppercase text-on-surface-variant/70">AI Curator</p>
          </div>
        </div>

        <nav className="flex-1 flex flex-col gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                activeTab === item.id 
                  ? "bg-surface-container-highest text-primary font-bold shadow-sm" 
                  : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
              )}
            >
              <item.icon className={cn("w-5 h-5", activeTab === item.id ? "text-primary" : "text-on-surface-variant group-hover:text-on-surface")} />
              <span className="text-sm font-headline tracking-tight">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-4 flex flex-col gap-1 border-t border-outline-variant/10">
          <button className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all">
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm font-headline tracking-tight">Help</span>
          </button>
          <button className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-all">
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-headline tracking-tight">Logout</span>
          </button>
        </div>

        <div className="mt-6 px-2">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-surface-container-lowest ambient-shadow">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-white font-bold">
              AS
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">Aditya Sharma</p>
              <p className="text-[10px] text-on-surface-variant truncate">Chief Curator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-outline-variant/10 flex items-center justify-between px-8 z-40">
          <div className="flex items-center gap-6">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
              <input 
                type="text" 
                placeholder="Search the layer..." 
                className="pl-10 pr-4 py-2 bg-surface-container-high border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            <div className="flex items-center gap-4 text-sm font-headline font-semibold">
              <button className="text-primary">English</button>
              <button className="text-on-surface-variant hover:text-primary transition-colors">Hindi</button>
              <button className="text-on-surface-variant hover:text-primary transition-colors">Tamil</button>
              <button className="text-on-surface-variant hover:text-primary transition-colors">Bengali</button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
              <Moon className="w-5 h-5" />
            </button>
            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
              <User className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'feed' && <LiveFeed />}
          {activeTab === 'database' && <FactDatabase />}
          {activeTab === 'alerts' && <Alerts />}
          {activeTab === 'analytics' && <Analytics />}
          {activeTab === 'pipeline' && <Pipeline />}
          {activeTab === 'settings' && <SettingsPage />}
        </div>
      </main>
    </div>
  );
}
