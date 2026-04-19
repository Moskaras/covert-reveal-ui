import React, { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';

export const TerminalBox: React.FC = () => {
  const [commands, setCommands] = useState<string[]>(['CIPHERSCAN BOT v2.4.0 INITIALIZED', 'SYSTEM: READY', 'Type "help" for a list of available commands.']);
  const [input, setInput] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [commands]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input) return;

    const newCommands = [...commands, `> ${input}`];
    
    switch (input.toLowerCase()) {
      case 'help':
        newCommands.push('AVAILABLE COMMANDS:', '  scan    - Initiate deep device scan', '  clear   - Clear terminal logs', '  status  - Show system health', '  exit    - Disconnect from bot');
        break;
      case 'scan':
        newCommands.push('INITIALIZING BOT SCAN...', 'SCANNING PROCESSES...', 'SCANNING MEMORY DUMPS...', 'NO HIDDEN THREADS FOUND.');
        break;
      case 'status':
        newCommands.push('SYSTEM STATUS: NOMINAL', 'ENCRYPTION: AES-256 ACTIVE', 'UPTIME: 14:42:01', 'DETECTED_BOTS: 1');
        break;
      case 'clear':
        setCommands(['CIPHERSCAN TERMINAL CLEARED']);
        setInput('');
        return;
      default:
        newCommands.push(`COMMAND NOT RECOGNIZED: ${input}`);
    }

    setCommands(newCommands);
    setInput('');
  };

  return (
    <Card className="bg-black border-[#1A1A1A] h-full flex flex-col font-mono text-sm shadow-2xl overflow-hidden">
      <div className="bg-zinc-900/50 px-4 py-2 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#CCFF00]/50" />
        </div>
        <div className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">Secured_Bot_Interface</div>
        <div className="w-12" />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        {commands.map((cmd, i) => (
          <div key={i} className={cmd.startsWith('>') ? 'text-[#CCFF00]' : 'text-zinc-400'}>
            {cmd}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      <form onSubmit={handleCommand} className="p-4 bg-zinc-900/20 border-t border-zinc-900 flex items-center">
        <span className="text-[#CCFF00] mr-2 font-bold">$</span>
        <input 
          autoFocus
          className="bg-transparent border-none outline-none text-white w-full caret-[#CCFF00]" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </form>
    </Card>
  );
};