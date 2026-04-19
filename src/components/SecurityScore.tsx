import React from 'react';
import { Card } from '@/components/ui/card';
import { Shield, Lock, Activity } from 'lucide-react';

export const SecurityScore: React.FC = () => {
  return (
    <Card className="bg-[#0A0A0A] border-[#1A1A1A] p-6 overflow-hidden relative">
      <div className="relative z-10">
        <h3 className="text-zinc-500 text-xs uppercase font-mono tracking-widest mb-4">Device Integrity</h3>
        
        <div className="flex items-end gap-4 mb-6">
          <div className="text-5xl font-black text-white italic">94<span className="text-[#CCFF00] italic">/100</span></div>
          <div className="pb-1">
            <Badge className="bg-green-500/20 text-green-500 hover:bg-green-500/20 border-green-500/30 font-bold uppercase text-[10px]">Optimal</Badge>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500 flex items-center gap-2">
              <Lock className="w-3 h-3" /> Encryption
            </span>
            <span className="text-white font-mono">ENABLED</span>
          </div>
          <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
            <div className="bg-[#CCFF00] h-full w-[94%]" />
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500 flex items-center gap-2">
              <Activity className="w-3 h-3" /> Stealth Mode
            </span>
            <span className="text-white font-mono">ACTIVE</span>
          </div>
          <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
            <div className="bg-[#CCFF00] h-full w-[80%]" />
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-900">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-[#CCFF00]/10">
              <Shield className="w-5 h-5 text-[#CCFF00]" />
            </div>
            <div>
              <p className="text-xs text-white font-bold">Privacy Guard</p>
              <p className="text-[10px] text-zinc-500">Last deep clean: 2h ago</p>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute -right-8 -top-8 w-32 h-32 bg-[#CCFF00]/5 rounded-full blur-3xl" />
    </Card>
  );
};

const Badge = ({ children, className }: { children: React.ReactNode, className: string }) => (
  <span className={`px-2 py-0.5 rounded text-[10px] ${className}`}>{children}</span>
);