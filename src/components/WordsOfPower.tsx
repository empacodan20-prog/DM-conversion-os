import React, { useState } from 'react';
import { 
  Sparkles, Heart, Search, Filter, Check, Copy, Award, 
  AlertTriangle, ThumbsUp, HelpCircle, FileText, CheckCircle2 
} from 'lucide-react';
import { WordOfPower, SwipeItem } from '../types';

interface WordsOfPowerProps {
  words: WordOfPower[];
  swipeItems: SwipeItem[];
  logActivity: (text: string) => void;
  addXP: (amount: number) => void;
}

const LOCAL_KILLER_WORDS = [
  {
    word: 'Buy',
    psychology: 'Highlights the loss of hard-earned cash instantly, triggering subconscious defense shields around personal financial reserves.',
    alternative: 'Use "Gain access", "Partner with us", or "Commence the onboarding roadmap" instead.'
  },
  {
    word: 'Contract',
    psychology: 'Evokes tedious legal obligations, dry fine prints, courtrooms, lock-ins, and high-friction operational constraints.',
    alternative: 'Use "Partnership outline", "Mutual agreement", or "Service roadmap" instead.'
  },
  {
    word: 'Pitch',
    psychology: 'Makes the prospect feel like a targets for an unwanted transaction, shifting the conversation from diagnostics to a confrontation.',
    alternative: 'Use "Custom audit", "Resource review", or "Diagnostic breakdown" instead.'
  },
  {
    word: 'Cheap',
    psychology: 'Instantly cheapens the perceived quality and transformation scale of your elite solutions, signaling potential lack of reliability.',
    alternative: 'Use "Accessible", "Low-barrier", or "High Return-on-Investment (ROI)" instead.'
  },
  {
    word: 'Cost',
    psychology: 'Highlights personal loss of funds; focuses cognitive energy on expense sheets instead of ROI values.',
    alternative: 'Use "Strategic Investment" or "Onboarding capital allocation" instead.'
  },
  {
    word: 'Sell',
    psychology: 'Explicitly labels the advisor as a pushy transaction agent, immediately raising massive defense shields.',
    alternative: 'Use "Equip", "Deploy", "Facilitate", or "Integrate client solutions" instead.'
  }
];

export const WordsOfPower: React.FC<WordsOfPowerProps> = ({
  words,
  swipeItems,
  logActivity,
  addXP
}) => {
  const [activeTab, setActiveTab] = useState<'trigger' | 'killer'>('trigger');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyExample = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    logActivity(`Copied power word illustration phrase to clipboard (${id})`);
    addXP(10);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-6" id="words-tab">
      
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-amber-500" /> Words That Increase Sales
          </h1>
          <p className="text-sm text-neutral-500">
            [Module 7] Program your cognitive script banks with vocabulary that triggers authority status, and eliminate phrases that trigger defense mechanisms.
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="flex gap-1 bg-neutral-100 p-1 rounded-2xl shrink-0">
          <button
            onClick={() => {
              setActiveTab('trigger');
              setSearchTerm('');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'trigger' 
                ? "bg-white text-neutral-900 shadow-sm" 
                : "text-neutral-500 hover:text-neutral-800"
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Sales Inducing Triggers
          </button>
          <button
            onClick={() => {
              setActiveTab('killer');
              setSearchTerm('');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'killer' 
                ? "bg-white text-neutral-900 shadow-xs" 
                : "text-neutral-400 hover:text-neutral-800"
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-red-500" /> Deal-Killing Words
          </button>
        </div>
      </div>

      {/* SEARCH AND CAPTIONS */}
      <div className="bg-white border border-neutral-100 p-4 rounded-xl flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={activeTab === 'trigger' ? "Search power triggers..." : "Search sales killer words..."}
            className="w-full text-xs bg-neutral-50 pl-10 pr-4 py-2 border border-neutral-200 rounded-lg focus:border-amber-400 focus:outline-none transition-all"
          />
        </div>
        <span className="text-[10px] text-neutral-400 font-extrabold uppercase tracking-widest hidden md:inline">
          Module 7: Applied Vocabulary Matrix
        </span>
      </div>

      {/* TRIGGERS GRID LIST */}
      {activeTab === 'trigger' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {words.filter(w => w.word.toLowerCase().includes(searchTerm.toLowerCase()) || w.meaning.toLowerCase().includes(searchTerm.toLowerCase())).map((item) => (
            <div 
              key={item.id} 
              className="bg-white border-2 border-black rounded-[2.5rem] p-6 shadow-[8px_8px_0px_0px_rgba(255,215,0,1)] flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Header title */}
                <div className="flex justify-between items-center border-b border-neutral-100 pb-2">
                  <h3 className="text-base font-extrabold text-neutral-950 flex items-center gap-1.5">
                    " {item.word} "
                  </h3>
                  <span className="text-[9px] font-extrabold text-[#121212] tracking-wider uppercase bg-[#FFD700] px-2 py-0.5 rounded-full">
                    Type: {item.category}
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold text-amber-600 uppercase tracking-widest pl-1 leading-none">Why it induces buying agreements:</p>
                  <p className="text-xs text-neutral-600 leading-relaxed font-semibold">
                    {item.meaning}
                  </p>
                </div>

                {/* Example application clip */}
                <div className="p-3.5 bg-neutral-50 rounded-xl relative group border">
                  <div className="flex justify-between items-center mb-1 pb-1 border-b">
                    <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Active DM demonstration:</span>
                    <button
                      onClick={() => handleCopyExample(item.example, item.word)}
                      className="text-[9.5px] font-bold text-amber-600 hover:text-amber-800 flex items-center gap-0.5 transition-all cursor-pointer"
                    >
                      {copiedId === item.word ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                          Copy Script
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-neutral-800 font-sans leading-relaxed font-bold">
                    "{item.example}"
                  </p>
                </div>

              </div>
              
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between mt-5">
                <span className="text-[10px] text-neutral-400 font-semibold italic">Language defines leadership.</span>
                <span className="text-[10px] font-bold text-neutral-500 uppercase flex items-center gap-0.5">
                  <Award className="w-3.5 h-3.5 text-amber-500" /> Syllabus Approved
                </span>
              </div>

            </div>
          ))}
        </div>
      ) : (
        /* SALES KILLER WORDS LIST */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LOCAL_KILLER_WORDS.filter(w => w.word.toLowerCase().includes(searchTerm.toLowerCase()) || w.psychology.toLowerCase().includes(searchTerm.toLowerCase())).map((item) => (
            <div 
              key={item.word} 
              className="bg-white border-2 border-dashed border-red-500 rounded-[2.5rem] p-6 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Header warning line */}
                <div className="flex justify-between items-center border-b border-red-100 pb-2">
                  <h3 className="text-base font-extrabold text-red-600 flex items-center gap-1.5">
                    🚫 " {item.word} "
                  </h3>
                  <span className="text-[9px] font-extrabold text-red-700 bg-red-50 px-2 py-0.5 rounded-full uppercase">
                    Friction Trigger
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold text-red-600 uppercase tracking-widest leading-none">Why of drop-off risk:</p>
                  <p className="text-xs text-neutral-600 leading-relaxed font-semibold">
                    {item.psychology}
                  </p>
                </div>

                {/* Better alternative triggers */}
                <div className="p-3.5 bg-neutral-900 border border-neutral-800 text-white rounded-xl">
                  <p className="text-[10px] font-extrabold text-amber-400 uppercase tracking-widest mb-1">Approved premium alternative vocabulary:</p>
                  <p className="text-xs font-semibold leading-relaxed">
                    {item.alternative}
                  </p>
                </div>

              </div>

              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between mt-5">
                <span className="text-[10px] text-neutral-400 font-semibold italic pl-1 text-red-500 flex items-center gap-1 font-bold">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-500 font-bold" /> Avoid inside active chats.
                </span>
                <span className="text-[10px] font-bold text-neutral-400 uppercase">Warning Card</span>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
