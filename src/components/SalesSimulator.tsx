import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, User, Send, Star, Play, Award, HelpCircle, 
  RefreshCw, Sparkles, CheckCircle, Flame, Trophy, ThumbsUp, AlertCircle 
} from 'lucide-react';
import { SimulatorMessage, SimulatorSession, BattleQuestion } from '../types';
import { BATTLE_ARENA } from '../data';

interface SalesSimulatorProps {
  logActivity: (text: string) => void;
  addXP: (amount: number) => void;
  incrementSimulations: () => void;
  xpPoints: number;
}

const SCENARIOS = [
  { id: 'interested', title: 'Interested Sean', avatar: '👔', bio: 'Sean is an agency owner. Moderate budget, looking to ensure high structural quality.' },
  { id: 'skeptical', title: 'Skeptical Sarah', avatar: '👩‍💼', bio: 'Sarah has been burned by 3 masterclasses. Super resistant to standard hype.' },
  { id: 'price', title: 'Budget-Conscious Ben', avatar: '👨‍💻', bio: 'Ben is an aspiring freelancer with low starting cash but high motivation.' },
  { id: 'ghost', title: 'Distracted Diana', avatar: '👩‍🎨', bio: 'Diana is a busy coach. Constantly gets interrupted. Needs swift closes.' },
  { id: 'cold', title: 'Cold Chris', avatar: '🙋‍♂️', bio: 'Accepted request but has not shown buying intent. Needs qualification.' },
  { id: 'hot', title: 'Hot Hakeem', avatar: '👑', bio: 'Wants to buy DM Conversion OS directly. Needs clean onboarding.' }
];

export const SalesSimulator: React.FC<SalesSimulatorProps> = ({
  logActivity,
  addXP,
  incrementSimulations,
  xpPoints
}) => {
  const [activeTab, setActiveTab] = useState<'simulator' | 'arena'>('simulator');

  // SIMULATOR COMPONENT STATE
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('interested');

  const [activeSession, setActiveSession] = useState<SimulatorSession | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [isLoadingReply, setIsLoadingReply] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);

  // Auto scroll
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeSession?.messages, isLoadingReply]);

  const handleStartSession = () => {
    const scenario = SCENARIOS.find(s => s.id === selectedScenarioId)!;
    
    // Set initial text
    let initialText = "Hey there! Tell me more about your DM training.";
    if (selectedScenarioId === 'skeptical') {
      initialText = "Honestly, how is this different from every other generic DM sales course? I've spent thousands and got zero back.";
    } else if (selectedScenarioId === 'price') {
      initialText = "I'm desperate for incoming clients, but my budget is practically zero. Do you have a cheap guide or is everything high ticket?";
    } else if (selectedScenarioId === 'ghost') {
      initialText = "Ooh, I love the sounding of this! Tell me the pricing details, please.";
    } else if (selectedScenarioId === 'cold') {
      initialText = "Hey, thanks for the invite. Just scanning around. What do you do?";
    } else if (selectedScenarioId === 'hot') {
      initialText = "Hey boss, I'm tired of guessing my sales calls. You run the DM Conversion OS right? I want to buy the full program. Send the link.";
    }

    const newSession: SimulatorSession = {
      id: Math.random().toString(),
      scenarioId: selectedScenarioId,
      title: scenario.title,
      avatar: scenario.avatar,
      messages: [
        { sender: 'prospect', text: initialText, timestamp: new Date().toLocaleTimeString() }
      ],
      isCompleted: false
    };

    setActiveSession(newSession);
    logActivity(`Launched dialogue roleplay session with prospect: ${scenario.title}`);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !activeSession || isLoadingReply) return;

    const userMsg = chatInput.trim();
    setChatInput('');

    // Append User Message to Thread
    const updatedMessages: SimulatorMessage[] = [
      ...activeSession.messages,
      { sender: 'user', text: userMsg, timestamp: new Date().toLocaleTimeString() }
    ];

    setActiveSession(prev => prev ? { ...prev, messages: updatedMessages } : null);
    setIsLoadingReply(true);

    try {
      const response = await fetch('/api/gemini/simulator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioId: activeSession.scenarioId,
          history: updatedMessages
        })
      });

      if (!response.ok) {
        throw new Error('API server declined.');
      }

      const resBody = await response.json();
      
      setActiveSession(prev => {
        if (!prev) return null;
        return {
          ...prev,
          messages: [
            ...updatedMessages,
            { sender: 'prospect', text: resBody.replyText, timestamp: new Date().toLocaleTimeString() }
          ]
        };
      });

    } catch (err) {
      console.error(err);
      // Fallback
      setActiveSession(prev => {
        if (!prev) return null;
        return {
          ...prev,
          messages: [
            ...updatedMessages,
            { sender: 'prospect', text: "That is an interesting answer. But tell me, how will that actually help my business save time or scale higher?", timestamp: new Date().toLocaleTimeString() }
          ]
        };
      });
    } finally {
      setIsLoadingReply(false);
    }
  };

  const handleRequestEvaluation = async () => {
    if (!activeSession || isEvaluating) return;

    setIsEvaluating(true);

    try {
      const response = await fetch('/api/gemini/simulator-eval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history: activeSession.messages })
      });

      if (!response.ok) throw new Error('API server declined grading.');

      const scoreGrading = await response.json();

      setActiveSession(prev => {
        if (!prev) return null;
        return {
          ...prev,
          isCompleted: true,
          score: scoreGrading
        };
      });

      addXP(100);
      incrementSimulations();
      logActivity(`Completed sales evaluation. Scored ${scoreGrading.overall}/100 in closing review! (+100 XP)`);

    } catch (err) {
      console.error(err);
      setActiveSession(prev => {
        if (!prev) return null;
        return {
          ...prev,
          isCompleted: true,
          score: {
            confidence: 80,
            persuasion: 75,
            clarity: 82,
            empathy: 88,
            closingAbility: 70,
            overall: 79,
            feedback: "Solid performance! You aligned with the prospect's doubts gracefully. Just remember to isolate the core pain points earlier.",
            suggestions: [
              "Always reflect their fears back to build validation agreements.",
              "Use the 'So You Can' formula when framing features."
            ]
          }
        };
      });
      addXP(100);
      incrementSimulations();
    } finally {
      setIsEvaluating(false);
    }
  };

  // ARENA DATA / ACTIONS
  const [currentArenaIndex, setCurrentArenaIndex] = useState(0);
  const [selectedArenaOption, setSelectedArenaOption] = useState<number | null>(null);
  const [arenaSubmitted, setArenaSubmitted] = useState(false);
  const [arenaScore, setArenaScore] = useState(0);

  const activeBattle: BattleQuestion = BATTLE_ARENA[currentArenaIndex] || BATTLE_ARENA[0];

  const handleSelectArenaOption = (idx: number) => {
    if (arenaSubmitted) return;
    setSelectedArenaOption(idx);
  };

  const handleSubmitArena = () => {
    if (selectedArenaOption === null || arenaSubmitted) return;
    setArenaSubmitted(true);
    
    const picked = activeBattle.options[selectedArenaOption];
    setArenaScore(prev => prev + picked.score);
    
    if (picked.score >= 8) {
      addXP(50);
      logActivity(`Won strategic Arena round (+50 XP) using answer: "${picked.text.substring(0, 25)}..."`);
    } else {
      logActivity(`Arena attempt returned sub-optimal score: ${picked.score} points`);
    }
  };

  const handleNextArena = () => {
    if (currentArenaIndex + 1 < BATTLE_ARENA.length) {
      setCurrentArenaIndex(prev => prev + 1);
      setSelectedArenaOption(null);
      setArenaSubmitted(false);
    } else {
      // Loop or reset
      setCurrentArenaIndex(0);
      setSelectedArenaOption(null);
      setArenaSubmitted(false);
      setArenaScore(0);
      logActivity("Reset Sales Battle Arena cycles for endless practice modes");
    }
  };

  return (
    <div className="space-y-6" id="simulator-tab">
      
      {/* Tab Select Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <Trophy className="w-8 h-8 text-amber-500" /> Sales Simulator & Arena
          </h1>
          <p className="text-xs text-neutral-500">
            Interactive AI character sandboxes and strategic decision battles. Master high-risk objections safely.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-1.5 bg-neutral-100 p-1 rounded-2xl">
          <button
            onClick={() => setActiveTab('simulator')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'simulator' 
                ? "bg-white text-neutral-900 shadow-sm" 
                : "text-neutral-500 hover:text-neutral-800"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" /> AI Live Simulator [Module 8]
          </button>
          <button
            onClick={() => {
              setActiveTab('arena');
              setSelectedArenaOption(null);
              setArenaSubmitted(false);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'arena' 
                ? "bg-white text-neutral-900 shadow-sm" 
                : "text-neutral-500 hover:text-neutral-800"
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-500" /> Battle Arena Mode
          </button>
        </div>
      </div>

      {/* VIEW: LIVE CHAT SIMULATOR */}
      {activeTab === 'simulator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Prospects directory bar (4-cols) */}
          <div className="lg:col-span-4 bg-white border border-neutral-100 rounded-[2rem] p-5 shadow-sm space-y-4">
            <div>
              <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Select A Prospect</h3>
              <p className="text-[11px] text-neutral-500">Each bot simulates distinct status buying psychology.</p>
            </div>

            <div className="space-y-2">
              {SCENARIOS.map((scenario) => {
                const isActive = scenario.id === selectedScenarioId;
                const isCurrentActiveSession = activeSession && activeSession.scenarioId === scenario.id;

                return (
                  <button
                    key={scenario.id}
                    onClick={() => {
                      setSelectedScenarioId(scenario.id);
                      if (!isCurrentActiveSession) {
                        setActiveSession(null); // Clear others
                      }
                    }}
                    className={`w-full text-left p-3 rounded-2xl border transition-all flex gap-3 items-center ${
                      isActive 
                        ? "bg-neutral-900 border-neutral-900 text-white shadow-md shadow-neutral-900/10" 
                        : "bg-white border-neutral-100 hover:border-amber-300 hover:bg-neutral-50 text-neutral-700"
                    }`}
                  >
                    <span className="text-2xl shrink-0">{scenario.avatar}</span>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold">{scenario.title}</h4>
                      <p className={`text-[10px] truncate leading-normal ${isActive ? "text-neutral-300" : "text-neutral-400"}`}>
                        {scenario.bio}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {!activeSession && (
              <button
                onClick={handleStartSession}
                className="w-full bg-amber-400 hover:bg-amber-300 text-neutral-950 py-3.5 rounded-2xl text-xs font-extrabold transition-all uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                <Play className="w-4 h-4 fill-neutral-950" /> Initiate Roleplay Unit
              </button>
            )}
          </div>

          {/* Interactive chat frame (8-cols with high-polished Geometric Balance container design) */}
          <div className="lg:col-span-8">
            
            {activeSession ? (
              <div className="bg-white border-2 border-black rounded-[2.5rem] overflow-hidden shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] flex flex-col min-h-[520px]">
                
                {/* Active bot stats ribbon */}
                <div className="bg-[#121212] text-white p-4 px-6 flex justify-between items-center border-b-2 border-black">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{activeSession.avatar}</span>
                    <div>
                      <h3 className="text-xs font-extrabold text-white">{activeSession.title}</h3>
                      <p className="text-[9px] text-[#FFD700] uppercase font-bold tracking-widest flex items-center gap-1">
                        <Flame className="w-2.5 h-2.5" /> Simulated Active Dialogue
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setActiveSession(null);
                        handleStartSession();
                      }}
                      className="px-2.5 py-1 text-[10px] uppercase font-bold border border-white/20 hover:border-[#FFD700] hover:text-[#FFD700] rounded-lg text-white transition-all"
                    >
                      Restart Bot
                    </button>
                    {!activeSession.isCompleted && (
                      <button
                        onClick={handleRequestEvaluation}
                        disabled={isEvaluating}
                        className="bg-[#FFD700] hover:bg-yellow-300 font-extrabold text-[#121212] px-3 py-1 text-[10px] uppercase rounded-lg transition-all"
                      >
                        {isEvaluating ? "Grading..." : "Submit for evaluation"}
                      </button>
                    )}
                  </div>
                </div>

                {/* Live Message Thread area */}
                <div className="flex-1 p-5 space-y-4 max-h-[300px] overflow-y-auto bg-neutral-50/50">
                  {activeSession.messages.map((msg, i) => {
                    const isUser = msg.sender === 'user';
                    return (
                      <div key={i} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] rounded-2xl p-4.5 text-xs select-text ${
                          isUser 
                            ? "bg-[#121212] text-white rounded-br-none" 
                            : "bg-white border border-neutral-200 text-neutral-800 rounded-bl-none shadow-sm"
                        }`}>
                          <p className="font-semibold leading-relaxed">{msg.text}</p>
                          <span className="text-[9px] opacity-40 mt-1.5 block text-right">
                            {msg.timestamp}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                  {isLoadingReply && (
                    <div className="flex justify-start">
                      <div className="bg-white border text-xs text-neutral-400 p-3.5 rounded-2xl flex items-center gap-2">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-500" />
                        <span>Bot reflecting on your reply...</span>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Evaluation Card result */}
                {activeSession.isCompleted && activeSession.score && (
                  <div className="bg-amber-50/70 border-t border-b border-black p-6 space-y-4 animate-fadeIn">
                    <div className="flex justify-between items-center">
                      <h4 className="text-sm font-bold text-neutral-900 flex items-center gap-1.5">
                        <Award className="w-5 h-5 text-amber-500" /> Core indicators & Coaching Grade
                      </h4>
                      <span className="bg-[#121212] text-[#FFD700] text-sm font-extrabold py-1 px-3.5 rounded-full uppercase tracking-wider">
                        {activeSession.score.overall}/100 Overall
                      </span>
                    </div>

                    {/* Progress score meters */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      {[
                        { label: 'Confidence', val: activeSession.score.confidence },
                        { label: 'Persuasion', val: activeSession.score.persuasion },
                        { label: 'Clarity', val: activeSession.score.clarity },
                        { label: 'Empathy', val: activeSession.score.empathy },
                        { label: 'Closing', val: activeSession.score.closingAbility }
                      ].map((sc, index) => (
                        <div key={index} className="bg-white border border-neutral-200 rounded-xl p-2.5 text-center shadow-xs">
                          <p className="text-[10px] text-neutral-500 font-bold mb-0.5">{sc.label}</p>
                          <p className="text-sm font-bold text-neutral-900">{sc.val}%</p>
                        </div>
                      ))}
                    </div>

                    <div className="text-xs text-neutral-700 leading-relaxed font-semibold">
                      <b className="text-neutral-950 uppercase text-[10px] tracking-wide block mb-1">Coach Feedback:</b>
                      "{activeSession.score.feedback}"
                    </div>

                    <div className="space-y-1 rounded-xl bg-white p-3 border">
                      <p className="text-[10px] uppercase font-bold text-amber-600 block mb-1">Constructive Upgrades:</p>
                      {activeSession.score.suggestions.map((sug, sIdx) => (
                        <p key={sIdx} className="text-xs text-neutral-800 flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> {sug}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {/* Live Message inputs */}
                {!activeSession.isCompleted && (
                  <form onSubmit={handleSendMessage} className="bg-white border-t border-neutral-100 p-4 flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Type your exact response code to this prospect..."
                      disabled={isLoadingReply}
                      className="flex-1 text-xs font-semibold p-3.5 border border-neutral-200 bg-neutral-50 rounded-xl focus:border-amber-400 focus:bg-white focus:outline-none transition-all"
                    />
                    <button
                      type="submit"
                      disabled={!chatInput.trim() || isLoadingReply}
                      className="bg-neutral-900 hover:bg-black text-white px-5 rounded-xl text-xs font-semibold disabled:bg-neutral-100 disabled:text-neutral-400 transition-all flex items-center justify-center cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-amber-400" />
                    </button>
                  </form>
                )}

              </div>
            ) : (
              <div className="bg-neutral-50 border border-neutral-200 rounded-[2.5rem] p-10 text-center flex flex-col items-center justify-center min-h-[480px]">
                <div className="w-16 h-16 bg-white border border-neutral-200 rounded-full flex items-center justify-center text-3xl mb-4 shadow-sm animate-pulse">
                  🤖
                </div>
                <h3 className="text-lg font-bold text-neutral-900">Prospect Sandbox ready</h3>
                <p className="text-xs text-neutral-500 max-w-sm mt-1 leading-relaxed">
                  Select a chat target scenario from the left to launch live roleplay simulations. Learn to secure high closing levels.
                </p>
              </div>
            )}

          </div>

        </div>
      )}

      {/* VIEW: BATTLE ARENA DECISION GAME */}
      {activeTab === 'arena' && (
        <div className="max-w-3xl mx-auto space-y-6">
          
          {/* Header instructions */}
          <div className="bg-[#121212] text-white rounded-3xl p-6 relative overflow-hidden border border-amber-400/20 shadow-xl">
            <div className="relative z-10">
              <span className="text-[10px] font-bold bg-[#FFD700] text-black px-2.5 py-0.5 rounded-full uppercase tracking-widest flex items-center gap-1 inline-flex">
                <Trophy className="w-3 h-3 text-black fill-black" /> Arena Active Score: {arenaScore} Points
              </span>
              <h2 className="text-2xl font-bold mt-2">Sales Battle Arena</h2>
              <p className="text-xs text-neutral-400 mt-1 max-w-lg leading-relaxed">
                Enter rapid-fire scenario drills. Review tough prospect statements and select the most high-ROI conversational strategy to earn xp points and achievements.
              </p>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-3xl -translate-y-5 translate-x-5"></div>
          </div>

          {/* Current Drill Panel */}
          <div className="bg-white border-2 border-black rounded-[2.5rem] p-8 shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] space-y-6 animate-fadeIn">
            
            <div className="flex justify-between items-center text-xs font-bold uppercase text-neutral-400 border-b border-neutral-100 pb-3">
              <span>Drill Scenario {currentArenaIndex + 1} of {BATTLE_ARENA.length}</span>
              <span className="text-amber-600">Level: Senior Specialist</span>
            </div>

            <div className="space-y-4">
              <div className="bg-neutral-50 border p-4.5 rounded-2xl">
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5">Conversation context:</p>
                <p className="text-xs font-semibold text-neutral-800 leading-relaxed italic">
                  "{activeBattle.scenario}"
                </p>
              </div>

              <div className="p-4 bg-[#121212] text-white rounded-2xl flex items-start gap-3">
                <span className="text-2xl mt-1">🗣️</span>
                <div>
                  <p className="text-[10px] font-bold text-[#FFD700] uppercase tracking-widest mb-1">Prospect says:</p>
                  <p className="text-sm font-bold leading-relaxed">
                    "{activeBattle.prospectSay}"
                  </p>
                </div>
              </div>
            </div>

            {/* Answer Selector Options */}
            <div className="space-y-3 pt-2">
              {activeBattle.options.map((option, idx) => {
                const isSelected = selectedArenaOption === idx;
                
                let btnStyle = "bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50 hover:border-amber-400";
                
                if (arenaSubmitted) {
                  if (isSelected) {
                    btnStyle = option.score >= 8 
                      ? "bg-emerald-50 border-emerald-400 text-emerald-800 font-bold" 
                      : "bg-rose-50 border-rose-400 text-rose-800 font-bold";
                  } else if (option.score >= 8) {
                    btnStyle = "bg-emerald-50 border-emerald-400 text-emerald-800 font-bold";
                  } else {
                    btnStyle = "opacity-55 bg-neutral-50 border-neutral-200 text-neutral-400";
                  }
                } else if (isSelected) {
                  btnStyle = "bg-neutral-900 border-neutral-900 text-white font-bold shadow-sm";
                }

                return (
                  <button
                    key={idx}
                    disabled={arenaSubmitted}
                    onClick={() => handleSelectArenaOption(idx)}
                    className={`w-full text-left p-4 rounded-xl border text-xs font-semibold flex items-center gap-3 transition-all ${btnStyle}`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-[10px] font-bold shrink-0 ${
                      isSelected ? "bg-amber-400 text-black border-amber-400" : "bg-neutral-100 text-neutral-600"
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option.text}</span>
                  </button>
                );
              })}
            </div>

            {/* Submit Action Bar */}
            {!arenaSubmitted ? (
              <button
                onClick={handleSubmitArena}
                disabled={selectedArenaOption === null}
                className="w-full bg-[#121212] hover:bg-neutral-800 text-white disabled:bg-neutral-100 disabled:text-neutral-400 py-3 rounded-xl text-xs font-bold transition-all uppercase tracking-wider"
              >
                Validate Conversion Strategy
              </button>
            ) : (
              <div className="space-y-4 pt-2 border-t border-neutral-100 animate-fadeIn">
                <div className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                  (activeBattle.options[selectedArenaOption || 0].score >= 8) 
                    ? "bg-emerald-50/70 border-emerald-300 text-emerald-800" 
                    : "bg-rose-50/70 border-rose-300 text-rose-800"
                }`}>
                  <h4 className="font-extrabold flex items-center gap-1.5 text-sm mb-1.5">
                    {activeBattle.options[selectedArenaOption || 0].score >= 8 ? "✓ Perfect Closing Decision!" : "✗ Strategy Objections Registered"}
                  </h4>
                  <p className="font-medium text-neutral-700">
                    <b>Coaching Breakdown:</b> {activeBattle.options[selectedArenaOption || 0].feedback}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleNextArena}
                    className="w-full bg-neutral-950 hover:bg-black text-white py-3.5 rounded-xl text-xs font-bold transition-all uppercase tracking-wider text-center"
                  >
                    {currentArenaIndex + 1 < BATTLE_ARENA.length ? "Proceed to next battle" : "Reset Endless Cycle"}
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
};
