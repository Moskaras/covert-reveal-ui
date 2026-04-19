import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Square, Crosshair, Binary, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';

interface ScannerWidgetProps {
  isScanning: boolean;
  setIsScanning: (val: boolean) => void;
}

export const ScannerWidget: React.FC<ScannerWidgetProps> = ({ isScanning, setIsScanning }) => {
  const [progress, setProgress] = useState(0);
  const [detectedCount, setDetectedCount] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isScanning) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsScanning(false);
            toast.success("Full device scan complete", {
              description: "Found 14 hidden message fragments."
            });
            return 100;
          }
          return prev + 0.5;
        });

        if (Math.random() > 0.9) {
          setDetectedCount(c => c + 1);
        }
      }, 50);
    } else {
      setProgress(0);
      setDetectedCount(0);
    }
    return () => clearInterval(interval);
  }, [isScanning, setIsScanning]);

  const toggleScan = () => {
    if (!isScanning) {
      toast.info("Initializing bot deep-scan...");
    }
    setIsScanning(!isScanning);
  };

  return (
    <Card className="bg-[#0A0A0A] border-[#1A1A1A] overflow-hidden relative group">
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
              <Crosshair className="w-5 h-5 text-[#CCFF00]" />
              Real-time Analysis
            </h3>
            <p className="text-zinc-500 text-sm">Monitoring background messages and hidden channels</p>
          </div>
          <Button 
            onClick={toggleScan}
            className={isScanning 
              ? "bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/30" 
              : "bg-[#CCFF00] text-black hover:bg-[#CCFF00]/90"
            }
          >
            {isScanning ? <Square className="w-4 h-4 mr-2 fill-current" /> : <Play className="w-4 h-4 mr-2 fill-current" />}
            {isScanning ? "Abort Scan" : "Execute Bot Scan"}
          </Button>
        </div>

        <div className="relative aspect-video rounded-2xl bg-black/50 border border-zinc-900 overflow-hidden flex flex-col items-center justify-center">
          {/* Scanning Animation */}
          <AnimatePresence>
            {isScanning && (
              <motion.div 
                initial={{ top: 0 }}
                animate={{ top: "100%" }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-0.5 bg-[#CCFF00] shadow-[0_0_20px_#CCFF00] z-10"
              />
            )}
          </AnimatePresence>

          <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 pointer-events-none">
            {Array.from({ length: 72 }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-zinc-900/30" />
            ))}
          </div>

          {!isScanning ? (
            <div className="flex flex-col items-center text-center p-8">
              <div className="w-20 h-20 rounded-full bg-zinc-900 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Binary className="w-10 h-10 text-zinc-700" />
              </div>
              <p className="text-zinc-600 font-mono text-xs uppercase tracking-widest">System Idle - Waiting for trigger</p>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-12">
              <div className="text-[60px] font-black font-mono text-white mb-2">
                {Math.floor(progress)}<span className="text-[#CCFF00]/50">%</span>
              </div>
              <div className="w-full max-w-md h-1.5 bg-zinc-900 rounded-full overflow-hidden mb-8">
                <motion.div 
                  className="h-full bg-[#CCFF00]" 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
              
              <div className="grid grid-cols-3 gap-8 w-full">
                <div className="text-center">
                  <p className="text-xs text-zinc-500 uppercase font-mono mb-1">Threads</p>
                  <p className="text-lg font-bold text-white">1,024</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-zinc-500 uppercase font-mono mb-1">Detections</p>
                  <p className="text-lg font-bold text-[#CCFF00]">{detectedCount}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-zinc-500 uppercase font-mono mb-1">Latency</p>
                  <p className="text-lg font-bold text-white">4ms</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-[#CCFF00]/20 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-[#CCFF00]/20 pointer-events-none" />
    </Card>
  );
};