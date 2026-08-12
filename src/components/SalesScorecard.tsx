import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, Plus, DollarSign, Percent, BarChart3, Calendar, 
  Trash2, Award, ArrowUpRight, Zap, Target 
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { ScorecardLog } from '../types';

interface SalesScorecardProps {
  logs: ScorecardLog[];
  onAddLog: (newLog: ScorecardLog) => void;
  onDeleteLog: (id: string) => void;
  logActivity: (text: string) => void;
  addXP: (amount: number) => void;
}

export const SalesScorecard: React.FC<SalesScorecardProps> = ({
  logs,
  onAddLog,
  onDeleteLog,
  logActivity,
  addXP
}) => {
  const [showLogForm, setShowLogForm] = useState(false);

  // Form states
  const [logDate, setLogDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [chatsStarted, setChatsStarted] = useState<number>(10);
  const [pitchesMade, setPitchesMade] = useState<number>(3);
  const [closesCount, setClosesCount] = useState<number>(1);
  const [revenue, setRevenue] = useState<number>(45000);
  const [focusNiche, setFocusNiche] = useState('Agency');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newLog: ScorecardLog = {
      id: "log_" + Math.random().toString(),
      date: logDate,
      chatsStarted: Number(chatsStarted) || 0,
      pitchesMade: Number(pitchesMade) || 0,
      closesCount: Number(closesCount) || 0,
      revenueInNaira: Number(revenue) || 0,
      niche: focusNiche
    };

    onAddLog(newLog);
    logActivity(`Submitted daily sales metrics record indicating ₦${Number(revenue).toLocaleString()} revenue`);
    addXP(35);

    // Reset Form
    setShowLogForm(false);
  };

  // Calculations
  const totalRevenue = logs.reduce((acc, current) => acc + current.revenueInNaira, 0);
  const totalChats = logs.reduce((acc, current) => acc + current.chatsStarted, 0);
  const totalPitches = logs.reduce((acc, current) => acc + current.pitchesMade, 0);
  const totalCloses = logs.reduce((acc, current) => acc + current.closesCount, 0);

  const pitchRatio = totalChats > 0 ? Math.round((totalPitches / totalChats) * 100) : 0;
  const winRatio = totalPitches > 0 ? Math.round((totalCloses / totalPitches) * 100) : 0;
  const avgOrderVal = totalCloses > 0 ? Math.round(totalRevenue / totalCloses) : 0;

  // Prepare chart metrics
  // Sort logs by date ascending
  const chartData = [...logs]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(log => ({
      name: new Date(log.date).toLocaleDateString([], { month: 'short', day: 'numeric' }),
      Revenue: log.revenueInNaira,
      Chats: log.chatsStarted,
      Closes: log.closesCount
    }));

  return (
    <div className="space-y-6" id="scorecard-tab">
      
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <TrendingUp className="w-8 h-8 text-amber-500" /> Sales Scorecard CRM
          </h1>
          <p className="text-sm text-neutral-500">
            [Module 10] Monitor pipeline metrics, average conversion percentages, and chart active sales growth.
          </p>
        </div>

        <button 
          onClick={() => setShowLogForm(!showLogForm)}
          className="bg-neutral-900 hover:bg-black text-white px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wide transition-all flex items-center gap-2 cursor-pointer shadow-sm"
        >
          <Plus className="w-4 h-4 text-amber-400" /> Log Daily Metrics
        </button>
      </div>

      {/* EXPANDED METRICS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        
        <div className="bg-[#121212] text-white p-6 rounded-[2rem] flex flex-col justify-between shadow-xs">
          <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Total Accumulated Revenue</p>
          <h3 className="text-2xl font-black mt-2 text-[#FFD700]">₦{totalRevenue.toLocaleString()}</h3>
          <p className="text-[11px] text-zinc-300 mt-1 flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3 text-[#FFD700]" /> Verified Pipeline Growth
          </p>
        </div>

        <div className="bg-white border-2 border-black p-6 rounded-[2rem] flex flex-col justify-between shadow-[4px_4px_0px_0px_rgba(255,215,0,1)]">
          <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Conversations Qualify Ratio</p>
          <h3 className="text-2xl font-black mt-2 text-neutral-900">{pitchRatio}%</h3>
          <p className="text-[11px] text-neutral-500 mt-1">{totalPitches} Pitches from {totalChats} started chats</p>
        </div>

        <div className="bg-white border-2 border-black p-6 rounded-[2rem] flex flex-col justify-between shadow-[4px_4px_0px_0px_rgba(255,215,0,1)]">
          <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Pitch-to-Close Ratio</p>
          <h3 className="text-2xl font-black mt-2 text-neutral-900">{winRatio}%</h3>
          <p className="text-[11px] text-neutral-500 mt-1">{totalCloses} successful sales</p>
        </div>

        <div className="bg-neutral-50 border p-6 rounded-[2rem] flex flex-col justify-between">
          <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Average Order Value</p>
          <h3 className="text-2xl font-black mt-2 text-neutral-900">₦{avgOrderVal.toLocaleString()}</h3>
          <p className="text-[11px] text-neutral-400 mt-1">Average per customer close</p>
        </div>

      </div>

      {/* DAILY INPUT WORK FORM */}
      {showLogForm && (
        <div className="bg-white border-2 border-black rounded-[2.5rem] p-6 shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] animate-fadeIn">
          <div className="flex justify-between items-center pb-2 border-b mb-4">
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
              Input Daily Pipeline Numbers
            </h3>
            <button onClick={() => setShowLogForm(false)} className="text-xs text-neutral-400 hover:text-black">Cancel</button>
          </div>

          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4">
            
            <div className="space-y-1">
              <label className="text-[10px] font-extrabold text-neutral-700">Date Logged</label>
              <input
                type="date"
                required
                value={logDate}
                onChange={(e) => setLogDate(e.target.value)}
                className="w-full text-xs p-3 bg-neutral-50 border border-neutral-200 rounded-xl"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-extrabold text-neutral-700">Chats Started</label>
              <input
                type="number"
                min={0}
                required
                value={chatsStarted}
                onChange={(e) => setChatsStarted(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full text-xs p-3 bg-neutral-50 border border-neutral-200 rounded-xl"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-extrabold text-neutral-700">Pitches Made</label>
              <input
                type="number"
                min={0}
                required
                value={pitchesMade}
                onChange={(e) => setPitchesMade(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full text-xs p-3 bg-neutral-50 border border-neutral-200 rounded-xl"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-extrabold text-neutral-700">Closes Count</label>
              <input
                type="number"
                min={0}
                required
                value={closesCount}
                onChange={(e) => setClosesCount(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full text-xs p-3 bg-neutral-50 border border-neutral-200 rounded-xl"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-extrabold text-neutral-700">Revenue (₦)</label>
              <input
                type="number"
                min={0}
                required
                value={revenue}
                onChange={(e) => setRevenue(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full text-xs p-3 bg-neutral-50 border border-neutral-200 rounded-xl"
              />
            </div>

            <div className="md:col-span-5 text-right pt-2 border-t">
              <button
                type="submit"
                className="bg-[#121212] hover:bg-black text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
              >
                Log pipeline numbers (+35 XP)
              </button>
            </div>

          </form>
        </div>
      )}

      {/* VISUAL RECHARTS GRAPH OF GROWTH */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Graph on the left (8-cols) */}
        <div className="lg:col-span-8 bg-white border border-neutral-100 p-6 rounded-[2rem] shadow-sm">
          <div className="flex justify-between items-center mb-4 border-b pb-2">
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4 text-amber-500" /> Pipeline Revenue Timeline
            </h3>
            <span className="text-[10px] font-mono font-bold uppercase text-neutral-400">Accredited Core Chart</span>
          </div>

          <div className="h-64 w-full">
            {chartData.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-xs text-neutral-400">
                Log some daily metrics above to display the revenue growth timeline chart.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FFD700" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#FFD700" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" stroke="#a3a3a3" fontSize={10} tickLine={false} />
                  <YAxis stroke="#a3a3a3" fontSize={10} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
                  <Area type="monotone" dataKey="Revenue" stroke="#FFD700" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* History of entry logs on the right (4-cols) */}
        <div className="lg:col-span-4 bg-white border border-neutral-100 p-5 rounded-[2rem] shadow-sm space-y-3">
          <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest pl-1">Metrics History Log</h3>
          
          <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
            {logs.length === 0 ? (
              <p className="text-[11px] text-neutral-400 italic text-center py-6">No historical entries found yet.</p>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="p-3 border border-neutral-100 rounded-xl flex justify-between items-center bg-neutral-50/50 group">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-neutral-800 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-neutral-400" /> {new Date(log.date).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                    </p>
                    <p className="text-[10px] text-neutral-500 mt-1 leading-normal font-medium">
                      Chats: {log.chatsStarted} • Revenue: ₦{log.revenueInNaira.toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => onDeleteLog(log.id)}
                    className="text-neutral-400 hover:text-red-600 transition-colors hidden group-hover:block cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
