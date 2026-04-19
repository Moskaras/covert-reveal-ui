import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Search, Info, ShieldCheck, AlertTriangle, Eye } from 'lucide-react';
import { toast } from 'sonner';

export const MessageDetector: React.FC = () => {
  const [text, setText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<null | { type: 'clean' | 'hidden'; score: number; found?: string }>(null);

  const handleScan = () => {
    if (!text) return;
    setAnalyzing(true);
    setResult(null);

    // Simulate analysis
    setTimeout(() => {
      setAnalyzing(false);
      const isHidden = text.toLowerCase().includes('secret') || text.toLowerCase().includes('hide') || text.length > 50;
      
      if (isHidden) {
        setResult({
          type: 'hidden',
          score: 84,
          found: "Detected steganographic pattern in byte stream #402"
        });
        toast.error("Hidden content detected!");
      } else {
        setResult({
          type: 'clean',
          score: 12
        });
        toast.success("Text stream cleared.");
      }
    }, 1500);
  };

  return (
    <Card className="bg-[#0A0A0A] border-[#1A1A1A] p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
          <Eye className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">Manual Deep Analyzer</h3>
          <p className="text-sm text-zinc-500">Paste raw text or code to check for hidden payloads</p>
        </div>
      </div>

      <div className="space-y-4">
        <Textarea 
          placeholder="Enter text to analyze..." 
          className="min-h-[120px] bg-zinc-900/50 border-zinc-800 text-zinc-300 font-mono resize-none focus-visible:ring-[#CCFF00]/30"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="bg-transparent border-zinc-800 text-zinc-400 hover:text-white">
              Import File
            </Button>
            <Button variant="outline" size="sm" className="bg-transparent border-zinc-800 text-zinc-400 hover:text-white">
              Clear
            </Button>
          </div>
          <Button 
            onClick={handleScan}
            disabled={analyzing || !text}
            className="bg-[#CCFF00] text-black hover:bg-[#CCFF00]/90 font-bold px-8"
          >
            {analyzing ? "Analyzing..." : "Analyze Signal"}
          </Button>
        </div>

        {result && (
          <div className={`p-4 rounded-xl border animate-in fade-in slide-in-from-top-2 ${
            result.type === 'hidden' 
              ? 'bg-red-500/5 border-red-500/20' 
              : 'bg-green-500/5 border-green-500/20'
          }`}>
            <div className="flex items-center gap-3">
              {result.type === 'hidden' ? (
                <AlertTriangle className="w-5 h-5 text-red-500" />
              ) : (
                <ShieldCheck className="w-5 h-5 text-green-500" />
              )}
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className={`font-bold ${result.type === 'hidden' ? 'text-red-500' : 'text-green-500'}`}>
                    {result.type === 'hidden' ? 'THREAT DETECTED' : 'SIGNAL SECURE'}
                  </h4>
                  <span className="text-xs font-mono text-zinc-500">Risk Score: {result.score}/100</span>
                </div>
                {result.found && <p className="text-sm text-zinc-400 mt-1">{result.found}</p>}
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};