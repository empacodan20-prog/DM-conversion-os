import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, BookOpen, FileText, Sparkles, MessageSquareCode, 
  Award, TrendingUp, Users, ShieldAlert, FileClock, Star, Volume2, 
  Flashlight, Menu, X, CheckSquare, Zap, Trophy, Shield 
} from 'lucide-react';

// Components
import { MainDashboard } from './components/MainDashboard';
import { CourseCenter } from './components/CourseCenter';
import { WorkbookCenter } from './components/WorkbookCenter';
import { AICoach } from './components/AICoach';
import { SalesSimulator } from './components/SalesSimulator';
import { WordsOfPower } from './components/WordsOfPower';
import { ObjectionHandler } from './components/ObjectionHandler';
import { FollowUpScriptVault } from './components/FollowUpScriptVault';
import { ProofVault } from './components/ProofVault';
import { SalesScorecard } from './components/SalesScorecard';
import { AudioLibrary } from './components/AudioLibrary';
import { QuickResponseGenerator } from './components/QuickResponseGenerator';
import { CertificationCenter } from './components/CertificationCenter';
import { CommunitySection } from './components/CommunitySection';

// Data & Types
import { 
  LESSONS, OBJECTIONS, SCRIPTS, POWER_WORDS, 
  SWIPE_FILES, PROOFS, BATTLE_ARENA, CHALLENGES, MISSIONS 
} from './data';
import { 
  Lesson, ObjectionData, FollowUpScript, WordOfPower, 
  SwipeItem, ProofItem, BattleQuestion, Mission, 
  WorkbookAnswers, ScorecardLog, CommunityPost 
} from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // User stats & leveling
  const [xp, setXp] = useState(() => {
    return Number(localStorage.getItem('dm_os_xp')) || 0;
  });
  
  const [level, setLevel] = useState('Beginner Closer');
  
  const [lessonsCompleted, setLessonsCompleted] = useState<number[]>(() => {
    try {
      const stored = localStorage.getItem('dm_os_lessons_completed');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [workbookAnswers, setWorkbookAnswers] = useState<WorkbookAnswers>(() => {
    try {
      const stored = localStorage.getItem('dm_os_workbook');
      if (stored) return JSON.parse(stored);
    } catch {}
    
    return {
      customerAvatar: { avatarName: '', targetAudience: '', biggestPain: '', coreDesires: '', buyingObjections: '' },
      offerClarity: { productName: '', pricePoint: '', transformation: '', bonuses: '', guarantee: '' },
      objectionMapping: { expensiveReply: '', thinkAboutItReply: '', noMoneyReply: '', trustIssueReply: '' },
      trustBuilding: { storyAngle: '', proofMethod: '', conversationalHooks: '' },
      followUpPlanner: { day1Angle: '', day3Angle: '', day7Angle: '', customScripts: '' },
      dmAnalysis: { whereLeadStuck: '', whyTheyGhosted: '', reengagementHook: '' },
      salesPlanner: { monthlyLeadGoal: '', dailyConversationTracker: '', skillToImprove: '' }
    };
  });

  const [simulationsCount, setSimulationsCount] = useState(() => {
    return Number(localStorage.getItem('dm_os_simulations')) || 1;
  });

  const [recentActivity, setRecentActivity] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('dm_os_activity');
      return stored ? JSON.parse(stored) : [
        "Activated DM Conversion OS dashboard",
        "Assigned beginner rank Closer"
      ];
    } catch {
      return ["Activated DM Conversion OS dashboard"];
    }
  });

  const [streak, setStreak] = useState(() => {
    return Number(localStorage.getItem('dm_os_streak')) || 3;
  });

  // Daily missions list
  const [missions, setMissions] = useState<Mission[]>(() => {
    try {
      const stored = localStorage.getItem('dm_os_missions');
      return stored ? JSON.parse(stored) : MISSIONS;
    } catch {
      return MISSIONS;
    }
  });

  // Scorecard entry log
  const [scorecardLogs, setScorecardLogs] = useState<ScorecardLog[]>(() => {
    try {
      const stored = localStorage.getItem('dm_os_scorecard');
      if (stored) return JSON.parse(stored);
    } catch {}
    return [
      { id: '1', date: '2026-05-30', chatsStarted: 12, pitchesMade: 4, closesCount: 1, revenueInNaira: 45000, niche: 'Coaching' },
      { id: '2', date: '2026-05-31', chatsStarted: 15, pitchesMade: 5, closesCount: 2, revenueInNaira: 90000, niche: 'Agency' }
    ];
  });

  // Proof Wins
  const [proofItems, setProofItems] = useState<ProofItem[]>(() => {
    try {
      const stored = localStorage.getItem('dm_os_proofs');
      return stored ? JSON.parse(stored) : PROOFS;
    } catch {
      return PROOFS;
    }
  });

  // Graduation certificate status
  const [certificateUnlocked, setCertificateUnlocked] = useState(() => {
    return localStorage.getItem('dm_os_certified') === 'true';
  });

  // Community discussion posts
  const [posts, setPosts] = useState<CommunityPost[]>(() => {
    try {
      const stored = localStorage.getItem('dm_os_posts');
      if (stored) return JSON.parse(stored);
    } catch {}
    return [
      {
        id: '1',
        author: 'Ade (Nigeria)',
        authorRole: 'Agency Owner',
        title: 'Broke through ₦450k fee resistance in agency DMs!',
        content: 'Client kept asking for discounts. I used the "So You Can" template from Module 7 to highlight their 20 lost outreach hours, and isolated price. They paid full price in minutes! Super grateful.',
        likes: 12,
        topic: 'Win / Success Screenshot',
        comments: [
          { author: 'Chiamaka Closer', text: 'Boom! Incredible execution. Frame control is everything.' }
        ],
        timestamp: '3 hours ago'
      },
      {
        id: '2',
        author: 'Daniel',
        authorRole: 'Growth Marketer',
        title: 'Getting quiet ghosted on day 3 pitches. Suggestions?',
        content: 'Conversations go great until I state prices, then they go radio silent. Should I use the 9-word re-engagement pattern or a value-first custom case study drop?',
        likes: 5,
        topic: 'Dialogue Audit Request',
        comments: [
          { author: 'Coach John', text: 'Always use a low-friction value drop. Never ask "Hey, did you look at the price yet". Drop them a quick actionable loom video first.' }
        ],
        timestamp: '1 day ago'
      }
    ];
  });

  // Compute stats counting for challenge tracking
  const workbookCount = Object.keys(workbookAnswers).reduce((count, key) => {
    const section = workbookAnswers[key as keyof WorkbookAnswers];
    const filledFields = Object.values(section).filter(val => typeof val === 'string' && val.trim() !== '').length;
    return filledFields > 0 ? count + 1 : count;
  }, 0);

  // Compute user tier levels
  useEffect(() => {
    if (xp < 200) {
      setLevel('Beginner Closer');
    } else if (xp < 500) {
      setLevel('Sales Apprentice');
    } else if (xp < 1000) {
      setLevel('Conversation Expert');
    } else if (xp < 2000) {
      setLevel('Conversion Specialist');
    } else if (xp < 3500) {
      setLevel('DM Master');
    } else if (xp < 5000) {
      setLevel('Elite Closer');
    } else {
      setLevel('Legendary Closer');
    }
  }, [xp]);

  // Synchronizers of LocalStorage 
  useEffect(() => {
    localStorage.setItem('dm_os_xp', xp.toString());
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('dm_os_lessons_completed', JSON.stringify(lessonsCompleted));
  }, [lessonsCompleted]);

  useEffect(() => {
    localStorage.setItem('dm_os_workbook', JSON.stringify(workbookAnswers));
  }, [workbookAnswers]);

  useEffect(() => {
    localStorage.setItem('dm_os_simulations', simulationsCount.toString());
  }, [simulationsCount]);

  useEffect(() => {
    localStorage.setItem('dm_os_activity', JSON.stringify(recentActivity));
  }, [recentActivity]);

  useEffect(() => {
    localStorage.setItem('dm_os_streak', streak.toString());
  }, [streak]);

  useEffect(() => {
    localStorage.setItem('dm_os_missions', JSON.stringify(missions));
  }, [missions]);

  useEffect(() => {
    localStorage.setItem('dm_os_scorecard', JSON.stringify(scorecardLogs));
  }, [scorecardLogs]);

  useEffect(() => {
    localStorage.setItem('dm_os_proofs', JSON.stringify(proofItems));
  }, [proofItems]);

  useEffect(() => {
    localStorage.setItem('dm_os_certified', certificateUnlocked ? 'true' : 'false');
  }, [certificateUnlocked]);

  useEffect(() => {
    localStorage.setItem('dm_os_posts', JSON.stringify(posts));
  }, [posts]);

  // Logger Helpers
  const logActivity = (text: string) => {
    setRecentActivity((prev) => [text, ...prev.slice(0, 19)]);
  };

  const addXP = (amount: number) => {
    setXp((prev) => prev + amount);
  };

  const handleToggleMission = (id: string) => {
    setMissions((prev) => prev.map((m) => {
      if (m.id === id) {
        const nextState = !m.completed;
        if (nextState) {
          addXP(m.xp);
          logActivity(`Completed daily goal: ${m.task} (+${m.xp} XP)`);
        }
        return { ...m, completed: nextState };
      }
      return m;
    }));
  };

  const handleLessonCompleted = (lessonId: number) => {
    if (!lessonsCompleted.includes(lessonId)) {
      setLessonsCompleted((prev) => [...prev, lessonId]);
      addXP(50);
      logActivity(`Completed syllabus module lesson ${lessonId} (+50 XP)`);
    }
  };

  const handleSaveWorkbookSection = (sectionKey: keyof WorkbookAnswers, answers: any) => {
    setWorkbookAnswers((prev) => ({
      ...prev,
      [sectionKey]: answers
    }));
    addXP(40);
    logActivity(`Auto-saved conversion playbook sheet: ${sectionKey} (+40 XP)`);
  };

  const handleSimulatorRun = (scoreObj: any) => {
    setSimulationsCount((prev) => prev + 1);
    addXP(100);
    logActivity(`Completed chat practice simulation scenario. Received grade: ${scoreObj.overall}% (+100 XP)`);
  };

  // Navigations sidebar tabs
  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'course', name: 'Conversion Syllabus', icon: BookOpen },
    { id: 'workbook', name: 'Closing Playbook', icon: FileText },
    { id: 'ai', name: 'Closermind Assistant', icon: Sparkles },
    { id: 'game', name: 'Sales Simulator', icon: MessageSquareCode },
    { id: 'audio', name: 'Audio Lectures', icon: Volume2 },
    { id: 'quick', name: 'Quick Micro-Replies', icon: Flashlight },
    { id: 'scorecard', name: 'Pipeline CRM', icon: TrendingUp },
    { id: 'objections', name: 'Objection Handler', icon: ShieldAlert },
    { id: 'scripts', name: 'Follow-Up Vault', icon: FileClock },
    { id: 'words', name: 'Words of Power', icon: Star },
    { id: 'proof', name: 'Proof Vault', icon: Award },
    { id: 'community', name: 'Conversion Corner', icon: Users },
    { id: 'stats', name: 'Accreditation Center', icon: Trophy }
  ];

  // Render correct tab interface inline
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <MainDashboard 
            stats={{
              xp,
              level,
              lessonsCompleted: lessonsCompleted.length,
              challengesCompleted: certificateUnlocked ? 4 : 2,
              workbookCount,
              simulationsCount,
              streak,
              recentActivity
            }}
            missions={missions}
            toggleMission={handleToggleMission}
            onNavigate={(id) => setActiveTab(id)}
          />
        );
      case 'course':
        return (
          <CourseCenter 
            lessons={LESSONS}
            completedLessonIds={lessonsCompleted}
            onLessonCompleted={handleLessonCompleted}
            logActivity={logActivity}
            addXP={addXP}
          />
        );
      case 'workbook':
        return (
          <WorkbookCenter 
            answers={workbookAnswers}
            onSaveSection={handleSaveWorkbookSection}
          />
        );
      case 'ai':
        return (
          <AICoach 
            logActivity={logActivity}
            addXP={addXP}
          />
        );
      case 'game':
        return (
          <SalesSimulator 
            onSimulationComplete={handleSimulatorRun}
            logActivity={logActivity}
            addXP={addXP}
          />
        );
      case 'audio':
        return (
          <AudioLibrary 
            lessons={LESSONS}
            logActivity={logActivity}
            addXP={addXP}
          />
        );
      case 'quick':
        return (
          <QuickResponseGenerator 
            logActivity={logActivity}
            addXP={addXP}
          />
        );
      case 'scorecard':
        return (
          <SalesScorecard 
            logs={scorecardLogs}
            onAddLog={(newLog) => setScorecardLogs((prev) => [newLog, ...prev])}
            onDeleteLog={(id) => setScorecardLogs((prev) => prev.filter(l => l.id !== id))}
            logActivity={logActivity}
            addXP={addXP}
          />
        );
      case 'objections':
        return (
          <ObjectionHandler 
            objections={OBJECTIONS}
            logActivity={logActivity}
            addXP={addXP}
          />
        );
      case 'scripts':
        return (
          <FollowUpScriptVault 
            scripts={SCRIPTS}
            logActivity={logActivity}
            addXP={addXP}
          />
        );
      case 'words':
        return (
          <WordsOfPower 
            words={POWER_WORDS}
            swipeItems={SWIPE_FILES}
            logActivity={logActivity}
            addXP={addXP}
          />
        );
      case 'proof':
        return (
          <ProofVault 
            proofs={proofItems}
            onAddProof={(newProof) => setProofItems((prev) => [newProof, ...prev])}
            logActivity={logActivity}
            addXP={addXP}
          />
        );
      case 'community':
        return (
          <CommunitySection 
            posts={posts}
            onAddPost={(newPost) => setPosts((prev) => [newPost, ...prev])}
            onLikePost={(id) => setPosts((prev) => prev.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p))}
            logActivity={logActivity}
            addXP={addXP}
          />
        );
      case 'stats':
        return (
          <CertificationCenter 
            completedLessonIds={lessonsCompleted}
            xpPoints={xp}
            logActivity={logActivity}
            addXP={addXP}
            certificateUnlocked={certificateUnlocked}
            onUnlockCertificate={() => setCertificateUnlocked(true)}
          />
        );
      default:
        return <div className="text-center p-12 text-neutral-400">Section pending deployment.</div>;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col lg:flex-row antialiased select-none font-sans" id="app-root">
      
      {/* MOBILE DESP HEADER BAR */}
      <header className="lg:hidden bg-[#121212] text-white p-4 flex justify-between items-center border-b border-black">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-400 flex items-center justify-center font-black text-[#121212]">
            ⚡
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tight uppercase">DM CONVERSION OS</h1>
            <p className="text-[9px] text-neutral-400 font-extrabold uppercase mt-0.5 tracking-wider">Premium Closer Academy</p>
          </div>
        </div>
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 border rounded-xl hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          {sidebarOpen ? <X className="w-5 h-5 text-amber-400" /> : <Menu className="w-5 h-5 text-amber-500" />}
        </button>
      </header>

      {/* SIDEBAR FOR NAVIGATING TABS (GEOMETRIC BALANCE THEME) */}
      <aside className={`
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        fixed lg:static top-0 left-0 z-50 h-screen lg:h-[calc(100vh-2rem)] w-64 shrink-0
        bg-[#121212] text-white m-0 lg:m-4 rounded-none lg:rounded-[2rem] p-6 lg:p-5
        flex flex-col justify-between border-r-2 lg:border-2 border-black
        transition-transform duration-300 ease-in-out
      `}>
        
        {/* Upper Brand panel */}
        <div className="space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-neutral-800">
            <div className="w-9 h-9 rounded-xl bg-amber-400 flex items-center justify-center text-lg font-black text-black shrink-0 animate-pulse">
              ⚡
            </div>
            <div>
              <h2 className="text-sm font-extrabold tracking-tight text-white uppercase">DM CONVERSION OS</h2>
              <p className="text-[9px] font-extrabold text-[#FFD700] uppercase tracking-wider">Accredited Academy</p>
            </div>
          </div>

          {/* Navigation Option Items list */}
          <nav className="space-y-1 max-h-[60vh] overflow-y-auto pr-1">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all transition-colors ${
                    active 
                      ? 'bg-amber-400 text-black font-extrabold shadow-sm' 
                      : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
                  }`}
                >
                  <tab.icon className={`w-4 h-4 shrink-0 ${active ? 'text-black' : 'text-amber-400'}`} />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Lower Academic Leveling panel */}
        <div className="pt-4 border-t border-neutral-800 space-y-1.5">
          <div className="flex justify-between items-center text-[10px] uppercase font-extrabold tracking-wider text-neutral-400">
            <span>Core Score</span>
            <span className="text-amber-400">{xp} XP</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-amber-500 shrink-0" />
            <div className="min-w-0">
              <p className="text-[10px] text-neutral-400 uppercase leading-none font-bold">Current Tier Rank:</p>
              <p className="text-xs font-black text-amber-400 truncate mt-1 uppercase tracking-wide">{level}</p>
            </div>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT CANVAS AREA (GEOMETRIC ACCENTED FRAME) */}
      <main className="
        flex-1 bg-white border-2 border-black rounded-none lg:rounded-[2.5rem] 
        shadow-none lg:shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] p-5 lg:p-8 
        overflow-y-auto m-0 lg:m-4 lg:h-[calc(100vh-2rem)] relative
      " id="main-frame">
        {renderTabContent()}
      </main>

    </div>
  );
}
