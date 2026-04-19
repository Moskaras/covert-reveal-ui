import React from 'react';
import { Bell, Search, User, Wifi, Battery, Radio } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

export const DashboardHeader: React.FC = () => {
  return (
    <header className="h-16 border-b border-[#1A1A1A] flex items-center justify-between px-6 bg-[#0A0A0A]/50 backdrop-blur-md sticky top-0 z-20">
      <div className="flex items-center gap-6">
        <div className="relative hidden md:block w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <Input 
            className="bg-transparent border-zinc-800 pl-10 h-9 text-xs focus-visible:ring-[#CCFF00]/50" 
            placeholder="Scan device filesystem..." 
          />
        </div>
        <div className="flex items-center gap-4 text-zinc-500">
          <div className="flex items-center gap-1">
            <Radio className="w-4 h-4 text-[#CCFF00] animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest uppercase">Live Intercept</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 mr-4 border-r border-zinc-800 pr-4">
          <Wifi className="w-4 h-4 text-zinc-500" />
          <Battery className="w-4 h-4 text-[#CCFF00]" />
        </div>
        
        <button className="relative p-2 text-zinc-400 hover:text-white">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#CCFF00] rounded-full ring-2 ring-black"></span>
        </button>
        
        <Badge variant="outline" className="border-[#CCFF00]/30 text-[#CCFF00] bg-[#CCFF00]/5 rounded-sm text-[10px] font-mono">
          SECURE_NODE_04
        </Badge>
      </div>
    </header>
  );
};