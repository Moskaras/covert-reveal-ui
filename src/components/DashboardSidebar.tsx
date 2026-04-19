import React from 'react';
import { 
  LayoutDashboard, 
  ShieldAlert, 
  Search, 
  Terminal, 
  Settings, 
  Activity,
  ChevronRight,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface DashboardSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
    { id: 'scanner', icon: Search, label: 'Deep Scan' },
    { id: 'terminal', icon: Terminal, label: 'Terminal' },
    { id: 'alerts', icon: ShieldAlert, label: 'Threats' },
    { id: 'activity', icon: Activity, label: 'Live Log' },
  ];

  return (
    <div className="w-20 lg:w-64 border-r border-[#1A1A1A] bg-[#0A0A0A] flex flex-col h-full transition-all">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#CCFF00] flex items-center justify-center shadow-[0_0_20px_rgba(204,255,0,0.3)]">
          <Zap className="w-6 h-6 text-black fill-current" />
        </div>
        <span className="hidden lg:block text-xl font-bold tracking-tight text-white uppercase italic">CipherScan</span>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 p-3 rounded-xl transition-all group",
              activeTab === item.id 
                ? "bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/20" 
                : "text-zinc-500 hover:text-white hover:bg-zinc-900/50"
            )}
          >
            <item.icon className={cn("w-5 h-5", activeTab === item.id ? "text-[#CCFF00]" : "text-zinc-500 group-hover:text-white")} />
            <span className="hidden lg:block font-medium">{item.label}</span>
            {activeTab === item.id && (
              <ChevronRight className="hidden lg:block ml-auto w-4 h-4 text-[#CCFF00]" />
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-zinc-900/50 rounded-2xl p-4 border border-[#1A1A1A]">
          <div className="flex items-center gap-3 mb-4">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/a947e18b-99fc-4d0d-982f-cff9c9c96b31/bot-avatar-4199b3f1-1776585533486.webp" 
              className="w-10 h-10 rounded-lg border border-[#CCFF00]/20" 
              alt="Bot Avatar" 
            />
            <div className="hidden lg:block">
              <p className="text-xs text-zinc-400">System Bot</p>
              <p className="text-sm font-bold text-white">X-RAY-01</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-full justify-start text-zinc-400 hover:text-white lg:flex hidden">
            <Settings className="w-4 h-4 mr-2" />
            Config
          </Button>
        </div>
      </div>
    </div>
  );
};