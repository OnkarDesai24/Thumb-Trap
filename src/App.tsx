/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import AndroidHome from './components/AndroidHome';
import UsageWidget from './components/UsageWidget';
import AppView from './components/AppView';
import UsageInput from './components/UsageInput';
import { UsageData, WittyInsights, DayRating } from './types';
import { generateWittyInsights } from './services/geminiService';
import { Smartphone, Info, RefreshCcw } from 'lucide-react';

const INITIAL_DATA: UsageData = {
  screenTimeMinutes: 345,
  notificationCount: 124,
  unlocks: 56,
  avgSessionMinutes: 12,
  mostTappedNotificationApp: 'Instagram',
  topApps: [
    { name: 'Instagram', minutes: 120 },
    { name: 'TikTok', minutes: 85 },
    { name: 'WhatsApp', minutes: 45 },
  ],
};

const MOCK_HISTORY: DayRating[] = [
  { date: '2026-05-01', grade: 'D', score: 40 },
  { date: '2026-05-02', grade: 'F', score: 10 },
  { date: '2026-05-03', grade: 'A', score: 95 },
  { date: '2026-05-04', grade: 'B', score: 80 },
];

export default function App() {
  const [data, setData] = React.useState<UsageData>(() => {
    const saved = localStorage.getItem('usage_data');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  const [insights, setInsights] = React.useState<WittyInsights | null>(() => {
    const saved = localStorage.getItem('usage_insights');
    return saved ? JSON.parse(saved) : null;
  });

  const [history, setHistory] = React.useState<DayRating[]>(() => {
    const saved = localStorage.getItem('usage_history');
    return saved ? JSON.parse(saved) : MOCK_HISTORY;
  });

  const [view, setView] = React.useState<'homescreen' | 'app'>('homescreen');
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [nextUpdate, setNextUpdate] = React.useState(60);

  // Persistence effects
  React.useEffect(() => {
    localStorage.setItem('usage_data', JSON.stringify(data));
  }, [data]);

  React.useEffect(() => {
    if (insights) localStorage.setItem('usage_insights', JSON.stringify(insights));
  }, [insights]);

  React.useEffect(() => {
    localStorage.setItem('usage_history', JSON.stringify(history));
  }, [history]);

  // Hourly simulation
  React.useEffect(() => {
    const timer = setInterval(() => {
      setNextUpdate(prev => (prev > 0 ? prev - 1 : 60));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleRefresh = async () => {
    setIsGenerating(true);
    const result = await generateWittyInsights(data);
    setInsights(result);
    // Auto-update history for today
    const today = new Date().toISOString().split('T')[0];
    const newHistory = history.filter(h => h.date !== today);
    newHistory.push({ date: today, grade: result.usageGrade, score: 50 });
    setHistory(newHistory);
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-zinc-200">
      <main className="max-w-6xl mx-auto py-12 px-6">
        <header className="mb-12 text-center space-y-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 mx-auto bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-[1.5rem] shadow-2xl flex items-center justify-center border-4 border-white dark:border-zinc-800"
          >
            <Smartphone size={32} className="text-white" />
          </motion.div>
          <div className="space-y-2">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em]"
            >
              <span>Anti-Addiction Protocol v2.0</span>
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none">
              Thumb Trap.
            </h1>
            <p className="text-zinc-500 max-w-lg mx-auto font-medium">
              The honest tracker that catches you in the scroll. Every stat is a step toward freedom.
            </p>
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <section className="space-y-8">
            <div className="flex justify-between items-center px-2">
              <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                <Info size={16} />
                Live Preview
              </h2>
              <div className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-700">
                <RefreshCcw size={10} className="text-zinc-500 animate-spin-slow" />
                <span className="text-[10px] font-bold text-zinc-500 tabular-nums">Sync in {nextUpdate}m</span>
              </div>
            </div>
            <AndroidHome>
              <div className="relative h-full">
                <AnimatePresence mode="wait">
                  {view === 'homescreen' ? (
                    <motion.div 
                      key="homescreen"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full flex flex-col items-center justify-start pt-12 gap-8"
                    >
                      <UsageWidget 
                        data={data} 
                        insights={insights} 
                        onClick={() => setView('app')} 
                        isLoading={isGenerating}
                      />
                      <div className="grid grid-cols-4 gap-6 w-full max-w-sm px-4">
                        {[1, 2, 3, 4].map((i) => (
                          <div key={i} className="aspect-square bg-white shadow-sm dark:bg-zinc-900/50 rounded-[1.5rem] border border-zinc-200 dark:border-zinc-800 backdrop-blur-sm" />
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <AppView 
                      key="app"
                      onClose={() => setView('homescreen')} 
                      data={data} 
                      insights={insights}
                      history={history}
                    />
                  )}
                </AnimatePresence>
              </div>
            </AndroidHome>
          </section>

          <section className="space-y-8 lg:sticky lg:top-12">
            <h2 className="text-sm font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              Control Panel
            </h2>
            <UsageInput 
              data={data} 
              setData={setData} 
              onRefresh={handleRefresh}
              isGenerating={isGenerating}
            />

            <div className="bg-zinc-100 dark:bg-zinc-900/40 p-6 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800">
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                Local Intelligence
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                Your usage patterns are stored locally and analyzed to generate this interface. Adjust the stats above to simulate real usage.
              </p>
              <ul className="text-xs space-y-3 text-zinc-500 dark:text-zinc-400">
                <li className="flex gap-2">
                  <span className="text-zinc-400 font-black">SYNC</span>
                  <span>Updates every 60m with incremental background analysis.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-zinc-400 font-black">RATE</span>
                  <span>Daily grades are locked at midnight for long-term tracking.</span>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </main>
      
      <footer className="py-12 border-t border-zinc-100 dark:border-zinc-900 text-center">
        <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
          Digital Wellbeing Project
        </p>
      </footer>
    </div>
  );
}
