import React from 'react';
import { UsageData } from '../types';
import { Settings, Save, RefreshCw } from 'lucide-react';

interface UsageInputProps {
  data: UsageData;
  setData: (data: UsageData) => void;
  onRefresh: () => void;
  isGenerating: boolean;
}

export default function UsageInput({ data, setData, onRefresh, isGenerating }: UsageInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      if (parent === 'topApps') {
        const index = parseInt(child);
        const newTopApps = [...data.topApps];
        newTopApps[index] = { ...newTopApps[index], [e.target.dataset.key!]: e.target.type === 'number' ? parseInt(value) : value };
        setData({ ...data, topApps: newTopApps });
      }
    } else {
      setData({ ...data, [name]: e.target.type === 'number' ? parseInt(value) : value });
    }
  };

  const randomize = () => {
    const apps = ['Instagram', 'TikTok', 'X (Twitter)', 'YouTube', 'YouTube Shorts', 'Reddit', 'Work Emails', 'LinkedIn', 'Chrome', 'Calculator'];
    const newData: UsageData = {
      screenTimeMinutes: Math.floor(Math.random() * 600) + 60,
      notificationCount: Math.floor(Math.random() * 500) + 10,
      unlocks: Math.floor(Math.random() * 200) + 20,
      avgSessionMinutes: Math.floor(Math.random() * 40) + 5,
      mostTappedNotificationApp: apps[Math.floor(Math.random() * apps.length)],
      topApps: [
        { name: apps[Math.floor(Math.random() * 5)], minutes: Math.floor(Math.random() * 200) + 30 },
        { name: apps[Math.floor(Math.random() * 10)], minutes: Math.floor(Math.random() * 100) + 10 },
        { name: apps[Math.floor(Math.random() * 10)], minutes: Math.floor(Math.random() * 50) + 5 },
      ],
    };
    setData(newData);
  };

  return (
    <div className="bg-white dark:bg-zinc-900 overflow-hidden border border-zinc-200 dark:border-zinc-800 rounded-3xl" id="data-input-container">
      <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Settings size={18} className="text-zinc-500" />
          <h3 className="font-bold text-sm dark:text-zinc-300">Sync Usage Data (Simulation)</h3>
        </div>
        <button
          onClick={randomize}
          className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg transition-colors text-zinc-500"
          title="Randomize Data"
        >
          <RefreshCw size={16} />
        </button>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase text-zinc-500 tracking-wider">Time (Min)</label>
            <input
              type="number"
              name="screenTimeMinutes"
              value={data.screenTimeMinutes}
              onChange={handleChange}
              className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-500 dark:text-white"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase text-zinc-500 tracking-wider">Unlocks</label>
            <input
              type="number"
              name="unlocks"
              value={data.unlocks}
              onChange={handleChange}
              className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-500 dark:text-white"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase text-zinc-500 tracking-wider">Avg Session</label>
            <input
              type="number"
              name="avgSessionMinutes"
              value={data.avgSessionMinutes}
              onChange={handleChange}
              className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-500 dark:text-white"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold uppercase text-zinc-500 tracking-wider">Top App #1</label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              name="topApps.0"
              data-key="name"
              value={data.topApps[0].name}
              onChange={handleChange}
              placeholder="App Name"
              className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-500 dark:text-white"
            />
            <input
              type="number"
              name="topApps.0"
              data-key="minutes"
              value={data.topApps[0].minutes}
              onChange={handleChange}
              placeholder="Min"
              className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-500 dark:text-white"
            />
          </div>
        </div>

        <button
          onClick={onRefresh}
          disabled={isGenerating}
          className="w-full bg-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 text-white font-bold py-3 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
          id="generate-insights-btn"
        >
          {isGenerating ? <RefreshCw className="animate-spin" size={18} /> : <Save size={18} />}
          {isGenerating ? 'Analyzing Your Failures...' : 'Generate Honest Insights'}
        </button>
      </div>
    </div>
  );
}
