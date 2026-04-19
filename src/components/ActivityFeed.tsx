import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShieldAlert, FileText, Globe, Smartphone, Clock } from 'lucide-react';

const ACTIVITIES = [
  { id: 1, type: 'alert', title: 'Hidden SMS Detected', time: '2m ago', source: 'Android_v12', severity: 'high' },
  { id: 2, type: 'scan', title: 'System Files Scanned', time: '14m ago', source: 'X-RAY-01', severity: 'low' },
  { id: 3, type: 'intercept', title: 'Encrypted WhatsApp Stream', time: '28m ago', source: 'Network_Tap', severity: 'med' },
  { id: 4, type: 'scan', title: 'Image Metadata Stripped', time: '1h ago', source: 'Bot_Filter', severity: 'low' },
  { id: 5, type: 'alert', title: 'Unauthorized Secret Channel', time: '2h ago', source: 'App_Watch', severity: 'high' },
];

export const ActivityFeed: React.FC = () => {
  return (
    <Card className="bg-[#0A0A0A] border-[#1A1A1A] p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-white flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#CCFF00]" />
          Recent Activity
        </h3>
        <button className="text-xs text-[#CCFF00] hover:underline uppercase font-bold tracking-tighter">View All</button>
      </div>

      <div className="space-y-4">
        {ACTIVITIES.map((activity) => (
          <div key={activity.id} className="group relative pl-4 border-l border-zinc-800 hover:border-[#CCFF00] transition-colors cursor-pointer">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-white group-hover:text-[#CCFF00] transition-colors">{activity.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono">{activity.source}</span>
                  <span className="text-[10px] text-zinc-600">•</span>
                  <span className="text-[10px] text-zinc-500 font-mono">{activity.time}</span>
                </div>
              </div>
              <Badge 
                variant="outline" 
                className={`text-[8px] h-4 px-1 rounded-sm uppercase ${
                  activity.severity === 'high' ? 'border-red-500/50 text-red-500' :
                  activity.severity === 'med' ? 'border-amber-500/50 text-amber-500' :
                  'border-zinc-700 text-zinc-500'
                }`}
              >
                {activity.severity}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};