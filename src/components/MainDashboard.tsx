import React, { useState } from 'react';
import { 
  Flame, Award, CheckCircle, ArrowRight, ShieldAlert, BookOpen, 
  Sparkles, Zap, Trophy, Shield, HelpCircle 
} from 'lucide-react';
import { Mission } from '../types';

interface MainDashboardProps {
  stats: {
    xp: number;
    level: string;
    lessonsCompleted: number;
    challengesCompleted: number;
    workbookCount: number;
    simulationsCount: number;
    streak: number;
    recentActivity: string[];
  };
  missions: Mission[];
  toggleMission: (id: string) => void;
  onNavigate: (tabId: string) => void;
}

export const MainDashboard: React.FC<MainDashboardProps> = ({
  stats,
  missions,
  toggleMission,
  onNavigate
}) => {
  const [showTip, setShowTip] = useState(true);

  // Experience level config
  const getLevelThreshold = (lvl: string) => {
    switch (lvl) {
      case "Beginner Closer": return 200;
      case "Sales Apprentice": return 500;
      case "Conversation Expert": return 1000;
      case "Conversion Specialist": return 2000;
      case "DM Master": return 3500;
      case "Elite Closer": return 5000;
      default: return 10000;
    }
  };

  const getNextLevel = (lvl: string) => {
    switch (lvl) {
      case "Beginner Closer": return "Sales Apprentice";
      case "Sales Apprentice": return "Conversation Expert";
      case "Conversation Expert": return "Conversion Specialist";
      case "Conversion Specialist": return "DM Master";
      case "DM Master": return "Elite Closer";
      default: return "Legendary Closer";
    }
  };

  const nextThreshold = getLevelThreshold(stats.level);
  const nextLvlName = getNextLevel(stats.level);
  const xpPercentage = Math.min((stats.xp / nextThreshold) * 100, 100);

  const tips = [
    "\"The fortune is in the follow-up. 80% of sales are closed between the 5th and 12th touchpoint.\" - DM Conversion Principle.",
    "\"Amateurs make aggressive pitches. Experts ask diagnostic open questions to let the prospects realize their own pain.\" - Closing Insight.",
    "\"When someone says 'too expensive', they are really saying: I do not perceive the value as greater than my financial safety.\" - Budget Reframing.",
    "\"Speak to your prospect like a respected, highly-confident peer. Drop fake formal lines and text like an industry partner.\" - Trust Guideline.",
    "\"Before you ever pitch your product features, establish exactly what is the customer's State A (current distress) and State B (desired status).\""
  ];

  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  const rotateTip = () => {
    setCurrentTipIndex((prev) => (prev + 1) % tips.length);
  };

  return (
    <div className="space-y-6" id="dashboard-tab">
      {/* Premium Hub Header */}
      <div className="bg-neutral-950 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden border border-amber-500/20">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -translate-y-5 translate-x-5"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="bg-amber-400 text-black text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-widest flex items-center gap-1 inline-flex mb-2">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> DM Conversions Active
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-white mb-1">
              Welcome Back, Closer
            </h1>
            <p className="text-neutral-400 text-sm">
              Ready to double your chat appointment booking and close rates today?
            </p>
          </div>
          <div className="flex gap-3 mt-1 w-full md:w-auto">
            <div className="bg-white/5 border border-white/10 rounded-2xl py-2 px-4 flex items-center gap-2.5 flex-1 md:flex-initial">
              <Flame className="w-5 h-5 text-amber-500" />
              <div>
                <p className="text-xs text-neutral-400">Current Streak</p>
                <p className="text-lg font-bold text-white">{stats.streak} Days</p>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl py-2 px-4 flex items-center gap-2.5 flex-1 md:flex-initial">
              <Award className="w-5 h-5 text-amber-500" />
              <div>
                <p className="text-xs text-neutral-400">Tier Status</p>
                <p className="text-lg font-bold text-amber-400">{stats.level}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Level and XP Progress */}
        <div className="mt-6 pt-5 border-t border-white/10 relative z-10">
          <div className="flex justify-between text-xs text-neutral-400 mb-2">
            <span>Progress to <b>{nextLvlName}</b></span>
            <span>{stats.xp} / {nextThreshold} XP</span>
          </div>
          <div className="w-full bg-neutral-800 rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-amber-400 to-amber-600 h-2.5 rounded-full duration-500 transition-all"
              style={{ width: `${xpPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Grid of Micro KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Lessons Complete", value: `${stats.lessonsCompleted}/12`, extra: "Module 1", color: "border-l-neutral-900" },
          { label: "Workbook Entries", value: `${stats.workbookCount}/7`, extra: "Module 2", color: "border-l-amber-500" },
          { label: "AI Practice Runs", value: `${stats.simulationsCount}`, extra: "Module 8", color: "border-l-neutral-400" },
          { label: "Badges Cleared", value: `${stats.challengesCompleted}/4`, extra: "Module 9", color: "border-l-yellow-600" }
        ].map((kpi, idx) => (
          <div key={idx} className={`bg-white border border-neutral-100 rounded-2xl p-4 shadow-sm border-l-4 ${kpi.color}`}>
            <p className="text-xs text-neutral-500 mb-0.5">{kpi.label}</p>
            <p className="text-2xl font-bold text-neutral-900">{kpi.value}</p>
            <p className="text-xs text-amber-600 font-medium">{kpi.extra}</p>
          </div>
        ))}
      </div>

      {/* Main Content Layout Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Missions & Dynamic Coaching Tip */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Daily Missions */}
          <div className="bg-white border border-neutral-100 rounded-3xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-500 fill-amber-500" /> Daily Sales Missions
                </h2>
                <p className="text-xs text-neutral-500">Take micro-actions daily to convert knowledge to habit</p>
              </div>
              <span className="text-xs font-semibold bg-amber-50 text-amber-700 py-1 px-3 rounded-full border border-amber-200">
                Resets Daily
              </span>
            </div>

            <div className="space-y-3">
              {missions.map((mission) => (
                <div 
                  key={mission.id} 
                  onClick={() => toggleMission(mission.id)}
                  className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                    mission.completed 
                      ? "bg-amber-50/50 border-amber-200 text-neutral-400 line-through" 
                      : "bg-neutral-50 border-neutral-200 hover:border-amber-300 hover:bg-white text-neutral-800"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                      mission.completed ? "bg-amber-500 border-amber-500 text-white" : "border-neutral-300 bg-white"
                    }`}>
                      {mission.completed && <CheckCircle className="w-4 h-4 text-white fill-white bg-transparent" />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold leading-snug">{mission.task}</p>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-neutral-200 text-neutral-600 font-medium mt-1 inline-block">
                        {mission.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 pl-2">
                    <span className="text-xs font-bold text-amber-600">+{mission.xp} XP</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Luxury Insights Box */}
          {showTip && (
            <div className="bg-neutral-900 text-white border border-amber-500/30 rounded-3xl p-6 relative shadow-lg">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-bold text-amber-400 tracking-wider uppercase flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" /> Premium Closer Mindset
                </span>
                <button 
                  onClick={() => setShowTip(false)}
                  className="text-neutral-400 hover:text-white transition-all text-xs border border-white/10 rounded-lg px-2 py-1"
                >
                  Dismiss
                </button>
              </div>
              <p className="text-neutral-200 text-base italic leading-relaxed min-h-[48px]">
                {tips[currentTipIndex]}
              </p>
              <div className="mt-4 flex justify-between items-center">
                <p className="text-xs text-neutral-500">Always consult your framework before pricing.</p>
                <button 
                  onClick={rotateTip}
                  className="text-amber-400 hover:text-amber-300 font-semibold text-xs flex items-center gap-1 transition-all"
                >
                  Next Insight <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Quick Shortcuts */}
          <div className="bg-white border border-neutral-100 rounded-3xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-neutral-900 mb-3">Instant Action Plan</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { title: "DM Course", desc: "12 high-impact lessons", icon: BookOpen, tab: "course", label: "Study" },
                { title: "AI Assistant", desc: "Generate sales copy", icon: Sparkles, tab: "ai", label: "Query AI" },
                { title: "Sales Simulator", desc: "Interact with AI leads", icon: Zap, tab: "game", label: "Play Game" }
              ].map((shortcut, idx) => (
                <button
                  key={idx}
                  onClick={() => onNavigate(shortcut.tab)}
                  className="flex flex-col text-left p-4 rounded-2xl border border-neutral-200 hover:border-amber-400 hover:bg-neutral-50 transition-all group"
                >
                  <shortcut.icon className="w-6 h-6 text-amber-500 mb-2 group-hover:scale-110 transition-all duration-300" />
                  <p className="text-sm font-bold text-neutral-900">{shortcut.title}</p>
                  <p className="text-xs text-neutral-500 mb-2">{shortcut.desc}</p>
                  <span className="text-xs font-bold text-amber-600 mt-auto flex items-center gap-1">
                    {shortcut.label} <ArrowRight className="w-3" />
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right 1 Column: Recent Activity Feed & Badge Showcase */}
        <div className="space-y-6">
          
          {/* Recent Activity Log */}
          <div className="bg-white border border-neutral-100 rounded-3xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-neutral-900 mb-3">Live Log Feed</h3>
            <p className="text-xs text-neutral-500 mb-4">Your current training session log (saves automatically)</p>
            
            <div className="space-y-3">
              {stats.recentActivity.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-xs text-neutral-400">No recent interactions logged.</p>
                  <p className="text-xs text-amber-600 font-semibold mt-1">Start a lesson to log activity!</p>
                </div>
              ) : (
                stats.recentActivity.slice(0, 5).map((act, index) => (
                  <div key={index} className="flex gap-3 text-xs leading-relaxed text-neutral-600 border-b border-neutral-100 pb-3 last:border-0 last:pb-0">
                    <span className="text-amber-500 mt-1 flex-shrink-0">●</span>
                    <div>
                      <p className="text-neutral-800 font-medium">{act}</p>
                      <p className="text-neutral-400 text-[10px]">Just now</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Premium Certificate Callout */}
          <div className="bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 rounded-3xl p-6 shadow-sm">
            <h4 className="text-base font-bold text-neutral-900 mb-1 flex items-center gap-2">
              <Shield className="w-5 h-5 text-amber-500" /> Certificate Track
            </h4>
            <p className="text-xs text-neutral-600 leading-relaxed mb-4">
              Complete your academy coursework, interactive workbook entries, and client simulations to unlock your accredited <b>DM Conversion Specialist Certificate</b>.
            </p>
            <div className="space-y-2 text-xs mb-4 text-neutral-700">
              <div className="flex justify-between">
                <span>Course completion</span>
                <span className="font-bold">{Math.round((stats.lessonsCompleted / 12) * 100)}%</span>
              </div>
              <div className="flex justify-between">
                <span>Workbook completion</span>
                <span className="font-bold">{Math.round((stats.workbookCount / 7) * 100)}%</span>
              </div>
              <div className="flex justify-between">
                <span>Simulator completion</span>
                <span className="font-bold">{stats.simulationsCount >= 3 ? "100%" : `${stats.simulationsCount}/3 runs`}</span>
              </div>
            </div>
            <button 
              onClick={() => onNavigate('stats')}
              className="w-full bg-neutral-900 hover:bg-black text-white py-2 rounded-xl text-xs font-semibold tracking-wide transition-all uppercase"
            >
              Check Certification Status
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
