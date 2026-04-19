import React, { useState, useEffect } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/sonner';
import { DashboardSidebar } from './components/DashboardSidebar';
import { DashboardHeader } from './components/DashboardHeader';
import { ScannerWidget } from './components/ScannerWidget';
import { MessageDetector } from './components/MessageDetector';
import { ActivityFeed } from './components/ActivityFeed';
import { SecurityScore } from './components/SecurityScore';
import { TerminalBox } from './components/TerminalBox';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isScanning, setIsScanning] = useState(false);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[#050505] text-[#E0E0E0] selection:bg-[#CCFF00] selection:text-black font-sans overflow-hidden">
        <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="flex-1 flex flex-col relative">
          {/* Background Image Overlay */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none mix-blend-screen"
            style={{ backgroundImage: 'url("https://storage.googleapis.com/dala-prod-public-storage/generated-images/a947e18b-99fc-4d0d-982f-cff9c9c96b31/dashboard-bg-3967a56d-1776585533169.webp")', backgroundSize: 'cover', backgroundPosition: 'center' }}
          />
          
          <DashboardHeader />
          
          <div className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto z-10">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div 
                  key="overview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full"
                >
                  <div className="lg:col-span-8 space-y-6">
                    <ScannerWidget isScanning={isScanning} setIsScanning={setIsScanning} />
                    <MessageDetector />
                  </div>
                  <div className="lg:col-span-4 space-y-6">
                    <SecurityScore />
                    <ActivityFeed />
                  </div>
                </motion.div>
              )}
              
              {activeTab === 'terminal' && (
                <motion.div 
                  key="terminal"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-full"
                >
                  <TerminalBox />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
        
        <Toaster position="top-right" theme="dark" richColors />
      </div>
    </SidebarProvider>
  );
}

export default App;